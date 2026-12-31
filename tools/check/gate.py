"""For every upload: are the files complete, and did a joint get worse than it was?   python3 tools/check/gate.py          python3 tools/check/gate.py --known   writes the present state to known.json
Old hits are known and do not stop anybody. New ones do: a joint that was fine and is now beyond the limit, or one that is 8 degrees worse."""
import importlib.util,json,os,sys
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(HERE)); KNOWN=HERE+'/known.json'
def main():
    bad=[]; app=ROOT+'/app/a/'; data=json.load(open(app+'daten.json',encoding='utf-8')); index=json.load(open(app+'pakete/index.json')); names=json.load(open(HERE+'/names.json',encoding='utf-8'))
    clips={c for x in data for c in [x['key']]+[r['clip'] for r in x.get('rollen',[])]}
    for c in sorted(clips):
        f=app+f'clips/{c}.bin'
        if not os.path.exists(f): bad.append(f'{c}: no file in app/a/clips'); continue
        if c not in index: bad.append(f'{c}: not in app/a/pakete/index.json'); continue
        p,a,n=index[c]
        if os.path.getsize(app+f'pakete/{p}.bin')<a+n: bad.append(f'{c}: package {p} is too short')
    for x in data:
        if not os.path.exists(ROOT+f'/gallery/img/{x["key"]}.webp'): bad.append(f'{x["key"]}: no picture in the gallery')
        if x['key'] not in names['motions']: bad.append(f'{x["key"]}: no English name in tools/check/names.json')
    s=importlib.util.spec_from_file_location('joints',HERE+'/joints.py'); j=importlib.util.module_from_spec(s); s.loader.exec_module(j); now={}
    for c in sorted(clips):
        if os.path.exists(app+f'clips/{c}.bin'):
            r=j.check(j.Clip(c))
            if r: now[c]={(q[1]+' '+q[0]).strip():q[2] for q in r}
    if '--known' in sys.argv: json.dump(now,open(KNOWN,'w'),indent=0,sort_keys=True); print(len(now),'motion files with known hits'); return 0
    old=json.load(open(KNOWN)); better=[c for c in old if c not in now]
    for c,h in now.items():
        for k,v in h.items():
            w=old.get(c,{}).get(k)
            if w is None: bad.append(f'{c}: {k} {v} degrees, new beyond the limit')
            elif abs(v)>abs(w)+8: bad.append(f'{c}: {k} {v} degrees, was {w}')
    for b in bad: print('-',b)
    if better: print(len(better),'motion files are clean now, thank you. Please run gate.py --known:',', '.join(better[:20]))
    print('ok' if not bad else f'{len(bad)} to look at'); return bool(bad)
if __name__=='__main__': sys.exit(main())
