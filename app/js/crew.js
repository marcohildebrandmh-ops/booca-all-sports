// Raft + crew: soft rubber raft, two people with analytic IK on their paddles.
// Local frame of root: metres, Y up, bow = -Z, right = +X, origin on the waterline.
import { GLTFLoader as OwnLoader } from './../lib/GLTFLoader.js';
import { ktx, ktxStart, bild } from './laden.js';

const PI = Math.PI, H0 = .7, Y0 = .12, Z_END = 2.4;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const sm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/** boats: the raft, two canoes. karten: folder and names of the maps */
export const BOOTE = {
  raft: { glb: 'raft.glb', karten: ['crew/raft_c', 'crew/raft_normal', 'crew/raft_orm'], knoten: ['raft', 'raft_lod1'], weich: true },
  kanu_holz: { glb: 'boote/kanu_holz.glb', karten: ['boote/kanu_holz_c', 'boote/kanu_holz_normal', 'boote/kanu_holz_orm'], knoten: ['boot', 'boot_lod1'], knien: true },
  kanu_modern: { glb: 'boote/kanu_modern.glb', karten: ['boote/kanu_modern_c', 'boote/kanu_modern_normal', 'boote/kanu_modern_orm'], knoten: ['boot', 'boot_lod1'], knien: true, maske: 'boote/kanu_modern_maske.webp' },
  // olympic slalom boat, one person: C1 kneels with the single blade, K1 sits with the double one. mass: floor, half width, height of the rail, knees; rand: coaming (tools/boote/geo_slalom.py)
  kanu_slalom: { glb: 'boote/kanu_slalom.glb', karten: ['boote/kanu_slalom_c', 'boote/kanu_slalom_normal', 'boote/kanu_slalom_orm'], knoten: ['boot', 'boot_lod1'], knien: true, eins: true, maske: 'boote/kanu_slalom_maske.webp', mass: { boden: -.066, bord: .30, hoch: .07, knie: .075, eins: true }, rand: { x: .212, z: .43, lippe: .019, vorn: .1886, hinten: .1626 } },
};
const speicher = new Map(); // people and boats stay in memory: a second loadCrew only fetches the other boat
/** paddel: 'stech' single blade | 'doppel' double blade for the front paddler (90 KB geometry and maps more).
    assets of one boat and the two people (figuren.glb, KTX2 maps). boot: 'raft' | 'kanu_holz' | 'kanu_modern'.
    renderer is only needed when the game has not called ktxStart yet.
    fein: 4096 base colour of the people (tools/raft/fein/*4_c.ktx2, 17 MB each, copy them to a/crew first) */
export async function loadCrew(T, { base = './a/', boot = 'raft', paddel = 'stech', renderer = null, tex = true, fein = false } = {}) {
  if (renderer) ktxStart(renderer); if (!BOOTE[boot]) boot = 'raft';
  const L = T.GLTFLoader || OwnLoader, blank = () => { const t = new T.DataTexture(new Uint8Array([255, 160, 0, 255]), 1, 1); t.needsUpdate = true; return t; };
  const tx = (n, srgb = false) => !tex ? blank() : ktx(base + n + '.ktx2', { srgb, wdh: false, aniso: 8 }), einmal = (k, f) => { if (!speicher.has(k)) { const p = f(); speicher.set(k, p); p.catch(() => speicher.delete(k)); } return speicher.get(k); };
  const drei = async (a, b, c) => { const m = await Promise.all([tx(a, true), tx(b), tx(c)]); return { map: m[0], normalMap: m[1], orm: m[2] }; };
  const leute = einmal(`${base}|${tex}|${fein}`, async () => {
    const [g, p, w, hp, hw] = await Promise.all([new L().loadAsync(base + 'figuren.glb'), ...['player', 'guide'].map(n => drei(`crew/${n}${fein ? '4' : ''}_c`, `crew/${n}_n`, `crew/${n}_orm`)), ...['player', 'guide'].map(n => drei(`crew/hand_${n}_c`, `crew/hand_${n}_n`, `crew/hand_${n}_orm`))]);
    // share of the hand per vertex: far figures still have the gloves of the first model, the material dyes them to skin
    g.scene.traverse(o => { if (!o.isSkinnedMesh || !/lod/.test(o.name)) return; const g = o.geometry, j = g.attributes.skinIndex, w = g.attributes.skinWeight, a = new Float32Array(j.count), H = o.skeleton.bones.map(b => /Hand/.test(b.name)); for (let i = 0; i < j.count; i++) for (let k = 0; k < 4; k++) if (H[j.getComponent(i, k)]) a[i] += w.getComponent(i, k); g.setAttribute('aHand', new T.BufferAttribute(a, 1)); });
    return { crew: g.scene, maps: { player: p, guide: w, hand_player: hp, hand_guide: hw } };
  });
  const schiff = einmal(`${base}|${tex}|${boot}`, async () => { const [g, m, ms] = await Promise.all([new L().loadAsync(base + BOOTE[boot].glb), drei(...BOOTE[boot].karten), BOOTE[boot].maske && tex ? bild(base + BOOTE[boot].maske) : null]); m.maske = ms; return { boot, raft: g.scene, karten: m }; });
  const zwei = paddel === 'doppel' ? einmal(`${base}|${tex}|doppel`, async () => { const [g, m] = await Promise.all([new L().loadAsync(base + 'crew/doppel.glb'), drei('crew/doppel_c', 'crew/doppel_n', 'crew/doppel_orm')]); return { teile: g.scene, karten: m }; }) : null;
  const [l, b, dp] = await Promise.all([leute, schiff, zwei]); return { boot, paddel: dp ? 'doppel' : 'stech', raft: b.raft, crew: l.crew, doppel: dp, maps: { ...l.maps, raft: b.karten } };
}

/* ------------------------------------------------------------------ soft hull
   The same field runs in the vertex shader and on the CPU (deformPoint).
   attribute _axis: xyz = nearest point of the tube centre line, w = 1 on the tubes, 0 soft parts, -1 rigid cargo (xyz = pivot) */
function makeDeform(T) {
  const d = { bend: 0, twist: 0, side: 0, floor: 0, wobble: 0, sag: [.03, .03],
    dents: Array.from({ length: 4 }, () => ({ x: 0, y: 0, z: 0, radius: .3, depth: 0 })) };
  const S = T.TSL, u = {
    a: S.uniform(new T.Vector4()), b: S.uniform(new T.Vector4()),
    p: [], k: [] };
  for (let i = 0; i < 6; i++) { u.p.push(S.uniform(new T.Vector4(0, -9, 0, .3))); u.k.push(S.uniform(new T.Vector4())); }
  return { d, u, seats: [new T.Vector3(), new T.Vector3()], time: 0 };
}
// centre line of the tube, identical to tools/raft/geo.py
const CL = (() => {
  const HX = .815, HZ = 2.19, pts = [];
  const bz = (p, n) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), q = 1 - t; pts.push([0, 1].map(k => q * q * q * p[0][k] + 3 * q * q * t * p[1][k] + 3 * q * t * t * p[2][k] + t * t * t * p[3][k])); } };
  bz([[0, -HZ], [.53, -HZ], [HX, -1.86], [HX, -1.12]], 24); for (let i = 1; i < 12; i++) pts.push([HX, -1.12 + 2.32 * i / 12]); bz([[HX, 1.2], [HX, 1.92], [.55, HZ], [0, HZ]], 24);
  return pts.map(([x, z]) => { const a = clamp((Math.abs(z) - 1) / 1.19, 0, 1.25); return [x, Y0 + (z < 0 ? .36 : .23) * a ** 1.9, z]; });
})();
function nearestAxis(p, out) {
  const ax = Math.abs(p.x), sg = p.x < 0 ? -1 : 1; let bd = 1e9;
  for (let i = 0; i < CL.length - 1; i++) {
    const a = CL[i], b = CL[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const t = clamp(((ax - a[0]) * dx + (p.y - a[1]) * dy + (p.z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
    const x = a[0] + dx * t, y = a[1] + dy * t, z = a[2] + dz * t, d = (ax - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2;
    if (d < bd) { bd = d; out.x = sg * x; out.y = y; out.z = z; }
  }
  return Math.sqrt(bd);
}
const _ax = { x: 0, y: 0, z: 0 };
/** local rubber: dents + seats + shiver, then hull: floor, side, bend, twist */
function deformCPU(D, v, tubeW = -1) {
  const { a, b, p, k } = D.u; let { x, y, z } = v;
  const dist = nearestAxis(v, _ax), w = tubeW >= 0 ? tubeW : 1 - sm((dist - .30) / .10);
  if (w > 0) {
    const il = 1 / Math.max(dist, .05), ux = (v.x - _ax.x) * il, uy = (v.y - _ax.y) * il, uz = (v.z - _ax.z) * il;
    for (let i = 0; i < 6; i++) {
      const dep = k[i].value.w; if (!dep) continue; const c = p[i].value;
      const q = ((v.x - c.x) ** 2 + (v.y - c.y) ** 2 + (v.z - c.z) ** 2) / (c.w * c.w), g = Math.exp(-2 * q) * dep * w, bu = q * Math.exp(1 - 1.6 * q) * dep * .30 * w;
      x += k[i].value.x * g + ux * bu; y += k[i].value.y * g + uy * bu; z += k[i].value.z * g + uz * bu;
    }
    const s = b.value.x * w * Math.sin(v.z * 5.1 + b.value.y * 31 + v.x * 2); x += ux * s; y += uy * s; z += uz * s;
  }
  v.set(x, y, z); return hullCPU(a.value, v);
}
function hullCPU(a, v) {
  const e = clamp(1 - (v.x / .585) ** 2, 0, 1), f = clamp(1 - (v.z / 2.1) ** 2, 0, 1);
  let y = v.y + a.w * .13 * e * e * f, x = v.x * (1 - a.z / .815 * (.35 + .65 * f)), z = v.z;
  const r = Math.sqrt(z * z + H0 * H0), th = a.x * z / r, s = Math.sin(th), c = Math.cos(th), h = y - Y0;
  z = z * (1 - th * th * .25) - h * s; y = Y0 + h * c + a.x * (r - H0);
  const ph = a.y * v.z / Z_END, sp = Math.sin(ph), cp = Math.cos(ph), yy = y - Y0;
  return v.set(x * cp - yy * sp, Y0 + x * sp + yy * cp, z);
}
function deformTSL(T, D, inset = 0) {
  const S = T.TSL, { Fn, attribute, positionLocal, normalLocal, vec3, float, mix, exp, sin, cos, sqrt, max, clamp: cl, cross, normalize, abs, select } = S;
  const { a, b, p, k } = D.u;
  const hull = v => {
    const e = cl(float(1).sub(v.x.div(.585).pow2()), 0, 1), f = cl(float(1).sub(v.z.div(2.1).pow2()), 0, 1);
    const y1 = v.y.add(a.w.mul(.13).mul(e).mul(e).mul(f)), x = v.x.mul(float(1).sub(a.z.div(.815).mul(f.mul(.65).add(.35))));
    const r = sqrt(v.z.mul(v.z).add(H0 * H0)).toVar(), th = a.x.mul(v.z).div(r).toVar(), s = sin(th), c = cos(th), h = y1.sub(Y0).toVar();
    const z = v.z.mul(float(1).sub(th.mul(th).mul(.25))).sub(h.mul(s)), yy = h.mul(c).add(a.x.mul(r.sub(H0))).toVar();
    const ph = a.y.mul(v.z).div(Z_END).toVar(), sp = sin(ph), cp = cos(ph);
    return vec3(x.mul(cp).sub(yy.mul(sp)), x.mul(sp).add(yy.mul(cp)).add(Y0), z);
  };
  const rubber = (v, ax) => {
    const rho = v.sub(ax.xyz).toVar(), n = rho.div(max(rho.length(), .05)).toVar(), w = max(ax.w, 0).toVar(), o = v.toVar();
    for (let i = 0; i < 6; i++) {
      const c = p[i], q = v.sub(c.xyz).toVar(), qq = q.dot(q).div(c.w.mul(c.w)).toVar(), dep = k[i].w.mul(w);
      o.addAssign(k[i].xyz.mul(exp(qq.mul(-2))).add(n.mul(qq.mul(exp(float(1).sub(qq.mul(1.6)))).mul(.30))).mul(dep));
    }
    o.addAssign(n.mul(b.x.mul(w).mul(sin(v.z.mul(5.1).add(b.y.mul(31)).add(v.x.mul(2))))));
    return o;
  };
  return Fn(() => {
    const ax = attribute('_axis', 'vec4'), P = positionLocal.sub(normalLocal.mul(inset)).toVar(), N = normalLocal.toVar(), rigid = ax.w.lessThan(-.5), E = .012;
    const t1 = normalize(select(abs(N.y).lessThan(.9), cross(N, vec3(0, 1, 0)), cross(N, vec3(1, 0, 0)))).toVar(), t2 = cross(N, t1).toVar();
    // rigid cargo: frame at its pivot
    const X0 = hull(ax.xyz).toVar(), ex = hull(ax.xyz.add(vec3(.1, 0, 0))).sub(X0), ez = hull(ax.xyz.add(vec3(0, 0, .1))).sub(X0);
    const bz = normalize(ez).toVar(), by = normalize(cross(ez, ex)).toVar(), bx = cross(by, bz).toVar(), l = P.sub(ax.xyz).toVar();
    const pr = X0.add(bx.mul(l.x)).add(by.mul(l.y)).add(bz.mul(l.z)), nr = bx.mul(N.x).add(by.mul(N.y)).add(bz.mul(N.z));
    const A = hull(rubber(P, ax)).toVar(), B = hull(rubber(P.add(t1.mul(E)), ax)), C = hull(rubber(P.add(t2.mul(E)), ax));
    normalLocal.assign(normalize(select(rigid, nr, cross(B.sub(A), C.sub(A)))));
    return select(rigid, pr, A);
  })();
}

/* ------------------------------------------------------------------ stroke path
   x: outboard (player's seat), y: above water, z: from the hip (-forward). lower hand H, T-grip G, how far the blade may turn to spare the upper wrist,
   chest yaw/pitch (range of the seated paddling clip made with Meshy text-to-motion, tools/raft/motion.py) */
const KEYS = [ // phase, Hx,Hy,Hz, Gx,Gy,Gz, feather, chest yaw, chest pitch
  [.00, 1.115, .600, -.60, .985, 1.105, -.40, 0.40, .46, .30],
  [.10, 1.115, .515, -.56, .995, 1.060, -.42, 0.32, .40, .29],
  [.25, 1.110, .490, -.43, 1.00, 1.060, -.44, 0.32, .18, .20],
  [.40, 1.115, .515, -.27, .990, 1.050, -.46, 0.36, -.06, .13],
  [.50, 1.125, .590, -.17, .965, 1.035, -.47, 0.60, -.16, .10],
  [.60, 1.140, .710, -.17, .925, 1.040, -.48, 1.00, -.12, .10],
  [.75, 1.150, .770, -.31, .880, 1.060, -.47, 1.15, .12, .14],
  [.88, 1.135, .750, -.50, .910, 1.120, -.43, 0.80, .36, .24],
];
const GRIP = .14, TOP = .742, HL = TOP - GRIP;   // shaft coordinates of lower hand and T-grip
function sampleStroke(ph, o) {
  ph -= Math.floor(ph); const n = KEYS.length; let i = n - 1; while (i > 0 && KEYS[i][0] > ph) i--;
  const k0 = KEYS[(i + n - 1) % n], k1 = KEYS[i], k2 = KEYS[(i + 1) % n], k3 = KEYS[(i + 2) % n];
  const t1 = k1[0], t2 = k2[0] + (i === n - 1 ? 1 : 0), t0 = k0[0] - (i === 0 ? 1 : 0), t3 = k3[0] + (i >= n - 2 ? 1 : 0), h = t2 - t1, t = (ph - t1) / h, tt = t * t, t3_ = tt * t;
  for (let c = 1; c < 10; c++) {
    const m1 = (k2[c] - k0[c]) / (t2 - t0) * h, m2 = (k3[c] - k1[c]) / (t3 - t1) * h;
    o[c - 1] = (2 * t3_ - 3 * tt + 1) * k1[c] + (t3_ - 2 * tt + t) * m1 + (3 * tt - 2 * t3_) * k2[c] + (t3_ - tt) * m2;
  }
}
const REST = [.93, .800, -.47, .47, .965, -.50, 1.20, .06, .10];
const MAXDEV = 24 * PI / 180, OBL = 30 * PI / 180;   // wrist deviation; how far a bar may lie across the palm

/* double blade: length, how far its middle goes to the working side, height of the middle over the seat, steepness */
export const DOPPEL = { raft: { L: 2.85, mx: .665, h: .565, th: .96 }, kanu: { L: 2.3, mx: .27, h: .43, th: .84 }, eins: { L: 2.02, mx: .20, h: .45, th: .78 } };
const DG = .335, BL = .508; // half distance of the hands, blade with stub

/* ------------------------------------------------------------------ one person */
/** floor height, gunwale half width and height of a canoe next to a seat, read from its light mesh */
function rumpfMass(T, node, seat) {
  const v = new T.Vector3(); let boden = 9, bord = 0, hoch = -9; node.updateWorldMatrix(true, true); const inv = new T.Matrix4().copy(node.parent.matrixWorld).invert();
  node.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position, n = o.geometry.attributes.normal, m = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); const dz = Math.abs(v.z - seat.z + .25); if (dz > .35) continue; if (Math.abs(v.x) > bord) bord = Math.abs(v.x); if (v.y > hoch && Math.abs(v.x) > .25) hoch = v.y; if (Math.abs(v.x) < .16 && n.getY(i) > .7 && v.y < seat.y - .20) boden = boden > 8 ? v.y : Math.max(boden, v.y); } });
  if (boden > 8) boden = seat.y - .38; // room for the knees: narrowest inner width a hand above the floor, where they stand
  const breit = new Float64Array(4); node.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position, m = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); const k = Math.floor((seat.z - .02 - v.z) / .11); if (k >= 0 && k < 4 && v.y > boden - .01 && v.y < boden + .10) breit[k] = Math.max(breit[k], Math.abs(v.x)); } });
  const knie = Math.min(.17, Math.max(.07, Math.min(...[...breit].map(x => x || 9)) - .115)); return { boden, bord, hoch, knie };
}
const _nx = { x: 0, y: 0, z: 0 };
export class Person {
  constructor(T, holder, meshes, seat, guide, knie = null) { // knie: { boden, bord } floor and gunwale of a canoe at this seat
    this.T = T; this.group = holder; this.meshes = meshes; this.seat = seat; this.guide = guide; this.knie = knie;
    const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
    this.b = {}; this.list = []; holder.rotation.y = PI; holder.updateMatrixWorld(true);
    // rest pose in raft space (figure turned by 180 degrees); all rest rotations are known, bone roll does not matter
    const inv = new T.Matrix4(), m = new T.Matrix4(), s = V(); if (holder.parent) inv.copy(holder.parent.matrixWorld).invert();
    holder.traverse(o => {
      if (!o.isBone) return; const e = { o, p: V(), q: Q(), D: Q(), w: V(), par: null, l: Q() }, nm = s => s.replace(/^[pgm]_/, '').replace(/_\d+$/, '');
      m.multiplyMatrices(inv, o.matrixWorld).decompose(e.p, e.q, s); this.b[nm(o.name)] = e; e.par = this.b[nm(o.parent.name)] || null; this.list.push(e); e.lp = o.position.clone();
    });
    const b = this.b; this.scale = b.Head.p.y / 1.60;
    this.sd = ['Left', 'Right'].map((n, i) => {
      const r = { sg: i ? 1 : -1, n }; for (const f of ['Shoulder', 'ShouH', 'Arm', 'ArmTw', 'ElbH', 'ForeArm', 'ForeTw1', 'ForeTw2', 'Hand', 'UpLeg', 'HipH', 'KneeH', 'Leg', 'Foot', 'ToeBase']) r[f] = b[n + f];
      r.la = r.Arm.p.distanceTo(r.ForeArm.p); r.lf = r.ForeArm.p.distanceTo(r.Hand.p); r.lt = r.UpLeg.p.distanceTo(r.Leg.p); r.ls = r.Leg.p.distanceTo(r.Foot.p);
      const back = V(0, -.25, 1), fwd = V(0, 0, -1);
      for (const k of ['iArm', 'iFore', 'iTh', 'iSh', 'iHand', 'hq', 'hq2', 'roll']) r[k] = Q(); for (const k of ['wr', 'el', 'kn', 'f', 'wr2', 'pole']) r[k] = V();
      r.dClav = V().subVectors(r.Arm.p, r.Shoulder.p).normalize(); r.dArm = V().subVectors(r.ForeArm.p, r.Arm.p).normalize();
      this.frame(r.dArm, back, r.iArm).invert(); this.frame(V().subVectors(r.Hand.p, r.ForeArm.p), back, r.iFore).invert();
      this.frame(V().subVectors(r.Leg.p, r.UpLeg.p), fwd, r.iTh).invert(); this.frame(V().subVectors(r.Foot.p, r.Leg.p), fwd, r.iSh).invert();
      r.fdir = V().subVectors(r.Hand.p, r.ForeArm.p).normalize();
      // hand at rest: f = fingers, a = towards the thumb side, p = out of the palm
      const mid = b[n + 'HandMiddle1'], idx = b[n + 'HandIndex1'], pk = b[n + 'HandPinky1'], f = V().subVectors(b[n + 'HandMiddle2'].p, r.Hand.p).normalize();
      const a = V().subVectors(idx.p, pk.p); a.addScaledVector(f, -a.dot(f)).normalize(); const p = V().crossVectors(f, a).multiplyScalar(-r.sg);
      this.frame(f, p, r.iHand).invert(); r.palmLen = V().subVectors(mid.p, r.Hand.p).dot(f) - .012; r.palmDep = guide ? .029 : .031; r.off = V().addScaledVector(f, r.palmLen).addScaledVector(p, r.palmDep); r.hp = Q(); r.ps = V(); r.en = V();
      // fist round a 32 mm shaft, set once
      const fertig = (e, R) => Q().copy(e.q).invert().multiply(R).multiply(e.q); r.finger = []; let ord = 0; const put = (e, R, A) => { r.finger.push({ e, zu: fertig(e, R), auf: fertig(e, A), base: Q().copy(e.o.quaternion), ord }); }, bend = V().crossVectors(f, p), rot = (ax, g) => Q().setFromAxisAngle(ax, g * PI / 180);
      for (const [g, k, kr] of [['Index', [66, 82, 44], [13, 20, 11]], ['Middle', [70, 84, 48], [17, 25, 13]], ['Ring', [72, 84, 50], [21, 28, 15]], ['Pinky', [74, 80, 48], [23, 27, 16]]]) {
        const e1 = b[n + 'Hand' + g + '1'], e2 = b[n + 'Hand' + g + '2'], e3 = b[n + 'Hand' + g + '3'], d = V().subVectors(e2.p, e1.p).normalize();
        const al = Q().setFromUnitVectors(d, V().copy(f).addScaledVector(a, d.dot(a) * .10).normalize()); // close the spread
        const lat = V().copy(bend).applyQuaternion(al.clone().invert());
        const al2 = Q().slerp(al, .55), lat2 = V().copy(bend).applyQuaternion(al2.clone().invert()); // the open hand keeps half of its spread
        put(e1, rot(bend, k[0]).multiply(al), rot(bend, kr[0]).multiply(al2)); put(e2, rot(lat, k[1]), rot(lat2, kr[1])); put(e3, rot(lat, k[2]), rot(lat2, kr[2])); ord++;
      }
      const dirs = [[.52, .30, .80], [.90, -.10, .42], [.86, -.34, -.38]], weit = [[.60, .62, .50], [.80, .42, .42], [.90, .26, .34]], th = [1, 2, 3].map(i => b[n + 'HandThumb' + i]);
      const daumen = dirs => { let acc = Q(); return th.map((e, i) => { const nx = i < 2 ? th[i + 1].p : V().copy(e.p).multiplyScalar(2).sub(th[i - 1].p), d = V().subVectors(nx, e.p).normalize(), t = V().addScaledVector(f, dirs[i][0]).addScaledVector(a, dirs[i][1]).addScaledVector(p, dirs[i][2]).normalize();
        const W = Q().setFromUnitVectors(d.clone().applyQuaternion(acc), t).multiply(acc), R = acc.clone().invert().multiply(W); acc = W; return R; }); };
      const zu = daumen(dirs), auf = daumen(weit); ord = 1; th.forEach((e, i) => put(e, zu[i], auf[i]));
      r.gr = 1; r.gs = -1; r.fr = 0; r.pv = p.clone(); r.fv = f.clone(); r.an = V(); r.of = V(); return r;
    });
    this.finger();
    this.k = new Float64Array(9); this.side = -1; this.sig = -1; this.dop = null; this.rl = 0; this.ya = 0; this.hat = true; this.weg = 9; this.sch = 0; this.leer = 0; this.kommt = 1; this.verloren = null; this.act = 0; this.br = 0; this.time = guide ? 3.7 : 0;
    this.sw = V(); this.sv = V(); this.paddle = null; this.fp = false; this.fpb = 0; this.lv = 0; this.live = null; this.lU = V(); this.lL = V();
    Object.assign(this, { P: V(), pq: Q(), cq: Q(), hq: Q(), H: V(), G: V(), Hb: V(), Gb: V(), pY: V(), pX: V(), pZ: V(), padQ: Q(), eye: V(), eyeQ: Q() });
    this.t = Array.from({ length: 16 }, V); this.q = Array.from({ length: 10 }, Q); this.m = new T.Matrix4(); this.e = new T.Euler(); this.idq = Q(); this.vv = V(); this.v2 = V(); this.v3 = V();
  }
  /** fingers of both hands: r.gr 0 open and relaxed .. 1 fist; the little finger lets go a little earlier than the index */
  finger() {
    for (const r of this.sd) { if (Math.abs(r.gr - r.gs) < 1e-4) continue; r.gs = r.gr; for (const f of r.finger) f.e.o.quaternion.copy(f.auf).slerp(f.zu, sm(r.gr * 1.18 - .06 * f.ord)).premultiply(f.base); }
  }
  /** rotation whose x axis is dir and whose y axis leans to pole */
  frame(dir, pole, out) {
    const M = this.fm || (this.fm = { m: new this.T.Matrix4(), x: new this.T.Vector3(), y: new this.T.Vector3(), z: new this.T.Vector3() });
    M.x.copy(dir).normalize(); M.y.copy(pole).addScaledVector(M.x, -pole.dot(M.x)); if (M.y.lengthSq() < 1e-8) M.y.set(M.x.y, -M.x.x, .01); M.y.normalize(); M.z.crossVectors(M.x, M.y);
    return out.setFromRotationMatrix(M.m.makeBasis(M.x, M.y, M.z));
  }
  bend(S, W, l1, l2, pole, E) {
    const d = this.t[11].subVectors(W, S); let L = d.length(); const M = (l1 + l2) * .992; d.multiplyScalar(1 / Math.max(L, 1e-5)); if (L > M) { L = M; W.copy(S).addScaledVector(d, L); } const mn = Math.abs(l1 - l2) + .10; if (L < mn) L = mn;
    const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(l1 * l1 - a * a, 0)), n = this.t[10].copy(pole).addScaledVector(d, -pole.dot(d)); if (n.lengthSq() < 1e-8) n.set(0, -1, .1); n.normalize();
    return E.copy(S).addScaledVector(d, a).addScaledVector(n, h);
  }
  at(e, par) { return e.w.subVectors(e.p, par.p).applyQuaternion(par.D).add(par.w); }
  put(e) {
    const q = this.q[9], g = this.group.quaternion;
    if (e.par) q.copy(e.par.D).multiply(e.par.q).invert().multiply(e.D).multiply(e.q); else q.copy(g).invert().multiply(e.D).multiply(e.q); e.o.quaternion.copy(q);
  }
  half(e, A, B, t = .5) { e.D.copy(A).slerp(B, t); }
  /** limited turn of unit vector a towards b */
  turn(a, b, max, out) { const c = clamp(a.dot(b), -1, 1), g = Math.acos(c); if (g < 1e-4) return out.copy(a); const u = Math.min(1, max / g), s = Math.sin(g); return out.copy(a).multiplyScalar(Math.sin((1 - u) * g) / s).addScaledVector(b, Math.sin(u * g) / s); }
  /** fist on a bar: a = bar towards the thumb, g = centre, F = forearm direction. The wrist never flexes; the bar lies obliquely
      in the palm before the wrist has to deviate */
  hand(r, a, g, F, hq, wr) {
    const t = this.t, f = t[8].copy(F).addScaledVector(a, -F.dot(a)).normalize(), be = Math.asin(clamp(F.dot(a), -1, 1)), d = clamp(be * .82, -OBL, OBL), c = Math.cos(d), s = Math.sin(d);
    const ah = t[12].copy(a).multiplyScalar(c).addScaledVector(f, -s); f.multiplyScalar(c).addScaledVector(a, s); const p = t[9].crossVectors(f, ah).multiplyScalar(-r.sg);
    this.frame(f, p, hq).multiply(r.iHand); wr.copy(g).addScaledVector(f, -r.palmLen).addScaledVector(p, -r.palmDep); return wr;
  }
  update(s, dt, D) {
    const { b, sd, t, q, k, P, H, G, T } = this, kn = this.knie, gd = this.guide, seat = this.seat, tief = kn ? -.12 : 0, dop = this.dop;
    const want = dop ? 1 : gd ? (s.guideSide || -1) : (s.side || 1), ph0 = gd ? (s.guidePhase || 0) : (s.phase || 0); this.time += dt;
    // --- slow states
    const dm = 2 * dt / .35; this.sig = clamp(this.sig + clamp(want - this.sig, -dm, dm), -1, 1);
    const ea = 1 - Math.exp(-dt * 7), actT = gd ? (s.guideActive ?? 1) : (s.active ?? 1); this.act += (actT - this.act) * ea; this.br += ((s.brace || 0) - this.br) * ea;
    const c = sm((this.sig + 1) / 2) * 2 - 1, cross = 1 - c * c, br = sm(this.br), act = sm(this.act) * (1 - br);
    // body sway from the boat's acceleration (spring) + breathing and small corrections of balance
    const j = s.jolt, n = Math.min(4, Math.max(1, Math.ceil(dt / .012))), h = dt / n;
    for (let i = 0; i < n; i++) for (const ax of ['x', 'y', 'z']) { const v = this.sv[ax]; this.sv[ax] = clamp(v + (-(j ? clamp(j[ax], -40, 40) : 0) * .55 - 62 * this.sw[ax] - 9.5 * v) * h, -4, 4); this.sw[ax] = clamp(this.sw[ax] + this.sv[ax] * h, -.30, .30); }
    const tm = this.time, breath = Math.sin(tm * 1.55) * .012, sx1 = Math.sin(tm * .61) * .014 + Math.sin(tm * .97 + 1) * .010, sz1 = Math.sin(tm * .53 + 2) * .016, glance = Math.sin(tm * .37) * Math.sin(tm * .23 + 1) * .22;
    sampleStroke(s.back && !gd ? 1.5 - ph0 : ph0, k); for (let i = 0; i < 9; i++) k[i] = lerp(REST[i], k[i], act);
    if (dop) { // strokes left and right in turn: roll + = right blade down, yaw + = right blade in front; both run through without a jump when the side changes
      const sd_ = s.side < 0 ? -1 : 1, p = ph0 - Math.floor(ph0), u = p < .5 ? 0 : sm((p - .5) / .5), v = s.back ? -1 : 1, rt = sd_ * Math.cos(PI * u), yt = v * sd_ * (p < .5 ? Math.cos(2 * PI * p) : -1);
      this.rl += clamp(rt * act - this.rl, -dt * 10, dt * 10); this.ya += clamp(yt * act - this.ya, -dt * 12, dt * 12); k[7] = this.ya * .44; k[8] = .14 + .05 * act; }
    // first person: sits more upright, hands a little lower and further out in front, so that the arms do not cover the view
    this.fpb += ((this.fp ? 1 : 0) - this.fpb) * ea; const fpb = sm(this.fpb) * (1 - br); k[8] = lerp(k[8], k[8] * .55, fpb); k[4] -= .135 * fpb; k[5] = lerp(k[5], Math.min(k[5], -.45) - .125, fpb); k[3] += .015 * fpb; k[1] -= .025 * fpb; k[2] -= .085 * fpb;
    // live arms of the camera: eased by confidence
    const L = this.live, lw = this.lv += ((L && Number.isFinite(L.conf) && Math.abs(c) > .9 ? clamp(L.conf || 0, 0, 1) : 0) * (1 - br) - this.lv) * ea; if (lw > .01 && L) { k[7] = lerp(k[7], clamp(-(L.twist || 0) * Math.sign(c), -.45, .60), lw); k[8] = lerp(k[8], clamp(L.bend || 0, -.10, .50), lw); }
    const reach = gd ? 0 : clamp(s.reach || 0, -1, 1), lean = gd ? (s.lean || 0) * -.25 : lerp(s.lean || 0, clamp((L && L.lean || 0) / .42, -1, 1), L && L.lean !== undefined ? lw : 0) + (dop ? this.rl * .50 : 0), leanOut = lean * c, hz = seat.z;
    // --- has he got the paddle? lost: hands stay up open for a moment, then sink to the thighs; back: it comes from the stern in 0.8 s
    const hat = gd || (s.paddel ?? 1) > .5; if (!hat && this.hat) { this.weg = 0; this.kommt = 0; this.verloren?.(c); } else if (hat && !this.hat) this.kommt = 1e-4; this.hat = hat;
    if (!hat) this.weg += dt; else if (this.kommt > 0 && this.kommt < 1) this.kommt = Math.min(1, this.kommt + dt / .8);
    const da = hat ? this.kommt : 0, greif = hat ? sm((da - .30) / .45) : 0, schoss = sm(this.sch = clamp(this.sch + (hat ? -dt / .38 : this.weg > .75 ? dt / .7 : 0), 0, 1)), leer = this.leer = lerp(this.leer, hat ? 0 : 1, 1 - Math.exp(-dt * 9)); // reach for it; hands in the lap
    for (const r of sd) { const w = !hat ? 0 : (gd ? 1 : clamp(r.sg < 0 ? s.griffL ?? 1 : s.griffR ?? 1, 0, 1)) * sm((da - .62) / .30); r.gr += (w - r.gr) * (1 - Math.exp(-dt * (w > r.gr ? 13 : 17))); if (Math.abs(w - r.gr) < .002) r.gr = w; const fz = Math.max(1 - sm(r.gr / .62), 1 - greif); r.fr += (fz - r.fr) * (1 - Math.exp(-dt * 16)); }
    this.finger();
    // --- pelvis on the deformed tube: seated, tipped back, lumbar spine rounds over three joints
    const sit = t[0].set(seat.x * c, seat.y - .095, hz); D.point(sit, dop ? 0 : Math.abs(c) > .8 ? 1 : 0);
    P.set(sit.x, sit.y + .150 * this.scale + cross * .08, sit.z); P.x += lean * (kn?.eins ? .012 : .05) * (1 - br) - (kn ? 0 : c * br * .17); if (dop) P.x += this.rl * (kn ? kn.eins ? .008 : .05 : .10); else if (kn) P.x += c * (kn.eins ? .012 : .035) * act; /* straps and foam hold the hips in the slalom boat */ P.y += this.sw.y * .08 - br * .035; P.z += this.sw.z * .10;
    D.quat(sit, q[0]);
    this.e.set((kn ? -.04 - k[8] * .25 : .24 - .30 * br - k[8] * .30) + this.sw.z * .4, c * (dop ? 0 : kn ? .05 : .34 - .10 * br) + k[7] * c * .18, -lean * .08 - this.sw.x * .35, 'YXZ'); this.pq.setFromEuler(this.e).premultiply(q[1].copy(this.idq).slerp(q[0], .85));
    const pit = clamp(-k[8] - .06 - .34 * br - .12 * Math.max(0, reach) + .06 * Math.max(0, -reach) + this.sw.z * 1.1 + breath, -.72, .15);
    this.e.set(pit, c * (k[7] * (1 - br) + .16 * br) + sz1 * .6, -lean * .36 * (1 - br * .6) - (dop ? 0 : c * .06 * act) - this.sw.x * 1.0 + sx1, 'YXZ'); this.cq.setFromEuler(this.e).premultiply(q[1].copy(this.idq).slerp(q[0], .5));
    const hip = b.Hips, sp = b.Spine, s1 = b.Spine1, s2 = b.Spine2; hip.w.copy(P); hip.D.copy(this.pq);
    this.at(sp, hip); this.half(sp, this.pq, this.cq, .38); this.at(s1, sp); this.half(s1, this.pq, this.cq, .74); this.at(s2, s1); s2.D.copy(this.cq);
    // head: eyes on the river
    this.e.set(-.05 - .06 * act + this.sw.z * .6 - .06 * br, c * (.06 - .10 * act) + (gd || this.fp ? 0 : clamp(s.look || 0, -1.1, 1.1) * .8) + glance * (1 - .7 * act), -lean * .08 - this.sw.x * .7, 'YXZ'); this.hq.setFromEuler(this.e).premultiply(q[1].copy(this.idq).slerp(q[0], .4));
    const nk = b.Neck, hd = b.Head; this.at(nk, s2); this.half(nk, this.cq, this.hq, .5); this.at(hd, nk); hd.D.copy(this.hq);
    // --- paddle, computed for both sides by the smooth side value c
    const dx = seat.x - .80, zz = hz + (gd ? .05 : 0) - reach * .10, fl = 1 - Math.abs(c) ** 1.5, sc = this.scale;
    const flex = t[1].set(c, .4, hz); D.hull(flex); const wy = (flex.y - .4) * .5 - (1 - sc) * .5;
    const ra = kn ? Math.max(kn.bord + .055, .36) - .325 : 0; H.set(c * (k[0] + dx + ra - (gd ? .03 : 0) + Math.max(0, leanOut) * .05), k[1] + tief + wy + (gd ? .03 : 0) + fl * .30, zz + k[2] - fl * .06); G.set(c * (k[3] + dx * .9 + ra * .35 - (kn ? .03 : 0)), k[4] + tief + wy + (gd ? .02 : 0) + fl * .12, zz + k[5] - (gd ? .07 : 0) - fl * .12);
    if (br > 0 && kn) { this.Hb.set(c * (kn.bord + .06), kn.hoch + .17, hz - .40); this.Gb.set(c * (kn.bord - .52), kn.hoch + .30, hz - .36); H.lerp(this.Hb, br); G.lerp(this.Gb, br); } // low brace: paddle flat over the gunwale
    else if (br > 0) { this.Gb.set(c * .30, .70, hz - .33); this.Hb.set(c * .27, .775, hz - .93); D.hull(this.Hb); D.hull(this.Gb); H.lerp(this.Hb, br); G.lerp(this.Gb, br); } // braced: T-grip in the inner hand, blade on the bow tube
    if (lw > .01 && L && L.handL && L.handR) { // hands of the person in front of the camera -> grip points; the paddle keeps its length, the joints their limits
      const sw = sd[0].Arm.p.distanceTo(sd[1].Arm.p), O = t[8].copy(s2.p).add(t[9].copy(sd[0].Arm.p).add(sd[1].Arm.p).multiplyScalar(.5).sub(s2.p)).sub(s2.p).applyQuaternion(this.cq).add(s2.w), up = c > 0 ? L.handL : L.handR, lo = c > 0 ? L.handR : L.handL, g = (v, o) => o.set(v.x ?? v[0], v.y ?? v[1], -(v.z ?? v[2])).multiplyScalar(sw).add(O);
      const U = g(up, t[10]), W = g(lo, t[11]), d = t[12]; if (Number.isFinite(L.shaft?.x)) d.set(L.shaft.x, L.shaft.y, -L.shaft.z); else d.subVectors(U, W); if (!(d.lengthSq() > 1e-4)) d.set(0, 1, 0); if (d.y < 0) d.negate(); d.y = Math.max(d.y, .30); d.x = clamp(d.x * Math.sign(c), -.75, .20) * Math.sign(c); d.normalize();
      const gu = c > 0 ? sd[0].gr : sd[1].gr, gl_ = c > 0 ? sd[1].gr : sd[0].gr, mi = t[14]; d.lerp(this.pY, clamp(1.2 - 1.2 * Math.min(gu, gl_), 0, .98)).normalize(); // an open hand no longer steers the shaft
      if (gu + gl_ > .05) mi.copy(U).addScaledVector(d, -HL / 2).multiplyScalar(gu).addScaledVector(t[15].copy(W).addScaledVector(d, HL / 2), gl_).multiplyScalar(1 / (gu + gl_)); else mi.copy(this.lU).add(this.lL).multiplyScalar(.5); mi.x = Math.sign(c) * clamp(mi.x * Math.sign(c), seat.x - .02, seat.x + (kn ? .55 : .42)); mi.y = clamp(mi.y, sit.y + .36, sit.y + .92); mi.z = clamp(mi.z, hz - .72, hz - .16);
      const lx = mi.x - d.x * HL / 2, side = Math.sign(c), over = (kn ? kn.bord + .05 : seat.x + .30) - lx * side; if (over > 0 && mi.y - d.y * HL / 2 < sit.y + .20) mi.x += side * over * .8; // the shaft stays outside the tube
      this.lU.copy(mi).addScaledVector(d, HL / 2); this.lL.copy(mi).addScaledVector(d, -HL / 2); G.lerp(this.lU, lw); H.lerp(this.lL, lw); }
    { // never out of reach: the paddle comes along instead of the arm coming off
      const mv = t[13].set(0, 0, 0), dd = t[12].subVectors(G, H).normalize(), mm = t[11].copy(G).add(H).multiplyScalar(.5); for (let i = 0; i < 2; i++) for (const r of sd) { if (!r.ok) continue; const tp = r.sg * c < 0, e = t[10].copy(mm).addScaledVector(dd, tp ? HL / 2 : -HL / 2).sub(r.Arm.w), l = e.length(), mx = (r.la + r.lf) * .965 + .045; if (l > mx) { e.multiplyScalar((mx - l) / l * .6); mm.add(e); mv.add(e); } } if (br < .5 && Math.abs(c) > .9) { G.add(mv); H.add(mv); } }
    if (dop) { // G left hand, H right hand
      const a = act * (1 - br), th = dop.th * this.rl + .06 * (1 - a), ps = this.ya * (.52 - .42 * fpb), m = t[2].set(dop.mx * this.rl, seat.y + lerp(.27, dop.h, a) + .05 * a * (1 - this.rl * this.rl) + wy - .02 * fpb, hz - lerp(.36, kn ? .52 : .47, a) - (.22 + .09 * this.ya * this.rl) * fpb), d = t[12].set(-Math.cos(th) * Math.cos(ps), Math.sin(th), Math.cos(th) * Math.sin(ps));
      if (lw > .01 && L && L.handL && L.handR) { const sw = sd[0].Arm.p.distanceTo(sd[1].Arm.p), O = t[8].copy(sd[0].Arm.w).add(sd[1].Arm.w).multiplyScalar(.5), g = (v, o) => o.set((v.x ?? v[0]) * sw, (v.y ?? v[1]) * sw, -(v.z ?? v[2]) * sw).add(O), U = g(L.handL, t[10]), W = g(L.handR, t[11]), e = t[13].subVectors(U, W);
        if (e.lengthSq() > .01) { e.normalize(); e.x = Math.min(e.x, -.42); e.z = clamp(e.z, -.6, .6); d.lerp(e.normalize(), lw * Math.min(sd[0].gr, sd[1].gr)).normalize(); } const gu = sd[0].gr, gl_ = sd[1].gr; if (gu + gl_ > .05) { U.addScaledVector(d, -DG).multiplyScalar(gu).addScaledVector(W.addScaledVector(d, DG), gl_).multiplyScalar(1 / (gu + gl_)); U.x = clamp(U.x, -.62, .62); U.y = clamp(U.y, sit.y + .30, sit.y + .92); U.z = clamp(U.z, hz - .66, hz - .26); m.lerp(U, lw); } }
      const sl = d.y > 0 ? 1 : -1, frei = () => { if (kn) return; let w = 0; const g = t[10]; for (let i = 0; i < 9; i++) { const x = t[11].copy(m).addScaledVector(d, -sl * (.40 + i * .075)), l = nearestAxis(x, _nx), f = .286 - l; if (f > w) { w = f; g.set(x.x - _nx.x, x.y - _nx.y, x.z - _nx.z).addScaledVector(d, -((x.x - _nx.x) * d.x + (x.y - _nx.y) * d.y + (x.z - _nx.z) * d.z)); } } if (w) m.addScaledVector(g.normalize(), w); }; // the shaft stays outside the tube
      for (let i = 0; i < 4; i++) { frei(); for (const r of sd) { if (!r.ok) continue; const e = t[10].copy(m).addScaledVector(d, -r.sg * DG).sub(r.Arm.w), l = e.length(), mx = (r.la + r.lf) * .965 + .045; if (l > mx) m.addScaledVector(e, (mx - l) / l * .6); } }
      H.copy(m).addScaledVector(d, -HL / 2); G.copy(m).addScaledVector(d, HL / 2); }
    const pY = this.pY.subVectors(G, H).normalize(), pX = this.pX, pZ = this.pZ, mid = t[2].copy(H).add(G).multiplyScalar(.5);
    H.copy(mid).addScaledVector(pY, -HL / 2); const fe = this.fe = lerp(this.fe || 0, clamp(this.fw || 0, -k[6], k[6]), 1 - Math.exp(-dt * 14)); t[3].set(Math.cos(fe), 0, -Math.sin(fe)); pX.copy(t[3]).addScaledVector(pY, -t[3].dot(pY)).normalize(); pZ.crossVectors(pX, pY);
    if (dop) { pZ.set(0, 0, 1).addScaledVector(pY, -pY.z).normalize(); pX.crossVectors(pY, pZ); } this.padQ.setFromRotationMatrix(this.m.makeBasis(pX, pY, pZ)); const pc = t[4].copy(H).addScaledVector(pY, dop ? HL / 2 : -GRIP);
    if (this.paddle) { this.paddle.position.copy(pc); this.paddle.quaternion.copy(this.padQ);
      if (!gd) { this.paddle.visible = hat; if (hat && da < 1) { const u = sm(da / .86), o = 1 - u; q[8].setFromAxisAngle(t[10].set(1, 0, 0), -1.45); this.paddle.quaternion.slerp(q[8], o); this.paddle.position.x += (c * .12 - this.paddle.position.x) * o * .8; this.paddle.position.z += o * 1.35; this.paddle.position.y += Math.sin(u * PI) * .05 - o * .06; } } }
    // --- arms. wu = 1: this hand is on the T-grip
    for (const r of sd) {
      const out = r.sg * c, wu = dop ? 0 : sm(.5 - out * .8), hint = t[5], grip = t[6], F = r.f, tq = t[7]; let line = 0; if (br > 0 && out > 0 && !kn && !dop) line = sm((br - .25) / .7) * sm(out);
      grip.copy(pc).addScaledVector(pY, dop ? -r.sg * DG : lerp(GRIP, TOP, wu)); const gl = t[13].set(r.sg * (seat.x + .145), seat.y - .118, hz - .24); if (line > 0) { D.point(gl, 1); }
      // shoulder blade and collar bone go with the arm: at most 24 degrees
      const sh = r.Shoulder, arm = r.Arm; this.at(sh, s2); tq.copy(r.dClav).applyQuaternion(this.cq); hint.copy(grip); if (line > 0) hint.lerp(gl, line); hint.sub(sh.w).normalize(); this.turn(tq, hint, .42 * Math.acos(clamp(tq.dot(hint), -1, 1)) * .75, t[14]); this.turn(tq, t[14], .42, hint);
      q[2].setFromUnitVectors(tq, hint); sh.D.copy(q[2]).multiply(this.cq); this.at(arm, sh); const S = arm.w; r.ShouH.w.copy(S);
      const ob = dop ? sm(-r.sg * this.rl) : 0, pole = r.pole.set(r.sg * lerp(lerp(dop ? 1.0 + (.3 - .5 * fpb) * ob : .50, 1.0, wu * (1 - br)), .45, line), lerp(dop ? -.60 + (.42 - .85 * fpb) * ob : -1.0, lerp(lerp(-.38, -1.25, fpb), -.9, br), wu), lerp(.42, .15, wu) + .2 * line).applyQuaternion(q[3].copy(this.idq).slerp(this.cq, .7)); if (r.ok) pole.copy(r.ps.lerp(pole.normalize(), 1 - Math.exp(-dt * 16))); else r.ps.copy(pole.normalize());
      F.copy(line > 0 ? gl : grip).sub(S).normalize();
      for (let it = 0; it < 5; it++) {
        tq.copy(pY).lerp(t[15].copy(pX).multiplyScalar(-r.sg), wu); if (dop && r.sg < 0) tq.negate(); // bar: shaft (thumb up) or T (thumb outboard)
        if (wu > 0 && wu < 1) tq.normalize(); this.hand(r, tq, grip, F, r.hq, r.wr);
        if (line > 0) { t[14].set(0, 0, -1); this.hand(r, t[14], gl, F, r.hq2, r.wr2); r.hq.slerp(r.hq2, line); r.wr.lerp(r.wr2, line); }
        r.an.copy(grip).lerp(gl, line); r.of.copy(r.off);
        if (r.fr > .001) { // open hand: a few centimetres off the shaft, or where the camera sees it, or on the thigh
          const p0 = this.v3.copy(r.pv).applyQuaternion(r.hq), A = t[12].copy(grip).addScaledVector(p0, -.062).addScaledVector(F, -.012), f = t[14].copy(F), p = t[15].set(-r.sg * .45, -.85, -.25);
          A.y -= .05 * leer; A.x += r.sg * .05 * leer; p.lerp(p0, lerp(.75, .25 * (1 - schoss), leer));
          if (schoss > 0) { const kn_ = r.kn, hp = r.UpLeg.w, th = q[7]; hint.subVectors(kn_, hp).normalize(); const up = this.vv.set(0, 1, 0).addScaledVector(hint, -hint.y).normalize(); up.x += r.sg * .10; this.v2.copy(hp).lerp(kn_, kn ? .50 : .60).addScaledVector(up, kn ? .088 : .082); A.lerp(this.v2, schoss); f.lerp(this.v2.copy(hint).multiplyScalar(.62).addScaledVector(F, .38).addScaledVector(t[10].set(-r.sg, 0, 0), .16), schoss); p.lerp(up.negate(), schoss); }
          if (lw > .01 && L && this.lv > 0) { const v = r.sg < 0 ? L.handL : L.handR; if (v) { const O = this.v2.copy(sd[0].Arm.w).add(sd[1].Arm.w).multiplyScalar(.5), sw = sd[0].Arm.p.distanceTo(sd[1].Arm.p); O.x += (v.x ?? v[0]) * sw; O.y += (v.y ?? v[1]) * sw; O.z -= (v.z ?? v[2]) * sw; O.y = Math.max(O.y, sit.y + .16); A.lerp(O, lw); f.lerp(F, lw); p.lerp(this.vv.set(-r.sg * .55, -.80, -.15), lw); } }
          f.normalize(); f.y -= .10 * leer; f.normalize(); p.addScaledVector(f, -p.dot(f)).normalize(); this.frame(f, p, r.hq2).multiply(r.iHand); const w = sm(r.fr); r.hq.slerp(r.hq2, w); r.an.lerp(A, w); r.of.addScaledVector(r.pv, -.014 * w); r.wr.copy(r.an).sub(hint.copy(r.of).applyQuaternion(r.hq));
        }
        this.bend(S, r.wr, r.la, r.lf, pole, r.el); F.lerp(hint.subVectors(r.wr, r.el).normalize(), .7).normalize();
      }
      // the hand turns at most 15 rad/s: no snapping when the grip changes hands
      const an = r.ok ? 2 * Math.acos(Math.min(1, Math.abs(r.hp.dot(r.hq)))) : 0, lim = dt * 15; if (an > lim) { r.hq.copy(q[8].copy(r.hp).slerp(r.hq, lim / an)); r.wr.copy(r.an).sub(hint.copy(r.of).applyQuaternion(r.hq)); this.bend(S, r.wr, r.la, r.lf, pole, r.el); } { // the elbow swings at most 13 rad/s round the line shoulder - wrist
        const w = t[12].subVectors(r.wr, S).normalize(), e = t[13].subVectors(r.el, S), al = e.dot(w); e.addScaledVector(w, -al); const hh = e.length(); if (hh > .01) { e.multiplyScalar(1 / hh); if (r.ok) { const o = this.v2.copy(r.en).addScaledVector(w, -r.en.dot(w)); if (o.lengthSq() > .01) { o.normalize(); if (Math.acos(clamp(o.dot(e), -1, 1)) > dt * 13) { this.turn(o, e, dt * 13, this.vv); e.copy(this.vv).normalize(); r.el.copy(S).addScaledVector(w, al).addScaledVector(e, hh); } } } r.en.copy(e); } }
      r.hp.copy(r.hq); r.ok = true;
      if (wu > .5) { t[14].set(1, 0, 0).addScaledVector(pY, -pY.x).normalize(); t[15].crossVectors(t[14], pY); const fv = F.dot(t[15]); this.fw = Math.atan(F.dot(t[14]) / Math.min(fv, -.05)); }
      // rotations: upper arm swings, its roll grows towards the elbow; forearm roll grows towards the wrist
      const dA = t[8].subVectors(r.el, S).normalize(), fa = r.ForeArm, at = r.ArmTw; const dF = t[14].subVectors(r.wr, r.el).normalize(); this.frame(dA, t[15].copy(dF).negate(), at.D).multiply(r.iArm); tq.copy(r.dArm).applyQuaternion(sh.D); q[2].setFromUnitVectors(tq, dA).multiply(sh.D); arm.D.copy(q[2]).slerp(at.D, .35);
      fa.w.copy(r.el); at.w.copy(S).lerp(r.el, .5); r.ElbH.w.copy(r.el); this.frame(dF, dA, fa.D).multiply(r.iFore);
      const R = q[4].copy(fa.D).invert().multiply(r.hq), d = R.x * r.fdir.x + R.y * r.fdir.y + R.z * r.fdir.z; let tw = 2 * Math.atan2(d, R.w); if (tw > PI) tw -= 2 * PI; if (tw < -PI) tw += 2 * PI; if (r.tw > 1.6 && tw < 4.0 - 2 * PI) tw += 2 * PI; else if (r.tw < -1.6 && tw > 2 * PI - 4.0) tw -= 2 * PI; r.tw = tw; /* no flip at half a turn */
      const base = clamp(tw * .25, -.6, .6); fa.D.multiply(q[5].setFromAxisAngle(r.fdir, base)); tw -= base; // the elbow end gives a little
      r.ForeTw1.D.copy(fa.D).multiply(q[5].setFromAxisAngle(r.fdir, tw * .45)); r.ForeTw2.D.copy(fa.D).multiply(q[5].setFromAxisAngle(r.fdir, tw * .92));
      r.Hand.D.copy(r.hq); r.Hand.w.copy(hint.subVectors(r.wr, r.el).normalize()).multiplyScalar(r.lf).add(r.el); this.half(r.ShouH, sh.D, arm.D); this.half(r.ElbH, at.D, fa.D);
    }
    // --- legs
    if (kn) for (const r of sd) { // kneeling: knees wide on the floor, seat on the thwart, insteps down
      const th = r.UpLeg, lg = r.Leg, ft = t[0], pole = t[3]; this.at(th, hip); const ky = kn.boden + .068, kx = r.sg * kn.knie; // the knee stands on the floor, the shin lies back from it
      r.kn.set(kx, ky, th.w.z - Math.sqrt(Math.max(r.lt ** 2 - (th.w.y - ky) ** 2 - (th.w.x - kx) ** 2, .0004))); ft.set(r.sg * (kn.knie * .6 + .025), kn.boden + (gd ? .125 : .100), 0); ft.z = r.kn.z + Math.sqrt(r.ls ** 2 - (ft.y - ky) ** 2 - (ft.x - kx) ** 2); pole.set(r.sg * .1, -.3, -1);
      this.frame(t[8].subVectors(r.kn, th.w), pole, th.D).multiply(r.iTh); lg.w.copy(r.kn); this.frame(t[8].subVectors(ft, r.kn), t[9].subVectors(r.kn, th.w), lg.D).multiply(r.iSh);
      this.e.set(gd ? -2.80 : -2.65, r.sg * .06, 0, 'YXZ'); r.Foot.D.setFromEuler(this.e); r.ToeBase.D.copy(r.Foot.D).multiply(q[2].setFromAxisAngle(t[8].set(1, 0, 0), .35)); this.half(r.HipH, this.pq, th.D); this.half(r.KneeH, th.D, lg.D); r.Foot.w.copy(ft);
    } else if (dop) for (const r of sd) { // on the middle of the front thwart, feet in the bow
      const th = r.UpLeg, lg = r.Leg, ft = t[0].set(r.sg * .20, .245, hz - .47), pole = t[3].set(r.sg * .42, .9, -.7); this.at(th, hip); D.hull(ft); this.bend(th.w, ft, r.lt, r.ls, pole, r.kn);
      this.frame(t[8].subVectors(r.kn, th.w), pole, th.D).multiply(r.iTh); lg.w.copy(r.kn); this.frame(t[8].subVectors(ft, r.kn), pole, lg.D).multiply(r.iSh); this.e.set(.12, r.sg * -.12, 0, 'YXZ'); r.Foot.D.setFromEuler(this.e).premultiply(q[1].copy(this.idq).slerp(q[0], .8)); r.ToeBase.D.copy(r.Foot.D); this.half(r.HipH, this.pq, th.D); this.half(r.KneeH, th.D, lg.D); r.Foot.w.copy(ft);
    } else for (const r of sd) {
      const out = r.sg * c, o = sm(out * .5 + .5), th = r.UpLeg, ft = t[0], pole = t[3]; this.at(th, hip);
      // outer foot wedged under the thwart in front, inner foot tucked back on the floor
      ft.set(c * lerp(gd ? .20 : .19, gd ? .41 : .44, o), lerp(.190, .170, o), lerp(gd ? hz - .33 : hz + .02, gd ? hz - .30 : hz - .335, o)); ft.x += cross * r.sg * .13; ft.y += cross * .05;
      D.hull(ft); pole.set(c * lerp(-.30, .30, o), lerp(.42, .9, o), lerp(-1, -.7, o)); this.bend(th.w, ft, r.lt, r.ls, pole, r.kn);
      this.frame(t[8].subVectors(r.kn, th.w), pole, th.D).multiply(r.iTh); const lg = r.Leg; lg.w.copy(r.kn); this.frame(t[8].subVectors(ft, r.kn), pole, lg.D).multiply(r.iSh);
      this.e.set(lerp(-.50, .02, o), c * lerp(.35, .02, o), 0, 'YXZ'); r.Foot.D.setFromEuler(this.e).premultiply(q[1].copy(this.idq).slerp(q[0], .8)); r.ToeBase.D.copy(r.Foot.D).multiply(q[2].setFromAxisAngle(t[8].set(1, 0, 0), lerp(.45, 0, o)));
      this.half(r.HipH, this.pq, th.D); this.half(r.KneeH, th.D, lg.D); r.Foot.w.copy(ft);
    }
    // --- write
    hip.o.position.copy(t[8].copy(P).applyQuaternion(q[2].copy(this.group.quaternion).invert()));
    this.put(hip); this.put(sp); this.put(s1); this.put(s2); this.put(nk); this.put(hd);
    for (const r of sd) for (const n of ['Shoulder', 'ShouH', 'Arm', 'ArmTw', 'ElbH', 'ForeArm', 'ForeTw1', 'ForeTw2', 'Hand', 'UpLeg', 'HipH', 'KneeH', 'Leg', 'Foot', 'ToeBase']) this.put(r[n]);
    this.eye.set(0, lerp(.075, .195, fpb), lerp(-.105, -.090, fpb)).applyQuaternion(this.hq).add(hd.w); if (dop) { this.eye.x -= this.rl * .08 * fpb; this.eye.z += .08 * fpb; this.eye.y += .02 * fpb; } this.eyeQ.copy(this.hq);
  }
}

function cloneSkinned(T, src) {
  const map = new Map(), c = src.clone(); (function w(a, b) { map.set(a, b); for (let i = 0; i < a.children.length; i++) w(a.children[i], b.children[i]); })(src, c);
  src.traverse(o => { if (!o.isSkinnedMesh) return; const n = map.get(o); n.skeleton = new T.Skeleton(o.skeleton.bones.map(b => map.get(b)), o.skeleton.boneInverses); n.bindMatrix.copy(o.bindMatrix); n.bind(n.skeleton, n.bindMatrix); });
  return c;
}

/** spray skirt: neoprene from the coaming to the waist, 11 rings of 36; the upper ones hang on hips and spine, all of them stay above the coaming */
function machSchuerze(T, R, p) {
  const N = 36, K = 11, g = new T.BufferGeometry(), P = new Float32Array(N * K * 3), I = [], co = [], si = [], v = new T.Vector3(), q = new T.Quaternion(); for (let i = 0; i < N; i++) { co.push(Math.cos(i / N * 2 * PI)); si.push(Math.sin(i / N * 2 * PI)); }
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < N; i++) { const a = k * N + i, b = k * N + (i + 1) % N; I.push(a, a + N, b, b, a + N, b + N); }
  const at = new T.BufferAttribute(P, 3); at.setUsage(T.DynamicDrawUsage); g.setAttribute('position', at); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N * K * 3), 3)); g.setIndex(I);
  const S = T.TSL, m = new T.MeshStandardNodeMaterial(), o = S.positionGeometry; m.name = 'schuerze'; m.side = T.DoubleSide; m.metalness = 0; const nz = S.mx_noise_float(o.mul(420)).mul(.5).add(.5), gr = S.mx_noise_float(o.mul(14)).mul(.5).add(.5); m.colorNode = S.vec3(.016, .017, .019).mul(gr.mul(.6).add(.7)).add(nz.mul(.006)); m.roughnessNode = S.mix(S.float(.34), S.float(.72), S.smoothstep(.35, .65, gr)); // wet neoprene in patches
  const mesh = new T.Mesh(g, m); mesh.name = 'schuerze'; mesh.frustumCulled = false;
  const rim = z => R.vorn + (R.hinten - R.vorn) * clamp((z + R.z) / (2 * R.z), 0, 1), L = R.lippe, BODY = [[0, -.035, .206, .185], [0, .035, .196, .172], [1, .005, .190, .160], [1, .012, .150, .125]]; // bone, height, half width, half depth
  const setz = (k, i, x, y, z) => { const j = (k * N + i) * 3; P[j] = x; P[j + 1] = y; P[j + 2] = z; };
  const update = () => {
    const hip = p.b.Hips, sp = p.b.Spine;
    for (let i = 0; i < N; i++) { const c = co[i], s = si[i], w = 1 + .010 * Math.sin(i * 2.7) + .008 * Math.sin(i * 1.3 + 2); let z = (R.z + L + .003) * s; setz(0, i, (R.x + L + .003) * c, rim(z) - .012, z); setz(1, i, (R.x + L + .001) * c, rim(z) + .003, z); z = (R.z - .010) * s; const rx = (R.x - .010) * c, ry = rim(z) + .005; setz(2, i, rx, ry, z);
      for (let b = 0; b < 4; b++) { const [k, h, bx, bz] = BODY[b], e = k ? sp : hip; v.set(bx * c * w, h, bz * s * w).applyQuaternion(e.D).add(e.w); v.y = Math.max(v.y, rim(v.z) + .007 + b * .007); setz(7 + b, i, v.x, v.y, v.z); }
      const j = (7 * N + i) * 3, ax = P[j], ay = P[j + 1], az = P[j + 2]; for (let k = 3; k < 7; k++) { const t = (k - 2) / 5, y = lerp(ry, ay, t ** 1.5) - Math.sin(t * PI) * .004 * (1 + Math.sin(i * 1.9)); setz(k, i, lerp(rx, ax, t), y, lerp(z, az, t)); } }
    at.needsUpdate = true; g.computeVertexNormals(); };
  return { mesh, update };
}

/** colour: any THREE.Color input for the tubes, null = original red. figures: who sits in front, 'player' (man) or 'guide' (woman) */
export function makeRaftCrew(T, assets, { colour = null, neon = false, front = 'player', shadows = true, paddel = assets.paddel || 'stech', leute = true } = {}) {
  const boot = assets.boot || 'raft', art = BOOTE[boot];
  const S = T.TSL, root = new T.Group(), D = makeDeform(T), own = []; root.name = 'raftcrew';
  const v0 = new T.Vector3(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), m4 = new T.Matrix4();
  D.point = art.weich ? (v, w = -1) => deformCPU(D, v, w) : v => v; D.hull = art.weich ? v => hullCPU(D.u.a.value, v) : v => v;
  D.quat = (p, q) => { v0.copy(p); D.hull(v0); v1.set(.1, 0, 0).add(p); D.hull(v1).sub(v0); v2.set(0, 0, .1).add(p); D.hull(v2).sub(v0).normalize(); v3.crossVectors(v2, v1).normalize(); v1.crossVectors(v3, v2); return q.setFromRotationMatrix(m4.makeBasis(v1, v3, v2)); };
  // --- raft
  const find = n => { let r = null; assets.raft.traverse(o => { if (o.name === n) r = o; }); return r; };
  const raft = new T.Group(); raft.name = 'raft'; root.add(raft); const mats = new Map(), wet = S.uniform(.45);
  const M0 = assets.maps, std = (o, n) => { n.map = o.map; n.normalMap = o.normalMap; n.roughnessMap = n.metalnessMap = n.aoMap = o.orm; n.roughness = n.metalness = 1; own.push(n); return n; };
  const node = m => {
    if (mats.has(m)) return mats.get(m); const n = std(M0.raft, new T.MeshStandardNodeMaterial()); n.name = m.name;
    if (art.weich) n.positionNode = deformTSL(T, D);
    const tex = S.texture(M0.raft.map, S.uv()); let c = tex.rgb;
    if (colour != null && /tube/.test(m.name)) { // only the red rubber is re-dyed: letters, dust and pads stay
      const col = S.uniform(new T.Color(colour)), red = S.clamp(c.r.sub(S.max(c.g, c.b).mul(1.5)).div(S.max(c.r, .02)).mul(1.9), 0, 1), lum = c.r.div(.58); c = S.mix(c, col.mul(lum), red); n.userData.colour = col;
    }
    if (art.eins && M0.raft.maske) { const col = S.uniform(new T.Color(colour ?? '#08707a')), mk = S.texture(M0.raft.maske, S.uv()); n.userData.colour = col; // gelcoat is painted light grey, the mask says where colour and where lettering goes
      c = S.mix(S.mix(c, col.mul(c.g.div(.80)), mk.g), neon ? S.vec3(.011, .012, .013) : S.vec3(.78, .78, .75), S.smoothstep(.25, .6, mk.r)); }
    else if (colour != null && art.knien) { const col = S.uniform(new T.Color(colour)); n.userData.colour = col;
      if (boot === 'kanu_modern') { const m = S.clamp(c.b.sub(c.r.mul(2.2)).div(S.max(c.b, .012)).mul(1.5).sub(.35), 0, 1).mul(S.smoothstep(.02, .05, c.b)); if (neon && M0.raft.maske) { const mk = S.texture(M0.raft.maske, S.uv()), hell = S.mix(c.r.div(.80), c.b.div(.195), m).clamp(0, 1.12); c = S.mix(S.mix(c, col.mul(hell).mul(1.28), S.max(m, mk.g)), S.vec3(.011, .012, .013), S.smoothstep(.25, .6, mk.r)); } // the whole outside in one colour, name and stripes black
        else c = S.mix(c, col.mul(c.b.div(.195)), m); }  // the teal gelcoat is re-dyed, white, stripes and scratches stay
      else c = S.mix(c, col.mul(c.dot(S.vec3(.3, .59, .11)).mul(3.4).add(.28)), S.attribute('aBord', 'float').mul(.88)); }                                       // painted outer gunwale
    // wet film: darker and smoother where the noise of the water line and spray says so
    const p = S.positionGeometry, nz = S.mx_noise_float(p.mul(5.5)).mul(.5).add(.5).add(S.mx_noise_float(p.mul(21)).mul(.18)), wt = S.smoothstep(.30, .62, nz.add(p.y.sub(.12).mul(.55))).oneMinus().mul(wet).toVar();
    n.colorNode = c.mul(S.float(1).sub(wt.mul(.22))); const orm = S.texture(M0.raft.orm, S.uv()); n.roughnessNode = S.mix(orm.g, S.float(.10), wt.mul(.78)); mats.set(m, n); return n;
  };
  const nahe = d => { // the lens never touches anything of himself: soft dissolve close to the eye
    const q = S.positionView.length(), sc = S.screenCoordinate.xy, ign = S.fract(S.fract(sc.dot(S.vec2(.06711056, .00583715))).mul(52.9829189)); S.Discard(q.lessThan(ign.mul(.025).add(d))); };
  const HAUT = { player: '#a56c4c', guide: '#be8a6a' };
  const skin = (fig, art = '') => { const id = fig + art; if (mats.has(id)) return mats.get(id); const n = std(M0[fig], new T.MeshStandardNodeMaterial()); n.name = 'crew_' + id; // people: damp from below, spray on the sleeves
    const c0 = S.texture(M0[fig].map, S.uv()).rgb, o = S.texture(M0[fig].orm, S.uv()), p = S.positionGeometry, nz = S.mx_noise_float(p.mul(9)).mul(.5).add(.5).add(S.mx_noise_float(p.mul(34)).mul(.2)), wt = S.smoothstep(.34, .66, nz.add(p.y.sub(.9).mul(.30))).oneMinus().mul(wet).toVar();
    const c = art === 'fern' ? S.mix(c0, S.color(HAUT[fig]).mul(c0.r.add(c0.g).add(c0.b).mul(1.1).add(.72)), S.smoothstep(.45, .55, S.attribute('aHand', 'float'))) : c0, col = c.mul(S.float(1).sub(wt.mul(.20)));
    n.colorNode = art === 'ich' ? S.Fn(() => { nahe(.13); return col; })() : col; n.roughnessNode = S.mix(o.g, S.float(.20), wt.mul(.55)); if (art === 'ich') n.side = T.FrontSide; mats.set(id, n); return n; };
  const haut = (fig, ich) => { const id = 'hand' + fig + ich; if (mats.has(id)) return mats.get(id); const M = M0['hand_' + fig], n = std(M, new T.MeshStandardNodeMaterial()); n.name = 'hand_' + fig; // bare hands: wet skin, warm light through the thin parts
    const c = S.texture(M.map, S.uv()).rgb, o = S.texture(M.orm, S.uv()), nz = S.mx_noise_float(S.positionGeometry.mul(60)).mul(.5).add(.5), wt = S.smoothstep(.35, .7, nz).mul(wet), f = S.normalView.dot(S.positionViewDirection).saturate().oneMinus().pow(3), col = c.mul(S.float(1).sub(wt.mul(.10))).mul(S.mix(S.vec3(1), S.vec3(1.10, 1.0, .93), f.mul(.55)));
    n.colorNode = ich ? S.Fn(() => { nahe(.12); return col; })() : col; n.roughnessNode = S.mix(o.g, S.float(.24), wt.mul(.5)); mats.set(id, n); return n; };
  const schatten = (hull = false) => { const id = 'schatten' + hull; if (mats.has(id)) return mats.get(id); const n = new T.MeshBasicNodeMaterial({ colorWrite: false, depthWrite: false }); if (hull) { if (art.weich) n.positionNode = deformTSL(T, D, .012); else n.positionNode = S.positionLocal.sub(S.normalLocal.mul(.004)); } own.push(n); mats.set(id, n); return n; };
  const schlank = g => { if (g.userData.schlank) return g.userData.schlank; const c = g.clone(), p = c.attributes.position.clone(), n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) - n.getX(i) * .006, p.getY(i) - n.getY(i) * .006, p.getZ(i) - n.getZ(i) * .006); c.setAttribute('position', p); return g.userData.schlank = c; };
  const bordband = g => { if (g.attributes.aBord) return; const p = g.attributes.position, n = g.attributes.normal, N = 96, h = new Float32Array(N).fill(-9), w = new Float32Array(N), a = new Float32Array(p.count), f = i => Math.min(N - 1, Math.max(0, Math.floor((p.getZ(i) + 2.8) / 5.6 * N))); // outer wale: the highest and widest strip along the boat
    for (let i = 0; i < p.count; i++) { const k = f(i), x = Math.abs(p.getX(i)); if (x > w[k]) w[k] = x; } for (let i = 0; i < p.count; i++) { const k = f(i); if (Math.abs(p.getX(i)) > w[k] - .030 && p.getY(i) > h[k]) h[k] = p.getY(i); }
    for (let i = 0; i < p.count; i++) { const k = f(i); a[i] = Math.abs(p.getZ(i)) < 2.30 && Math.abs(p.getX(i)) > w[k] - .0145 && p.getY(i) > h[k] - .034 && n.getX(i) * Math.sign(p.getX(i)) > -.25 ? 1 : 0; } g.setAttribute('aBord', new T.BufferAttribute(a, 1)); };
  const lods = [new T.Group(), new T.Group()]; art.knoten.forEach((n, i) => { const src = find(n); lods[i].name = n; if (src) src.traverse(o => { if (o.isMesh) { const g = o.geometry; if (boot === 'kanu_holz') bordband(g); const k = new T.Mesh(g, node(o.material)); k.castShadow = false; k.receiveShadow = shadows; k.frustumCulled = false; lods[i].add(k); if (i) { const z = new T.Mesh(g, schatten(true)); z.castShadow = shadows; z.frustumCulled = false; z.name = 'schatten'; raft.add(z); } } }); raft.add(lods[i]); }); lods[1].visible = false;
  // a canoe floor lies below the water line: an unseen lid inside the gunwale, drawn after boat and crew and before the river, keeps the river out
  const deckel = art.knien && find('wassermaske'); if (deckel) { const mm = new T.MeshBasicNodeMaterial({ colorWrite: false, depthWrite: true, side: T.DoubleSide }); mm.userData.gcw = 1; own.push(mm); deckel.traverse(o => { if (o.isMesh) { const k = new T.Mesh(o.geometry, mm); k.name = 'wassermaske'; k.castShadow = k.receiveShadow = false; k.frustumCulled = false; raft.add(k); } }); }
  const seatOf = n => { const e = find(n), v = new T.Vector3(); if (e) v.copy(e.position); return v; };
  const zweiblatt = !!assets.doppel && paddel === 'doppel', sR = seatOf(art.eins ? (zweiblatt ? 'seat_k1' : 'seat_c1') : art.knien ? 'seat_front' : 'seat_R'), sG = seatOf(art.knien ? 'seat_back' : 'seat_guide'); sG.x = Math.abs(sG.x);
  const knie = art.mass ? () => art.mass : art.knien ? s => rumpfMass(T, find('boot_lod1') || find('boot'), s) : () => null;
  const padMat = () => { if (mats.has('pad')) return mats.get('pad'); const n = std(M0.raft, new T.MeshStandardNodeMaterial()); n.name = 'paddle'; mats.set('pad', n); return n; };
  // --- people
  const mk = (fig, seat, isGuide) => {
    const src = assets.crew.children.find(o => o.name === fig + '_rig') || assets.crew.getObjectByName(fig + '_rig'), h = new T.Group(); h.name = isGuide ? 'guide' : 'player'; root.add(h); root.updateMatrixWorld(true);
    const c = cloneSkinned(T, src); h.add(c); const me = {}; c.traverse(o => { if (o.isMesh) { const nm = o.name.replace(/^(player|guide)_/, ''); o.material = nm === 'hand' ? haut(fig, false) : skin(fig, /lod/.test(nm) ? 'fern' : ''); o.frustumCulled = false; o.castShadow = false; o.receiveShadow = shadows; me[o.name.replace(/^(player|guide)_/, '')] = o; } });
    const p = new Person(T, h, me, seat, isGuide, knie(seat)); p.fig = fig; { const l = me.lod2, z = new T.SkinnedMesh(schlank(l.geometry), schatten()); z.name = 'schatten'; z.frustumCulled = false; z.castShadow = shadows; l.parent.add(z); z.bind(l.skeleton, l.bindMatrix); p.geist = z; } const pad = find('paddle'); if (pad) { const g = new T.Group(); pad.traverse(o => { if (o.isMesh) { const k = new T.Mesh(o.geometry, art.eins ? node(o.material) : padMat()); k.castShadow = k.receiveShadow = shadows; g.add(k); } }); g.name = 'paddle'; root.add(g); p.paddle = g; } return p;
  };
  if (zweiblatt && !art.knien) sR.set(0, .463, -1.08); // on the raft he sits in the middle of the front thwart, so that both blades reach the water
  const player = mk(front, sR, false), guide = art.eins ? null : mk(front === 'player' ? 'guide' : 'player', sG, true), alle = guide ? [player, guide] : [player];
  // the hands of the own view dissolve closer to the lens than the sleeves: own material, same geometry
  { const m = player.meshes, k = new T.SkinnedMesh(m.hand.geometry, haut(player.fig, true)); k.name = 'ichhand'; k.frustumCulled = false; k.receiveShadow = shadows; m.hand.parent.add(k); k.bind(m.hand.skeleton, m.hand.bindMatrix); m.ichhand = k; m.ich.material = skin(player.fig, 'ich'); }
  if (zweiblatt) {
    const Dp = art.eins ? DOPPEL.eins : art.knien ? DOPPEL.kanu : DOPPEL.raft, g = player.paddle, mat = std(assets.doppel.karten, new T.MeshStandardNodeMaterial()), hol = n => { let r = null; assets.doppel.teile.traverse(o => { if (o.isMesh && o.name === n) r = o; }); return r; }; { const q = S.uv(), im = S.step(.070, q.x).mul(S.step(q.x, .325)).mul(S.step(.725, q.y)).mul(S.step(q.y, .7824)); mat.colorNode = S.texture(assets.doppel.karten.map, S.vec2(q.x, S.mix(q.y, S.float(1.5057).sub(q.y), im))).rgb; } /* the lettering of one side was mirrored */ mat.name = 'doppel'; g.clear();
    const teil = (n, y, dreh, sy = 1) => { const o = new T.Mesh(hol(n).geometry, mat); o.position.y = y; o.rotation.z = dreh; o.scale.y = sy; o.castShadow = o.receiveShadow = shadows; g.add(o); }, j = Dp.L / 2 - BL; teil('doppel_schaft', 0, 0, 2 * j + .06); teil('doppel_blatt', -j, 0); teil('doppel_blatt', j, PI); player.dop = Dp; player.sig = 1;
  }
  // closed deck: shins and feet are never seen, so they shrink into the knee; the spray skirt is stretched over the coaming and goes up with the hips
  const schuerze = art.eins && leute ? machSchuerze(T, art.rand, player) : null; if (schuerze) { for (const r of player.sd) { r.UpLeg.o.scale.setScalar(.78); r.Leg.o.scale.setScalar(.01); } own.push(schuerze.mesh.material); schuerze.mesh.receiveShadow = shadows; raft.add(schuerze.mesh); }
  let fp = false, lod = 0;
  /** what a view draws; may be called before every render (split screen). blick: yaw of the camera against the bow, radians */
  const zeige = ({ ich = fp, lod: l = lod, blick = 0 } = {}) => {
    const hinten = ich && Math.abs(blick) < 1.2;
    for (const p of alle) { const own = ich && p === player, weg = hinten && p === guide; for (const n in p.meshes) p.meshes[n].visible = !weg && (own ? n === 'ich' || n === 'ichhand' : n === 'lod1' ? l === 1 : n === 'lod2' ? l === 2 : n !== 'ich' && n !== 'ichhand' && l === 0); if (p === guide) p.paddle.visible = !weg; }
    if (!leute) for (const p of alle) p.group.visible = false; if (!leute && guide) guide.paddle.visible = false; // the boat alone, muskel.js puts its own figure in
    lods[0].visible = l === 0; lods[1].visible = l > 0; };
  const vis = () => zeige();
  // the lost paddle: slides over the side, then falls, floats and drifts in world space
  const los = { an: false, t: 0, g: player.paddle.clone(), v: new T.Vector3(), p: new T.Vector3(), q: new T.Quaternion(), p0: new T.Vector3(), q0: new T.Quaternion(), pe: new T.Vector3(), qe: new T.Quaternion(), dr: 0, sz: 1 }, wm = new T.Matrix4(), wi = new T.Matrix4(), wp = new T.Vector3(), wq = new T.Quaternion(), ws = new T.Vector3(1, 1, 1), va = new T.Vector3(), alt = new T.Vector3(), bv = new T.Vector3(); let altDa = false;
  los.g.name = 'paddle'; los.g.visible = false; root.add(los.g);
  player.verloren = c => { const kn = player.knie, sz = Math.sign(c) || 1; los.an = true; los.t = 0; los.sz = sz; los.p0.copy(player.paddle.position); los.q0.copy(player.paddle.quaternion); los.pe.set(sz * ((kn ? kn.bord : 1.075) + .34), (kn ? kn.hoch : .40) + .02, los.p0.z - .10);
    v0.set(sz * .10, -.16, -1).normalize(); v1.set(0, 1, 0).addScaledVector(v0, -v0.y).normalize(); v0.negate(); v2.crossVectors(v0, v1); los.qe.setFromRotationMatrix(m4.makeBasis(v2, v0, v1)); };
  const treiben = (state, dt) => {
    root.updateWorldMatrix(true, false); wp.setFromMatrixPosition(root.matrixWorld); if (altDa && dt > 0) { bv.subVectors(wp, alt).multiplyScalar(1 / dt); if (bv.lengthSq() > 900) bv.set(0, 0, 0); } alt.copy(wp); altDa = true;
    if (!los.an) return; los.t += dt; const g = los.g, T1 = .42; g.visible = true;
    if (los.t < T1) { const u = los.t / T1, e = u * u * (1.6 - .6 * u); g.position.lerpVectors(los.p0, los.pe, e); g.position.y += Math.sin(u * PI) * .05; g.quaternion.copy(los.q0).slerp(los.qe, e); wm.compose(g.position, g.quaternion, ws).premultiply(root.matrixWorld); wm.decompose(los.p, los.q, va); los.v.set(los.sz * 1.0, -.7, 0).transformDirection(root.matrixWorld).multiplyScalar(1.2).add(bv); los.dr = (Math.random() - .5) * .5; return; }
    const y = Number.isFinite(state.paddelY) ? state.paddelY : wp.y, tief = los.p.y - y, nass = tief < .10; // in the water: lifted, slowed down, taken along
    if (nass) { const f = Math.exp(-dt * 3.2), sv = state.paddelV; los.v.x = (sv ? sv.x : bv.x * .85) + (los.v.x - (sv ? sv.x : bv.x * .85)) * f; los.v.z = (sv ? sv.z : bv.z * .85) + (los.v.z - (sv ? sv.z : bv.z * .85)) * f; los.v.y += (-tief * 46 - los.v.y * 7.5) * dt; }
    else los.v.y -= 9.81 * dt;
    los.p.addScaledVector(los.v, dt); if (nass) { v0.set(0, 1, 0).applyQuaternion(los.q); v0.y = 0; v0.normalize(); v1.set(0, 1, 0); v2.crossVectors(v0, v1); wq.setFromRotationMatrix(m4.makeBasis(v2, v0, v1)); v3.set(0, 1, 0); q9.setFromAxisAngle(v3, los.dr * dt); wq.premultiply(q9); q9.setFromAxisAngle(v3.set(1, 0, 0), Math.sin(los.t * 1.9) * .06); wq.premultiply(q9); los.q.slerp(wq, 1 - Math.exp(-dt * 5)); }
    wi.copy(root.matrixWorld).invert(); wm.compose(los.p, los.q, ws).premultiply(wi); wm.decompose(g.position, g.quaternion, va); if (los.t > 40 || los.p.distanceToSquared(wp) > 3600) { los.an = false; g.visible = false; }
  };
  const q9 = new T.Quaternion();
  const deform = D.d, n0 = { x: 0, y: 0, z: 0 };
  function push(dt) {
    D.time += dt; const { a, b, p, k } = D.u; a.value.set(deform.bend || 0, deform.twist || 0, deform.side || 0, deform.floor || 0); b.value.set((deform.wobble || 0) * .02, D.time, 0, 0);
    for (let i = 0; i < 4; i++) { const d = deform.dents[i], c = p[i].value, q = k[i].value; if (!d || !d.depth) { q.w = 0; continue; } c.set(d.x, d.y, d.z, d.radius || .3); nearestAxis(d, n0); const x = n0.x - d.x, y = n0.y - d.y, z = n0.z - d.z, l = Math.hypot(x, y, z) || 1; q.set(x / l, y / l, z / l, Math.min(d.depth, .22)); }
    alle.forEach((s, i) => { const c = sm((s.sig + 1) / 2) * 2 - 1; p[4 + i].value.set(s.seat.x * c, s.seat.y - .095, s.seat.z, .30); k[4 + i].value.set(0, -1, 0, (s.dop ? 0 : deform.sag[i] || 0) * sm((Math.abs(c) - .55) / .45) * (1 - .6 * s.br)); });
  }
  const api = {
    root, raft, player, guide, deform, wet, boot, paddel: zweiblatt ? 'doppel' : 'stech',
    D, deformPoint: v => D.point(v), deformQuat: (p, q) => D.quat(p, q),
    update(state, dt) { dt = Math.min(dt, .1); push(dt); player.live = state.live; if (fp) zeige({ blick: state.look || 0 }); player.update(state, dt, D); if (leute) guide?.update(state, dt, D); schuerze?.update(); treiben(state, dt); },
    bladeWorld(o, who = 'player') { root.updateWorldMatrix(true, false); const p = (who === 'guide' && guide || player); return o.set(0, p.dop ? (p.rl < 0 !== (who === 'guide' && !guide) ? 1 : -1) * (p.dop.L / 2 - .23) : -.52, 0).applyQuaternion(p.padQ).add(p.paddle.position).applyMatrix4(root.matrixWorld); },
    headWorld(o, q, who = 'player') { root.updateWorldMatrix(true, false); const p = (who === 'guide' && guide || player); o.copy(p.eye).applyMatrix4(root.matrixWorld); if (q) root.getWorldQuaternion(q).multiply(p.eyeQ); return o; },
    /** world position and attitude of the lost paddle (true) or, when nothing drifts, of the one in his hands (false) */
    paddelWelt(o, q) { root.updateWorldMatrix(true, false); if (los.an && los.t >= .42) { o.copy(los.p); q?.copy(los.q); return true; } const g = los.an ? los.g : player.paddle; wm.compose(g.position, g.quaternion, ws).premultiply(root.matrixWorld).decompose(o, q || wq, va); return los.an; },
    paddelWeg() { los.an = false; los.g.visible = false; }, // take the drifting one out of the water
    setFirstPerson(b) { fp = !!b; player.fp = fp; vis(); }, zeige, setLod(i) { lod = Math.min(2, Math.max(0, i | 0)); vis(); },
    setShadows(b) { root.traverse(o => { if (o.name === 'schatten' || o.parent?.name === 'paddle') o.castShadow = b; }); },
    dispose() { root.removeFromParent(); own.forEach(m => m.dispose()); schuerze?.mesh.geometry.dispose(); for (const p of alle) for (const n in p.meshes) p.meshes[n].skeleton?.dispose?.(); },
  };
  if (deckel) root.traverse(o => { if (o.isMesh) o.renderOrder = o.name === 'wassermaske' ? -1 : -2; });
  vis(); api.update({ side: player.sig, phase: 0, active: 0 }, .016); return api;
}
