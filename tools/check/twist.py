"""Twisted, squeezed or torn muscle skin, for the man AND the woman.   cd tools; python3 check/twist.py KEY [KEY ...]
For every piece of skin: how much longer or thinner than at rest. Reported: the worst body part, the share of its skin that is badly out of shape (stretched over 1.9 times, pressed under 0.35, or sheared over 3.2 : 1), and the time.
`eichen` measures a sample of the motions that are out already and writes twist_normal.json; a place counts as conspicuous above the 98th percentile of those."""
import sys,os,json,glob; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); T_=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,T_); EIGEN=os.path.dirname(os.path.abspath(__file__)); os.chdir(T_)
import numpy as np
from loesen import Clip,SEG,_teil,fk
from rig import Rig
from haut_glb import lies
NAME=dict(K='head/neck',R='trunk',OL='upper arm/shoulder left',OR='upper arm/shoulder right',UL='forearm left',UR='forearm right',HL='hand left',HR='hand right',TL='thigh/hip left',TR='thigh/hip right',SL='lower leg left',SR='lower leg right',FL='foot left',FR='foot right')
class Fig:
    def __init__(s,glb):
        m=lies(glb); s.R=Rig(glb); s.P=m['p'].astype(float); s.J=m['j'].astype(int); s.W=m['w']/m['w'].sum(1,keepdims=True); F=np.asarray(m['f']).reshape(-1,3).astype(int)
        a,b=s.P[F[:,1]]-s.P[F[:,0]],s.P[F[:,2]]-s.P[F[:,0]]; fl=np.linalg.norm(np.cross(a,b),axis=1)/2; ok=fl>2e-6; F=F[ok]; a,b,fl=a[ok],b[ok],fl[ok]
        k=max(1,len(F)//26000); F,a,b,fl=F[::k],a[::k],b[::k],fl[::k]; s.fl=fl; e1=a/np.linalg.norm(a,axis=1,keepdims=True); y=b-(b*e1).sum(1,keepdims=True)*e1; ly=np.linalg.norm(y,axis=1); e2=y/ly[:,None]
        D=np.zeros((len(F),2,2)); D[:,0,0]=(a*e1).sum(1); D[:,0,1]=(b*e1).sum(1); D[:,1,1]=ly; s.Di=np.linalg.inv(D); u=np.unique(F); n=np.zeros(len(s.P),int); n[u]=np.arange(len(u)); s.u=u; s.F=n[F]
        dom=s.J[np.arange(len(s.J)),s.W.argmax(1)]; te=np.array([SEG.index(_teil(s.R.n[j])) for j in range(len(s.R.n))]); s.teil=te[dom[F[:,0]]]
    def miss(s,M,W):
        o=W-np.einsum('kij,kj->ki',M,s.R.P); A=np.einsum('nc,ncij->nij',s.W[s.u],M[s.J[s.u]]); p=np.einsum('nij,nj->ni',A,s.P[s.u])+np.einsum('nc,nci->ni',s.W[s.u],o[s.J[s.u]])
        a,b=p[s.F[:,1]]-p[s.F[:,0]],p[s.F[:,2]]-p[s.F[:,0]]; G=np.stack([a,b],2)@s.Di; C=np.swapaxes(G,1,2)@G; t=C[:,0,0]+C[:,1,1]; d=np.sqrt(np.maximum(0,(C[:,0,0]-C[:,1,1])**2+4*C[:,0,1]**2)); g=np.sqrt((t+d)/2); kl=np.sqrt(np.maximum(1e-9,(t-d)/2))
        x=((g>1.9)|(kl<.35)|(g/kl>3.2))*s.fl; return np.array([x[s.teil==i].sum()/s.fl[s.teil==i].sum() for i in range(len(SEG))])
FIG=[('man',Fig('../app/a/muskel/muskel.glb')),('woman',Fig('../app/a/frau/frau.glb'))]
def messe(k,schritt=10):
    C=Clip(k); V=C.V(); o={}
    for n,f in FIG:
        W=fk(f.R,V,C.r); X=[]
        T=range(0,C.n,schritt)
        for t in T: X.append(f.miss(np.stack([V[x][t].as_matrix() for x in f.R.n]),W[t]))
        X=np.array(X); i=X.argmax(0); o[n]=[(X[i[j],j],T[i[j]]/60) for j in range(len(SEG))]
    return o
if __name__=='__main__':
    a=sys.argv[1:]; ei=EIGEN+'/twist_normal.json'
    if a==['eichen']:
        K=[x['key'] for x in json.load(open('../app/a/daten.json')) if not (x['key'][0]=='r' and x['key'][1].isdigit())][::9]; A={n:[] for n,_ in FIG}
        for k in K:
            try: o=messe(k,20)
            except Exception as e: continue
            for n in A: A[n].append([x[0] for x in o[n]])
        json.dump({n:dict(p50=np.percentile(A[n],50,0).round(4).tolist(),p98=np.percentile(A[n],98,0).round(4).tolist(),zahl=len(A[n])) for n in A},open(ei,'w'),indent=0); print('done',{n:len(A[n]) for n in A}); sys.exit()
    E=json.load(open(ei))
    for k in a:
        o=messe(k); r=[f'{n}: {NAME[SEG[j]]} {o[n][j][0]*100:.0f} % at {o[n][j][1]:.2f} s (usual up to {E[n]["p98"][j]*100:.0f} %)' for n in o for j in sorted(range(len(SEG)),key=lambda j:-o[n][j][0]) if o[n][j][0]>max(E[n]['p98'][j],.015)]
        C=Clip(k); from greifer import armdrehung
        for s,n in(('Left','left'),('Right','right')):
            w=armdrehung(C,s); i=np.abs(w).argmax()
            if abs(w[i])>185: r.insert(0,f'FOREARM {n} WRUNG THE WRONG WAY ROUND: {abs(w[i]):.0f} degrees at {i/60:.2f} s (nobody can do more than 180; repair: untwist, see the guide)')
        W=C.W(); from loesen import R,I,norm
        for s,n in(('Left','left'),('Right','right')):   # wrist: angle between forearm and hand. A grip has 20 to 45 degrees; near 90 is right only when somebody leans on the hand
            fd=norm(R.off(s+'ForeArm',s+'Hand')); hd=norm(R.off(s+'Hand',s+'HandMiddle1')); g=np.degrees(np.arccos(np.clip((C.D[s+'ForeArm'].apply(fd)*C.D[s+'Hand'].apply(hd)).sum(1),-1,1))); frei=W[:,I[s+'Hand'],1]>.22; x=(g>70)&frei
            if x.mean()>.12: i=np.where(frei,g,0).argmax(); r.insert(0,f'WRIST {n} kinked: over 70 degrees in {100*x.mean():.0f} % of the time, {g[i]:.0f} degrees at {i/60:.2f} s (a grip has 20 to 45; right only when the palm carries weight)')
        print(k,'|',' ; '.join(r) or 'nothing unusual',flush=True)
