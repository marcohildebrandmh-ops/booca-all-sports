"""AllSports MCP: a server to look at, measure, refine and check the motions of Booca All Sports.

It runs on your own computer, needs no key and sends nothing anywhere. The thinking is done by your own AI
(best with Claude), which calls these tools. Start: python3 studio/server.py   (see studio/README.md)"""
import base64
import contextlib
import functools
import io
import json
import os
import subprocess
import sys
import tempfile
import threading

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.argv = sys.argv[:1]                                  # the motion kit must not read our arguments
try:                                                     # SDK 2 and SDK 1 have different names for the same thing
    from mcp.server.mcpserver import Image, MCPServer as Server
except ImportError:
    from mcp.server.fastmcp import FastMCP as Server, Image
with contextlib.redirect_stdout(sys.stderr):
    import checks
    import motion as M
from typing import Literal, Optional

LOCK = threading.RLock()
# the titles of the app are German; the most common English words are understood too
EN = dict(squat='beuge', squats='beuge', lunge='ausfallschritt', deadlift='kreuzheben', bench='bank', press='drück', pushup='liegestütz', pullup='klimmzug', row='ruder', curl='curl', plank='stütz', bridge='brücke', serve='aufschlag', shot='schuss', shoot='schuss', kick='tritt', punch='stoß', throw='wurf', jump='sprung', header='kopfball', save='torwart', goalkeeper='torwart', tackle='grätsche', run='lauf', running='lauf', sprint='sprint', turn='dreh', landing='landung', dive='kopfsprung', swim='schwimm', swimming='schwimm', soccer='fußball', climbing='klettern', wrestling='ringen', fencing='fechten', rowing='rudern', cycling='rad', skiing='ski', riding='reiten', stretch='dehn', stretching='dehn', hip='hüft', knee='knie', shoulder='schulter', back='rücken', flags='flaggen')
Joint = Literal['left_knee', 'right_knee', 'left_elbow', 'right_elbow']
app = Server('allsports', instructions='''Tools for the motions of Booca All Sports (a 3D muscle man doing sports). Work like this:
1 find the motion (list_motions), read it (describe_motion), look at it (picture) and measure it (measure) before you change anything
2 change one thing at a time with small edits; every edit answers with what the automatic checks find new or worse
3 look at pictures again, from two sides; undo what did not help
4 never invent facts: angles, speeds and muscle values need a source or are called an estimate
The skill "refine-motion" in this repository explains the way of working in full. Times are seconds, left/right are the athlete's own.''')


def tool(f):
    """one call at a time; the motion kit talks a lot, and stdout belongs to the protocol"""
    @functools.wraps(f)
    def g(*a, **k):
        with LOCK, contextlib.redirect_stdout(io.StringIO()):
            try:
                return f(*a, **k)
            except M.StudioError as e:
                return f'Not done: {e}'
    return app.tool()(g)


def _lines(F):
    return '\n'.join(f'- {f["second"]:.2f} s' + (f', player {f["player"]}' if f['player'] > 1 else '') + f': {f["text"]}' for f in sorted(F, key=lambda f: f['second'])) or '- nothing'


def _change(key, e, why):
    if not why or len(why.strip()) < 8:
        raise M.StudioError('Please say in "why" what this edit is for (and the source, if there is one).')
    x = M.entry(M.data(), key)
    C0 = M.build(key, x, M.edits(key))
    C = M.add(key, dict(e, why=why.strip()))
    worse, gone = checks.compare(checks.run(C0), checks.run(C))
    worse += checks.held(C0, C)
    t = f'Done, edit {len(M.edits(key))} on "{key}". '
    j = e.get('joint')
    if j:
        c = list(C.values())[e.get('player', 1) - 1]
        k = M.angle(c, j)
        t += f'{j}: {k.min():.0f} to {k.max():.0f} degrees over the whole motion. '
    t += '\n\nNew or worse in the automatic checks:\n' + _lines(worse)
    if gone:
        t += '\n\nNo longer found:\n' + _lines(gone)
    return t + '\n\nNow look at it with picture(). undo() takes the edit back.'


# ---------------------------------------------------------------- looking
@tool
def list_motions(search: str = '', sport: str = '', only_edited: bool = False) -> str:
    """Finds motions. Without arguments: all sports with their number of motions. search looks in key, sport, title and group (the app is in German, e.g. "Kniebeuge", "Torschuss")."""
    d = [x for x in M.data() if x.get('phasen')]
    mine = set(os.listdir(M.MINE)) if os.path.isdir(M.MINE) else set()
    if not search and not sport and not only_edited:
        n = {}
        for x in d:
            n[x['sport']] = n.get(x['sport'], 0) + 1
        return f'{len(d)} motions in {len(n)} sports:\n' + ', '.join(f'{k} {v}' for k, v in n.items())
    q = [EN.get(w, w) for w in search.lower().replace('push-up', 'pushup').replace('pull-up', 'pullup').split()]
    r = [x for x in d if (not sport or sport.lower() in x['sport'].lower()) and all(w in f"{x['key']} {x['sport']} {x['bewegung']} {x.get('gruppe') or ''} {x.get('text') or ''}".lower() for w in q) and (not only_edited or x['key'] in mine)]
    if not r and len(q) > 1:                             # no motion has all words: those with most of them
        n = lambda x: sum(w in f"{x['key']} {x['sport']} {x['bewegung']} {x.get('gruppe') or ''}".lower() for w in q)
        r = sorted((x for x in d if n(x)), key=lambda x: -n(x))[:20]
    return '\n'.join(f"{x['key']}: {x['sport']}, {x['bewegung']}" + (' (two players)' if x.get('rollen') else '') + (' [Verified]' if M.verified(x) else '') + (' [your edits]' if x['key'] in mine else '') for x in r[:80]) + (f'\n... and {len(r) - 80} more' if len(r) > 80 else '') or 'Nothing found.'


@tool
def describe_motion(key: str) -> str:
    """Everything the app says about one motion: phases with times and texts, leading muscles, what is measured, sources, equipment, your edits."""
    x = M.entry(M.data(), key)
    C = M.build(key, x, M.edits(key))
    t = [f"{x['key']}: {x['sport']}, {x['bewegung']}", x.get('text') or '', 'Status: ' + ('Verified (muscles measured in studies of exactly this motion, motion checked)' if M.verified(x) else 'Partly backed (studies of single muscles, of the mean, or of related motions)' if M.level(x) == 'Partly backed' else 'Calculated (body model and anatomy, no fitting study)')]
    for i, (name, c) in enumerate(C.items()):
        P = M.phases(x, i + 1)
        who = f" (player {i + 1}: {x['rollen'][i]['name']})" if x.get('rollen') else ''
        t.append(f"\nPhases{who}, {c.n / M.FPS:.2f} s" + (', endless loop' if c.h.get('kreis') else '') + ':')
        for p, a, b in c.h['phasen']:
            if p in P:
                w = P[p]['werte']
                top = sorted(w, key=lambda m: -max(w[m]))[:6]
                t.append(f"- {p} {a:.2f}-{b:.2f} s: {P[p].get('text', '')} | muscles right/left in % of maximum: " + ', '.join(f'{m} {w[m][0]}/{w[m][1]}' for m in top))
        if c.ob:
            t.append('Equipment: ' + ', '.join(dict.fromkeys(d['art'] for d, _, _ in c.ob)))
    t.append('\nDirectly measured (muscle:phase): ' + (', '.join(x.get('gemessen') or []) or 'nothing'))
    t.append('Partly supported by studies: ' + (', '.join(x.get('teilweise') or []) or 'nothing') + '. Everything else is estimated or calculated.')
    if x.get('notiz'):
        t.append('Note: ' + x['notiz'])
    q = x.get('quellen') or []
    t.append(f'\nSources ({len(q)}):\n' + '\n'.join(f"- {s.get('titel') if isinstance(s, dict) else s} {s.get('url', '') if isinstance(s, dict) else ''}" for s in q[:12]))
    l = M.edits(key)
    if l:
        t.append('\nYour edits:\n' + '\n'.join(f"{i + 1}. {json.dumps({a: b for a, b in e.items() if a != 'why'}, ensure_ascii=False)} because: {e['why']}" for i, e in enumerate(l)))
    return '\n'.join(s for s in t if s)


@tool
def picture(key: str, times: list[float], view: Literal['side', 'front', 'back', 'other_side', 'app'] = 'app', look: Literal['muscles', 'skin', 'skeleton'] = 'muscles', distance: Optional[float] = None, turn: Optional[float] = None) -> object:
    """Pictures of the motion at up to 9 times (seconds; one frame is 1/60 s), taken from the app itself. view "app" is the camera of the app; turn (degrees) and distance (metres) set it freely."""
    x = M.entry(M.data(), key)
    C = M.build(key, x, M.edits(key))
    end = min(c.n for c in C.values()) / M.FPS
    times = [min(max(float(t), 0), end - .02) for t in times[:9]] or [0.]
    import numpy as np
    f = next(iter(C.values())).D['Hips'].apply([0, 0, 1.])
    az = {'app': (x.get('cam') or [-60])[0]}.get(view)
    if turn is not None:
        az = turn
    shots = []
    for t in times:
        a = az
        if a is None:
            v = f[min(int(t * M.FPS), len(f) - 1)]
            a = float(np.degrees(np.arctan2(v[0], v[2]))) + {'front': 0, 'back': 180, 'side': 90, 'other_side': -90}[view]
        shots.append(dict(t=t, az=a, el=(x.get('cam') or [0, 8])[1], d=distance or (x.get('cam') or [0, 0, 5])[2], view={'muscles': 'muskel', 'skin': 'haut', 'skeleton': 'skelett'}[look]))
    out = tempfile.mktemp('.png')
    env = dict(os.environ)
    try:
        env.setdefault('NODE_PATH', subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True, timeout=20).stdout.strip())
        r = subprocess.run(['node', os.path.join(HERE, 'picture.cjs'), out, os.path.join(M.ROOT, 'app'), key, '640', json.dumps(shots)], capture_output=True, text=True, timeout=240, env=env)
    except FileNotFoundError:
        raise M.StudioError('Pictures need Node.js (nodejs.org) and, once: npm install -g playwright && npx playwright install chromium')
    if r.returncode in (3, 4):
        raise M.StudioError('Pictures need the browser kit once: npm install -g playwright && npx playwright install chromium. ' + r.stderr[-300:])
    if r.returncode or not os.path.exists(out):
        raise M.StudioError('The picture failed: ' + r.stderr[-500:])
    with open(out, 'rb') as h:
        b = h.read()
    os.remove(out)
    return Image(data=b, format='png')


@tool
def measure(key: str, times: Optional[list[float]] = None, player: int = 1) -> str:
    """Joint angles, heights (hips, knees, hands, feet, centre of mass) and speeds at given times (default: borders and middles of the phases). Knee and elbow: 0 = straight. Use it to compare the motion with numbers from studies."""
    import numpy as np
    x = M.entry(M.data(), key)
    C = list(M.build(key, x, M.edits(key)).values())
    if not 1 <= player <= len(C):
        raise M.StudioError(f'"{key}" has {len(C)} player(s).')
    c = C[player - 1]
    W = c.W()
    P = lambda j: W[:, M.I[j]]
    T = times or sorted({round(min(t, (c.n - 1) / M.FPS), 2) for _, a, b in c.h['phasen'] for t in (a, (a + b) / 2, b)})
    ax = M.loesen.norm(P('Neck') - (P('LeftUpLeg') + P('RightUpLeg')) / 2)
    f = c.D['Hips'].apply([0, 0, 1.]) * [1, 0, 1]
    f = M.loesen.norm(f)
    deg = lambda a: np.degrees(np.arccos(np.clip(a, -1, 1)))
    cols = {'knee L': M.angle(c, 'left_knee', W), 'knee R': M.angle(c, 'right_knee', W), 'elbow L': M.angle(c, 'left_elbow', W), 'elbow R': M.angle(c, 'right_elbow', W)}
    for s, n in (('L', 'Left'), ('R', 'Right')):
        cols['hip ' + s] = deg((M.loesen.norm(P(n + 'Leg') - P(n + 'UpLeg')) * -ax).sum(1))
        cols['upper arm ' + s] = deg((M.loesen.norm(P(n + 'ForeArm') - P(n + 'Arm')) * -ax).sum(1))
    lean = deg(ax[:, 1])                                 # 0 upright, 90 lying
    cols['trunk lean (- = backwards)'] = np.where((ax * f).sum(1) < -.02, -lean, lean)
    com = checks.centre(c, W)
    v = lambda p: np.linalg.norm(np.gradient(p, 1 / M.FPS, axis=0), axis=1)
    sp = {'hand L': v(M.palm(c, 'Left', W)), 'hand R': v(M.palm(c, 'Right', W)), 'foot L': v(P('LeftFoot')), 'foot R': v(P('RightFoot')), 'body': v(com)}
    t = ['degrees; ' + ' | '.join(['time'] + list(cols) + ['centre of mass cm'])]
    for s in T:
        i = min(int(round(s * M.FPS)), c.n - 1)
        t.append(' | '.join([f'{s:.2f}'] + [f'{k[i]:.0f}' for k in cols.values()] + [f'{com[i, 1] * 100:.0f}']))
    hi = {'hips': (P('LeftUpLeg') + P('RightUpLeg'))[:, 1] / 2, 'knee L': P('LeftLeg')[:, 1], 'knee R': P('RightLeg')[:, 1], 'hand L': P('LeftHand')[:, 1], 'hand R': P('RightHand')[:, 1], 'ankle L': P('LeftFoot')[:, 1], 'ankle R': P('RightFoot')[:, 1]}
    t.append('\nheight of the joints in cm (squat below parallel: hips lower than knees); ' + ' | '.join(['time'] + list(hi)))
    for s in T:
        i = min(int(round(s * M.FPS)), c.n - 1)
        t.append(' | '.join([f'{s:.2f}'] + [f'{k[i] * 100:.0f}' for k in hi.values()]))
    t.append('\nm/s; ' + ' | '.join(['time'] + list(sp)))
    for s in T:
        i = min(int(round(s * M.FPS)), c.n - 1)
        t.append(' | '.join([f'{s:.2f}'] + [f'{k[i]:.1f}' for k in sp.values()]))
    t.append('fastest: ' + ', '.join(f'{k} {q.max():.1f} at {q.argmax() / M.FPS:.2f} s' for k, q in sp.items()))
    for d, p, _ in c.ob:
        q = v(np.asarray(p, float))
        if q.max() > .3:
            t.append(f"{d['art']}: fastest {q.max():.1f} m/s at {q.argmax() / M.FPS:.2f} s; at the times above " + ', '.join(f'{q[min(int(round(s * M.FPS)), c.n - 1)]:.1f}' for s in T))
    if c.h.get('kreis'):
        t.append('This is a loop that runs on the spot; the ground moves with ' + str(c.h['kreis']) + ' m/s.')
    return '\n'.join(t)


@tool
def check(key: str) -> str:
    """Runs the automatic checks on a motion as it is now and compares it with the original: snapping or locked knees and elbows, jerks, sliding feet, body in the floor, wrong fall, balls that speed up by themselves, bodies inside each other, loops that do not close. Not every finding is a fault (a kick may be fast), and not every fault is found: look at pictures too."""
    x = M.entry(M.data(), key)
    l = M.edits(key)
    now = checks.run(M.build(key, x, l))
    t = f'"{key}" now:\n' + _lines(now)
    if l:
        C0 = M.build(key, x, [])
        worse, gone = checks.compare(checks.run(C0), now)
        worse += checks.held(C0, M.build(key, x, l))
        t += f'\n\nAgainst the original ({len(l)} edits), new or worse:\n' + _lines(worse) + '\n\nRepaired:\n' + _lines(gone)
    return t


# ---------------------------------------------------------------- changing
@tool
def bend(key: str, joint: Joint, angles: list[list[float]], why: str, keep: Literal['hip', 'foot', 'hand'] = 'hip', blend: float = 0.15, player: int = 1) -> str:
    """Sets a knee or elbow to given angles: angles = [[second, degrees], ...], 0 = straight; in between it runs smoothly, outside it blends back within blend seconds.
    Knee: keep "foot" when that foot stands on the ground (then the hips go up or down), keep "hip" for a leg in the air. Elbow: keep "hand" when that hand supports the body (push-up, getting up), else the hand moves. A thing held in only that hand goes along."""
    if not angles or any(len(a) != 2 for a in angles):
        raise M.StudioError('angles must look like [[0.4, 20], [0.6, 65]].')
    return _change(key, dict(op='bend', joint=joint, angles=angles, keep=keep, blend=blend, player=player), why)


@tool
def calm_joint(key: str, joint: Joint, why: str, start: Optional[float] = None, end: Optional[float] = None, min_angle: float = 16, max_step: float = 11, keep: Literal['hip', 'foot', 'hand'] = 'hip', player: int = 1) -> str:
    """The most common repair: a knee or elbow that locks straight or snaps. It never gets straighter than min_angle and never changes by more than max_step degrees per frame (60 a second), as near to the old motion as possible. keep as in bend: "foot" or "hand" for the one that carries the body."""
    return _change(key, dict(op='calm', joint=joint, start=start, end=end, min_angle=min_angle, max_step=max_step, keep=keep, player=player), why)


@tool
def move(key: str, part: Literal['hips', 'left_hand', 'right_hand', 'both_hands', 'left_foot', 'right_foot', 'both_feet'], why: str, up_cm: float = 0, forward_cm: float = 0, left_cm: float = 0, start: Optional[float] = None, end: Optional[float] = None, blend: float = 0.15, keep_feet: bool = True, keep_hands: bool = False, player: int = 1) -> str:
    """Moves a hand, a foot or the hips by centimetres between start and end (default: the whole motion). forward and left mean the axes of the scene (z and x), which is where the athlete looks in most motions. Hips: the feet keep their places (keep_feet), the hands too if they hold on to something (keep_hands). Things in the hands go along.
    Deeper squat: hips, up_cm negative, start and end around the lowest point, and a long blend (0.6 to 1 s): a short one makes a jerk."""
    return _change(key, dict(op='move', part=part, up_cm=up_cm, forward_cm=forward_cm, left_cm=left_cm, start=start, end=end, blend=blend, keep_feet=keep_feet, keep_hands=keep_hands, player=player), why)


@tool
def turn(key: str, part: Literal['trunk', 'neck', 'head', 'left_arm', 'right_arm', 'left_forearm', 'right_forearm', 'left_hand', 'right_hand', 'left_leg', 'right_leg', 'left_foot', 'right_foot'], direction: Literal['forward', 'left', 'twist_left'], degrees: float, why: str, start: Optional[float] = None, end: Optional[float] = None, blend: float = 0.15, player: int = 1) -> str:
    """Turns a part of the body about the axes of the pelvis: forward (its top tips forwards; a hanging arm or leg goes backwards), left (its top tips to the athlete's left), twist_left (turns to the left). Negative degrees go the other way. The trunk takes arms and head along and spreads the bend over the spine."""
    return _change(key, dict(op='turn', part=part, direction=direction, degrees=degrees, start=start, end=end, blend=blend, player=player), why)


@tool
def smooth(key: str, part: Literal['left_hand', 'right_hand', 'left_foot', 'right_foot', 'whole_body'], start: float, end: float, why: str, strength: float = 2.5, player: int = 1) -> str:
    """Takes a jerk out of the path of a hand or foot (with its toes), or out of the whole pose, between start and end. Keep it short: smoothing a kick or a hit makes it weak. strength 1.5 (light) to 5 (strong)."""
    return _change(key, dict(op='smooth', part=part, start=start, end=end, strength=min(max(strength, .5), 8), player=player), why)


@tool
def plant_foot(key: str, foot: Literal['left_foot', 'right_foot'], start: float, end: float, why: str, blend: float = 0.1, player: int = 1) -> str:
    """A foot that slides while it stands: it keeps one place on the ground from start to end (in loops: one place on the moving ground)."""
    return _change(key, dict(op='plant', foot=foot, start=start, end=end, blend=blend, player=player), why)


@tool
def change_tempo(key: str, factor: float, why: str, start: Optional[float] = None, end: Optional[float] = None, blend: float = 0.15) -> str:
    """Plays the motion (or a part of it) faster or slower: factor 0.5 = half as fast. Phases, contact and equipment go along, for both players. Do not slow down a flight: the fall must stay 9.8 m/s2."""
    if not .2 <= factor <= 4:
        raise M.StudioError('factor must be between 0.2 and 4.')
    return _change(key, dict(op='tempo', factor=factor, start=start, end=end, blend=blend), why)


@tool
def lift_off_floor(key: str, why: str, depth_cm: float = 1, player: int = 1) -> str:
    """Hands, arms, feet and shins that go through the floor are lifted until at most depth_cm of the skin is in it."""
    return _change(key, dict(op='off_floor', depth_cm=depth_cm, player=player), why)


@tool
def separate_players(key: str, why: str, depth_cm: float = 2) -> str:
    """Two players whose bodies lie inside each other: limbs and trunks give way until at most depth_cm is left. Grips stay. Can take a minute."""
    return _change(key, dict(op='separate', depth_cm=depth_cm), why)


@tool
def set_muscles(key: str, phase: str, values: dict[str, list[float]], why: str, player: int = 1) -> str:
    """Muscle work of one phase in percent of the greatest voluntary tension: {"quadrizeps": [right, left], ...}. Always kept as an ESTIMATE, also with a source in "why": "measured" is only given by the maintainers after reading the study."""
    if any(len(v) != 2 or not all(0 <= q <= 100 for q in v) for v in values.values()):
        raise M.StudioError('Every muscle needs two numbers from 0 to 100: [right, left].')
    M.add(key, dict(op='muscles', phase=phase, values=values, player=player, why=why))
    return f'Done: {len(values)} muscles in "{phase}" set as estimates. Look at it with picture(). undo() takes it back.'


@tool
def undo(key: str, number: Optional[int] = None, everything: bool = False) -> str:
    """Takes back your last edit on a motion, the edit with that number (describe_motion lists them; the later ones stay), or all of them (everything=true): then the motion is the original again, byte for byte."""
    gone, left = M.undo(key, everything, number)
    return f'Taken back: {len(gone)} edit(s). ' + (f'{len(left)} left.' if left else 'The motion is the original again.')


@tool
def proposal(key: str) -> str:
    """Writes studio/my/<key>/proposal.md: what you changed and why, before and after in the checks. Attach it to a pull request to offer your version to the project."""
    x = M.entry(M.data(), key)
    l = M.edits(key)
    if not l:
        raise M.StudioError(f'There are no edits of yours on "{key}".')
    C0, C1 = M.build(key, x, []), M.build(key, x, l)
    worse, gone = checks.compare(checks.run(C0), checks.run(C1))
    worse += checks.held(C0, C1)
    t = f"# {x['sport']}, {x['bewegung']} (`{key}`)\n\n## Edits\n" + '\n'.join(f"{i + 1}. `{json.dumps({a: b for a, b in e.items() if a != 'why' and b is not None}, ensure_ascii=False)}`\n   Why: {e['why']}" for i, e in enumerate(l))
    t += '\n\n## Automatic checks against the original\nRepaired:\n' + _lines(gone) + '\n\nNew or worse:\n' + _lines(worse) + '\n\n## Please add by hand\n- Sources that were really read (link, what they say)\n- What you saw in the pictures, from which sides\n- What is still not good\n\nThe motion counts as Calculated until the maintainers have checked it.\n'
    f = os.path.join(M.folder(key), 'proposal.md')
    with open(f, 'w', encoding='utf-8') as h:
        h.write(t)
    return f'Written: {os.path.relpath(f, M.ROOT)}. Offer it together with {os.path.relpath(os.path.join(M.folder(key), "edits.json"), M.ROOT)}.\n\n' + t


if __name__ == '__main__':
    app.run()
