"""Makes the list of flagged motions from the lines of scan.py.   python3 tools/check/list.py out.jsonl > FLAGGED.md
Only what is clearly over the limit gets in. The numbers say where to look, a person decides."""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def over(kind, size, text):
    """more than an athlete can do? A knee stretches with up to about 1,700 degrees a second in a kick, an elbow with about 2,500 in a throw, and a foot stops at once when it meets the ground or a ball"""
    if 'locked' in kind or 'changes its speed' in text or 'leaves with' in text or 'no free fall' in kind:   # the fall is measured by physics.py
        return False
    if 'snaps' in kind:
        return size > (30 if 'knee' in kind else 42)
    if 'slides' in kind:
        return size >= 6
    return True


def faults(r):
    """[(weight, text)], the worst first"""
    o = []
    worst = {}
    for player, kind, sec, size, text in r['motion']:
        k = (player, kind)
        if k not in worst or size > worst[k][0]:
            worst[k] = (size, sec, text, worst.get(k, (0, 0, '', 0))[3] + 1)
        else:
            worst[k] = (*worst[k][:3], worst[k][3] + 1)
    for (player, kind), (size, sec, text, n) in worst.items():
        if not over(kind, size, text):
            continue
        w = 3 if 'slides' in kind else 2
        o.append((w + min(3, size / 20), f'{text} at {sec:.2f} s' + (f' ({n} times)' if n > 1 else '')))
    for n, side, kind, deg, sec, share in r['wrists']:
        limit = 78 if kind == 'up/down' else 40
        if deg > limit and share >= 8:
            o.append((2 + (deg - limit) / 15 + share / 40, f'{side} wrist bent {deg} degrees {kind} at {sec:.2f} s, over the limit for {share} % of the time'))
    for n, joint, side, deg, sec, share in r.get('joints', []):
        if share >= 10:
            o.append((2 + share / 40, f'{side} {joint} {deg} degrees'.strip() + f' at {sec:.2f} s, beyond the limit for {share} % of the time'))
    for n, kind, sec, size, text in r.get('physics', []):
        o.append((2 + min(3, size / 15), text))
    for t in r['twist']:
        if t[1] == 'wrung':
            o.append((20, f'{t[2]} wrung the wrong way round, {t[3]} degrees at {t[4]:.2f} s'))
        elif t[3] >= t[5] + 4:
            o.append((1 + (t[3] - t[5]) / 6, f'{t[2]} of the {t[1]}: {t[3]} % of the skin out of shape at {t[4]:.2f} s (usual up to {t[5]} %)'))
    for z in r['overlap']:
        m = re.search(r'([\d.]+) cm at', z)
        if m and float(m[1]) >= 4 and 'thing' not in z:
            o.append((1 + float(m[1]) / 4, z))
    return sorted(o, key=lambda q: -q[0])


def main():
    data = {x['key']: x for x in json.load(open(os.path.join(ROOT, 'app/a/daten.json'), encoding='utf-8'))}
    en = json.load(open(os.path.join(ROOT, 'tools/check/names.json'), encoding='utf-8'))
    R = [json.loads(z) for f in sorted(glob.glob(sys.argv[1] + '.*')) for z in open(f, encoding='utf-8')]
    L = [(sum(w for w, _ in f), r['key'], f) for r in R if r['key'] in data for f in [faults(r)] if f]
    sports = {}
    for s, k, f in L:
        sports.setdefault(en['sports'].get(data[k]['sport'], data[k]['sport']), []).append((s, k, f))
    print(f'''# Flagged motions

Plain math looked at all {len(R):,} motions: sliding feet, joints that snap, bent wrists, wrung forearms, elbows, knees, hips and feet beyond what people can do, hovering, falling and balance, squeezed skin, bodies inside each other. **{len(L)} motions in {len(sports)} sports have at least one place worth a look.** {len(R) - len(L):,} have none.

**A flag is a question, not a verdict.** Some of these are right: a foot may slide in a dance, a palm that carries weight bends far back, somebody hanging on a rope or a parachute does not fall like a free body. That is where somebody has to know the sport, and that is where you come in. {'Only a wrung forearm is always a fault, those come first.' if any('wrung' in q for _, _, f in L for _, q in f) else 'Only a wrung forearm is always a fault, and there is none left.'}

## Take one

1. Pick a motion below, best from a sport you know, and say so in an issue so that nobody does it twice.
2. Look at it: `python3 tools/check.py closeup out.png man "KEY|second|-40|6|3|Hips"`, or open the app.
3. If it is a fault, refine it with [AllSports MCP](studio/README.md) and send your `proposal` as a pull request. If it is right as it is, tell us in the issue, that helps just as much.

The list was made by `tools/check/scan.py` and `tools/check/list.py`. Equipment that touches the body is not in it, the check for that is too strict.

## The worst first
''')
    title = lambda k: en['motions'].get(k, data[k]['bewegung'])
    for s, k, f in sorted(L, reverse=True, key=lambda q: q[0])[:25]:
        print(f'- [ ] **{en["sports"].get(data[k]["sport"], data[k]["sport"])}, {title(k)}** (`{k}`): {f[0][1]}')
    print('\n## By sport')
    for n in sorted(sports, key=str.lower):
        print(f'\n### {n}\n')
        for s, k, f in sorted(sports[n], key=lambda q: -q[0]):
            print(f'- [ ] **{title(k)}** (`{k}`): ' + '; '.join(t for _, t in f[:4]) + (f'; and {len(f) - 4} more' if len(f) > 4 else ''))


if __name__ == '__main__':
    main()
