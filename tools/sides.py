"""Do left and right do the same thing half a clip apart?   python3 sides.py [KEY ...]
The app (verlauf in app/js/figur.js) takes for clips with `versatz` the colours of the right side, half a clip later, for the left side. That is only right for walking, running, paddling on both
sides and the like. pakete.py asks here and switches it off for motions of the rounds whose sides differ by more than GRENZE degrees: then the values calculated for the left side are shown."""
import os,sys,json,functools,numpy as np
GRENZE=12
@functools.lru_cache(None)
def ungleich(key):
    """largest mean difference (degrees) between the left side and the right side half a clip later: elbow, knee, hip, shoulder"""
    from loesen import Clip,I
    W=Clip(key).W(); n=len(W); r=(np.arange(n)+round(n/2))%n; o=[]
    def w(S,A):
        p=[W[:,I[q if q in I else S+q]] for q in A]; u,v=p[0]-p[1],p[2]-p[1]; return np.degrees(np.arccos(np.clip((u*v).sum(1)/np.linalg.norm(u,axis=1)/np.linalg.norm(v,axis=1),-1,1)))
    for A in(('Arm','ForeArm','Hand'),('UpLeg','Leg','Foot'),('Spine1','UpLeg','Leg'),('Hips','Arm','ForeArm')): o.append(float(np.abs(w('Left',A)-w('Right',A)[r]).mean()))
    return max(o)
def ohne_versatz(key,c):
    """clip bytes without the shift, when the sides differ (same length, only the word in the head changes)"""
    l=int.from_bytes(c[:4],'little'); h=c[4:4+l]
    if not json.loads(h).get('versatz') or ungleich(key)<=GRENZE: return c
    assert h.count(b'"versatz"')==1; return c[:4]+h.replace(b'"versatz"',b'"_ersatz"')+c[4+l:]
if __name__=='__main__':
    H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for k in sys.argv[1:]: c=open(f'{H}/app/a/clips/{k}.bin','rb').read(); v=json.loads(c[4:4+int.from_bytes(c[:4],'little')]).get('versatz'); print(k,'|',f'left and right differ by {ungleich(k):.0f} degrees half a loop apart: '+('switch `versatz` off, else the left side shows wrong colours' if ungleich(k)>GRENZE else 'ok') if v else 'ok, this clip does not take the colours of the left side from the right')
