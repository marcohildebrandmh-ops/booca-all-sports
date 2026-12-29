"""Motions as editable things: read a clip, change it by recipes, write it back into the app.

Nothing here destroys the original. Every change is one entry in studio/my/<key>/edits.json; the clip in the
app is always "original + all entries in order". Undo takes the last entry away, reset takes all away."""
import json
import os
import shutil
import sys

import numpy as np

ROOT = os.environ.get('BOOCA_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import loesen  # noqa: E402  the project's own motion kit (figure, inverse kinematics, skin)
from loesen import I, LG, R, Clip  # noqa: E402
from scipy.ndimage import gaussian_filter1d  # noqa: E402

FPS = 60
CLIPS = os.path.join(ROOT, 'app/a/clips')
PACKS = os.path.join(ROOT, 'app/a/pakete')
DATA = os.path.join(ROOT, 'app/a/daten.json')
MINE = os.environ.get('BOOCA_MY') or os.path.join(ROOT, 'studio/my')

SIDES = {'left': 'Left', 'right': 'Right'}
UPPER = [s + p for s in ('Left', 'Right') for p in ('Shoulder', 'Arm', 'ForeArm', 'Hand')]
PARTS = {
    'head': ['Head'], 'neck': ['Neck', 'Head'],
    'left_arm': ['LeftArm', 'LeftForeArm', 'LeftHand'], 'right_arm': ['RightArm', 'RightForeArm', 'RightHand'],
    'left_forearm': ['LeftForeArm', 'LeftHand'], 'right_forearm': ['RightForeArm', 'RightHand'],
    'left_hand': ['LeftHand'], 'right_hand': ['RightHand'],
    'left_leg': ['LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase'], 'right_leg': ['RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase'],
    'left_foot': ['LeftFoot', 'LeftToeBase'], 'right_foot': ['RightFoot', 'RightToeBase'],
}


class StudioError(Exception):
    """A mistake the caller can put right; the text says how."""


# ---------------------------------------------------------------- the data of the app
def data():
    with open(DATA, encoding='utf-8') as f:
        return json.load(f)


def save_data(d):
    tmp = DATA + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=0)
    os.replace(tmp, DATA)


def entry(d, key):
    for x in d:
        if x['key'] == key:
            return x
    near = [x['key'] for x in d if key.lower() in (x['key'] + x['sport'] + x['bewegung']).lower()][:12]
    raise StudioError(f'There is no motion "{key}". Similar keys: {", ".join(near) or "none; use list_motions"}')


def clips_of(x):
    """clip names of a motion: one, or two for a scene with two players"""
    if x.get('rollen'):
        return list(dict.fromkeys([x['key']] + [r['clip'] for r in x['rollen']]))
    return [x['key']]


def verified(x):
    return bool(x.get('gemessen')) and not (x.get('berechnet') or x.get('reparatur') or x.get('ungeprueft'))


def level(x):
    """the three steps the app shows, same rule as app/js/stand.js"""
    if verified(x):
        return 'Verified'
    if (x.get('mittel') or x.get('teilweise') or x.get('gemessen')) and not (x.get('berechnet') or x.get('reparatur') or x.get('ungeprueft')):
        return 'Partly backed'
    return 'Calculated'


# ---------------------------------------------------------------- recipes
def folder(key):
    return os.path.join(MINE, key)


def edits(key):
    f = os.path.join(folder(key), 'edits.json')
    if not os.path.exists(f):
        return []
    with open(f, encoding='utf-8') as h:
        return json.load(h)['edits']


def _store(key, l):
    with open(os.path.join(folder(key), 'edits.json'), 'w', encoding='utf-8') as h:
        json.dump(dict(motion=key, edits=l), h, ensure_ascii=False, indent=1)


def original_dir(key):
    p = os.path.join(folder(key), 'original')
    return p if os.path.isdir(p) else CLIPS


def _keep_original(key, x):
    p = os.path.join(folder(key), 'original')
    if os.path.isdir(p):
        return
    os.makedirs(p)
    for c in clips_of(x):
        shutil.copy(os.path.join(CLIPS, c + '.bin'), p)
    with open(os.path.join(p, 'entry.json'), 'w', encoding='utf-8') as f:
        json.dump(x, f, ensure_ascii=False)


def build(key, x, l):
    """original clips with the edits l applied; nothing is written"""
    C = {c: Clip(c, original_dir(key)) for c in clips_of(x)}
    for e in l:
        if e['op'] != 'muscles':
            apply(C, key, e)
    return C


def pack(names):
    """puts clips from app/a/clips into the packages that the app loads"""
    with open(os.path.join(PACKS, 'index.json')) as f:
        index = json.load(f)
    for p in {index[n][0] for n in names}:
        f = os.path.join(PACKS, p + '.bin')
        with open(f, 'rb') as h:
            old = h.read()
        out = bytearray()
        for k in sorted((k for k in index if index[k][0] == p), key=lambda k: index[k][1]):
            _, a, n = index[k]
            if k in names:
                with open(os.path.join(CLIPS, k + '.bin'), 'rb') as h:
                    b = h.read()
            else:
                b = old[a:a + n]
            index[k] = [p, len(out), len(b)]
            out += b + b'\0' * (-len(b) % 4)
        with open(f, 'wb') as h:
            h.write(out)
    with open(os.path.join(PACKS, 'index.json'), 'w') as f:
        json.dump(index, f)


def publish(key, x, l, d):
    """writes original + edits into the app; an edited motion is never shown as Verified"""
    C = build(key, x, l)
    for name, c in C.items():
        c.schreib(name)
    pack(set(C))
    with open(os.path.join(folder(key), 'original', 'entry.json'), encoding='utf-8') as f:
        base = json.load(f)
    x.clear()
    x.update(base)
    for e in l:
        if e['op'] == 'muscles':
            _muscles(x, key, e)
    if l:
        x['ungeprueft'] = True
        x['eigene_fassung'] = len(l)
    save_data(d)
    return C


def add(key, e):
    d = data()
    x = entry(d, key)
    l = edits(key) + [e]
    fresh = not os.path.isdir(folder(key))
    base = x
    if os.path.isdir(folder(key)):
        with open(os.path.join(folder(key), 'original', 'entry.json'), encoding='utf-8') as f:
            base = json.load(f)
    if e['op'] == 'muscles':
        _muscles(json.loads(json.dumps(base)), key, e)       # tries it, raises before anything is written
    else:
        build(key, base, l)
    _keep_original(key, base if not fresh else x)
    _store(key, l)
    return publish(key, x, l, d)


def undo(key, everything=False, number=None):
    l = edits(key)
    if not l:
        raise StudioError(f'"{key}" has no edits of yours.')
    d = data()
    x = entry(d, key)
    k = len(l) if number is None else int(number)
    if not 1 <= k <= len(l):
        raise StudioError(f'"{key}" has the edits 1 to {len(l)}.')
    gone = l if everything else [l[k - 1]]
    l = [] if everything else l[:k - 1] + l[k:]
    if l:
        _store(key, l)
        publish(key, x, l, d)
        return gone, l
    o = os.path.join(folder(key), 'original')            # back to the bytes of the original
    names = clips_of(x)
    for c in names:
        shutil.copy(os.path.join(o, c + '.bin'), CLIPS)
    pack(set(names))
    with open(os.path.join(o, 'entry.json'), encoding='utf-8') as f:
        base = json.load(f)
    x.clear()
    x.update(base)
    save_data(d)
    shutil.rmtree(folder(key))
    return gone, l


# ---------------------------------------------------------------- the edits themselves
def _ease(v):
    v = np.clip(v, 0, 1)
    return v * v * (3 - 2 * v)


def window(c, e):
    """share 0..1 for every frame: full from start to end, soft before and after"""
    end = (c.n - 1) / FPS
    a = 0. if e.get('start') is None else float(e['start'])
    b = end if e.get('end') is None else float(e['end'])
    if not -.001 <= a <= b <= end + .02:
        raise StudioError(f'start and end must lie between 0 and {end:.2f} s, with start before end.')
    r = max(float(e.get('blend') or .15), 1 / FPS)
    w = np.ones(c.n)
    if a > 0:
        w *= _ease((c.t - a + r) / r)
    if b < end:
        w *= _ease((b + r - c.t) / r)
    return w


def angle(c, joint, W=None):
    """bend of a knee or elbow in degrees, 0 = straight"""
    side, what = joint.split('_')
    s = SIDES[side]
    W = c.W() if W is None else W
    p = ('UpLeg', 'Leg', 'Foot') if what == 'knee' else ('Arm', 'ForeArm', 'Hand')
    a, b, d = (W[:, I[s + q]] for q in p)
    u, v = b - a, d - b
    return np.degrees(np.arccos(np.clip((u * v).sum(1) / np.linalg.norm(u, axis=1) / np.linalg.norm(v, axis=1), -1, 1)))


def _length(bend, joint):
    a, b = (LG('LeftUpLeg', 'LeftLeg'), LG('LeftLeg', 'LeftFoot')) if joint.endswith('knee') else (LG('LeftArm', 'LeftForeArm'), LG('LeftForeArm', 'LeftHand'))
    return np.sqrt(a * a + b * b + 2 * a * b * np.cos(np.radians(bend)))


def palm(c, s, W):
    return W[:, I[s + 'Hand']] + c.D[s + 'Hand'].apply([.08 if s == 'Left' else -.08, 0, .02])


def grips(c, W=None):
    """what lies in which hand, and when: [(thing, side, share 0..1 for every frame)].
    A thing is held while the palm keeps its place on it and both move; things that stand (bench, bar, machine) are not held."""
    W = c.W() if W is None else W
    from scipy.spatial.transform import Rotation as Ro
    out = []
    for i, (d, p, q) in enumerate(c.ob):
        p = np.asarray(p, float)
        if len(p) != c.n or np.ptp(p, 0).max() < .02:
            continue
        for s in ('Left', 'Right'):
            h = palm(c, s, W)
            rel = Ro.from_quat(q).inv().apply(h - p)
            still = np.linalg.norm(np.gradient(rel, 1 / FPS, axis=0), axis=1) < .12
            near = np.linalg.norm(rel, axis=1) < 1.1
            goes = gaussian_filter1d((np.linalg.norm(np.gradient(h, 1 / FPS, axis=0), axis=1) > .05) * 1., 12, mode='nearest') > .02
            m = still & near & goes
            if m.sum() < 8:
                continue
            m &= np.linalg.norm(rel - np.median(rel[m], 0), axis=1) < .035
            m = gaussian_filter1d((gaussian_filter1d(m * 1., 3, mode='nearest') > .5) * 1., 1.2, mode='nearest')
            if m.mean() > .1:
                out.append((i, s, m))
    return out


def carry(c, sides=('Left', 'Right'), alone=False):
    """remembers how things lie in the hands; the function given back puts them there again after a change.
    alone: only things that no other hand holds"""
    from scipy.spatial.transform import Rotation as Ro, Slerp
    W = c.W()
    G = grips(c, W)
    keep = []
    for i, s, m in G:
        if s not in sides or (alone and any(j == i and t != s for j, t, _ in G)) or any(k[0] == i for k in keep):
            continue
        q0, h0 = c.D[s + 'Hand'], W[:, I[s + 'Hand']]
        keep.append((i, s, m, q0.inv().apply(np.asarray(c.ob[i][1], float) - h0), q0.inv() * Ro.from_quat(c.ob[i][2])))

    def back():
        W2 = c.W()
        for i, s, m, p, q in keep:
            h, r = W2[:, I[s + 'Hand']], c.D[s + 'Hand']
            old_p, old_q = np.asarray(c.ob[i][1], float), Ro.from_quat(c.ob[i][2])
            c.ob[i][1] = old_p + (h + r.apply(p) - old_p) * m[:, None]
            c.ob[i][2] = (old_q * Ro.from_rotvec((old_q.inv() * (r * q)).as_rotvec() * m[:, None])).as_quat()
    return back


def _set_bend(c, joint, goal, w, keep):
    side, what = joint.split('_')
    s = SIDES[side]
    now = angle(c, joint)
    goal = now + (np.clip(goal, 0, 150) - now) * w
    m = (np.abs(goal - now) > .05) * 1.
    if what == 'elbow':
        W = c.W()
        S, H = W[:, I[s + 'Arm']], W[:, I[s + 'Hand']]
        v = loesen.norm(H - S)
        if keep == 'hand':                               # the hand supports the body: the trunk moves along the arm
            c.schieb(-v * (_length(goal, joint) - np.linalg.norm(H - S, axis=1))[:, None], haende=(1, 1), fuesse=(1, 1))
            return
        back = carry(c, (s,), alone=True)
        c.hand(s, S + v * _length(goal, joint)[:, None], m)
        back()
        return
    W = c.W()
    U, A = W[:, I[s + 'UpLeg']], W[:, I[s + 'Foot']]
    v = loesen.norm(A - U)
    more = _length(goal, joint) - np.linalg.norm(A - U, axis=1)
    if keep == 'foot':                                   # the foot stands: the hips move along the leg
        c.schieb(-v * more[:, None], haende=(0, 0), fuesse=(1, 1))
    else:
        c.fuss(s, A + v * more[:, None], m)


def _calm_curve(k, low, step, loop):
    """the curve k, never under low and never faster than step per frame, as near to the old one as possible"""
    n = len(k)
    a = np.maximum(k, low)
    hi, lo = np.full(n, -1e9), np.full(n, 1e9)
    for j in range(-40, 41):
        q = np.roll(a, j) if loop else a[np.clip(np.arange(n) - j, 0, n - 1)]
        hi, lo = np.maximum(hi, q - step * abs(j)), np.minimum(lo, q + step * abs(j))
    return np.maximum((hi + lo) / 2, low)


def apply(C, key, e):
    """one edit on the clips C {name: Clip}"""
    op = e['op']
    names = list(C)
    if op == 'tempo':                                    # both players stay together
        f = float(e['factor'])
        for c in C.values():
            w = window(c, e)
            c.zeit(lambda t, w=w, c=c: 1 + (f - 1) * float(np.interp(t * FPS, np.arange(len(w)), w)))
        return
    if op == 'separate':
        if len(C) < 2:
            raise StudioError('Only scenes with two players can be separated.')
        loesen.trennen(C[names[0]], C[names[1]], tief=float(e['depth_cm']) / 100, runden=10)
        return
    who = e.get('player', 1)
    if who > len(names) or who < 1:
        raise StudioError(f'"{key}" has {len(names)} player(s).')
    c = C[names[who - 1]]
    loop = bool(c.h.get('kreis'))
    if op == 'bend':
        joint = e['joint']
        T = sorted((float(a), float(b)) for a, b in e['angles'])
        if len(T) == 1:
            goal, a, b = np.full(c.n, T[0][1]), T[0][0], T[0][0]
        else:
            from scipy.interpolate import PchipInterpolator
            x, y = zip(*T)
            goal, a, b = PchipInterpolator(x, y)(np.clip(c.t, x[0], x[-1])), x[0], x[-1]
        _set_bend(c, joint, goal, window(c, dict(e, start=a, end=b)), e.get('keep', 'hip'))
    elif op == 'calm':
        joint = e['joint']
        k = angle(c, joint)
        goal = gaussian_filter1d(_calm_curve(k, float(e['min_angle']), float(e['max_step']), loop), .7, mode='wrap' if loop else 'nearest')
        _set_bend(c, joint, goal, window(c, e), e.get('keep', 'hip'))
    elif op == 'move':
        w = window(c, e)
        de = np.outer(w, np.array([e.get('left_cm') or 0, e.get('up_cm') or 0, e.get('forward_cm') or 0], float) / 100)
        p = e['part']
        if p == 'hips':
            back = None if e.get('keep_hands') else carry(c)
            c.schieb(de, haende=(1, 1) if e.get('keep_hands') else (0, 0), fuesse=(1, 1) if e.get('keep_feet', True) else (0, 0))
            if back:
                back()
        else:
            sides = ['Left', 'Right'] if p in ('both_hands', 'both_feet') else [SIDES[p.split('_')[0]]]
            foot = 'foot' in p or 'feet' in p
            back = None if foot else carry(c, sides, alone=len(sides) == 1)
            for s in sides:
                W = c.W()
                if foot:
                    c.fuss(s, W[:, I[s + 'Foot']] + de)
                else:
                    c.hand(s, W[:, I[s + 'Hand']] + de)
            if back:
                back()
    elif op == 'turn':
        w = window(c, e)
        ax = {'forward': [1., 0, 0], 'left': [0, 0, -1.], 'twist_left': [0, 1., 0]}[e['direction']]
        from scipy.spatial.transform import Rotation as Ro
        A = c.D['Hips'].apply(ax)
        g = np.radians(float(e['degrees'])) * w
        hands = [s for s in ('Left', 'Right') if e['part'] == 'trunk' or s + 'Hand' in PARTS[e['part']]]
        back = carry(c, hands, alone=len(hands) == 1) if hands else (lambda: None)
        if e['part'] == 'trunk':                         # spread over the spine, arms and head go along
            for names_, share in ((['Spine'], .33), (['Spine1'], .66), (['Spine2', 'Neck', 'Head'] + UPPER, 1.)):
                q = Ro.from_rotvec(A * (g * share)[:, None])
                for n in names_:
                    c.D[n] = q * c.D[n]
        else:
            q = Ro.from_rotvec(A * g[:, None])
            for n in PARTS[e['part']]:
                c.D[n] = q * c.D[n]
        back()
    elif op == 'smooth':
        what = {'left_hand': 'LeftHand', 'right_hand': 'RightHand', 'left_foot': 'LeftFoot', 'right_foot': 'RightFoot', 'whole_body': 'alles'}[e['part']]
        a, b = float(e['start']), float(e['end'])
        if not 0 <= a <= b <= (c.n - 1) / FPS + .02:
            raise StudioError(f'start and end must lie between 0 and {(c.n - 1) / FPS:.2f} s, with start before end.')
        sig, back = float(e.get('strength') or 2.5), carry(c)
        c.glatt(what, (a + b) / 2, sig=sig, breit=max((b - a) / 2, .02), rand=.08)
        if 'Foot' in what:                               # the turn of foot and toes as well
            w = window(c, dict(start=a, end=b, blend=.08))
            for n in (what, what.replace('Foot', 'ToeBase')):
                c.D[n] = loesen.misch_(c.D[n], loesen.weich(c.D[n], sig), w)
        back()
    elif op == 'plant':
        s = SIDES[e['foot'].split('_')[0]]
        w = window(c, e)
        W = c.W()
        walk = np.array(c.h['kreis'], float) if loop and isinstance(c.h['kreis'], list) else np.zeros(3)
        drift = np.outer(c.t, walk)
        z = W[:, I[s + 'Foot']] + drift
        m = w > .98
        goal = z.copy()
        goal[:, [0, 2]] = np.median(z[m], 0)[[0, 2]]
        c.fuss(s, W[:, I[s + 'Foot']] + (goal - z) * w[:, None])
    elif op == 'off_floor':
        c.boden(tief=float(e.get('depth_cm') or 1) / 100)
    else:
        raise StudioError(f'Unknown edit "{op}".')


# ---------------------------------------------------------------- muscles
def phases(x, player=1):
    if x.get('rollen'):
        return x['rollen'][player - 1]['phasen']
    return x['phasen']


def _muscles(x, key, e):
    P = phases(x, e.get('player', 1))
    if e['phase'] not in P:
        raise StudioError(f'"{key}" has the phases: {", ".join(P)}')
    v = P[e['phase']]['werte']
    for m, w in e['values'].items():
        if m not in v:
            raise StudioError(f'There is no muscle "{m}". Muscles: {", ".join(v)}')
        v[m] = [int(round(float(q))) for q in w]
        for l in ('gemessen', 'teilweise'):              # an own value is an estimate, never a measured one
            if f'{m}:{e["phase"]}' in (x.get(l) or []):
                x[l].remove(f'{m}:{e["phase"]}')
