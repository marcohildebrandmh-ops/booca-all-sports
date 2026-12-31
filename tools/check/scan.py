"""Runs the checks over many motions and keeps what they say.   python3 tools/check/scan.py out.jsonl part parts [overlap] [KEY ...]
One line for each motion: {"key", "motion": [...], "wrists": [...], "twist": [...], "joints": [...], "physics": [...], "overlap": [...]}. Can be stopped and started again, finished motions are skipped.
tools/check/list.py makes FLAGGED.md from it."""
import contextlib
import importlib.util
import io
import json
import os
import sys

os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
os.environ.setdefault('OMP_NUM_THREADS', '1')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path[:0] = [os.path.join(ROOT, 'tools'), os.path.join(ROOT, 'studio')]


def load(name):
    s = importlib.util.spec_from_file_location('check_' + name, os.path.join(HERE, name + '.py'))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


def main():
    out, part, parts, *rest = sys.argv[1:]
    out, part, parts = os.path.abspath(out), int(part), int(parts)
    with_overlap = 'overlap' in rest
    keys = [k for k in rest if k != 'overlap']
    os.chdir(os.path.join(ROOT, 'tools'))
    import checks
    from loesen import Clip
    from greifer import armdrehung
    import numpy as np
    wrists, twist, joints, physics, overlap = load('wrists'), load('twist'), load('joints'), load('physics'), load('overlap') if with_overlap else None
    normal = json.load(open(os.path.join(HERE, 'twist_normal.json')))
    data = json.load(open(os.path.join(ROOT, 'app/a/daten.json'), encoding='utf-8'))
    f = f'{out}.{part}'
    done = {json.loads(z)['key'] for z in open(f, encoding='utf-8')} if os.path.exists(f) else set()
    todo = [x for x in data if not keys or x['key'] in keys][part::parts]
    with open(f, 'a', encoding='utf-8') as h:
        for x in todo:
            if x['key'] in done:
                continue
            clips = [r['clip'] for r in x['rollen']] if x.get('rollen') else [x['key']]
            r = dict(key=x['key'], motion=[], wrists=[], twist=[], joints=[], physics=[], overlap=[])
            try:
                C = [Clip(c) for c in clips]
                r['motion'] = [[q['player'], q['kind'], q['second'], q['size'], q['text']] for q in checks.run(dict(zip(clips, C)))]
                for n, c in enumerate(C):
                    r['joints'] += [[n, *q] for q in joints.check(c)]
                    r['physics'] += [[n, k, round(s, 2), round(float(z), 1), t] for k, s, z, t in physics.check(c)]
                    for s in ('Left', 'Right'):
                        for w, kind, limit in zip(wrists.winkel(c, s), ('up/down', 'sideways'), (70, 30)):
                            i = int(w.argmax())
                            if w[i] > limit:
                                r['wrists'].append([n, s.lower(), kind, round(float(w[i])), round(i / 60, 2), round(float((w > limit).mean() * 100))])
                        w = armdrehung(c, s)
                        i = int(np.abs(w).argmax())
                        if abs(w[i]) > 185:
                            r['twist'].append([n, 'wrung', s.lower() + ' forearm', round(abs(float(w[i]))), round(i / 60, 2)])
                    o = twist.messe(clips[n], 12)
                    for who in o:
                        for j, (v, t) in enumerate(o[who]):
                            if v > max(normal[who]['p98'][j], .015):
                                r['twist'].append([n, who, twist.NAME[twist.SEG[j]], round(float(v) * 100), round(float(t), 2), round(normal[who]['p98'][j] * 100)])
                if overlap:
                    b = io.StringIO()
                    with contextlib.redirect_stdout(b):
                        overlap.pruef(clips[0], 16, clips[1] if len(clips) > 1 else None)
                    z = b.getvalue().strip().split('|', 1)[-1].strip()
                    r['overlap'] = [] if z.startswith('nothing') else z.split(' ; ')
            except Exception as e:  # noqa: BLE001  one motion that cannot be measured must not stop the others
                r['error'] = str(e)[:200]
            h.write(json.dumps(r, ensure_ascii=False) + '\n')
            h.flush()


if __name__ == '__main__':
    main()
