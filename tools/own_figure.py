"""Puts your own 3D model into the app, at your own risk.   python3 tools/own_figure.py my_figure.glb [woman]
Your model: one body, one mesh, tied to the bones of app/a/muskel/muskel.glb, standing in the same pose. The tool checks the bones, puts them
into the order the app expects and copies the muscle map from the nearest point of our figure. The originals stay beside it as *.original.
Back to our figure: python3 tools/own_figure.py original [woman]"""
import json
import os
import shutil
import struct
import sys

import numpy as np
from scipy.spatial import cKDTree

A = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'app', 'a')
KIND = {5126: '<f4', 5123: '<u2', 5121: 'u1', 5125: '<u4', 5120: 'i1', 5122: '<i2'}
SIZE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


class Glb:
    def __init__(s, f):
        b = open(f, 'rb').read()
        if b[:4] != b'glTF':
            sys.exit(f'{f} is not a .glb file')
        n = struct.unpack('<I', b[12:16])[0]
        s.j, s.b = json.loads(b[20:20 + n]), bytearray(b[28 + n:])
        if len(s.j.get('skins', [])) != 1:
            sys.exit('The model needs exactly one skeleton (skin).')
        if len(s.j.get('meshes', [])) != 1 or len(s.j['meshes'][0]['primitives']) != 1:
            sys.exit('The model needs exactly one mesh with one material: join the parts first.')
        s.at = s.j['meshes'][0]['primitives'][0]['attributes']
        for a in ('POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'):
            if a not in s.at:
                sys.exit(f'The mesh has no {a}. It needs normals, a UV map and bone weights.')

    def view(s, i):
        """an accessor as an array that can be written to"""
        a = s.j['accessors'][i]
        v, t, k = s.j['bufferViews'][a['bufferView']], np.dtype(KIND[a['componentType']]), SIZE[a['type']]
        return np.ndarray((a['count'], k), t, s.b, v.get('byteOffset', 0) + a.get('byteOffset', 0), (v.get('byteStride', t.itemsize * k), t.itemsize))

    def number(s, i):
        a, q = s.j['accessors'][i], s.view(i)
        return q / float(np.iinfo(q.dtype).max) if a.get('normalized') else q.astype(float)

    def bones(s):
        """names, and where each one lies at rest (4x4)"""
        k = s.j['skins'][0]
        m = s.view(k['inverseBindMatrices']).astype(float).reshape(-1, 4, 4).transpose(0, 2, 1)
        return [s.j['nodes'][i].get('name', '') for i in k['joints']], np.linalg.inv(m)


    def write(s, f):
        j = json.dumps(s.j, separators=(',', ':')).encode()
        j += b' ' * (-len(j) % 4)
        b = bytes(s.b) + b'\0' * (-len(s.b) % 4)
        open(f, 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(j) + len(b)) + struct.pack('<I', len(j)) + b'JSON' + j + struct.pack('<I', len(b)) + b'BIN\0' + b)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    w = 'woman' in sys.argv
    fig, card = (os.path.join(A, x) for x in (('frau/frau.glb', 'frau/karte.bin') if w else ('muskel/muskel.glb', 'karte.bin')))
    if sys.argv[1] == 'original':
        for f in (fig, card):
            if os.path.exists(f + '.original'):
                shutil.copy(f + '.original', f)
        return print('Our figure is back.')
    mine = Glb(sys.argv[1])
    for f in (fig, card):
        if not os.path.exists(f + '.original'):
            shutil.copy(f, f + '.original')
    ours = Glb(fig + '.original')
    (nm, rm), (no, ro) = mine.bones(), ours.bones()
    lost = [n for n in no if n not in nm]
    if lost or len(nm) != len(no):
        sys.exit(f'The skeleton must be ours, {len(no)} bones. Missing: {", ".join(lost) or "none"}. Too many: {", ".join(n for n in nm if n not in no) or "none"}')
    o = [nm.index(n) for n in no]        # where our bone number i sits in the new file
    if o != list(range(len(o))):
        q = mine.view(mine.at['JOINTS_0'])
        q[:] = np.argsort(o)[q.astype(int)]
        k = mine.j['skins'][0]
        k['joints'] = [k['joints'][i] for i in o]
        i = mine.view(k['inverseBindMatrices'])
        i[:] = i[o].copy()
        print('Bones put into our order.')
        rm = rm[o]
    # the motions turn every bone from its rest: another rest pose means crooked joints
    far = np.linalg.norm(rm[:, :3, 3] - ro[:, :3, 3], axis=1)
    c = (np.einsum('nij,nij->n', rm[:, :3, :3], ro[:, :3, :3]) / np.linalg.norm(rm[:, :3, :3], axis=(1, 2)) / np.linalg.norm(ro[:, :3, :3], axis=(1, 2))).clip(-1, 1)
    for i in np.where(c < .995)[0]:
        print(f'Careful: {no[i]} is turned differently at rest, this joint will look crooked.')
    for i in np.where(far > .06)[0]:
        print(f'Careful: {no[i]} sits {far[i] * 100:.0f} cm away from ours, hands and feet may miss the equipment and the floor.')
    p, q = mine.number(mine.at['POSITION']), ours.number(ours.at['POSITION'])
    d, near = cKDTree(q).query(p)
    m = np.fromfile(card + '.original', np.uint8).reshape(-1, 4)[near]
    m[d > .12] = 0                       # hair, hats, wide clothes: no muscle there
    node = next(n for n in mine.j['nodes'] if 'mesh' in n)
    node['name'] = 'muskel'
    mine.write(fig)
    m.tofile(card)
    print(f'{len(p):,} points, on average {d.mean() * 100:.1f} cm away from our skin, {np.mean(d > .12) * 100:.0f} % without a muscle.')
    print(f'Written: {fig} and {card}. Your colours go into {fig[:-4]}_c.webp, your normal map into {fig[:-4]}_n.webp. Reload the page and look at it closely.')


if __name__ == '__main__':
    main()
