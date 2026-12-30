"""Finds what pruefen.py does not see: a limb inside the own body or the partner, and equipment inside the body.   cd tools; python3 check/overlap.py KEY [KEY ...] [schritt=12]   (fast moments are looked at more closely by themselves)
Per pair: deepest place in cm and the time. A point counts as inside by the winding number of the skin of the other part, so folds and armpits do not fool it.
Measured on the man. Soft contact up to about 1.5 cm is normal (a hand on a thigh, a grip). Equipment: every object of the clip against trunk, head, arms and legs; hands separately, because a grip touches."""
import sys,os,json,struct; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1'); T_=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,T_); os.chdir(T_)
import numpy as np
from greifer import *
import loesen as lo
def faces():
    b=open(lo.NEU,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[28+n:]; F=[]
    for pr in J['meshes'][0]['primitives']:
        a=J['accessors'][pr['indices']]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); F.append(np.frombuffer(B,{5123:'<u2',5125:'<u4'}[a['componentType']],a['count'],o).reshape(-1,3).astype(int))
    return F[0]
FA=faces(); TV=TEIL[DOM]; N=lambda *q:np.isin(TV,[SEG.index(x) for x in q])
def wn(X,A,B,C):
    o=np.zeros(len(X),np.float32); A,B,C=[q.astype(np.float32) for q in(A,B,C)]; X=X.astype(np.float32)
    for i in range(0,len(X),40):
        x=X[i:i+40][:,None]; a,b,c=A[None]-x,B[None]-x,C[None]-x; la,lb,lc=[np.sqrt((q*q).sum(2)) for q in(a,b,c)]; d=(a*np.cross(b,c)).sum(2)
        o[i:i+40]=2*np.arctan2(d,la*lb*lc+(a*b).sum(2)*lc+(b*c).sum(2)*la+(c*a).sum(2)*lb).sum(1)/(4*np.pi)
    return o
def haut(C,V,W,f):
    M=np.stack([V[x][f].as_matrix() for x in R.n]); o=W[f]-np.einsum('kij,kj->ki',M,R.P); A=np.einsum('nc,ncij->nij',WT,M[JT]); return np.einsum('nij,nj->ni',A,P)+np.einsum('nc,nci->ni',WT,o[JT])
"""parts that are compared: (name, moving part, against)"""
PAARE=[(f'{n} {s2}',a,b) for s,s2,o in(('L','left','R'),('R','right','L')) for n,a,b in((f'hand in thigh',('H'+s,),('T'+s,'T'+o)),('hand in trunk or head',('H'+s,),('R','K')),('forearm in trunk or leg',('U'+s,),('R','TL','TR')),('forearm in head',('U'+s,),('K',)))]+[('arms in each other',('HL','UL'),('HR','UR')),('lower legs in each other',('FL','SL'),('FR','SR','TR')),('thigh and shin in each other',('FR','SR'),('TL',))]
_FA={}
def flaechen(b):
    if b not in _FA: m=N(*b); _FA[b]=(np.where(m)[0],FA[m[FA].all(1)],np.where(m)[0][::3])
    return _FA[b]
class Bild:
    """skin of one frame: normals and search trees are made once and only when needed"""
    def __init__(s,Y): s.Y=Y; s.no=None; s.b={}
    def teil(s,b):
        if b not in s.b: q=s.Y[flaechen(b)[0]]; s.b[b]=[q.min(0),q.max(0),None]
        return s.b[b]
    def innen(s,X,b,tief=.008):
        """points X inside the skin part b -> depth in metres, else 0"""
        z=s.teil(b); X=X[((X>z[0])&(X<z[1])).all(1)]
        if not len(X): return 0.
        ia,fa,_=flaechen(b); Y=s.Y
        if s.no is None: g=np.cross(Y[FA[:,1]]-Y[FA[:,0]],Y[FA[:,2]]-Y[FA[:,0]]); s.no=np.stack([sum(np.bincount(FA[:,c],g[:,a],len(Y)) for c in range(3)) for a in range(3)],1)
        if z[2] is None: z[2]=cKDTree(Y[ia],balanced_tree=False,compact_nodes=False)
        d,j=z[2].query(X); q=np.where((d>tief)&(((X-Y[ia][j])*s.no[ia[j]]).sum(1)<0))[0]   # behind the nearest piece of skin; the winding number decides, the deepest first
        q=q[np.argsort(-d[q])]
        for a in range(0,min(len(q),32),8):
            w=q[a:a+8]; ok=np.abs(wn(X[w],Y[fa[:,0]],Y[fa[:,1]],Y[fa[:,2]]))>.6
            if ok.any(): return float(d[w][ok].max())
        return 0.
def pruef(k,schritt=12,partner=None,weg=.08):
    C=Clip(k); V=C.V(); W=fk(R,V,C.r); m={}; D=None
    if partner: D=Clip(partner); VD=D.V(); WD=fk(R,VD,D.r)
    try: punkte_alle([d for d,_,_ in C.ob])
    except Exception: pass
    def neu(n,d,f):
        if d>m.get(n,(0,))[0]: m[n]=(d,f/60)
    J=[I[s+x] for s in('Left','Right') for x in('Hand','Foot','ForeArm')]; Q=[(np.asarray(p),d) for d,p,q in C.ob]; alt=-99; A0=None
    for f in range(0,C.n):
        A1=np.concatenate([W[f][J]]+[p[f][None] for p,_ in Q])
        if A0 is not None and f-alt<schritt and np.linalg.norm(A1-A0,axis=1).max()<weg: continue   # every `schritt` frames, and in fast moments as soon as a hand, a foot or a thing has moved by `weg`
        alt,A0=f,A1; Y=haut(C,V,W,f); BY=Bild(Y)
        for n,a,b in PAARE: neu(n,BY.innen(Y[flaechen(a)[2]],b),f)
        for i,(d,p,q) in enumerate(C.ob):
            try: X=punkte(d)
            except Exception: continue
            if len(X)<4: continue
            X=X[::max(1,len(X)//700)]; X=Ro.from_quat(q[f]).apply(X)+p[f]
            if np.linalg.norm(X-Y.mean(0),axis=1).min()>1.6: continue
            for n,b in(('trunk/head',['K','R']),('left arm',('OL','UL')),('right arm',('OR','UR')),('left leg',('TL','SL','FL')),('right leg',('TR','SR','FR')),('left hand',('HL',)),('right hand',('HR',))): neu(f'thing {i} {d["art"]} in {n}',BY.innen(X,tuple(b),.004),f)
        if D is not None and f<D.n:
            Z=haut(D,VD,WD,f); BZ=Bild(Z)
            for n,a in(('arms',('HL','UL','OL','HR','UR','OR')),('legs',('FL','SL','TL','FR','SR','TR'))):
                for n2,b in(('trunk',('R',)),('legs',('FL','SL','TL','FR','SR','TR')),('arms',('HL','UL','OL','HR','UR','OR'))): neu(f'{n} of A in {n2} of B',BZ.innen(Y[flaechen(a)[2]],b),f); neu(f'{n} of B in {n2} of A',BY.innen(Z[flaechen(a)[2]],b),f)
    l=sorted(m.items(),key=lambda x:-x[1][0]); print(k,'|',' ; '.join(f'{n} {d*100:.1f} cm at {t:.2f} s' for n,(d,t) in l if d>.012) or 'nothing over 1.2 cm',flush=True)
if __name__=='__main__':
    a=sys.argv[1:]; s=next((int(x[8:]) for x in a if x.startswith('schritt=')),12); FB={}
    import glob
    for f in glob.glob('fb_*.json'): FB.update(json.load(open(f)))
    for k in a:
        if not k.startswith('schritt='): pruef(k,s,((FB.get(k) or {}).get('partner') or {}).get('clip'))
