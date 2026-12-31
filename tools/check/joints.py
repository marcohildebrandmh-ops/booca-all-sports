"""Joints beyond what people can do: elbow, knee, hip, ankle, toes, trunk and neck.   cd tools; python3 check/joints.py KEY [KEY ...]   or everything: python3 check/joints.py all
Measured on the clip, which man and woman share. The limits are wider than an average person (docs/BODY_CHECK.md), because athletes and dancers go further.
A hit is a question, not a verdict: contortion is meant to be like that. Deep hips are the least certain, there forward and sideways mix.
This check found our own largest fault: elbows that bent 45 degrees beside the biceps."""
import json,os,sys; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); T_=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,T_); os.chdir(T_)
import numpy as np
from loesen import Clip,R
from rig import between
EX,EY,EZ=np.eye(3); G=np.degrees; u=lambda v:v/np.linalg.norm(v); asin=lambda v:G(np.arcsin(np.clip(v,-1,1))); FOLD=np.radians(45)   # in the rest pose the crease of the elbow looks 45 degrees up from the front
LIMITS={'elbow bends':(-15,160),'elbow sideways':(-20,20),'knee bends':(-10,160),'knee sideways':(-12,12),'hip forward/back':(-45,150),'hip turns':(-62,85),'foot up/down':(-75,45),'foot turns':(-45,45),'foot tilts':(-45,50),'toes':(-45,80),'trunk forward/back':(-60,95),'trunk sideways':(-50,50),'head forward/back':(-80,70),'head sideways':(-55,55)}
def turn(q,a): x=q.as_quat(); return 2*np.arctan2(x[:,:3]@a,x[:,3])
def angles(C):
    """{(joint, side): degrees for every frame}"""
    D=C.V(); o={}; w=lambda a:(a+180)%360-180
    for s,g in(('Left',1),('Right',-1)):
        n=s.lower(); d=(D[s+'ArmTw'].inv()*D[s+'ForeArm']).apply(u(R.off(s+'ForeArm',s+'Hand'))); f=np.array([0,np.sin(FOLD),np.cos(FOLD)]); e=np.array([0,np.cos(FOLD),-np.sin(FOLD)])
        o['elbow bends',n]=(G(np.arctan2(d@f,g*d[:,0]))+190)%360-190; o['elbow sideways',n]=asin(d@e)
        k0=u(R.off(s+'Leg',s+'Foot')); d=(D[s+'UpLeg'].inv()*D[s+'Leg']).apply(k0); b=w(G(np.arctan2(-d[:,2],-d[:,1]))-G(np.arctan2(-k0[2],-k0[1]))); o['knee bends',n]=b; o['knee sideways',n]=np.where(np.abs(b)<150,asin(d[:,0]*g)-asin(k0[0]*g),0)
        q=D[s+'Leg'].inv()*D[s+'Foot']; d=q.apply(EZ); o['foot up/down',n]=G(np.arctan2(d[:,1],d[:,2])); o['foot turns',n]=G(np.arctan2(g*d[:,0],np.hypot(d[:,1],d[:,2]))); o['foot tilts',n]=asin(q.apply(EX*g)[:,1])
        d=(D[s+'Foot'].inv()*D[s+'ToeBase']).apply(EZ); o['toes',n]=G(np.arctan2(d[:,1],d[:,2]))
        q=D['Hips'].inv()*D[s+'UpLeg']; t=u(R.off(s+'UpLeg',s+'Leg')); d=q.apply(t); o['hip forward/back',n]=np.where(np.abs(d[:,0])<.6,G(np.arctan2(d[:,2],-d[:,1])),0); o['hip turns',n]=np.where(-d[:,1]>-.3,w(G(turn(between(np.repeat(t[None],len(d),0),d).inv()*q,EY)))*g,0)
    for name,a,b in(('trunk','Hips','Spine2'),('head','Spine2','Head')): d=(D[a].inv()*D[b]).apply(EY); o[name+' forward/back','']=G(np.arctan2(d[:,2],d[:,1])); o[name+' sideways','']=asin(d[:,0])
    return o
def check(C):
    """[(joint, side, degrees at the worst place, second, percent of the time beyond the limit)]"""
    r=[]
    for (j,s),v in angles(C).items():
        lo,hi=LIMITS[j]; x=np.maximum(v-hi,lo-v)
        if x.max()>0: i=int(x.argmax()); r.append((j,s,round(float(v[i])),round(i/60,2),round(float((x>0).mean()*100))))
    return r
if __name__=='__main__':
    every=sorted(json.load(open('../app/a/pakete/index.json'))); keys=every if sys.argv[1:]==['all'] else sys.argv[1:]; n=0
    for k in keys:
        r=check(Clip(k)); n+=bool(r)
        if r or len(keys)<20: print(k,'|',' ; '.join(f'{s} {j} {v} degrees at {t:.2f} s ({p} % of the time beyond)'.strip() for j,s,v,t,p in r) or 'ok',flush=True)
    print(f'{n} of {len(keys)} with something to look at')
