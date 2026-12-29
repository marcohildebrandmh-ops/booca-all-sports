// The horse: one skin with joints, saddle, bridle, mane and tail (a/pferd/pferd.bin, made by tools/pferd_bau.py). It is only loaded when a motion with a horse is chosen.
// Its joints lie behind the equipment in the file of the motion, frame by frame like those of the rider, so both always stand at the same moment.
import * as T from 'three/webgpu';
import * as S from 'three/tsl';
let warten = null, D = null;
/** loads the skin once */
export const hol = () => warten ??= fetch('./a/pferd/pferd.bin').then(r => { if (!r.ok) throw new Error('pferd.bin ' + r.status); return r.arrayBuffer(); }).then(b => { D = lies(b); }).catch(e => { warten = null; throw e; });
function lies(b) {
  const hl = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), n = h.n; let o = 4 + hl;
  const p = new Uint16Array(b, o, n * 4), P = new Float32Array(n * 3); o += n * 8; for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) P[i * 3 + a] = h.lo[a] + p[i * 4 + a] / 65535 * (h.hi[a] - h.lo[a]);
  const ng = new Int8Array(b, o, n * 4); o += n * 4; const c = new Uint8Array(b, o, n * 4); o += n * 4; const si = new Uint8Array(b, o, n * 4); o += n * 4; const sw = new Uint8Array(b, o, n * 4); o += n * 4; const ix = n < 65536 ? new Uint16Array(b, o, h.f * 3) : new Uint32Array(b, o, h.f * 3);
  const N = new Float32Array(n * 3), G = new Float32Array(n), C = new Float32Array(n * 3), W = new Float32Array(n * 4), lin = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
  for (let i = 0; i < n; i++) { for (let a = 0; a < 3; a++) { N[i * 3 + a] = ng[i * 4 + a] / 127; C[i * 3 + a] = lin(c[i * 4 + a] / 255); } G[i] = ng[i * 4 + 3] / 254 + .5; for (let a = 0; a < 4; a++) W[i * 4 + a] = sw[i * 4 + a] / 255; }
  const g = new T.BufferGeometry(); for (const [k, a, q] of [['position', P, 3], ['normal', N, 3], ['farbe', C, 3], ['glanz', G, 1], ['skinWeight', W, 4]]) g.setAttribute(k, new T.BufferAttribute(a, q)); g.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(si), 4)); g.setIndex(new T.BufferAttribute(ix, 1));
  return { h, g };
}
const HUFE = ['huf_vL', 'huf_vR', 'huf_hL', 'huf_hR'];
/** stands among the builders of the equipment: name of the piece 'pferd' */
export function machPferd() {
  const g = new T.Group(), { h, g: geo } = D, bones = h.namen.map(n => { const b = new T.Bone(); b.name = n; return b; }); h.eltern.forEach((e, i) => { const o = h.ort[i], q = e < 0 ? [0, 0, 0] : h.ort[e]; bones[i].position.set(o[0] - q[0], o[1] - q[1], o[2] - q[2]); (e < 0 ? g : bones[e]).add(bones[i]); });
  const m = new T.MeshStandardNodeMaterial(), f = S.attribute('farbe', 'vec3'), gl = S.attribute('glanz', 'float'), haar = S.mx_noise_float(S.positionGeometry.mul(S.vec3(420, 130, 420))).mul(.5).add(S.mx_noise_float(S.positionGeometry.mul(38)).mul(.5)), matt = S.smoothstep(.7, .78, gl), rand = S.normalView.dot(S.positionViewDirection).saturate().oneMinus().pow(3);
  m.colorNode = f.mul(haar.mul(matt).mul(.13).add(1)).add(f.mul(rand).mul(matt).mul(.45)); m.roughnessNode = gl; m.metalnessNode = S.float(0); m.side = T.DoubleSide;
  const me = new T.SkinnedMesh(geo, m); me.frustumCulled = false; g.add(me); g.updateMatrixWorld(true); me.bind(new T.Skeleton(bones), new T.Matrix4());
  // soft shade under the hooves, also where the shadow map is weak
  const fl = HUFE.map(n => { const a = S.uniform(1), q = S.uv().sub(.5).length().mul(2), fm = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, toneMapped: false }); fm.colorNode = S.color('#20282a'); fm.opacityNode = q.mul(1.9).pow(2).negate().exp().mul(S.smoothstep(1, .8, q)).mul(a); const o = new T.Mesh(new T.PlaneGeometry(.62, .62).rotateX(-Math.PI / 2), fm); o.renderOrder = 1; o.userData.ohne = 1; g.add(o); return { o, a, b: bones[h.namen.indexOf(n)] }; });
  const qa = new T.Quaternion(), qb = new T.Quaternion(), v = new T.Vector3(), J = bones.length;
  /** pose at time t of the motion c; the track: places of the first joint (float), then turns of all joints (int16) */
  g.zeit = (t, c) => {
    const x = c.pf ??= { r: new Float32Array(c.roh.slice(c.nach, c.nach + c.n * 12)), q: new Int16Array(c.roh.slice(c.nach + c.n * 12, c.nach + c.n * 12 + c.n * J * 8)) }, zy = !!c.kreis, N = c.n; let f = t * c.fps; f = zy ? ((f % N) + N) % N : Math.min(N - 1.001, Math.max(0, f)); const i = Math.floor(f), u = f - i, j = zy ? (i + 1) % N : i + 1;
    for (let b = 0; b < J; b++) { const a = (i * J + b) * 4, e = (j * J + b) * 4, r = x.q; qa.set(r[a], r[a + 1], r[a + 2], r[a + 3]).normalize(); qb.set(r[e], r[e + 1], r[e + 2], r[e + 3]).normalize(); bones[b].quaternion.slerpQuaternions(qa, qb, u); }
    bones[0].position.set(...[0, 1, 2].map(a => x.r[i * 3 + a] + (x.r[j * 3 + a] - x.r[i * 3 + a]) * u)); g.position.set(0, 0, 0); g.quaternion.identity(); g.updateMatrixWorld(true);
    for (const e of fl) { e.b.getWorldPosition(v); const y = Math.max(0, v.y - .075); e.o.position.set(v.x, .0035, v.z + .03); e.a.value = .62 * Math.exp(-y * 9); e.o.scale.setScalar(1 + y * 1.6); }
  };
  return g;
}
