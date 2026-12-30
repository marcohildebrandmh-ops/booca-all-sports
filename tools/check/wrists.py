"""Wrists that are bent too far; pruefen.py reports them only from about 92 degrees on.   cd tools; python3 check/wrists.py KEY [KEY ...]   or a whole round: python3 check/wrists.py r104
Bending up or down and bending sideways are measured apart, against the forearm; the turn of the forearm does not count. Measured on the clip, which man and woman share; the app fits the arms of the woman a little, so look at her pictures too. Seconds for a whole round.
Limits: up or down 70 degrees, sideways 30. Reported: above 72 or 33, with the time of the worst place and the share of the clip above the limit. A short peak up to 40 sideways is fine, a hand that stays there is not.
Exception: a palm that carries weight on the floor, a mat or a bar (push-up, handstand) may bend back to about 90.
Repair: turn elbow and forearm so that the hand continues the forearm, or move the grip; do not turn the hand alone, or the grip opens."""
import sys,os,re; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); T_=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,T_); os.chdir(T_)
import numpy as np
import greifer
from loesen import Clip
R=greifer.R; u=lambda v:v/np.linalg.norm(v)
def winkel(C,s):
    """(up/down, sideways) of the hand in degrees for every frame, both without sign, zero in the rest pose"""
    fd=u(R.off(s+'ForeArm',s+'Hand')); x=u(R.off(s+'Hand',s+'HandMiddle1')); l=R.off(s+'Hand',s+'HandIndex1')-R.off(s+'Hand',s+'HandPinky1'); l=u(l-l@x*x); p=np.cross(x,l)
    g=lambda f:(np.degrees(np.arctan2(f@p,f@x)),np.degrees(np.arcsin(np.clip(f@l,-1,1))))
    a0,b0=g(fd); a,b=g((C.D[s+'Hand'].inv()*C.D[s+'ForeArm']).apply(fd)); return np.abs((a-a0+180)%360-180),np.abs(b-b0)
if __name__=='__main__':
    alle=sorted(f[:-4] for f in os.listdir('../app/a/clips') if f.endswith('.bin'))
    for k in [k for x in sys.argv[1:] for k in ([y for y in alle if re.match(x+'[a-z]',y)] if re.fullmatch(r'r\d+',x) else [x])]:
        C=Clip(k); o=[]
        for s,n in(('Left','left'),('Right','right')):
            for w,name,mel,gr in zip(winkel(C,s),('up/down','sideways'),(72,33),(70,30)):
                i=w.argmax()
                if w[i]>mel: o.append(f'{n} {name} {w[i]:.0f} degrees at {i/60:.2f} s ({(w>gr).mean()*100:.0f} % of the time over {gr})')
        print(k,'|',' ; '.join(o) or 'ok',flush=True)
