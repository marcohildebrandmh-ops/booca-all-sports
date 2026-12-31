"""Could a person really move like that? Forces and balance, worked out from the motion alone.   cd tools; python3 check/physics.py KEY [KEY ...]   or: python3 check/physics.py all
In the air  the centre of mass has to fall with 9.8 m/s2, whatever the arms and legs do.
Hovering    who does not touch the ground and does not fall either, hovers. Mostly a foot that hangs a few centimetres over the floor.
On the feet the ground must not push harder than a leg can bear.
Balance     who stands almost still needs the centre of mass over the feet, or over whatever touches the ground. In fast motions that does not count.
Contact is read from the skin, not from the joints. Not measured: water, slopes, ramps, ropes, partners and heavy equipment, there the forces come from somewhere else.
Limits were set with the motions that were recorded from real people. A hit is a question, not a verdict."""
import json,os,sys; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); T_=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0]=[T_,os.path.join(os.path.dirname(T_),'studio')]; os.chdir(T_)
import numpy as np
from scipy.ndimage import gaussian_filter1d as gl
from scipy.spatial import ConvexHull,QhullError
from motion import FPS,I,loesen
from checks import centre,_runs
IDS=np.arange(0,len(loesen.P),9); G=9.81
FLAT=('matte','_boden','tanzboden','eisfeld','eislinie','eis','kreis','feld'); SOFT=('matte',)
OTHER=('gelaende','welle','stufen','rampe','wasser','kasten','bank','trampolin','rad','pferd','wand','brett','steg','schlitten','stuhl','boot','hang','piste','schanze','treppe','eiskanal','buckel','plattform','sandgrube','ski','kufe','rolle','skate')
HOLD=('stange','seil','reck','barren','ring','kite','drachen','band','griff','leine','schlinge','mast','segel','hantel','gewicht','kettle','kugel','stamm','stein','sack','tuch','strap','baum','stock','stab','paddel','ruder','ball','stuhl','sitz','block','polster','teile','parallettes','kruecke')
def ground(C):
    """height of flat ground, None when the scene has another one"""
    a=[d['art'] for d,_,_ in C.ob]
    if C.h.get('wasser') or any(o in x and not any(f in x for f in FLAT) for x in a for o in OTHER): return None
    if C.h.get('ohneboden') and not any(f in x for x in a for f in FLAT): return None
    return 0.
PAIR={r['clip'] for x in json.load(open('../app/a/daten.json')) if len(x.get('rollen',[]))>1 for r in x['rollen']}
def alone(C): return C.key not in PAIR and not C.h.get('paar') and not C.h.get('pferd') and not any(h in d['art'] for d,_,_ in C.ob for h in HOLD)
def outside(p,q):
    """how far (m) p lies outside the hull of the points q"""
    q=np.unique(q.round(3),axis=0)
    if len(q)<3 or np.linalg.matrix_rank(q-q[0],tol=.005)<2: 
        a,b=q[0],q[-1]; d=b-a; t=np.clip((p-a)@d/max(d@d,1e-9),0,1); return float(np.linalg.norm(p-a-t*d))
    try: h=ConvexHull(q)
    except QhullError: return float(np.linalg.norm(q-p,axis=1).min())
    e=h.equations[:,:2]@p+h.equations[:,2]
    if e.max()<=0: return 0.
    v=q[h.vertices]; w=np.roll(v,-1,0); d=w-v; t=np.clip(((p-v)*d).sum(1)/np.maximum((d*d).sum(1),1e-9),0,1); return float(np.linalg.norm(p-v-t[:,None]*d,axis=1).min())
def measure(C):
    """None when the ground is not flat; else height of the lowest skin, centre of mass, distance (m) of the centre of mass from what touches the ground"""
    if ground(C) is None or C.n<20: return None
    P=C.haut(IDS,normal=False)[0]; low=P[:,:,1].min(1); c=centre(C,C.W()); out=np.zeros(C.n)
    for t in range(0,C.n,3): m=P[t,:,1]<max(low[t]+.05,.06); out[t:t+3]=outside(c[t,[0,2]],P[t][m][:,[0,2]])
    return dict(low=low,com=c,out=out,loop=bool(C.h.get('kreis')))
def check(C):
    """[(kind, second, size, text)]"""
    r=[]
    if ground(C) is None or not alone(C): return r
    m=measure(C)
    if m is None: return r
    low,c=m['low'],m['com']; mode='wrap' if m['loop'] else 'nearest'; pad=30
    for a,b in _runs(low>.02):
        if b-a<10 or low[a:b].max()<.03: continue
        t=np.arange(a,b)/FPS; f=-2*np.polyfit(t,c[a:b,1],2)[0]; h=low[a:b]*100
        if f<4:
            if h.max()<17 and not (a==0 and b==C.n): r.append(('hovers',a/FPS,float(np.median(h)),f'hovers {np.median(h):.0f} cm over the ground from {a/FPS:.2f} to {b/FPS:.2f} s: nothing carries the body, and it does not fall'))
        elif b-a>13 and not 6.5<f<13.5 and h.max()>5: r.append(('no free fall',a/FPS,abs(f-9.8),f'in the air from {a/FPS:.2f} to {b/FPS:.2f} s, but the body falls with {f:.1f} instead of 9.8 m/s2'))
    s=gl(np.pad(c,((pad,pad),(0,0)),mode='wrap') if m['loop'] else np.pad(c,((pad,pad),(0,0)),mode='reflect',reflect_type='odd'),4.,axis=0); v=np.gradient(s,1/FPS,axis=0); g=np.gradient(v,1/FPS,axis=0)[pad:-pad,1]/G+1; v=np.linalg.norm(v[pad:-pad],axis=1); g[:5]=g[-5:]=1
    i=int(g.argmax())
    if g[i]>5.5: r.append(('too much force',i/FPS,float(g[i]),f'the ground would have to push with {g[i]:.1f} times the body weight at {i/FPS:.2f} s'))
    for a,b in _runs((v<.12)&(low<.03)&(m['out']>.06)):
        if b-a>=24: i=a+int(m['out'][a:b].argmax()); r.append(('falls over',a/FPS,m['out'][i]*100,f'stands almost still from {a/FPS:.2f} to {b/FPS:.2f} s, but the centre of mass is {m["out"][i]*100:.0f} cm beside the support: it would fall over'))
    return r
if __name__=='__main__':
    every=sorted(json.load(open('../app/a/pakete/index.json'))); keys=every if sys.argv[1:]==['all'] else sys.argv[1:]; n=0
    for k in keys:
        C=loesen.Clip(k); r=check(C); n+=bool(r)
        if r or len(keys)<20: print(k,'|',' ; '.join(x[3] for x in r) or ('ok' if measure(C) and alone(C) else 'not measured: other ground, partner or equipment'),flush=True)
    print(f'{n} of {len(keys)} with something to look at')
