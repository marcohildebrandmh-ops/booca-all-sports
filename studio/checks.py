"""Automatic checks: the faults that our examiner found again and again in 1,200 motions.
They find a lot, but not everything: always look at pictures as well."""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree

from motion import FPS, I, SIDES, angle, grips, loesen, palm

ANGLES = ['left_knee', 'right_knee', 'left_elbow', 'right_elbow']
FLYING = ('ball', 'scheibe', 'puck', 'pfeil', 'disk', 'speer', 'kugel', 'shuttle', 'takraw', 'sliotar')
# share of the body mass and place of its centre between two joints (de Leva 1996)
MASS = [('Hips', 'Spine2', .4346, .45), ('Head', None, .0694, 0)] + [(s + a, s + b, m, f) for s in ('Left', 'Right') for a, b, m, f in (('Arm', 'ForeArm', .0271, .577), ('ForeArm', 'Hand', .0162, .457), ('Hand', 'HandMiddle1', .0061, .79), ('UpLeg', 'Leg', .1416, .41), ('Leg', 'Foot', .0433, .44), ('Foot', 'ToeBase', .0137, .44))]


def centre(c, W):
    g = m_ = 0
    for a, b, m, f in MASS:
        p = W[:, I[a]]
        g = g + (p if b is None else p + (W[:, I[b]] - p) * f) * m
        m_ += m
    return g / m_


def _peaks(v, limit, gap=9):
    """places where v is over limit, one for each group"""
    out = []
    for i in np.where(v > limit)[0]:
        if out and i - out[-1] < gap:
            if v[i] > v[out[-1]]:
                out[-1] = i
        else:
            out.append(i)
    return [int(i) for i in out]


def _runs(m):
    i = np.flatnonzero(np.diff(np.r_[0, m.astype(int), 0]))
    return list(zip(i[::2], i[1::2]))


def on_ground(c):
    """is the floor at height 0 the ground of this scene?"""
    other = ('gelaende', 'welle', 'stufen', 'rampe', 'wasser', 'kasten', 'bank', 'trampolin', 'rad', 'pferd', 'wand', 'brett', 'steg', 'schlitten', 'stuhl', 'boot')
    flat = ('matte', '_boden', 'eisfeld', 'eislinie', 'kreis', 'feld')
    if c.h.get('ohneboden') and not any(f in d['art'] for d, _, _ in c.ob for f in flat):   # the scene brings its own ground: slope, water, snow
        return False
    return not c.h.get('wasser') and not any(o in d['art'] for d, _, _ in c.ob for o in other)


def one(c, alone=True):
    """findings of one player: (kind, second, size, text)"""
    out = []
    W = c.W()
    loop = bool(c.h.get('kreis'))
    for j in ANGLES:
        k = angle(c, j, W)
        d = np.abs(np.diff(k))
        name = j.replace('_', ' ')
        for i in _peaks(d, 14 if 'knee' in j else 20):
            out.append((f'{j} snaps', i / FPS, d[i], f'{name} changes {d[i]:.0f} degrees in one frame ({k[i]:.0f} to {k[i + 1]:.0f})'))
        for a, b in _runs(k < 5):
            if b - a > 3:
                out.append((f'{j} locked', a / FPS, 5 - k[a:b].min(), f'{name} fully locked ({k[a:b].min():.0f} degrees) until {b / FPS:.2f} s'))
    for p in ('LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase', 'Head'):
        v = np.diff(W[:, I[p]] - W[:, 0], axis=0) * FPS
        a = np.linalg.norm(np.diff(v, axis=0), axis=1)
        for i in _peaks(a, 6 if 'Hand' in p else 5):
            out.append((f'{p} jerks', (i + 1) / FPS, a[i], f'{p} changes its speed by {a[i]:.1f} m/s in one frame'))
    if on_ground(c):
        walk = np.array(c.h['kreis'], float) if loop and isinstance(c.h['kreis'], list) else np.zeros(3)
        for s in ('Left', 'Right'):
            p = W[:, I[s + 'ToeBase']]
            v = np.gradient(p, 1 / FPS, axis=0) + walk
            stands = (p[:, 1] < .06) & (np.linalg.norm(gaussian_filter1d(v, 2, axis=0, mode='nearest'), axis=1) < .5)
            for a, b in _runs(stands):
                if b - a > 9:
                    q = p[a:b, [0, 2]] + np.outer(np.arange(b - a) / FPS, walk[[0, 2]])
                    g = np.linalg.norm(q - np.median(q, 0), axis=1).max() * 200
                    if g > 6:
                        out.append((f'{s} foot slides', a / FPS, g, f'{s.lower()} foot slides about {g:.0f} cm while it stands ({a / FPS:.2f} to {b / FPS:.2f} s)'))
        ids = np.arange(0, len(loesen.P), 7)
        y = c.haut(ids, normal=False)[0][:, :, 1].min(1)
        for i in _peaks(-y, .025, 20):
            out.append(('in the floor', i / FPS, -y[i] * 100, f'body {-y[i] * 100:.1f} cm in the floor'))
        com = centre(c, W)
        low = np.minimum.reduce([W[:, I[j], 1] - h for j, h in (('LeftToeBase', .03), ('RightToeBase', .03), ('LeftFoot', .10), ('RightFoot', .10), ('LeftHand', .06), ('RightHand', .06), ('Hips', .13))])
        for a, b in _runs(low > .03):
            if b - a > 13:
                t = np.arange(a + 2, b - 2) / FPS
                g = -2 * np.polyfit(t, com[a + 2:b - 2, 1], 2)[0]
                held = any(x in d['art'] for d, _, _ in c.ob for x in ('stange', 'seil', 'reck', 'barren', 'ring', 'kite', 'drachen'))
                if alone and not 7.5 < g < 12.5 and not held:
                    out.append(('no free fall', a / FPS, abs(g - 9.8), f'in the air from {a / FPS:.2f} to {b / FPS:.2f} s, but the body falls with {g:.1f} instead of 9.8 m/s2'))
    if loop:
        d = max(np.degrees((c.D[j][0].inv() * c.D[j][c.n - 1]).magnitude()) for j in ('Hips', 'Spine2', 'LeftLeg', 'RightLeg', 'LeftForeArm', 'RightForeArm'))
        n = max(np.degrees((c.D[j][:-1].inv() * c.D[j][1:]).magnitude()).max() for j in ('Hips', 'Spine2', 'LeftLeg', 'RightLeg', 'LeftForeArm', 'RightForeArm'))
        if d > 1.5 * n + 2:
            out.append(('loop jumps', c.n / FPS, d, f'the loop does not close: {d:.0f} degrees between the last and the first picture'))
    return out


def things(C):
    """balls, discs, pucks: do they get faster by themselves, do they jump at the release?"""
    out = []
    c = C[0]
    for d, p, _ in c.ob:
        p = np.asarray(p, float)
        if not any(w in d['art'].lower() for w in FLYING) or len(p) < c.n:
            continue
        v = np.linalg.norm(np.diff(p, axis=0), axis=1) * FPS
        for i in _peaks(np.diff(v), 2.5):
            t = i + 1
            near = min(np.linalg.norm(x.haut(np.arange(0, len(loesen.P), 5), np.array([min(t, x.n - 1)]), False)[0][0] - p[t], axis=1).min() for x in C)
            hand = max(np.linalg.norm(np.diff(palm(x, s, x.W()), axis=0), axis=1)[min(t - 1, x.n - 2)] * FPS for x in C for s in SIDES.values())
            if near > .45 and len(c.ob) == 1:
                out.append(('ball speeds up alone', t / FPS, v[t] - v[t - 1], f'{d["art"]}: {v[t - 1]:.1f} to {v[t]:.1f} m/s, but nobody touches it ({near * 100:.0f} cm away)'))
            elif near < .2 and v[t] > 5 and v[t] > 1.5 * max(hand, 1) and p[t][1] > .5 and len(c.ob) == 1:
                out.append(('ball leaves too fast', t / FPS, v[t] / max(hand, 1), f'{d["art"]} leaves with {v[t]:.1f} m/s, the hand has only {hand:.1f}'))
    return out


def two(A, B):
    out = []
    ia, ib = np.arange(0, len(loesen.P), 9), np.arange(0, len(loesen.P), 4)
    n = min(A.n, B.n)
    fr = np.arange(0, n, 3)
    p = A.haut(ia, fr, False)[0]
    q, m = B.haut(ib, fr)
    deep = np.zeros(len(fr))
    for k in range(len(fr)):
        d, j = cKDTree(q[k]).query(p[k], distance_upper_bound=.12)
        ok = np.isfinite(d)
        if ok.any():
            s = ((p[k][ok] - q[k][j[ok]]) * m[k][j[ok]]).sum(1)
            deep[k] = max(0, -s.min())
    for i in _peaks(deep, .045, 5):
        out.append(('bodies overlap', fr[i] / FPS, deep[i] * 100, f'the two bodies lie {deep[i] * 100:.1f} cm inside each other'))
    return out


def run(C):
    """all checks on the clips of one motion: list of dicts, worst first"""
    l = list(C.values())
    F = [dict(player=i + 1, kind=k, second=round(float(t), 2), size=round(float(s), 1), text=x) for i, c in enumerate(l) for k, t, s, x in one(c, len(l) == 1)]
    F += [dict(player=1, kind=k, second=round(float(t), 2), size=round(float(s), 1), text=x) for k, t, s, x in things(l)]
    if len(l) > 1:
        F += [dict(player=1, kind=k, second=round(float(t), 2), size=round(float(s), 1), text=x) for k, t, s, x in two(*l[:2])]
    return F


def compare(old, new):
    """what is new or worse, what is gone"""
    same = lambda a, b: a['kind'] == b['kind'] and a['player'] == b['player'] and abs(a['second'] - b['second']) < .12
    worse = [f for f in new if not any(same(f, g) and f['size'] <= g['size'] * 1.12 + .3 for g in old)]
    gone = [g for g in old if not any(same(f, g) for f in new)]
    return worse, gone


def held(C0, C1):
    """things that lay in a hand before the edit and slip out of it afterwards"""
    out = []
    from scipy.spatial.transform import Rotation as Ro
    for k, (a, b) in enumerate(zip(C0.values(), C1.values())):
        if a.n != b.n:
            continue
        for i, s, m in grips(a):
            rel = [Ro.from_quat(c.ob[i][2]).inv().apply(palm(c, s, c.W()) - np.asarray(c.ob[i][1], float)) for c in (a, b)]
            d = np.linalg.norm(rel[1] - rel[0], axis=1) * (m > .9)
            if d.max() > .025:
                t = int(d.argmax())
                out.append(dict(player=k + 1, kind='slips out of the hand', second=round(t / FPS, 2), size=round(d.max() * 100, 1), text=f'{a.ob[i][0]["art"]} slips {d.max() * 100:.0f} cm out of the {s.lower()} hand'))
    return out
