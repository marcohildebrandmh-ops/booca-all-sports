"""Reads muskel.glb into numpy."""
import json,struct,numpy as np
def lies(fn):
    b=open(fn,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); o=28+n
    def acc(i):
        a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; t={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]; s=np.dtype(t).itemsize*k; st=v.get('byteStride',s); q=o+v.get('byteOffset',0)+a.get('byteOffset',0)
        r=np.lib.stride_tricks.as_strided(np.frombuffer(b[q:q+st*(a['count']-1)+s]+b'\0'*st,'u1'),(a['count'],s),(st,1)).copy().view(t).reshape(a['count'],k); return r/65535. if a.get('normalized') and t=='<u2' else r/255. if a.get('normalized') and t=='u1' else r
    A=J['meshes'][0]['primitives'][0]; q=A['attributes']; return dict(p=acc(q['POSITION']).astype(float),n=acc(q['NORMAL']).astype(float),uv=acc(q['TEXCOORD_0']).astype(float),j=acc(q['JOINTS_0']).astype(int),w=acc(q['WEIGHTS_0']).astype(float),f=acc(A['indices']).reshape(-1,3).astype(int),J=J)
