"""Last touch on finished clips, on the figure as it is shown: takes two bodies apart where their skins lie inside each other, smooths a joint that jumps, keeps limbs of one body clear of each other.
Hands and feet that rest on something keep their places. lies(key) -> Clip, clip.schreib()"""
import os,sys,json,struct,numpy as np
from scipy.ndimage import gaussian_filter1d as gl,maximum_filter1d as mx
from scipy.spatial import cKDTree
from scipy.spatial.transform import Slerp
from rig import *; from mocap import bein_ik
H=os.path.dirname(os.path.abspath(__file__)); NEU=H+'/../app/a/muskel/muskel.glb'; CL=H+'/../app/a/clips'; R=Rig(NEU); I=R.I; FPS=60
def _haut():
    b=open(NEU,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[28+n:]; T={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4'}; K={'SCALAR':1,'VEC3':3,'VEC2':2,'VEC4':4}
    def acc(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); k=K[a['type']]; return np.frombuffer(B,T[a['componentType']],a['count']*k,o).reshape(-1,k)
    A=J['meshes'][0]['primitives'][0]['attributes']; W=acc(A['WEIGHTS_0']).astype(float); return acc(A['POSITION']).astype(float),acc(A['NORMAL']).astype(float),acc(A['JOINTS_0']).astype(int),W/W.sum(1,keepdims=True)
P,N,JT,WT=_haut(); DOM=JT[np.arange(len(P)),WT.argmax(1)]
def _teil(x):
    s=x[0]
    if x in('Head','Neck'): return 'K'
    if x in('Hips','Spine','Spine1','Spine2') or x.endswith(('Shoulder','HipH')): return 'R'
    if 'Hand' in x: return 'H'+s
    if x.endswith(('Arm','ArmTw','ShouH')) and 'Fore' not in x: return 'O'+s
    if 'Fore' in x or 'ElbH' in x: return 'U'+s
    if x.endswith('UpLeg'): return 'T'+s
    if x.endswith(('KneeH','Leg')): return 'S'+s
    return 'F'+s
SEG=['K','R','OL','OR','UL','UR','HL','HR','TL','TR','SL','SR','FL','FR']; TEIL=np.array([SEG.index(_teil(R.n[j])) for j in range(66)])
SEITE={'L':'Left','R':'Right'}
LG=lambda a,b:np.linalg.norm(R.off(a,b))
class Clip:
    def __init__(s,key,wo=None):
        s.key=key; b=open(f'{wo or CL}/{key}.bin','rb').read(); hl=int.from_bytes(b[:4],'little'); h=s.h=json.loads(b[4:4+hl]); o=4+hl; n=s.n=h['n']; Q=np.zeros((n,66,4)); k=len(h['frei']); Q[:,h['frei']]=np.frombuffer(b,'<i2',n*k*4,o).reshape(n,k,4)/32767; o+=n*k*8; m=len(h['fest']); Q[:,h['fest']]=np.frombuffer(b,'<i2',m*4,o).reshape(1,m,4)/32767; o+=m*8; o+=(-(o-4-hl))%4; s.r=np.frombuffer(b,'<f4',n*3,o).reshape(n,3).astype(float).copy(); o+=n*12; s.ob=[]
        for d in h['ding']: p=np.frombuffer(b,'<f4',n*3,o).reshape(n,3).copy(); o+=n*12; q=np.frombuffer(b,'<f4',n*4,o).reshape(n,4).copy(); o+=n*16; s.ob.append([d,p,q])
        s.rest=b[o:]   # what follows the things (track of the horse) is carried along
        D={}
        for i in R.folge: q=Ro.from_quat(Q[:,i]); D[R.n[i]]=q if R.par[i]<0 else D[R.n[R.par[i]]]*q
        for x in('Left','Right'): D[x+'Arm']=D[x+'ArmTw']
        s.D={x:D[x] for x in HAUPT}; s.f={R.n[i]:Ro.from_quat(Q[:,i]) for i in range(66) if 'Hand' in R.n[i] and R.n[i] not in('LeftHand','RightHand')}; s.t=np.arange(n)/FPS
    def V(s): return voll(R,s.D,s.f)
    def W(s): return fk(R,s.V(),s.r)
    def haut(s,ids,fr=None,normal=True):
        Vv=s.V(); W=fk(R,Vv,s.r); fr=np.arange(s.n) if fr is None else fr; M=np.stack([Vv[x].as_matrix()[fr] for x in R.n],1); W=W[fr]; p=np.zeros((len(fr),len(ids),3)); nn=np.zeros_like(p) if normal else None
        for c in range(4):
            q=JT[ids,c]; g=WT[ids,c][None,:,None]; p+=g*(np.einsum('tnij,nj->tni',M[:,q],P[ids]-R.P[q])+W[:,q])
            if normal: nn+=g*np.einsum('tnij,nj->tni',M[:,q],N[ids])
        return p,(norm(nn) if normal else None)
    def hand(s,x,ziel,w=None,pol=None,dreh=None):
        """wrist x to ziel (n,3) with share w; the elbow stays on its side, the hand keeps its turn in the room (dreh=False: it goes along with the forearm)"""
        W=s.W(); S,E,Hd=(W[:,I[x+k]] for k in('Arm','ForeArm','Hand')); w=np.ones(s.n) if w is None else np.asarray(w); m=w>1e-5; Z=Hd+(ziel-Hd)*w[:,None]; po=(lambda b:norm(b+gl(b,2.5,axis=0,mode='nearest'))*.3)(E-(S+Hd)/2) if pol is None else pol; E2,Z2=ik(S,Z,LG('LeftArm','LeftForeArm'),LG('LeftForeArm','LeftHand'),po); a,f=norm(R.off(x+'Arm',x+'ForeArm')),norm(R.off(x+'ForeArm',x+'Hand')); D=s.D; h=D[x+'ForeArm'].inv()*D[x+'Hand']
        def ein(k,q): D[k]=Ro.from_quat(np.where(m[:,None],q.as_quat(),D[k].as_quat()))
        ein(x+'Arm',between(D[x+'Arm'].apply(a),E2-S)*D[x+'Arm']); ein(x+'ForeArm',between(D[x+'ForeArm'].apply(f),Z2-E2)*D[x+'ForeArm'])
        if dreh is False: ein(x+'Hand',D[x+'ForeArm']*h)
        return s
    def arm_frei(s,mi=.124):
        """no forearm and no hand inside the own trunk"""
        for x,sg in(('Left',1),('Right',-1)):
            W=s.W(); D=s.D; Hd,E=W[:,I[x+'Hand']],W[:,I[x+'ForeArm']]; u=W[:,0]+D['Hips'].apply([0,.03,0]); o=W[:,I['Spine2']]+D['Spine2'].apply([0,.10,0]); q=np.linspace(0,1,9); ax=u[:,None]+(o-u)[:,None]*q[None,:,None]; best=np.full(s.n,9.); v=np.zeros((s.n,3))
            for p in(E*.35+Hd*.65,Hd,Hd+D[x+'Hand'].apply([sg*.08,0,0])):
                d=p[:,None]-ax; l=np.linalg.norm(d,axis=-1); k=l.argmin(1); m=l.min(1)<best; best[m]=l.min(1)[m]; v[m]=norm(d[np.arange(s.n),k])[m]
            z=np.clip(mi-best,0,.12)
            oa=norm(E-W[:,I[x+'Arm']]); C_=D['Spine2']; u_=C_.inv().apply(oa); a_=u_[:,0]*sg; zu=np.degrees(np.maximum(0,np.arcsin(np.clip(-a_,-1,1))-np.arcsin(.69)))
            if zu.max()>.3:   # upper arm not further across the chest than a shoulder allows
                zu=gl(mx(zu,5),2.,mode='nearest'); q=Ro.from_rotvec(C_.apply(norm(np.cross(u_,[sg*1.,0,0])))*np.radians(zu)[:,None]); [D.__setitem__(x+k_,q*D[x+k_]) for k_ in('Arm','ForeArm','Hand')]; continue
            if z.max()<.003: continue
            z=gl(mx(z,5),2.,mode='nearest')*1.15; s.hand(x,Hd+norm(gl(v,2,axis=0,mode='nearest'))*z[:,None])
        return s
    def handgelenk(s,grenze=74):
        """no wrist bends more than grenze degrees (without the turn of the forearm)"""
        for x in('Left','Right'):
            f=norm(R.off(x+'ForeArm',x+'Hand')); F=s.D[x+'ForeArm']; rel=F.inv()*s.D[x+'Hand']; tw=twist(rel,f); d=Ro.from_rotvec(tw[:,None]*f); kn=(rel*d.inv()).as_rotvec(); g=np.linalg.norm(kn,axis=1,keepdims=True)
            if np.degrees(g.max())>grenze: s.D[x+'Hand']=F*Ro.from_rotvec(kn*np.minimum(1,np.radians(grenze)/np.maximum(g,1e-6)))*d
        return s
    def armruhe(s,x,t0,sig=3.5,breit=.12,rand=.08):
        """turns of one whole arm smoothed round the time t0"""
        w=np.clip((breit+rand-np.abs(s.t-t0))/rand,0,1); w=w*w*(3-2*w)
        for k in('Arm','ForeArm','Hand'): s.D[x+k]=misch_(s.D[x+k],weich(s.D[x+k],sig),w)
        return s
    def geraet(s,art,nr=0): return [i for i,o in enumerate(s.ob) if o[0]['art']==art][nr]
    def armschwung(s,x,lim=11.,ohne=None,zeig=True):
        """a free arm that is flung faster than an arm can swing: its turns against the chest are spread over more time until the hand stays under lim m/s (against the centre of mass). ohne (a,b): seconds that are left alone (throw, hit)"""
        from rig import schwerpunkt
        def tempo():
            W=s.W(); p=W[:,I[x+'Hand']]*.35+W[:,I[x+'HandMiddle1']]*.65-schwerpunkt(R,W); v=np.linalg.norm(np.gradient(p,1/FPS,axis=0),axis=1)
            if ohne is not None: v=np.where((s.t>=ohne[0])&(s.t<=ohne[1]),0,v)
            return v
        v0=tempo(); C0=s.D['Spine2']; alt={k:s.D[x+k] for k in('Shoulder','Arm','ForeArm','Hand')}; sig=1.5
        while tempo().max()>lim and sig<11:
            w=gl(mx((v0>lim*.72)*1.,int(2*sig+7)),2.5,mode='nearest'); w=np.clip(w*1.25,0,1)
            if ohne is not None: w=w*np.clip(np.maximum(ohne[0]-s.t,s.t-ohne[1])/.08,0,1)
            for k,q in alt.items(): z=C0.inv()*q; s.D[x+k]=C0*misch_(z,weich(z,sig),w)
            sig+=.5
        if zeig: print(f'   {x} hand {v0.max():.1f} -> {tempo().max():.1f} m/s (spread {sig-.5:.1f} frames)')
        return s
    def schlaegerdrehung(s,x,ob,halt,lim=46,mit=True,breit=5):
        """a racket that turns more than lim degrees from one frame to the next: its turn is spread, at the frame halt (hit) it stands as before; the hand goes along rigidly"""
        d,p,q=s.ob[ob]; p=np.asarray(p,float); Q=Ro.from_quat(q); g=lambda Q:np.degrees((Q[:-1].inv()*Q[1:]).magnitude()); d0=g(Q); j=int(d0.argmax()); sig=.8; N_=Q; k=np.arange(s.n)
        while g(N_).max()>lim and sig<9:
            w=np.exp(-((k-j)/(breit+2*sig))**4); Z=misch_(Q,weich(Q,sig),w)
            if halt is not None: e=(Q[halt]*Z[halt].inv()).as_rotvec(); Z=Ro.from_rotvec(np.outer(np.exp(-((k-halt)/(3+2.5*sig))**2),e))*Z
            N_=Z; sig+=.2
        print(f'   {d["art"]}: {d0.max():.0f} -> {g(N_).max():.0f} degrees a frame')
        s.ob[ob][2]=N_.as_quat()
        if mit:
            h=s.W()[:,I[x+'Hand']]; T=N_*Q.inv(); s.D[x+'Hand']=T*s.D[x+'Hand']; s.ob[ob][1]=h+T.apply(p-h)      # the wrist keeps its way, hand and racket turn about it
        return s
    def stange_frei(s,x,ob,anker,lo,hi,r=.012,luft=.012,ohne=(),sig=3,runden=8,hand=True):
        """a pole held by hand x is turned about one of its points (anker, in its own axes) until no skin lies closer than r+luft to its piece lo..hi (its y axis); the hand goes along"""
        raus=[i for i,k in enumerate(R.n) if ('Hand' in k and k.startswith(x)) or k in ohne]; ids=np.where(~np.isin(DOM,raus))[0][::4]; ges=np.zeros(s.n)
        for u in range(runden):
            p=np.asarray(s.ob[ob][1],float); Q=Ro.from_quat(s.ob[ob][2]); ax=Q.apply([0,1.,0]); o=p+Q.apply(anker); H,Nn=s.haut(ids); H=H.astype(float); z=((H-p[:,None])*ax[:,None]).sum(2); f=H-p[:,None]-z[...,None]*ax[:,None]; d=np.linalg.norm(f,axis=2); m=(z>lo)&(z<hi)&(d<.13); inn=(f*Nn).sum(2)      # f: from the pole to the skin; along the normal of the skin = the pole is under the skin
            k=np.arange(s.n); nb=48; bi=np.clip(((z-lo)/(hi-lo)*nb).astype(int),0,nb-1); d2=np.where(m,d,9.); tief=np.full(s.n,-9.); j=np.zeros(s.n,int)
            for c in range(nb):      # the nearest skin at every height of the pole
                e=np.where(bi==c,d2,9.); g=e.argmin(1); v=e[k,g]; v=np.where(v>8,-9.,np.where((inn[k,g]>.55*v)&(v<.12),v,-v)); b_=v>tief; tief=np.where(b_,v,tief); j=np.where(b_,g,j)
            t=np.maximum(0,tief+r+luft); 
            if u==0: anf=tief.max()
            if t.max()<.003: break
            n=Nn[k,j]; n=n-ax*(n*ax).sum(1,keepdims=True); hebel=z[k,j]-anker[1]; v=norm(n)*(t/np.where(np.abs(hebel)<.12,.12*np.sign(hebel+1e-9),hebel))[:,None]
            for i in np.where(t<=0)[0]:
                w_=np.arange(i-4,i+5); w_=w_%s.n if s.h.get('kreis') else w_[(w_>=0)&(w_<s.n)]; g=int(w_[t[w_].argmax()]); v[i]=v[g]*.8
            v=v/np.maximum(1,np.linalg.norm(v,axis=1,keepdims=True)/.05); v=gl(v,sig,axis=0,mode='wrap' if s.h.get('kreis') else 'nearest'); q=Ro.from_rotvec(np.cross(ax,v)); W=s.W(); h=W[:,I[x+'Hand']]
            if hand: s.D[x+'Hand']=q*s.D[x+'Hand']; w=(np.linalg.norm(v,axis=1)>1e-5)*1.; z_=o+q.apply(h-o); hd=s.D[x+'Hand']; s.hand(x,z_,w); s.D[x+'Hand']=hd; o=o+(s.W()[:,I[x+'Hand']]-z_)
            s.ob[ob][1]=o-q.apply(Q.apply(anker)); s.ob[ob][2]=(q*Q).as_quat()
        print(f'   {s.ob[ob][0]["art"]} {x}: {anf*100:.1f} cm deep before, now {tief.max()*100:.1f} after {u+1} rounds'); return s
    def flugball(s,ob,j,vor=None,nach=None,rad=.11,e=.62,ab=0,bis=None,luft=None,spinhalt=True):
        """flight of a ball under gravity with bounces: at frame j it is where it was; vor: speed just before (backwards in time until frame ab), nach: speed just after. luft(v): extra acceleration"""
        p=np.asarray(s.ob[ob][1],float).copy(); g=np.array([0,-9.81,0]); m=8; dt=1/FPS/m; bis=s.n if bis is None else bis; bes=lambda v:g+(luft(v) if luft else 0)
        for v,ri,rng in((vor,-1,range(j-1,ab-1,-1)),(nach,1,range(j+1,bis))):
            if v is None: continue
            x=p[j].copy(); v=np.array(v,float)
            for i in rng:
                for _ in range(m):
                    v2=v+bes(v)*dt*ri; x=x+(v+v2)/2*dt*ri; v=v2
                    if x[1]<rad and v[1]*ri<0:
                        x[1]=rad
                        if ri>0: q=1-.12*min(1,abs(v[1])/1.5); v=v*[q,-e,q]; v[1]=0 if abs(v[1])<.35 else v[1]
                        else: v=v*[1/.88,-1/e,1/.88]
                    if x[1]<=rad+1e-6 and abs(v[1])<.2 and ri>0: x[1]=rad; v[1]=0; v=v*(1-.35*dt)
                p[i]=x
        s.ob[ob][1]=p; return s
    def drehung(s,lo=-22,hi=172):
        """the forearm turns only as far as a forearm can (0 palm up .. 170 palm down): the hand is turned back"""
        for x,sg in(('Right',-1),('Left',1)):
            f=norm(R.off(x+'ForeArm',x+'Hand')); F=s.D[x+'ForeArm']; rel=F.inv()*s.D[x+'Hand']; tw=twist(rel,f); a=np.degrees(np.unwrap(tw))*sg; a=a-360*np.round((np.median(a)-80)/360); b=np.clip(a,lo,hi)
            if np.abs(b-a).max()>1: b=gl(b,2,mode='nearest'); kn=rel*Ro.from_rotvec(tw[:,None]*f).inv(); s.D[x+'Hand']=F*kn*Ro.from_rotvec(np.radians(b*sg)[:,None]*f)
        return s
    def beuge(s,grenze=148):
        """no elbow folds further than grenze degrees: the hand moves away from the shoulder"""
        a,b=LG('LeftArm','LeftForeArm'),LG('LeftForeArm','LeftHand'); lo=np.sqrt(a*a+b*b+2*a*b*np.cos(np.radians(grenze)))
        for x in('Left','Right'):
            W=s.W(); v=W[:,I[x+'Hand']]-W[:,I[x+'Arm']]; l=np.linalg.norm(v,axis=1); z=np.maximum(0,lo-l)
            if z.max()>.002: z=gl(mx(z,5),2,mode='nearest')*1.1; s.hand(x,W[:,I[x+'Hand']]+norm(v+.4*norm(W[:,I[x+'Hand']]-W[:,I[x+'ForeArm']])*l[:,None])*z[:,None])
        return s
    def fussgelenk(s,mi=52,ma=146):
        """ankle within what a foot can do (90 = square); the ball of the foot keeps its place"""
        B=np.array([0,-.079,.115])
        for x in('Left','Right'):
            for _ in range(3):
                W=s.W(); A=W[:,I[x+'Foot']]; sh=norm(A-W[:,I[x+'Leg']]); w=np.degrees(np.arccos(np.clip(-(sh*s.D[x+'Foot'].apply([0,0,1.])).sum(1),-1,1))); z=np.clip(mi-w,0,50)-np.clip(w-ma,0,50)
                if np.abs(z).max()<.5: break
                z=gl(np.where(np.abs(z)>0,z*1.15,0),1.2,mode='nearest')*1.15; E=Ro.from_euler('X',z[:,None],degrees=True); b=A+s.D[x+'Foot'].apply(B); s.D[x+'Foot']=s.D[x+'Foot']*E; auf=np.clip((b[:,1]-.03)/.08,0,1); s.D[x+'ToeBase']=s.D[x+'ToeBase']*Ro.from_euler('X',(z*auf)[:,None],degrees=True); s.fuss(x,b-s.D[x+'Foot'].apply(B),(np.abs(z)>.05)*1.)
        return s
    def boden(s,tief=.010,teile=('UL','UR','HL','HR','OL','OR','FL','FR','SL','SR')):
        """arms and feet out of the floor: wrist, elbow or ankle give way upwards"""
        ids={t:np.where(TEIL[DOM]==SEG.index(t))[0][::3] for t in teile}
        for _ in range(5):
            ruhe=True
            y={t:np.maximum(0,-tief-s.haut(i,normal=False)[0][:,:,1].min(1)) for t,i in ids.items()}
            for q in'LR':
                x=SEITE[q]; a=max((y[k+q] for k in('U','H') if k+q in y),key=lambda v:v.max(),default=np.zeros(s.n)); a=np.maximum(y.get('U'+q,0*a),y.get('H'+q,0*a)); e=np.maximum(y.get('U'+q,0*a),y.get('O'+q,0*a)); hoch=lambda v:gl(mx(v,5),2,mode='nearest')*1.2
                if a.max()>.003 or e.max()>.003:
                    ruhe=False; W=s.W(); S,E,Hd=(W[:,I[x+k]] for k in('Arm','ForeArm','Hand')); b=E-(S+Hd)/2; b=norm(b+gl(b,2.5,axis=0,mode='nearest'))*np.maximum(np.linalg.norm(b,axis=1,keepdims=True),.06); u=np.array([0,1.,0]); s.hand(x,Hd+np.outer(hoch(a),u),pol=b+np.outer(hoch(e)*2.5,u))
                f=np.maximum(y.get('F'+q,0*a),y.get('S'+q,0*a)*.8)
                if f.max()>.003: ruhe=False; W=s.W(); s.fuss(x,W[:,I[x+'Foot']]+np.outer(hoch(f),[0,1.,0]))
            if ruhe: break
        return s
    def rueckarm(s,mi=-.84):
        """no upper arm further behind the back than a shoulder allows"""
        for x,sg in(('Left',1),('Right',-1)):
            W=s.W(); C_=s.D['Spine2']; u=C_.inv().apply(norm(W[:,I[x+'ForeArm']]-W[:,I[x+'Arm']])); e=np.minimum(0,u[:,2]-mi)
            if e.min()>-.002: continue
            e=-gl(mx(-e,5),2,mode='nearest')*1.2; z=u.copy(); z[:,2]-=e; z[:,0]+=sg*np.abs(e)*.6; q=between(C_.apply(u),C_.apply(norm(z))); [s.D.__setitem__(x+k,q*s.D[x+k]) for k in('Arm','ForeArm','Hand')]
        return s
    def fuss(s,x,ziel,w=None,knie=None):
        """ankle x to ziel; the foot keeps its turn"""
        W=s.W(); U,K,A=(W[:,I[x+k]] for k in('UpLeg','Leg','Foot')); w=np.ones(s.n) if w is None else np.asarray(w); m=w>1e-5; Z=A+(ziel-A)*w[:,None]; g=norm(A-U); po=norm(K-U); po=po-g*(po*g).sum(1,keepdims=True); l=np.linalg.norm(po,axis=1,keepdims=True); po=po+s.D[x+'UpLeg'].apply([0,0,1.])*np.clip(.22-l,.02,1)
        if knie is not None: po=po+knie
        E=dict(s.D); bein_ik(R,E,x,U,Z,po)
        for k in('UpLeg','Leg'): s.D[x+k]=Ro.from_quat(np.where(m[:,None],E[x+k].as_quat(),s.D[x+k].as_quat()))
        return s
    def schieb(s,de,haende=(1,1),fuesse=(1,1)):
        """the body moves by de (n,3); hands and feet keep their places with the shares given (numbers or (n))"""
        W=s.W(); s.r=s.r+de; W2=s.W()
        for x,b,f in(('Left',haende[0],fuesse[0]),('Right',haende[1],fuesse[1])):
            b,f=(np.broadcast_to(np.asarray(q,float),(s.n,))[:,None] for q in(b,f)); s.fuss(x,W2[:,I[x+'Foot']]*(1-f)+W[:,I[x+'Foot']]*f); s.hand(x,W2[:,I[x+'Hand']]*(1-b)+W[:,I[x+'Hand']]*b)
        return s
    def glatt(s,was,t0,sig=2.5,breit=.12,rand=.08):
        """takes a jump out of the path of a joint ('LeftHand','RightFoot'...) or of the whole pose ('alles') round the time t0"""
        w=np.clip((breit+rand-np.abs(s.t-t0))/rand,0,1); w=w*w*(3-2*w)
        if was=='alles':
            for k in HAUPT: s.D[k]=misch_(s.D[k],weich(s.D[k],sig),w)
            s.r=s.r+(gl(s.r,sig,axis=0,mode='nearest')-s.r)*w[:,None]; return s
        W=s.W(); x='Left' if was[0]=='L' else 'Right'; a=W[:,I[was]]-s.r; z=s.r+a+(gl(a,sig,axis=0,mode='nearest')-a)*w[:,None]
        if 'Hand' in was: s.hand(x,z,(w>0)*1.,dreh=False)
        else: s.fuss(x,z,(w>0)*1.)
        return s
    def verteile(s,x,t0,t1,rand=.25,bezug='Spine2'):
        """the arm x goes the same way between t0 and t1, but evenly: the pose of the arm (seen from the trunk) is played at the speed that makes the hand run smoothly. rand: share of the time for starting and for slowing down"""
        i,j=int(round(t0*FPS)),int(round(t1*FPS)); m=j-i; C_=s.D[bezug]; W=s.W(); h=C_.inv().apply(W[:,I[x+'Hand']]-W[:,I[bezug]]); l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(h[i:j+1],axis=0),axis=1))]+np.arange(m+1)*1e-6; u=np.arange(m+1)/m
        v=np.minimum(1,np.minimum(u,1-u)/max(rand,1e-3)); v=v*v*(3-2*v); va,vb=l[1]*m/l[-1],(l[-1]-l[-2])*m/l[-1]; ru=np.clip(u/max(rand,1e-3),0,1); rb=np.clip((1-u)/max(rand,1e-3),0,1); v=v+min(va,1)*(1-ru)**2+min(vb,1)*(1-rb)**2; q=np.r_[0,np.cumsum((v[1:]+v[:-1])/2)]; z=np.interp(q/q[-1]*l[-1],l,np.arange(m+1))+i
        for k in('Arm','ForeArm','Hand'): rel=C_.inv()*s.D[x+k]; neu=C_[i:j+1]*Slerp(np.arange(s.n),rel)(z); a=s.D[x+k].as_quat(); a[i:j+1]=neu.as_quat(); s.D[x+k]=Ro.from_quat(a)
        return s
    def bruecke(s,x,t0,t1,bezug='Spine2',teile=('Arm','ForeArm','Hand')):
        """the arm x goes the short way from its pose at t0 to its pose at t1 (seen from the trunk), soft at both ends"""
        i,j=int(round(t0*FPS)),int(round(t1*FPS)); C_=s.D[bezug]; u=np.arange(j-i+1)/(j-i); u=u*u*(3-2*u)
        for k in teile: rel=C_.inv()*s.D[x+k]; v=(rel[i].inv()*rel[j]).as_rotvec(); a=s.D[x+k].as_quat(); a[i:j+1]=(C_[i:j+1]*rel[i]*Ro.from_rotvec(np.outer(u,v))).as_quat(); s.D[x+k]=Ro.from_quat(a)
        return s
    def ellbogen(s,x,keys,w=None,ob=(),bis=None,ab=0):
        """elbow x at the angles keys {t: degrees} with the share w {t: 0..1}: the hand goes along the line from the shoulder, its turn against the room stays. ob: things that lie in the hand and go along (frames ab..bis)"""
        f=lambda k:np.interp(s.t,*zip(*sorted(k.items()))); W=s.W(); S,E,Hd=(W[:,I[x+k]] for k in('Arm','ForeArm','Hand')); a,b=LG('LeftArm','LeftForeArm'),LG('LeftForeArm','LeftHand'); g_=gl(f(keys),1.5,mode='nearest'); l=np.sqrt(a*a+b*b+2*a*b*np.cos(np.radians(g_))); w=np.ones(s.n) if w is None else gl(f(w),1.5,mode='nearest'); v=norm(Hd-S); z=s.halten(x,ob,bis,ab) if len(ob) else None; s.hand(x,S+v*l[:,None],w)
        if z: z()
        return s
    def gelenk(s,k,t0,t1,grad,achse,ein=.12,aus=.12):
        """turns the parts k together by grad degrees about achse (room, or (n,3)) while t0..t1"""
        w=np.clip((s.t-t0+ein)/ein,0,1)*np.clip((t1+aus-s.t)/aus,0,1); w=w*w*(3-2*w); q=Ro.from_rotvec(np.broadcast_to(np.asarray(achse,float),(s.n,3))*np.radians(grad*w)[:,None]); [s.D.__setitem__(x,q*s.D[x]) for x in k]; return s
    def zeit(s,tempo):
        """plays the clip at the speed tempo(t) (1 = as it is, .5 = half as fast); phases, contact and things go along"""
        u=[0.]
        while u[-1]<s.n-1: u.append(u[-1]+float(tempo(u[-1]/FPS)))
        u=np.clip(np.array(u),0,s.n-1); X_=np.arange(s.n); m=len(u); ip=lambda p:np.stack([np.interp(u,X_,p[:,c]) for c in range(3)],1); zt=lambda x:round(float(np.interp(x*FPS,u,np.arange(m))/FPS),3)
        s.D={k:Slerp(X_,v)(u) for k,v in s.D.items()}; s.r=ip(s.r); s.ob=[[d,ip(p),Slerp(X_,Ro.from_quat(q))(u).as_quat()] for d,p,q in s.ob]; s.f={k:Slerp(X_,v)(u) if len(v)==s.n else v for k,v in s.f.items()}; s.n=m; s.t=np.arange(m)/FPS; h=s.h; h['n']=m; h['phasen']=[[a,zt(b),zt(c)] for a,b,c in h['phasen']]
        for k in('kontakt','ballstoss'):
            if h.get(k) is not None and not isinstance(h[k],(list,dict,bool)): h[k]=zt(h[k])
        for k in('staub','treffer'):
            if isinstance(h.get(k),dict) and 't' in h[k]: h[k]['t']=zt(h[k]['t'])
        for d,_,_ in s.ob:
            if d.get('sicht'): d['sicht']=[zt(x) if x*FPS<s.n else x for x in d['sicht']]
        return s
    def ding_raus(s,ob,r,ab=0,bis=None,tief=.010,sig=1.2,nur=None,flach=False,sicher=0.):
        """a ball does not lie in the body: its middle goes away from the nearest skin until it is only tief deep. nur: parts of the body ('FR','HL' ...) that count; flach: only sideways (the ball rolls)"""
        bis=s.n if bis is None else bis; ids=np.arange(0,len(P),2) if nur is None else np.where(np.isin(TEIL[DOM],[SEG.index(x) for x in nur]))[0]; fr=np.arange(ab,bis); q=s.haut(ids,fr,False)[0]; p=s.ob[ob][1]; z=p[ab:bis].astype(float).copy(); T=[cKDTree(x) for x in q]
        for rd in range(4):
            for i in range(len(fr)):
                for _ in range(25):
                    d,k=T[i].query(z[i]); e=r-tief+sicher-d
                    if e<.0005: break
                    v=z[i]-q[i][k]; v=v*[1,0,1] if flach else v; z[i]+=v/max(np.linalg.norm(v),1e-6)*min(e*1.05+.0005,.02)
            if rd<3: de=gl(z-p[ab:bis],sig,axis=0,mode='nearest'); z=p[ab:bis]+de
        print('   ball moved out by at most %.1f cm at %.2f s'%(np.linalg.norm(z-p[ab:bis],axis=1).max()*100,(ab+np.linalg.norm(z-p[ab:bis],axis=1).argmax())/FPS)); s.ob[ob][1][ab:bis]=z; return s
    def stab_hoch(s,ob,oben,sicher=.002,sig=3.,kreis=False,fern=9.):
        """a stick (club, bat) does not go through the floor: it is tilted about the upper hand (oben: 'Left' or 'Right', its place is the origin of the stick) until its lowest point is on the floor; the other hand goes along where it holds"""
        import json; d,p,q=s.ob[ob]; G=json.load(open(H+'/pruefung/geraete_punkte.json')); g=np.array(G[json.dumps({x:v for x,v in d.items() if x!='sicht'},sort_keys=True)],float)/1000; Q=Ro.from_quat(q); w=np.einsum('tij,nj->tni',Q.as_matrix(),g); y=w[:,:,1]+p[:,1:2]; k=y.argmin(1); t=np.arange(s.n); tip=w[t,k]; e=np.maximum(0,sicher-y.min(1)); l=np.linalg.norm(tip*[1,0,1],axis=1); a=e/np.maximum(l,.15); a=mx(a,5,mode='wrap' if kreis else 'nearest'); a=np.maximum(gl(a,sig,mode='wrap' if kreis else 'nearest'),0)*1.06
        ax=np.cross(tip,[0,1.,0]); ax=norm(gl(norm(ax),2.,axis=0,mode='wrap' if kreis else 'nearest')); dq=Ro.from_rotvec(ax*a[:,None]); un='Right' if oben=='Left' else 'Left'; W=s.W(); sg=1 if un=='Left' else -1; h=W[:,I[un+'Hand']]; pa=h+s.D[un+'Hand'].apply([sg*.085,0,.03]); ach=Q.apply([0,1.,0]); v=pa-p; ab=np.linalg.norm(v-(v*ach).sum(1,keepdims=True)*ach,axis=1); wh=np.clip((fern-ab)/.03,0,1)
        s.ob[ob][2]=(dq*Q).as_quat(); s.D[un+'Hand']=Ro.from_rotvec(ax*(a*wh)[:,None])*s.D[un+'Hand']; s.hand(un,p+dq.apply(h-p),wh); print('   stick lifted by at most %.1f cm at %.2f s, turned %.0f degrees'%(e.max()*100,e.argmax()/FPS,np.degrees(a.max()))); return s
    def halten(s,x,wo,bis=None,ab=0):
        """remembers how things lie in a hand before it is moved; the function given back puts them there again (frames ab..bis, then the old way with the difference fading)"""
        W=s.W(); q0=s.D[x+'Hand']; h0=W[:,I[x+'Hand']]; rel=[(k,q0.inv().apply(s.ob[k][1]-h0),q0.inv()*Ro.from_quat(s.ob[k][2])) for k in wo]; bis=s.n if bis is None else bis
        def zurueck():
            W=s.W(); q=s.D[x+'Hand']; h=W[:,I[x+'Hand']]
            for k,p,r in rel: P_=h+q.apply(p); Q_=(q*r).as_quat(); s.ob[k][1][ab:bis]=P_[ab:bis]; s.ob[k][2][ab:bis]=Q_[ab:bis]
        return zurueck
    def schreib(s,key=None,**kopf):
        L=lokal(R,s.V()); vor=np.where((L[1:]*L[:-1]).sum(-1)<0,-1,1); L[1:]*=np.cumprod(vor,0)[...,None]; fest=[i for i in range(66) if np.ptp(L[:,i],0).max()<1e-5]; frei=[i for i in range(66) if i not in fest]; buf=bytearray(); buf+=np.round(L[:,frei]*32767).astype('<i2').tobytes(); buf+=np.round(L[0,fest]*32767).astype('<i2').tobytes(); buf+=b'\0'*(-len(buf)%4); buf+=s.r.astype('<f4').tobytes()
        for d,p,q in s.ob: buf+=np.asarray(p,'<f4').tobytes()+np.asarray(q,'<f4').tobytes()
        if s.rest and s.n==s.h['n']: buf+=s.rest
        h=dict(s.h,n=s.n,frei=frei,fest=fest,ding=[d for d,_,_ in s.ob],**kopf); h=json.dumps(h).encode(); h+=b' '*(-(len(h)+4)%4); open(f'{os.environ.get("CLIPZIEL",CL)}/{key or s.key}.bin','wb').write(len(h).to_bytes(4,'little')+h+bytes(buf)); return s
def boden_(a,d,h):
    """a moved by d, but not deeper than h over the floor (or than it was)"""
    z=a+d; z[:,1]=np.maximum(z[:,1],np.minimum(h,a[:,1])); return z
def misch_(a,b,w): return a*Ro.from_rotvec((a.inv()*b).as_rotvec()*np.asarray(w)[:,None])
def weich(q,sig):
    x=q.as_quat().copy(); x[1:]*=np.cumprod(np.where((x[1:]*x[:-1]).sum(1)<0,-1,1))[:,None]; return Ro.from_quat(gl(x,sig,axis=0,mode='nearest'))
_beweg=dict(K=.5,R=.10,OL=.45,OR=.45,UL=1.,UR=1.,HL=1.,HR=1.,TL=.30,TR=.30,SL=.5,SR=.5,FL=.8,FR=.8)
IA=np.arange(0,len(P),4); IB=np.arange(1,len(P),9)
def kontakte(A,B,tief,ia=IA,ib=IB,nah=.16):
    """for every frame: list of (part of A, part of B, depth beyond tief, push direction for B, point)"""
    pa,na=A.haut(ia); pb,nb=B.haut(ib); pa2,na2=A.haut(ib); pb2,nb2=B.haut(ia); n=min(A.n,B.n); o=[]
    for t in range(n):
        l={}
        for p,nn,ip,q,iq,sg in((pa[t],na[t],ia,pb[t],ib,1),(pb2[t],nb2[t],ia,pa2[t],ib,-1)):
            lo,hi=q.min(0)-.02,q.max(0)+.02; m0=((p>lo)&(p<hi)).all(1)
            if m0.sum()<4: continue
            k0=np.where(m0)[0]; d,i=cKDTree(p[k0]).query(q,distance_upper_bound=nah); m=np.where(np.isfinite(d))[0]
            if not len(m): continue
            i=k0[i[m]]; v=q[m]-p[i]; z=(v*nn[i]).sum(1); c=np.where((z<-tief)&(-z>d[m]*.55))[0]
            for j in c:
                a,b=TEIL[DOM[ip[i[j]]]],TEIL[DOM[iq[m[j]]]]; key=(a,b) if sg>0 else (b,a); l.setdefault(key,[]).append((-z[j]-tief,nn[i[j]]*sg,q[m[j]]))
        o.append(l)
    return o
def griffe_(A,B,nah=.065):
    """hands that hold an arm of the other body: (holder, hand, other, arm, place along the arm, share over time)"""
    o=[]
    for X,Y in((A,B),(B,A)):
        W,V=X.W(),Y.W()
        for x,sg in(('Left',1),('Right',-1)):
            h=W[:,I[x+'Hand']]+X.D[x+'Hand'].apply([sg*.09,0,.03])
            for y in('Left','Right'):
                for teil,(a,b) in enumerate((('ForeArm','Hand'),('Arm','ForeArm'))):
                    n=min(len(h),len(V)); p,q=V[:n,I[y+a]],V[:n,I[y+b]]; t=np.clip(((h[:n]-p)*(q-p)).sum(1)/((q-p)**2).sum(1),0,1); d=np.linalg.norm(p+(q-p)*t[:,None]-h[:n],axis=1); w=np.clip((nah+.02-d)/.02,0,1); w=gl(-mx(-w,7),2.5,mode='nearest')
                    if (w>.8).sum()>9: o.append((X,x,sg,Y,y,teil,gl(t,3,mode='nearest'),w))
    return o
def festhalten(G,ziel=(.050,.066)):
    """hands and held arms come together again, each half of the way"""
    for X,x,sg,Y,y,teil,t,w in G:
        W,V=X.W(),Y.W(); n=len(t); h=W[:n,I[x+'Hand']]+X.D[x+'Hand'][:n].apply([sg*.09,0,.03]); a,b=(('ForeArm','Hand'),('Arm','ForeArm'))[teil]; p=V[:n,I[y+a]]*(1-t)[:,None]+V[:n,I[y+b]]*t[:,None]; v=p-h; d=np.linalg.norm(v,axis=1,keepdims=True); c=v/np.maximum(d,1e-6)*np.maximum(0,d-ziel[teil])*w[:,None]
        if np.abs(c).max()<.004: continue
        c=gl(c,1.5,axis=0,mode='nearest'); voll_=lambda c,m:np.concatenate([c,np.repeat(c[-1:],m-n,0)]) if m>n else c
        X.hand(x,W[:,I[x+'Hand']]+voll_(c*.55,X.n)); f=np.clip(t,.4,1)[:,None] if teil==0 else 1.
        Y.hand(y,V[:,I[y+'Hand']]-voll_(c*.55/f,Y.n))
def trennen(A,B,tief=.012,runden=14,gang=1.,sig=2.5,beweg=None,beweg_b=None,still=None,fest=None,arme_mit=.0,zeig=True,wo=None,raum=None,halten=True):
    """moves limbs (and, less, the trunks) of two bodies apart until no skin lies deeper than tief in the other one. beweg: how easily the parts of A give way (beweg_b: of B). fest: {'A':(left hand,right hand,left foot,right foot) shares that keep their place when the body moves}"""
    ma={**_beweg,**(beweg or {})}; mb={**_beweg,**(beweg_b if beweg_b is not None else beweg or {})}; n=min(A.n,B.n); fest=fest or {}; wo=np.ones(n) if wo is None else wo
    G=griffe_(A,B) if halten else []
    if zeig: print('   holds:',[(('A' if X is A else 'B')+x,y+('ForeArm','Arm')[z],f'{t_:.2f} s') for X,x,_,Y,y,z,t,w in G for t_ in [(w>.5).sum()/FPS]])
    for r_ in range(runden):
        K=kontakte(A,B,tief,*((IA,IB) if r_>=runden-4 else (IA[::2],IB[::2]))); tiefst=max([max(x[0] for x in v) for l in K for v in l.values()]+[0]); 
        if zeig and r_ in(0,runden-1): print(f'   round {r_}: deepest {100*(tiefst+tief):.1f} cm, frames touched {sum(bool(l) for l in K)}',*[f'{SEG[a]}x{SEG[b]} {100*(d+tief):.1f}@{t/60:.2f}' for d,a,b,t in sorted({(a,b):(max(x[0] for x in l[(a,b)]),a,b,t) for d_,a,b,t,l in sorted(((max(x[0] for x in l[(a,b)]),a,b,t,l) for t,l in enumerate(K) for a,b in l),key=lambda z:z[0])}.values(),reverse=True)[:6]])
        if tiefst<.002: break
        for C_,mm,mo,seite,name in((A,ma,mb,-1,'A'),(B,mb,ma,1,'B')):
            W=C_.W(); Z={k:np.zeros((C_.n,3)) for k in SEG}; ell={x:np.zeros((C_.n,3)) for x in'LR'}
            for t,l in enumerate(K):
                for (a,b),v in l.items():
                    eig,oth=(SEG[a],SEG[b]) if name=='A' else (SEG[b],SEG[a]); v=sorted(v,key=lambda x:-x[0])[:6]; g=np.array([x[0] for x in v]); d=norm((np.array([x[1] for x in v])*g[:,None]).sum(0))*g[0]*seite; p=np.average([x[2] for x in v],axis=0,weights=g); an=mm[eig]/(mm[eig]+mo[oth]+1e-9); d=d*an*wo[t]*gang
                    x=eig[1:]; s_=SEITE.get(x)
                    if eig[0] in'UHO' and s_:
                        S,E,Hd=W[t,I[s_+'Arm']],W[t,I[s_+'ForeArm']],W[t,I[s_+'Hand']]
                        if eig[0]=='O': f=np.clip((p-S)@(E-S)/((E-S)@(E-S)),.35,1); e=d/f; k='O'+x; Z[k][t]=e if np.linalg.norm(e)>np.linalg.norm(Z[k][t]) else Z[k][t]
                        else: f=1. if eig[0]=='H' else np.clip((p-E)@(Hd-E)/((Hd-E)@(Hd-E)),.0,1); k='H'+x; h_=d/max(f,.45); Z[k][t]=h_ if np.linalg.norm(h_)>np.linalg.norm(Z[k][t]) else Z[k][t]; k='O'+x; e=d*(1-f); Z[k][t]=e if np.linalg.norm(e)>np.linalg.norm(Z[k][t]) else Z[k][t]
                    else:
                        if np.linalg.norm(d)>np.linalg.norm(Z[eig][t]): Z[eig][t]=d
            f=fest.get(name,(0,0,None,None)); un=[]
            for x_,q in(('Left',f[2]),('Right',f[3])): h_=np.minimum(W[:,I[x_+'ToeBase'],1]-.03,W[:,I[x_+'Foot'],1]-.085); un.append(np.clip(1-(h_-.02)/.06,0,1) if q is None else np.broadcast_to(np.asarray(q,float),(C_.n,)))
            def weg(z):
                l=np.linalg.norm(z,axis=1); 
                if l.max()<1e-4: return None
                z2=z.copy()
                for t in np.where(l<1e-9)[0]:
                    a,b=max(0,t-3),min(C_.n,t+4); j=a+int(l[a:b].argmax()); z2[t]=z[j]*.7
                return gl(z2,sig,axis=0,mode='nearest')*1.15
            d=weg(Z['R']+Z['TL']*.5+Z['TR']*.5)
            if d is not None:
                if raum is not None: d=d*np.array(raum)
                tief_=np.clip((.75-C_.r[:,1])/.2,0,1); d[:,1]=np.maximum(d[:,1],0)*tief_*.8      # nobody is pushed into the floor or lifted off his feet
                C_.schieb(d,(f[0],f[1]),un)
            for x,u in(('L',un[0]),('R',un[1])):
                s_=SEITE[x]; W=C_.W(); d=weg(Z['S'+x]+Z['F'+x]); kn=weg(Z['T'+x]*.6+Z['S'+x]*.5)
                if d is not None: C_.fuss(s_,boden_(W[:,I[s_+'Foot']],d*(1-u)[:,None],.065),knie=None if kn is None else kn*8)
                elif kn is not None: C_.fuss(s_,W[:,I[s_+'Foot']],knie=kn*8)
                W=C_.W(); h_=weg(Z['H'+x]); e=weg(Z['O'+x]); S,E,Hd=(W[:,I[s_+k]] for k in('Arm','ForeArm','Hand'))
                if h_ is not None or e is not None:
                    h_=0*E if h_ is None else h_; e=0*E if e is None else e; b_=E-(S+Hd)/2; b_=norm(b_+gl(b_,2.5,axis=0,mode='nearest'))*np.maximum(np.linalg.norm(b_,axis=1,keepdims=True),.06); m=norm(b_+e*1.5)*.3; C_.hand(s_,boden_(Hd,h_+e*.35,.05),pol=m)
            C_.arm_frei()
            d=weg(Z['K'])
            if d is not None:
                for k_,h_ in(('Neck',.6),('Head',1.)):
                    v=C_.D['Neck'].apply([0,.17,0]); q=between(v,v+d*h_); C_.D[k_]=q*C_.D[k_]
        if r_<runden-1: festhalten(G)
    for C_ in(A,B): C_.beuge().boden().drehung().handgelenk()
    return A,B
def eigen(A,x='Right',sig=2.5,mi=.075):
    """shins of one body: the leg x gives way until the two shin bones are mi apart"""
    for _ in range(6):
        W=A.W(); s=np.linspace(0,1,15); a=W[:,I['LeftLeg']][:,None]+(W[:,I['LeftFoot']]-W[:,I['LeftLeg']])[:,None]*s[None,:,None]; b=W[:,I['RightLeg']][:,None]+(W[:,I['RightFoot']]-W[:,I['RightLeg']])[:,None]*s[None,:,None]; d=np.linalg.norm(a[:,:,None]-b[:,None],axis=-1); k=d.reshape(A.n,-1).argmin(1); i,j=np.divmod(k,15); m=d.reshape(A.n,-1).min(1); t=np.arange(A.n); v=b[t,j]-a[t,i]; f=s[j]; e=np.maximum(0,mi-m)
        if e.max()<.001: break
        if x=='Left': v=-v; f=s[i]
        z=norm(v)*(mx(e,5)/np.maximum(f,.3))[:,None]; z=gl(z,sig,axis=0,mode='nearest')*1.1; A.fuss(x,W[:,I[x+'Foot']]+z)
    print('   shins at least',m.min().round(3)); return A
