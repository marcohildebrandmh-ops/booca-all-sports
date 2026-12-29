"""CMU motion capture (BVH) -> muscle figure. The lengths differ, so directions are taken over, and feet are set by IK on the scaled path."""
import numpy as np
from rig import *
def lade(f):
    h,m=open(f).read().split('MOTION'); names=[];par=[];off=[];ch=[];st=[];cur=-1
    for l in h.splitlines():
        a=l.split()
        if not a: continue
        if a[0] in('ROOT','JOINT','End'): names.append(a[1] if a[0]!='End' else names[cur]+'_E'); par.append(st[-1] if st else -1); off.append(None); ch.append([]); cur=len(names)-1
        elif a[0]=='{': st.append(cur)
        elif a[0]=='}': st.pop(); cur=st[-1] if st else -1
        elif a[0]=='OFFSET': off[cur]=[float(x) for x in a[1:]]
        elif a[0]=='CHANNELS': ch[cur]=a[2:]
    L=m.strip().splitlines(); dt=float(L[1].split()[-1]); A=np.array([[float(x) for x in l.split()] for l in L[2:]]); n=len(A); W={};Q={};i=0
    for j,k in enumerate(names):
        pos=np.repeat(np.array(off[j])[None],n,0); loc=Ro.identity(n); c=ch[j]
        if c:
            d=A[:,i:i+len(c)]; i+=len(c)
            if len(c)==6: pos=d[:,:3]; c=c[3:]; d=d[:,3:]
            loc=Ro.from_euler(''.join(x[0] for x in c),d,degrees=True)
        if par[j]<0: Q[k]=loc; W[k]=pos
        else: p=names[par[j]]; Q[k]=Q[p]*loc; W[k]=W[p]+Q[p].apply(pos)
    return dict(dt=dt,W=W,Q=Q)
def uebertrag(rig,f,a,e,fps=60,tempo=1,dreh=0,boden=True,fuss_ik=True,hoch=0,stand=None,flach=None,knie=True):
    """frames a..e of a file. dreh: turn about y in degrees. returns D (main joints), root"""
    b=lade(f); W,Q=b['W'],b['Q']; ti=np.arange(a,e,1/(b['dt']*fps)*tempo); ti=ti[ti<=e]; Y=Ro.from_euler('y',dreh,degrees=True); n=len(ti); idx=np.arange(len(W['Hips']))
    def pos(k): p=np.stack([np.interp(ti,idx,W[k][:,c]) for c in range(3)],1); return p
    def rot(k): r=Slerp(idx,Q[k])(ti); return r
    T={k:W[k][0] for k in W}; bein=lambda s:np.linalg.norm(T[s+'UpLeg']-T[s+'Leg'])+np.linalg.norm(T[s+'Leg']-T[s+'Foot']); zb=np.linalg.norm(rig.off('LeftUpLeg','LeftLeg'))+np.linalg.norm(rig.off('LeftLeg','LeftFoot')); sc=zb/bein('Left')
    d=lambda k:Y*(rot(k)*Q[k][0].inv()); D={}
    for z,q in(('Hips','Hips'),('Spine','LowerBack'),('Spine1','Spine'),('Spine2','Spine1'),('Neck','Neck1'),('Head','Head')): D[z]=d(q)
    ein=lambda v:np.repeat(np.array(v,float)[None],n,0)
    sup={'Left':Ro.from_euler('x',90,degrees=True),'Right':Ro.from_euler('x',90,degrees=True)}   # palm forward at rest -> palm down
    for s in('Left','Right'):
        D[s+'Shoulder']=half(D['Spine2'],d(s+'Shoulder'),.85)
        for z,q in((s+'Arm',s+'ForeArm'),(s+'ForeArm',s+'Hand'),(s+'UpLeg',s+'Leg'),(s+'Leg',s+'Foot')):
            c=between(norm(rig.off(z,q)),norm((T[q]-T[z])[None])); D[z]=d(z)*c
        fd=norm(rig.off(s+'Hand',s+'HandMiddle1')); hs=norm(T[s+'HandIndex1']-T[s+'Hand'])[None]; D[s+'Hand']=d(s+'Hand')*between(sup[s].apply(fd),hs)*sup[s]
        D[s+'Foot']=d(s+'Foot'); D[s+'ToeBase']=d(s+'ToeBase')
    schluesselbein(D,rig)
    zeh=np.concatenate([W[s+'ToeBase_E'][1:,1] for s in('Left','Right')]); fl=np.percentile(zeh,3) if boden else 0
    H=pos('Hips'); hip_m=(pos('LeftUpLeg')+pos('RightUpLeg'))/2; root=Y.apply(hip_m*sc-[0,fl*sc,0]); root=root-D['Hips'].apply((rig.off('Hips','LeftUpLeg')+rig.off('Hips','RightUpLeg'))/2)
    # sole: the ankle of the figure lies higher above the toes than that of the source
    ank=rig.P[rig.I['LeftFoot']][1]; qa=(T['LeftFoot'][1]-T['LeftToeBase_E'][1])*sc; root[:,1]+=hoch
    if fuss_ik:
        # the sole must lie flat while the foot stands: the feet of the source have their own zero, take it from the quiet frames
        for s in('Left','Right'):
            a=pos(s+'Foot')*sc; v=np.linalg.norm(np.gradient(a,axis=0),axis=1)*fps; z=pos(s+'ToeBase_E')[:,1]*sc-fl*sc; still=(v<max(.12,np.percentile(v,12)))&(z<.05)
            if stand: still=np.zeros(n,bool); still[slice(*stand)]=True
            if still.sum()>3:
                f=D[s+'Foot'][still].apply([0,0,1.]); w0=np.median(np.degrees(np.arcsin(-f[:,1]))); D[s+'Foot']=D[s+'Foot']*Ro.from_euler('x',-w0,degrees=True); D[s+'ToeBase']=D[s+'ToeBase']*Ro.from_euler('x',-w0,degrees=True); print('  foot zero',s,w0.round(1),'deg from',still.sum())
        W0=fk(rig,voll(rig,D,None),root); Zz={}
        for s in('Left','Right'):
            z=Y.apply(pos(s+'Foot')*sc-[0,fl*sc,0]); z=z+D[s+'Foot'].apply([0,ank-qa-.012,0])+[0,hoch,0]
            if stand: z[:,1]+=ank-np.median(z[slice(*stand),1])
            if s==flach:   # this foot stays on the ground all the time: only its turn is kept
                f=D[s+'Foot'].apply([0,0,1.]); D[s+'Foot']=Ro.from_euler('y',np.unwrap(np.arctan2(f[:,0],f[:,2]))[:,None]); D[s+'ToeBase']=D[s+'Foot']; z[:,1]=ank
            # keep the width of the hips of the figure
            S=W0[:,rig.I[s+'UpLeg']]; q=Y.apply(pos(s+'UpLeg')*sc-[0,fl*sc,0]); z=z+(S-q)*[.6,0,.6]; kn=W0[:,rig.I[s+'Leg']]; pole=D[s+'UpLeg'].apply([0,0,1.]) ; Zz[s]=z.copy(); bein_ik(rig,D,s,S,z,pole)
        # lowest toe joint of the take at its rest height
        W1=fk(rig,voll(rig,D,None),root); lo=[np.percentile(W1[:,rig.I[s+'ToeBase'],1],4) for s in('Left','Right')]; root[:,1]+=0 if stand else .030+hoch-min(lo); print('  floor shift %.3f'%(.030+hoch-min(lo)))
        if knie:   # the ankle of the figure sits higher over the sole than that of the people recorded: without this he crouches, knees 12 to 27 degrees more bent than theirs
            from scipy.ndimage import gaussian_filter1d as gl
            Wk=fk(rig,voll(rig,D,None),root); H=[];G=[]
            for s in('Left','Right'):
                U,L_,F=pos(s+'UpLeg'),pos(s+'Leg'),pos(s+'Foot'); rho=np.linalg.norm(U-F,axis=1)/(np.linalg.norm(U-L_,axis=1)+np.linalg.norm(L_-F,axis=1)); A=Zz[s] if stand else Wk[:,rig.I[s+'Foot']]; d=Wk[:,rig.I[s+'UpLeg']]-A; ho=np.hypot(d[:,0],d[:,2]); H.append(np.sqrt(np.maximum((np.minimum(rho,.992)*zb)**2-ho**2,.01))-d[:,1]); G.append(np.exp(-(A[:,1]-ank)/.05))
            dy=np.clip((H[0]*G[0]+H[1]*G[1])/(G[0]+G[1]+1e-9),-.12 if stand else 0,.14); luft=np.minimum(Wk[:,rig.I['LeftToeBase'],1],Wk[:,rig.I['RightToeBase'],1])>.07+hoch; dy=np.where(luft,np.median(dy),dy); dy=gl(dy,6,mode='nearest'); print('  pelvis lifted %.3f..%.3f'%(dy.min(),dy.max())); hu=np.c_[0*dy,dy,0*dy]; root=root+hu
            for s in('Left','Right'): bein_ik(rig,D,s,Wk[:,rig.I[s+'UpLeg']]+hu,Zz[s] if stand else Wk[:,rig.I[s+'Foot']],norm(Wk[:,rig.I[s+'Leg']]-Wk[:,rig.I[s+'UpLeg']])+D[s+'UpLeg'].apply([0,0,1.])*.12)
    return D,root
def bein_ik(rig,D,s,S,z,pole):
    l1=np.linalg.norm(rig.off(s+'UpLeg',s+'Leg')); l2=np.linalg.norm(rig.off(s+'Leg',s+'Foot')); K,Z=ik(S,z,l1,l2,pole); v=np.array([[0,0,1.]])
    # one hinge for thigh and shin, taken from the plane hip-knee-ankle: neither a deep squat (thigh along the pole) nor a knee bent past the right angle can turn the leg round
    a=np.cross(norm(Z-S),pole); D[s+'UpLeg']=frame(K-S,np.cross(a,norm(K-S)))*frame(rig.off(s+'UpLeg',s+'Leg')[None],v).inv()
    D[s+'Leg']=frame(Z-K,np.cross(a,norm(Z-K)))*frame(rig.off(s+'Leg',s+'Foot')[None],v).inv(); return Z
