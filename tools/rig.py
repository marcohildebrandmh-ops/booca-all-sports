"""The skeleton of the muscle figure in numpy: rest pose, forward kinematics, two bone IK, helper bones, centre of mass.
All rest rotations are identity, so every joint is described by D: its rotation in the world away from the T-pose. x = his left, y up, z = where he looks."""
import json,struct,numpy as np
from scipy.spatial.transform import Rotation as Ro, Slerp
class Rig:
    def __init__(s,glb):
        b=open(glb,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); nd=J['nodes'][:66]
        s.n=[x['name'][2:] for x in nd]; s.I={k:i for i,k in enumerate(s.n)}; s.t=np.array([x['translation'] for x in nd]); s.par=[-1]*66
        for i,x in enumerate(nd):
            for c in x.get('children',[]): s.par[c]=i
        s.P=np.zeros((66,3)); s.folge=[]
        while len(s.folge)<66: s.folge+=[i for i in range(66) if i not in s.folge and (s.par[i]<0 or s.par[i] in s.folge)]
        for i in s.folge: s.P[i]=s.t[i]+(s.P[s.par[i]] if s.par[i]>=0 else 0)
        s.off=lambda a,b:s.P[s.I[b]]-s.P[s.I[a]]
HAUPT=['Hips','Spine','Spine1','Spine2','Neck','Head']+[a+b for a in('Left','Right') for b in('Shoulder','Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase')]
def norm(v): return v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def frame(d,pole):
    """rotation (n) whose x axis is d and whose y axis leans to pole"""
    x=norm(d); y=pole-(pole*x).sum(-1,keepdims=True)*x; y=norm(y); z=np.cross(x,y); return Ro.from_matrix(np.stack([x,y,z],-1))
def between(a,b):
    """shortest rotation from direction a to b (arrays n,3)"""
    a=norm(np.broadcast_to(a,b.shape)); b=norm(b); q=np.c_[np.cross(a,b),1+(a*b).sum(-1)]; m=np.linalg.norm(q,axis=1)<1e-6; q[m]=[1,0,0,0]; return Ro.from_quat(q)
def half(a,b,k=.5):
    r=(a.inv()*b).as_rotvec(); return a*Ro.from_rotvec(r*k)
def twist(rel,ax):
    """angle of rel about axis ax"""
    q=rel.as_quat(); q=np.where(q[:,3:4]<0,-q,q); return 2*np.arctan2(q[:,:3]@ax,q[:,3])
def ik(S,W,l1,l2,pole):
    """elbow or knee between S and W, leaning to pole; W may be pulled in when out of reach"""
    d=W-S; L=np.linalg.norm(d,axis=1,keepdims=True); u=d/np.maximum(L,1e-6); L=np.clip(L,abs(l1-l2)+.06,(l1+l2)*.9985); W=S+u*L
    a=(l1*l1-l2*l2+L*L)/(2*L); h=np.sqrt(np.maximum(l1*l1-a*a,0)); n=norm(pole-(pole*u).sum(1,keepdims=True)*u); return S+u*a+n*h,W
def runde_(a):
    """angle without jumps over time, by whole turns as near to 0 as can be: a turn more squeezes the skin like a sweet paper"""
    a=np.unwrap(a); k=np.arange(-3,4)*2*np.pi; return a+k[np.argmin([np.abs(a+x).max() for x in k])]
def oberarm_(a):
    """how far the elbow end of the upper arm is turned against its shoulder end: two thirds of the turn, at most 85 degrees, back to 0 where the turn comes round to the other side"""
    a=(a+np.pi)%(2*np.pi)-np.pi; b=np.abs(a); return np.sign(a)*np.minimum(np.minimum(.65*b,np.radians(85)),(np.pi-b)*3.4)
def weich_(o):
    """where the turn of the upper arm goes over to the other side, its share would jump from one picture to the next: spread over about a fifth of a second"""
    from scipy.ndimage import gaussian_filter1d
    for z in(1.5,3.,5.,7.):
        q=gaussian_filter1d(o,z,mode='nearest')
        if np.abs(np.diff(q)).max()<.12: break
    return q
def voll(rig,D,finger):
    """D of the 22 main joints {name:Ro(n)} -> D of all 66. finger: {name: Ro relative to the hand's rest}, or None"""
    n=len(D['Hips']); D=dict(D)
    for s,sg in(('Left',1),('Right',-1)):
        A,F,H,S=D[s+'Arm'],D[s+'ForeArm'],D[s+'Hand'],D[s+'Shoulder']; fd=norm(rig.off(s+'ForeArm',s+'Hand')); ad=norm(rig.off(s+'Arm',s+'ForeArm'))
        tw=runde_(twist(F.inv()*H,fd)); D[s+'ForeTw1']=F*Ro.from_rotvec(tw[:,None]*.35*fd); D[s+'ForeTw2']=F*Ro.from_rotvec(tw[:,None]*.75*fd)   # spread evenly from elbow to wrist (.45 and .92 until 30.12.2026 looked wrung behind the elbow; clips written before keep that)
        # shoulder end of the upper arm turns less than its elbow end
        sw=between(ad,(S.inv()*A).apply(ad)); at=twist(sw.inv()*(S.inv()*A),ad); D[s+'ArmTw']=A; o=oberarm_(at); D[s+'Arm']=S*sw*Ro.from_rotvec((at-(weich_(o) if n>8 and np.abs(np.diff(o)).max()>.12 else o))[:,None]*ad)
        D[s+'ShouH']=half(S,D[s+'Arm'],.65); D[s+'ElbH']=half(A,F); D[s+'HipH']=half(D['Hips'],D[s+'UpLeg']); D[s+'KneeH']=half(D[s+'UpLeg'],D[s+'Leg'])
        for g in('Index','Middle','Ring','Pinky','Thumb'):
            v=H
            for k in'123': nm=f'{s}Hand{g}{k}'; v=v*(finger[nm] if finger else Ro.identity(n)); D[nm]=v
    return D
def fk(rig,D,root):
    n=len(root); W=np.zeros((n,66,3))
    for i in rig.folge:
        p=rig.par[i]; W[:,i]=root if p<0 else W[:,p]+D[rig.n[p]].apply(rig.t[i])
    return W
def lokal(rig,D):
    return np.stack([(D[k] if rig.par[i]<0 else D[rig.n[rig.par[i]]].inv()*D[k]).as_quat() for i,k in enumerate(rig.n)],1)
# share of the body mass and place of its centre along the segment (de Leva 1996, men)
MASSE=[('Hips','Spine1',.1117+.05,.4),('Spine1','Spine2',.1133,.5),('Spine2','Neck',.1596,.5),('Head',None,.0694,0)]+[(s+a,s+b,m,c) for s in('Left','Right') for a,b,m,c in(('Arm','ForeArm',.0271,.577),('ForeArm','Hand',.0162,.457),('Hand','HandMiddle1',.0061,.79),('UpLeg','Leg',.1416,.41),('Leg','Foot',.0433,.446),('Foot','ToeBase',.0137,.44))]
def schwerpunkt(rig,W):
    c=0;m=0
    for a,b,k,f in MASSE:
        p=W[:,rig.I[a]]; q=W[:,rig.I[b]] if b else p+[0,.08,.01]; c=c+k*(p+(q-p)*f); m+=k
    return c/m
def finger(rig,s,zu,spreiz=.5,daumen=None):
    """fixed finger pose. zu 0 straight .. 1 fist, or five values index..pinky,thumb. rest hand: fingers along x, palm to +z, thumb up"""
    sg=1 if s=='Left' else -1; zu=np.broadcast_to(zu,5) if np.ndim(zu)==0 else np.array(zu); o={}; bend=np.array([0,-sg*1.,0])   # turning +x towards +z
    for k,g in enumerate(('Index','Middle','Ring','Pinky')):
        d=norm(rig.off(f'{s}Hand{g}1',f'{s}Hand{g}2')); w=np.arctan2(d[1],abs(d[0]))*(1-spreiz)*-sg; z=Ro.from_rotvec([0,0,w]); ax=z.inv().apply(bend)
        o[f'{s}Hand{g}1']=Ro.from_rotvec(bend*np.radians(72)*zu[k])*z; o[f'{s}Hand{g}2']=Ro.from_rotvec(ax*np.radians(92)*zu[k]); o[f'{s}Hand{g}3']=Ro.from_rotvec(ax*np.radians(52)*zu[k])
    # thumb by directions (along the fingers, to the thumb side, out of the palm): open .. closed over the fingers
    auf=np.array([[.62,.62,.46],[.80,.44,.40],[.90,.28,.32]]); zug=np.array([[.50,.26,.82],[.80,-.30,.50],[.55,-.80,-.10]]); th=[rig.P[rig.I[f'{s}HandThumb{k}']] for k in(1,2,3)]; acc=Ro.identity()
    for k in range(3):
        q=th[k+1] if k<2 else 2*th[2]-th[1]; d=norm(q-th[k]); v=auf[k]*(1-zu[4])+zug[k]*zu[4]; v=norm(v*[sg,1,1]); W=between(acc.apply(d)[None],v[None])[0]*acc; o[f'{s}HandThumb{k+1}']=acc.inv()*W; acc=W
    return o

def schulterweg(e):
    """Place of the shoulder joint against the arm at shoulder height (the pose the figure was modelled in), for arm elevation e (degrees, 0 hanging): turn of our one shoulder bone, (up, forward) in degrees.
    Measured with pins in the bones of 12 people (Ludewig et al. 2009, J Bone Joint Surg Am 91:378): collar bone elevation 5.9 with the hanging arm, 17 at the end of elevation; retraction 19 to 39;
    upward rotation of the shoulder blade 5.4 to 50. Lengths from anatomy: collar bone 15 cm, joint centre 3.7 cm below and .5 cm outside of the outer end of the collar bone."""
    e=np.asarray(e,float); x=np.clip(e/120,0,1.3); ce,re,su=np.radians(5.9+11.1*x),np.radians(19.2+19.8*np.minimum(x,1)),np.radians(5.4+44.6*np.minimum(x,1.2))
    hoch=lambda ce,su:.15*np.sin(ce)+.005*np.sin(su)-.037*np.cos(su); vor=lambda ce,re:-.15*np.cos(ce)*np.sin(re)
    c0,r0,s0=np.radians(5.9+11.1*.75),np.radians(19.2+19.8*.75),np.radians(5.4+44.6*.75); L=.185
    return np.degrees((hoch(ce,su)-hoch(c0,s0))/L),np.degrees((vor(ce,re)-vor(c0,r0))/L)
def schluesselbein(D,rig,staerke=1.):
    """The figure was modelled with its arms stretched out sideways: collar bones raised and drawn back. The shoulders have to follow the arms as in people, or they stand up like pads when the arms hang.
    Turns the shoulder joints; the arms keep their direction. What was already set or recorded overhead counts."""
    from scipy.ndimage import gaussian_filter1d
    for s,sg in(('Left',1),('Right',-1)):
        C=D['Spine2'].inv(); u=C.apply(D[s+'Arm'].apply(norm(rig.off(s+'Arm',s+'ForeArm')))); e=np.degrees(np.arcsin(np.clip(u[:,1],-1,1)))+90; o=norm(rig.off(s+'Shoulder',s+'Arm')); c=C.apply(D[s+'Shoulder'].apply(o)); ist=np.degrees(np.arcsin(np.clip(c[:,1],-1,1))-np.arcsin(o[1]))
        h,v=schulterweg(e); h=np.where(e<90,h,np.maximum(0,h-np.maximum(ist,0)))*staerke; v=v*staerke
        if len(h)>8: h,v=gaussian_filter1d(h,2.5,mode='nearest'),gaussian_filter1d(v,2.5,mode='nearest')
        D[s+'Shoulder']=D['Spine2']*Ro.from_euler('ZY',np.c_[sg*h,-sg*v],degrees=True)*C*D[s+'Shoulder']
    return D
# The woman (FRAU=1): body and strength for the muscle model. Segment masses: de Leva 1996, women. Muscle: 30.6 against 38.4 % of the body mass, upper body 40 and lower body 33 % less than in men (Janssen 2000, 468 people);
# at the height of the figure 74 kg instead of 84 (body mass index of women athletes 22, men 25: chosen). Strength goes with the muscle: legs .74, trunk and arms .66 of his. Loads of the weight room at the same share of the strength (.70), sports equipment by the women's rules.
import os as _os
FRAU=bool(_os.environ.get('FRAU')); F_MASSE,F_BEIN,F_ARM,F_LAST=(74/84,.74,.66,.70) if FRAU else (1.,1.,1.,1.)
if FRAU:
    _f=dict(Arm=.0255,ForeArm=.0138,Hand=.0056,UpLeg=.1478,Leg=.0481,Foot=.0129); MASSE=[('Hips','Spine1',.1247+.045,.4),('Spine1','Spine2',.1465*.75,.5),('Spine2','Neck',.1545*.95,.5),('Head',None,.0668,0)]+[(a,b,_f[a.replace('Left','').replace('Right','')],c) for a,b,m,c in MASSE[4:]]
    _r=.4257/sum(x[2] for x in MASSE[:3]); MASSE[:3]=[(a,b,m*_r,c) for a,b,m,c in MASSE[:3]]
