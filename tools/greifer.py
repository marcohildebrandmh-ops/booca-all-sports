"""Closes the fingers round what the hand holds: every finger joint bends until its flesh touches the surface.
  from greifer import *
  C=Clip('fit_halo'); G=ding(C,3)                     surface of thing 3 (points in its own frame)
  zeig(C,'Left',G)                                    how far palm and fingers are from it over the clip, nothing changed
  fest(C,'Left',G,t=.8)                               one grip for the whole clip, worked out at t (a thing that lies still in the hand)
  mit(C,'Left',G,[(0,.5,1),(.3,.8,1.2)..]) / mit(C,'Left',haut(B,'arm'),t0,t1)   grip that follows a surface that moves in the hand or the partner's limb, from t0 to t1, eased in and out
  heran(C,'Left',G,t0,t1,ab=.012)                     moves the hand (arm goes along) so that the palm lies on the surface
  offen(C,'Left',zu=.15,t0,t1)                        plain pose: 0 flat .. 1 fist, or five values index..pinky,thumb
C.schreib() saves. Joint limits: 85, 105, 65 degrees; finger radius 8 to 10 mm."""
from loesen import *
import subprocess,tempfile
FI=('Index','Middle','Ring','Pinky'); RAD=dict(Index=.0088,Middle=.0090,Ring=.0086,Pinky=.0078,Thumb=.0100); MAXI=np.radians([85,105,65])
_P={}; _GEHT_NICHT=set()
def _ablage():
    """folder for finished surfaces, one per state of the app code: the browser is started only for a thing nobody has measured yet"""
    import hashlib,glob
    h=hashlib.sha1(); [h.update(open(f,'rb').read()) for f in sorted(glob.glob(H+'/../app/js/*.js'))]; d=os.path.join(tempfile.gettempdir(),'geraete_punkte',h.hexdigest()[:16]); os.makedirs(d,exist_ok=True); return d
def punkte_alle(arten):
    """surface points of several things with one start of the browser"""
    import hashlib
    A={json.dumps(a,sort_keys=True):a for a in arten}; fehlt={k:a for k,a in A.items() if k not in _P and k not in _GEHT_NICHT}
    if not fehlt: return
    z=_ablage(); N={k:os.path.join(z,hashlib.sha1(k.encode()).hexdigest()+'.npy') for k in fehlt}
    for k in list(fehlt):
        if os.path.exists(N[k]): _P[k]=np.load(N[k]); del fehlt[k]
    if not fehlt: return
    d=tempfile.mkdtemp(); K=list(fehlt); json.dump({str(i):fehlt[k] for i,k in enumerate(K)},open(d+'/a.json','w')); aus=subprocess.run(['node',H+'/check/surfaces.cjs',d+'/a.json',d+'/b.json'],check=True,capture_output=True,env={**os.environ,'N':'40000','ROOT':os.path.abspath(H+'/..')}); O=json.load(open(d+'/b.json'))
    for i,k in enumerate(K):
        if isinstance(O[str(i)],str): _GEHT_NICHT.add(k); continue   # the app cannot build it; punkte() says so
        _P[k]=np.array(O[str(i)],float)/1000
        if len(_P[k]) or b'not ready' not in aus.stdout: q=f'{N[k]}.{os.getpid()}.npy'; np.save(q,_P[k]); os.replace(q,N[k])
def punkte(art):
    """surface points of a piece of equipment, built by the app itself"""
    k=json.dumps(art,sort_keys=True)
    if k not in _P: punkte_alle([art])
    if k not in _P: raise ValueError(f'the app cannot build {k[:80]}')
    return _P[k]
def ding(C,i,nur=None):
    """thing number i of the clip; returns f(frames) -> world points (t,m,3). nur: function that keeps a part of its points (own frame)"""
    d,p,q=C.ob[i]; X=punkte(d); X=X if nur is None else X[nur(X)]; p=np.asarray(p,float); q=Ro.from_quat(np.asarray(q,float)); return lambda fr:np.stack([q[int(a)].apply(X)+p[int(a)] for a in fr])
def haut(B,teile):
    """skin of a person (Clip) as surface; teile: letters of loesen.SEG such as ['OL','UL'], or 'arm','bein','rumpf'"""
    teile={'arm':['OL','OR','UL','UR'],'bein':['TL','TR','SL','SR'],'rumpf':['R'],'hals':['K']}.get(teile,teile) if isinstance(teile,str) else teile; ids=np.where(np.isin(TEIL[DOM],[SEG.index(x) for x in teile]))[0]; return lambda fr:B.haut(ids,np.asarray(fr),False)[0]
def lokal_(C,s,G,fr): W=C.W()[fr][:,I[s+'Hand']]; X=G(fr); Q=C.D[s+'Hand'][np.asarray(fr)].inv(); return [Q[i].apply(X[i]-W[i]) for i in range(len(fr))]
def _kette(s,g):
    o=[R.off(f'{s}Hand',f'{s}Hand{g}1'),R.off(f'{s}Hand{g}1',f'{s}Hand{g}2'),R.off(f'{s}Hand{g}2',f'{s}Hand{g}3')]; return o+[o[2]*.85]
def _dreh(s,g,w,spreiz=.45):
    sg=1 if s=='Left' else -1; bend=np.array([0,-sg*1.,0]); d=norm(R.off(f'{s}Hand{g}1',f'{s}Hand{g}2')); z=Ro.from_rotvec([0,0,np.arctan2(d[1],abs(d[0]))*(1-spreiz)*-sg]); ax=z.inv().apply(bend); return [Ro.from_rotvec(bend*w[0])*z,Ro.from_rotvec(ax*w[1]),Ro.from_rotvec(ax*w[2])]
def _orte(s,g,q):
    o=_kette(s,g); p=[o[0]]; A=Ro.identity()
    for k in range(3): A=A*q[k]; p.append(p[-1]+A.apply(o[k+1]))
    return np.array(p)
def _abst(p,a,b): u=b-a; t=np.clip(((p-a)@u)/(u@u),0,1); return np.linalg.norm(p-a-t[:,None]*u,axis=1).min() if len(p) else 9.
def loese(X,s,spreiz=.45,weich=.0010):
    """X surface in the frame of the hand -> {joint: turn}, contact per finger (bool)"""
    X=X[np.linalg.norm(X-R.off(s+'Hand',s+'HandMiddle1'),axis=1)<.17]; o={}; an={}
    for g in FI:
        w=np.radians([-8.,4.,3.]); beruehrt=False; st_=np.radians(3)
        for k in range(3):
            while w[k]<MAXI[k]:
                v=w.copy(); v[k]+=st_
                if k<2: v[2]=max(v[2],.45*v[1])
                p=_orte(s,g,_dreh(s,g,v,spreiz)); d=[_abst(X,p[j],p[j+1])-RAD[g] for j in range(k,3)]
                if min(d)<-weich:
                    beruehrt=True; break
                w=v
        an[g]=beruehrt; o.update({f'{s}Hand{g}{k+1}':q for k,q in enumerate(_dreh(s,g,w,spreiz))})
    best=0.
    for z in np.linspace(0,1,26):
        f=finger(R,s,[0,0,0,0,z]); q=[f[f'{s}HandThumb{k}'] for k in(1,2,3)]; p=_orte(s,'Thumb',q)
        if min(_abst(X,p[j],p[j+1]) for j in range(1,3))-RAD['Thumb']<-weich: an['Thumb']=True; break
        best=z
    else: an['Thumb']=False
    f=finger(R,s,[0,0,0,0,best]); o.update({f'{s}HandThumb{k}':f[f'{s}HandThumb{k}'] for k in(1,2,3)}); return o,an
def _setz(C,o,w=None):
    for k,q in o.items():
        if isinstance(q,Ro) and q.single: q=Ro.from_quat(np.repeat(q.as_quat()[None],C.n,0))
        C.f[k]=q if w is None else misch_(C.f[k],q,w)
def rampe(C,t0,t1,weg=.15): x=np.clip(np.minimum((C.t-t0+weg)/weg,(t1+weg-C.t)/weg),0,1); return x*x*(3-2*x)
def fest(C,s,G,t,t0=None,t1=None,spreiz=.45,ausser=()):
    o,an=loese(lokal_(C,s,G,[int(t*60)])[0],s,spreiz); o={k:v for k,v in o.items() if not any(a in k for a in ausser)}; _setz(C,o,None if t0 is None else rampe(C,t0,t1)); print(C.key,s,'touching:',[k for k,v in an.items() if v]); return an
def mit(C,s,G,t0,t1,schritt=6,spreiz=.45,weg=.15):
    a,b=max(0,int((t0-weg)*60)),min(C.n-1,int((t1+weg)*60)); fr=np.unique(np.r_[np.arange(a,b,schritt),b]); L=[loese(x,s,spreiz) for x in lokal_(C,s,G,fr)]; o={}
    for k in L[0][0]: q=Slerp(fr,Ro.from_quat(np.stack([l[0][k].as_quat() for l in L])))(np.clip(np.arange(C.n),a,b)); o[k]=weich(q,2.5)
    _setz(C,o,rampe(C,t0,t1,weg)); print(C.key,s,'touching share:',{g:round(float(np.mean([l[1][g] for l in L])),2) for g in L[0][1]})
def offen(C,s,zu=.15,t0=None,t1=None,spreiz=.45): _setz(C,finger(R,s,zu,spreiz),None if t0 is None else rampe(C,t0,t1))
def handflaeche(s): sg=1 if s=='Left' else -1; return R.off(s+'Hand',s+'HandMiddle1')*.72,np.array([0,0,1.])   # middle of the palm at the joints, direction out of the palm
def zeig(C,s,G,schritt=30):
    fr=np.arange(0,C.n,schritt); m,n=handflaeche(s); r=[]
    for f,x in zip(fr,lokal_(C,s,G,fr)): d=np.linalg.norm(x-(m+n*.018),axis=1); j=d.argmin(); r.append((round(float(f)/60,2),round(float(d[j])*100,1)))
    print(C.key,s,'palm to surface (cm):',r)
def heran(C,s,G,t0,t1,ab=.004,weg=.2,hoechst=.12,pol=None):
    """palm onto the surface: moves the wrist, keeps the turn of the hand"""
    fr=np.arange(C.n); w=rampe(C,t0,t1,weg); m,n=handflaeche(s); v=np.zeros((C.n,3))
    ks=np.unique(np.r_[np.where(w>0)[0][::4],np.where(w>0)[0][-1:]])
    for f,x in zip(ks,lokal_(C,s,G,ks)): d=x-(m+n*(.018+ab)); j=np.linalg.norm(d,axis=1).argmin(); v[f]=C.D[s+'Hand'][int(f)].apply(d[j]*min(1,hoechst/max(1e-6,np.linalg.norm(d[j]))))
    v=np.stack([np.interp(fr,ks,v[ks,a]) for a in range(3)],1); v=gl(v,4,axis=0,mode='nearest'); W=C.W(); C.hand(s,W[:,I[s+'Hand']]+v,w=w,pol=pol); print(C.key,s,'hand moved up to %.1f cm'%(np.linalg.norm(v*w[:,None],axis=1).max()*100))
def armdrehung(C,s):
    """turn of the hand against the forearm in degrees over the clip, without jumps. A person has about 180 altogether; beyond +-180 the arm is wound up the wrong way"""
    from rig import twist,runde_
    return np.degrees(runde_(twist(C.D[s+'ForeArm'].inv()*C.D[s+'Hand'],norm(R.off(s+'ForeArm',s+'Hand')))))
def entwickeln(C,s,grenze=185,rand=6):
    """a forearm that turned the wrong way round (armdrehung beyond +-185): the hand takes the short way instead. The poses before and after stay as they are, only the turn between them changes. Look at the pictures of the change afterwards."""
    w=armdrehung(C,s)
    if np.abs(w).max()<=grenze: return False
    z=(w+180)%360-180; n=len(w); j=np.where(np.abs(np.diff(z))>180)[0]   # where the short angle jumps, the hand passes behind
    neu=z.copy()
    for i in j:
        a=i
        while a>0 and abs(z[a]-z[a-1])>1.2 and abs(z[a]-z[a-1])<180 and i-a<30: a-=1
        b=i+1
        while b<n-1 and abs(z[b+1]-z[b])>1.2 and abs(z[b+1]-z[b])<180 and b-i<30: b+=1
        a,b=max(0,a-rand//2),min(n-1,b+rand//2); u=np.linspace(0,1,b-a+1); neu[a:b+1]=z[a]+(z[b]-z[a])*u*u*(3-2*u)
    fd=norm(R.off(s+'ForeArm',s+'Hand')); F,H=C.D[s+'ForeArm'],C.D[s+'Hand']; C.D[s+'Hand']=F*Ro.from_rotvec(np.radians(neu-w)[:,None]*fd)*(F.inv()*H); print(f'  {C.key} {s}: turn {w.min():.0f}..{w.max():.0f} -> {neu.min():.0f}..{neu.max():.0f}',[(round(i/60,2)) for i in j]); return True
def ellbogen_mit(C,s,ziel=150,mehr=80):
    """where the forearm is turned further than `ziel` degrees the elbow goes along, as a person does it: upper arm and forearm swing about the line shoulder to wrist. Hand, grip and shoulder stay exactly where they are."""
    from rig import twist
    from scipy.ndimage import gaussian_filter1d,maximum_filter1d
    w=armdrehung(C,s)
    if np.abs(w).max()<=ziel: return False
    W=C.W(); a=norm(W[:,I[s+'Hand']]-W[:,I[s+'Arm']]); A,F,H=C.D[s+'Arm'],C.D[s+'ForeArm'],C.D[s+'Hand']; fd=norm(R.off(s+'ForeArm',s+'Hand')); G=np.arange(-mehr,mehr+1,4.); T=[]
    for g in G: v=np.degrees(twist((Ro.from_rotvec(np.radians(g)*a)*F).inv()*H,fd)); T.append(v-360*np.round((v-w)/360))
    T=np.abs(np.array(T)); al=np.zeros(len(w)); vor=np.sign(G[T[:,np.abs(w).argmax()].argmin()])   # one side for the whole clip
    for f in np.where(np.abs(w)>ziel)[0]: k=[(abs(g),g) for g,x in zip(G,T[:,f]) if x<=ziel and g*vor>=0]; al[f]=min(k)[1] if k else G[T[:,f].argmin()]
    al=vor*gaussian_filter1d(maximum_filter1d(np.abs(al),9),6,mode='nearest'); q=Ro.from_rotvec(np.radians(al)[:,None]*a); C.D[s+'Arm']=q*A; C.D[s+'ForeArm']=q*F; v=armdrehung(C,s); print(f'  {C.key} {s}: turn at most {np.abs(w).max():.0f} -> {np.abs(v).max():.0f}, elbow goes along by up to {np.abs(al).max():.0f} degrees'); return True
