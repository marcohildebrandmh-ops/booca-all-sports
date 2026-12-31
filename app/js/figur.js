// The muscle figure of the sports: 25 muscle groups per side, a clip with joints and equipment, labels on the body.
import { hol as holPferd } from './pferd.js';
import * as T from 'three/webgpu';
import * as S from 'three/tsl';
import { GLTFLoader } from '../lib/GLTFLoader.js';
import { bild } from './laden.js';
import { geraet } from './geraete.js';
export const MUSKELN = [ // key, name, Latin, what it does
  ['hals', 'Vordere Halsmuskeln', 'M. sternocleidomastoideus', 'Beugen und drehen den Kopf und halten ihn beim Aufprall fest.'],
  ['nacken', 'Nacken, oberer Trapez', 'M. trapezius, pars descendens', 'Strecken den Kopf und ziehen die Schulter hoch.'],
  ['trapez', 'Mittlerer und unterer Trapez', 'M. trapezius, Mm. rhomboidei', 'Ziehen das Schulterblatt nach hinten und halten es am Brustkorb.'],
  ['latissimus', 'Breiter Rückenmuskel', 'M. latissimus dorsi, M. teres major', 'Zieht den Arm kräftig nach unten und hinten.'],
  ['delta_v', 'Vordere Schulter', 'M. deltoideus, pars clavicularis', 'Hebt den Arm nach vorn.'],
  ['delta_s', 'Seitliche Schulter', 'M. deltoideus, pars acromialis', 'Hebt den Arm zur Seite.'],
  ['delta_h', 'Hintere Schulter', 'M. deltoideus, pars spinalis', 'Zieht den Arm nach hinten und bremst ihn nach dem Wurf.'],
  ['rotatoren', 'Außenrotatoren', 'M. infraspinatus, M. teres minor', 'Drehen den Arm nach außen und halten das Schultergelenk zusammen.'],
  ['brust', 'Großer Brustmuskel', 'M. pectoralis major', 'Bringt den Arm mit Kraft nach vorn und innen.'],
  ['serratus', 'Sägemuskel', 'M. serratus anterior', 'Schiebt das Schulterblatt nach vorn und oben.'],
  ['bizeps', 'Armbeuger', 'M. biceps brachii, M. brachialis', 'Beugen den Ellbogen und bremsen ihn beim Strecken.'],
  ['trizeps', 'Armstrecker', 'M. triceps brachii', 'Streckt den Ellbogen.'],
  ['unterarm_b', 'Unterarm, Beuger', 'Mm. flexores, M. pronator teres', 'Klappen das Handgelenk nach vorn, halten den Griff.'],
  ['unterarm_s', 'Unterarm, Strecker', 'Mm. extensores, M. brachioradialis', 'Strecken und sichern das Handgelenk.'],
  ['bauch', 'Gerader Bauchmuskel', 'M. rectus abdominis', 'Beugt den Rumpf nach vorn.'],
  ['schraeg', 'Schräge Bauchmuskeln', 'Mm. obliqui abdominis', 'Drehen den Rumpf.'],
  ['strecker', 'Rückenstrecker', 'M. erector spinae', 'Richtet den Rumpf auf und hält ihn.'],
  ['gluteus', 'Großer Gesäßmuskel', 'M. gluteus maximus', 'Streckt die Hüfte, der stärkste Antrieb des Körpers.'],
  ['glut_med', 'Seitliche Hüfte', 'M. gluteus medius, M. tensor fasciae latae', 'Hält das Becken auf einem Bein gerade.'],
  ['hueftbeuger', 'Hüftbeuger', 'M. iliopsoas, M. sartorius', 'Ziehen das Knie nach oben.'],
  ['quadrizeps', 'Vorderer Oberschenkel', 'M. quadriceps femoris', 'Streckt das Knie, federt Landungen ab.'],
  ['adduktoren', 'Innerer Oberschenkel', 'Mm. adductores', 'Ziehen das Bein nach innen und sichern die Hüfte.'],
  ['hamstrings', 'Hinterer Oberschenkel', 'Mm. ischiocrurales', 'Beugen das Knie, strecken die Hüfte.'],
  ['wade', 'Wade', 'M. gastrocnemius, M. soleus', 'Drückt den Fuß ab.'],
  ['schienbein', 'Schienbeinmuskel', 'M. tibialis anterior', 'Zieht den Fuß hoch.'],
];
export const NR = Object.fromEntries(MUSKELN.map((m, i) => [m[0], i]));
const V = () => new T.Vector3(), sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const teile = {}; let inhalt = null; const pakete = new Map(), hol = (u, art) => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r[art](); });
/** a motion out of the package of its group (tools/pakete.py); on the workbench straight from its own file */
async function clipdatei(key) { if (location.hostname === 'localhost' && !location.search.includes('paket')) return hol(`./a/clips/${key}.bin`, 'arrayBuffer'); inhalt ??= hol('./a/pakete/index.json', 'json'); const [g, a, n] = (await inhalt)[key]; if (!pakete.has(g)) pakete.set(g, hol(`./a/pakete/${g}.bin`, 'arrayBuffer').catch(e => { pakete.delete(g); throw e; })); return (await pakete.get(g)).slice(a, a + n); }
/** ton: tint of the bare body, so that two people can be told apart; frau: the woman (tools/frau.py: same net and muscle map, other build) */
export async function machFigur({ ton = '#ffffff', hose: hoseFarbe = null, frau = false } = {}) {
  const wer = frau ? 'frau' : 'mann', ort = frau ? './a/frau/frau' : './a/muskel/muskel', lies = (u, art) => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r[art](); });
  teile[wer] ??= Promise.all([lies(ort + '.glb', 'arrayBuffer'), bild(ort + '_c.webp', { srgb: true, aniso: 8 }), bild(ort + '_n.webp', { aniso: 8 }), lies(frau ? './a/frau/karte.bin' : './a/karte.bin', 'arrayBuffer'), frau ? lies('./a/frau/gelenke.json', 'json') : null]).catch(e => { delete teile[wer]; throw e; });
  const [roh, c, n, kb, gel] = await teile[wer], g = await new GLTFLoader().parseAsync(roh, '');
  const root = new T.Group(), rig = g.scene.getObjectByName('muskel_rig') || g.scene, me = g.scene.getObjectByName('muskel'); root.add(rig); const geo = me.geometry, k = new Uint8Array(kb), nv = k.length / 4;
  // light of every point, computed here from the two muscles it belongs to
  const last = new Float32Array(nv), attr = new T.BufferAttribute(last, 1); attr.setUsage(T.DynamicDrawUsage); geo.setAttribute('kraft', attr); const fein = new Float32Array(nv).fill(1);
  const uAus = S.uniform(0), uDehn = S.uniform(0), kraft = S.varying(S.attribute('kraft', 'float')).clamp(0, 1), tx = S.texture(c, S.uv()).rgb, hell = tx.dot(S.vec3(.3, .59, .11)).toVar(), hose = frau ? S.float(0) : S.smoothstep(.20, .13, hell), sehne = S.smoothstep(.50, .72, hell).oneMinus().mul(.85).add(.15);
  const q = kraft.mul(sehne).mul(hose.mul(-.25).add(1)).toVar(), faser = S.mix(hell.div(.36).clamp(.25, 1.7), S.float(.95), hose), mat = new T.MeshStandardNodeMaterial();
  const ruhe = S.mix(S.vec3(hell).mul(S.color(ton)), hoseFarbe ? S.color(hoseFarbe).mul(hell.mul(6)) : tx, hoseFarbe ? S.smoothstep(.5, .9, S.varying(S.smoothstep(.80, .84, S.positionGeometry.y).mul(frau ? S.smoothstep(1.58, 1.55, S.positionGeometry.y) : S.smoothstep(1.08, 1.05, S.positionGeometry.y)))).mul(hose) : S.float(.55)).mul(S.vec3(1.05, 1.0, .95)).mul(uAus.mul(-.35).add(1.12)), warm = S.mix(S.mix(S.color('#a5645a'), S.color('#a81f14'), S.smoothstep(.3, .7, q)), S.color('#f0440f'), S.smoothstep(.62, .98, q)).mul(faser.pow(1.25)), kalt = S.mix(S.mix(S.color('#6f8fae'), S.color('#1f66c4'), S.smoothstep(.3, .7, q)), S.color('#0a84ff'), S.smoothstep(.62, .98, q)).mul(faser.pow(1.25)); // stretched muscles are blue
  const rand = S.normalView.dot(S.positionViewDirection).saturate().oneMinus().pow(2.5);
  mat.colorNode = S.mix(ruhe, S.mix(warm, kalt, uDehn), S.smoothstep(.14, .62, q)); mat.normalNode = S.normalMap(S.texture(n, S.uv()), S.vec2(.9, .9)); mat.roughnessNode = S.mix(S.float(.62), S.float(.42), q); mat.metalnessNode = S.float(0);
  mat.emissiveNode = S.mix(S.color('#ff3c08'), S.color('#0a5cff'), uDehn).mul(q.mul(q)).mul(rand.mul(.5).add(.20)).mul(faser.pow(1.5)); 
  // a blow: the skin gives way, a wave runs out from the spot (distances on the body at rest)
  const uOrt = S.uniform(new T.Vector3(0, 1.12, .13)), uStoss = S.uniform(new T.Vector4()), uGlut = S.uniform(new T.Vector3()), uWelle = S.uniform(new T.Color('#ffb02e')), uKern = S.uniform(new T.Color('#ffb02e')), dOrt = S.positionGeometry.sub(uOrt).length(), glocke = (x, b) => x.div(b).pow(2).negate().exp();
  const delle = S.varying(glocke(dOrt, S.float(.085)).mul(uStoss.x).negate().add(glocke(dOrt.sub(uStoss.y), S.float(.028)).mul(uStoss.z))), dV = S.varying(dOrt);
  mat.emissiveNode = mat.emissiveNode.add(uWelle.mul(glocke(dV.sub(uStoss.y), S.float(.020)).mul(uGlut.x))).add(uKern.mul(glocke(dV, S.float(.11)).mul(uGlut.y)));
  mat.positionNode = S.positionLocal.add(S.normalLocal.mul(kraft.mul(kraft).mul(.0045).mul(uDehn.oneMinus()).add(delle))); // a working muscle swells a little
  me.material = mat; me.frustumCulled = false; me.castShadow = me.receiveShadow = true;
  const bones = me.skeleton.bones, weg = new T.Group(); root.add(weg);
  // one point per muscle and side where the label sits: outermost skin near the middle of the muscle
  const pos = geo.attributes.position, nor = geo.attributes.normal, JI = geo.attributes.skinIndex, JW = geo.attributes.skinWeight, anker = [], RI = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]];
  for (let ch = 0; ch < 50; ch++) { const m = V(), L = []; for (let i = 0; i < nv; i++) if (k[i * 4] === ch && k[i * 4 + 2] > 225) { L.push(i); m.x += pos.getX(i); m.y += pos.getY(i); m.z += pos.getZ(i); } m.multiplyScalar(1 / Math.max(L.length, 1)); const orte = new Set();
    for (const r of [null, ...RI]) { let b = -1, be = .17; for (const i of L) { if (r && nor.getX(i) * r[0] + nor.getY(i) * r[1] + nor.getZ(i) * r[2] < .75) continue; const d = Math.hypot(pos.getX(i) - m.x, pos.getY(i) - m.y, pos.getZ(i) - m.z); if (d < be) { be = d; b = i; } } if (b >= 0) orte.add(b); }
    const l = [...orte].map(i => { let bo = 0, bw = -1; for (let j = 0; j < 4; j++) { const w = JW.getComponent(i, j); if (w > bw) { bw = w; bo = JI.getComponent(i, j); } } return { i, bone: bones[bo], n: V().fromBufferAttribute(nor, i), p: V(), nw: V() }; }); anker.push({ l, a: l[0] }); }
  const wert = new Float32Array(50), qa = new T.Quaternion(), qb = new T.Quaternion(); let clip = null, nur = -1;
  const passt = frau ? angleichen(bones, gel) : null, schulter = machSchulter(bones, frau);
  const api = {
    root, me, wert, frau, gel, /* joints of the man at rest, for her: the motions are made on him */ anker, clip: null, welle: { uOrt, uStoss, uGlut, uWelle, uKern }, // the skin shows the blow too
    /** the blow at tau seconds after contact; null: none */
    stoss(tr, tau) { if (!tr || tau < 0) { uStoss.value.set(0, 0, 0, 0); uGlut.value.set(0, 0, 0); return; } uOrt.value.fromArray(tr.ort); const f = tr.fest, rein = sm(tau / .022), raus = Math.exp(-Math.max(0, tau - .03) / (f ? .035 : .11)), R = tau * (f ? 2.1 : 1.1); uStoss.value.set(tr.tiefe * rein * raus, R, (f ? .007 : .014) * Math.exp(-tau / (f ? .10 : .13)) * rein, 0); uWelle.value.set(f ? '#ffc23d' : '#8fa8ff'); uKern.value.set(f ? '#ff9a1f' : '#5b3df0'); uGlut.value.set(1.7 * Math.exp(-tau / (f ? .13 : .16)), (f ? .9 * Math.exp(-tau / .07) : 1.0 * Math.exp(-tau / .55)) * rein, 0); },
    ort(tr, ziel) { if (api.oi === undefined) { let b = 1e9; for (let i = 0; i < nv; i++) { const d = Math.hypot(pos.getX(i) - tr.ort[0], pos.getY(i) - tr.ort[1], pos.getZ(i) - tr.ort[2]); if (d < b) { b = d; api.oi = i; } } } me.getVertexPosition(api.oi, ziel); return ziel.applyMatrix4(me.matrixWorld); },
    async lade(key) {
      const b = await clipdatei(key), hl = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))); let o = 4 + hl;
      const nq = h.n * h.frei.length * 4, fr = new Int16Array(b, o, nq); o += nq * 2; const fe = new Int16Array(b, o, h.fest.length * 4); o += h.fest.length * 8; o += (4 - (o - 4 - hl) % 4) % 4; const ro = new Float32Array(b, o, h.n * 3); o += h.n * 12;
      const d = h.ding.map(x => { const p = new Float32Array(b, o, h.n * 3); o += h.n * 12; const q = new Float32Array(b, o, h.n * 4); o += h.n * 16; return { p, q, art: x }; }); if (h.pferd) await holPferd(); return { ...h, fr, fe, ro, d, key, roh: b, nach: o };
    },
    fest(c) { c.fest.forEach((j, i) => bones[j].quaternion.set(c.fe[i * 4], c.fe[i * 4 + 1], c.fe[i * 4 + 2], c.fe[i * 4 + 3]).normalize()); },
    setze(c) { clip = api.clip = c; weg.clear(); api.fest(c); c.d.forEach(x => { x.o = geraet(x.art); x.o.koerper?.(me, frau); /* a band that lies on the skin */ weg.add(x.o); }); },
    /** pose at time t (seconds) */
    zeit(t) {
      const c = clip, zy = !!c.kreis, N = c.n; let f = t * c.fps; if (zy) f = ((f % N) + N) % N; else f = Math.min(N - 1.001, Math.max(0, f)); if (passt) api.fest(c); /* joints at rest: her fitting turns them, so they start anew */ const i = Math.floor(f), u = f - i, j = zy ? (i + 1) % N : i + 1, F = c.frei.length;
      for (let b = 0; b < F; b++) { const a = (i * F + b) * 4, e = (j * F + b) * 4, r = c.fr; qa.set(r[a], r[a + 1], r[a + 2], r[a + 3]).normalize(); qb.set(r[e], r[e + 1], r[e + 2], r[e + 3]).normalize(); bones[c.frei[b]].quaternion.slerpQuaternions(qa, qb, u); }
      const r = c.ro, w = zy && j === 0; bones[0].position.set(r[i * 3] + (r[j * 3] - r[i * 3]) * (w ? 0 : u), r[i * 3 + 1] + (r[j * 3 + 1] - r[i * 3 + 1]) * u, r[i * 3 + 2] + (r[j * 3 + 2] - r[i * 3 + 2]) * (w ? 0 : u)); passt?.(); schulter?.();
      for (const x of c.d) { x.o.position.set(...[0, 1, 2].map(a => x.p[i * 3 + a] + (x.p[j * 3 + a] - x.p[i * 3 + a]) * u)); qa.fromArray(x.q, i * 4); qb.fromArray(x.q, j * 4); x.o.quaternion.slerpQuaternions(qa, qb, u); if (x.art.an && x.art.o) { root.updateMatrixWorld(true); const h = x.art.o, b = api.knochen(x.art.an, V()); root.worldToLocal(b); x.o.position.set(...h).add(b); } /* hangs on a hand, stays level */ x.o.zeit?.(t, c, i, u); const s = x.art.sicht; if (s) x.o.visible = !(s[0] > 0 && f < s[0] * c.fps - .5) && !(s[1] * c.fps < N - 1.5 && f > s[1] * c.fps + .5); /* a thing that is there only for a part of the clip */ }
    },
    /** values 0..1 for 50 channels (muscle*2 + 0 right / 1 left); nur: only this muscle */
    dehnen(an) { uDehn.value = an ? 1 : 0; },
    kraft(w, dt, einzel = -1) { const e = dt ? 1 - Math.exp(-dt * 22) : 1; nur = einzel; uAus.value += ((nur >= 0 ? 1 : 0) - uAus.value) * (dt ? 1 - Math.exp(-dt * 8) : 1); for (let i = 0; i < 50; i++) { let z = w[i]; if (nur >= 0) z = (i >> 1) === nur ? Math.max(z, .55) : 0; wert[i] += (z - wert[i]) * e; } for (let i = 0, o = 0; i < nv; i++, o += 4) last[i] = (wert[k[o]] * k[o + 2] + wert[k[o + 1]] * k[o + 3]) / 255; attr.needsUpdate = true; },
    /** where the labels point to: of every muscle the spot that faces the camera best (it stays while it is well seen) */
    punkte(cam) { root.updateMatrixWorld(true); const v = V(); for (const q of anker) { let best = -2, w = null; for (const a of q.l) { me.getVertexPosition(a.i, a.p); a.p.applyMatrix4(me.matrixWorld); a.bone.getWorldQuaternion(qa); a.nw.copy(a.n).applyQuaternion(qa); a.s = a.nw.dot(v.copy(cam).sub(a.p).normalize()); const z = a.s + (a === q.a ? .35 : 0); if (z > best) { best = z; w = a; } } q.a = w; } },
    knochen(n, ziel) { return (api.kn ??= Object.fromEntries(bones.map(b => [b.name.replace(/^m_/, ''), b])))[n].getWorldPosition(ziel); },
    weite(ray) { return ray.intersectObject(me, false)[0]?.distance ?? 1e9; },
    /** which muscle was tapped */
    treffer(ray) { const h = ray.intersectObject(me, false)[0]; if (!h) return -1; const f = h.face; let b = -1, m = 40; for (const i of [f.a, f.b, f.c]) if (k[i * 4 + 2] > m) { m = k[i * 4 + 2]; b = k[i * 4]; } return b; },
  };
  return api;
}
/** The motions are made on the man. The woman has narrower shoulders, a wider pelvis and other lengths: her trunk and head take the same angles, her hands and feet go to the very places where his are (bar, ball, floor, opponent). Upper and lower limb turn a little for that, elbow and knee keep their side. */
/** The body was modelled with its arms stretched out: there the deltoid stands 8 cm over the joint. Turned down with the arm it stood out like a pad (shoulders 58 cm wide). The lower the arm, the flatter it lies: only the cross section of the shoulder end changes, no joint moves. Muscles, skin and clothes hang on the same bones and follow. */
function machSchulter(bones, frau) {
  const S = globalThis.SCHULTER ?? (frau ? { arm: .84, kappe: .84 } : { arm: .78, kappe: .78 }), nr = n => bones.find(b => b.name.replace(/^m_/, '') === n), d = V(), L = [['Left', 1], ['Right', -1]].map(([s, g]) => ({ g, a: nr(s + 'Arm'), t: nr(s + 'ArmTw'), h: nr(s + 'ShouH') }));
  return () => { for (const { g, a, t, h } of L) { d.set(g, 0, 0).applyQuaternion(a.quaternion); const e = Math.acos(Math.max(-1, Math.min(1, -d.y))) * 180 / Math.PI, k = sm((110 - e) / 80), q = 1 + (S.arm - 1) * k, c = 1 + (S.kappe - 1) * k; a.scale.set(1, q, q); t.scale.set(1, 1 / q, 1 / q); h.scale.set(c, c, c); } };
}
function angleichen(bones, tm) {
  const nr = Object.fromEntries(bones.map((b, i) => [b.name.replace(/^m_/, ''), i])), par = bones.map(b => bones.indexOf(b.parent)), folge = []; while (folge.length < bones.length) bones.forEach((b, i) => { if (!folge.includes(i) && (par[i] < 0 || folge.includes(par[i]))) folge.push(i); });
  const Q = bones.map(() => new T.Quaternion()), PM = bones.map(() => V()), PW = bones.map(() => V()), M = tm.map(x => V().fromArray(x)), W = bones.map(b => b.position.clone()), a = V(), b = V(), c = V(), S0 = V(), E1 = V(), Z = V(), r1 = new T.Quaternion(), r2 = new T.Quaternion(), q = new T.Quaternion(), welt = new T.Quaternion();
  const G = []; for (const s of ['Left', 'Right']) { G.push({ o: nr[s + 'UpLeg'], z: null, u: nr[s + 'Leg'], e: nr[s + 'Foot'], g: nr[s + 'ToeBase'], v: 1 }); G.push({ o: nr[s + 'Arm'], z: nr[s + 'ArmTw'], u: nr[s + 'ForeArm'], e: nr[s + 'Hand'], g: nr[s + 'HandMiddle1'], v: -1 }); }
  for (const g of G) for (const [k, X] of [['l', W], ['lm', M]]) g[k] = (g.z ? X[g.z].clone().add(X[g.u]) : X[g.u]).length() + X[g.e].length();
  const mitte = M[nr.LeftUpLeg].clone().add(M[nr.RightUpLeg]).sub(W[nr.LeftUpLeg]).sub(W[nr.RightUpLeg]).multiplyScalar(.5);
  // Her hips move otherwise than his. Measured in walking and on one leg: pelvis tilts and turns more, thigh goes further in, trunk stays quieter (Bruening 2015 and 2020, Mullerpatan 2025, Khuu 2019)
  const QW = bones.map(() => new T.Quaternion()), hd = new T.Quaternion(), hx = V(), hz = V(), hu = V(), ein = new T.Quaternion(), wirbel = { [nr.Spine]: .62, [nr.Spine1]: .28 }, grenze = (x, g) => g * Math.tanh(x / g), helfer = []; for (const s of ['Left', 'Right']) helfer.push([nr[s + 'HipH'], nr[s + 'UpLeg']], [nr[s + 'KneeH'], nr[s + 'Leg']], [nr[s + 'ElbH'], nr[s + 'ForeArm']]);
  const tief = [nr.LeftFoot, nr.RightFoot];
  return () => {
    PM[0].copy(bones[0].position); Q[0].copy(bones[0].quaternion);
    for (const i of folge) { const p = par[i]; if (p < 0) continue; Q[i].multiplyQuaternions(Q[p], bones[i].quaternion); PM[i].copy(M[i]).applyQuaternion(Q[p]).add(PM[p]); }
    hu.set(0, 1, 0).applyQuaternion(Q[0]); const auf = sm((hu.y - .55) / .3); hx.set(1, 0, 0).applyQuaternion(Q[0]); hz.set(0, 0, 1).applyQuaternion(Q[nr.Spine2]); // only while she is upright; lying and hanging stay as they are
    const quer = Math.asin(Math.max(-1, Math.min(1, hx.y))), dreh = -Math.atan2(hx.x * hz.x + hx.z * hz.z, Math.hypot(hz.x, hz.z) || 1); hz.set(0, 0, 1).applyQuaternion(Q[0]);
    hd.setFromAxisAngle(hz, grenze(quer * HUEFTE.kipp, .075) * auf); hd.premultiply(r1.setFromAxisAngle(a.set(0, 1, 0), grenze(dreh * HUEFTE.dreh, .075) * auf)).premultiply(r1.setFromAxisAngle(hx, HUEFTE.vor * auf));
    QW[0].multiplyQuaternions(hd, Q[0]); bones[0].quaternion.copy(QW[0]); bones[0].position.add(a.copy(mitte).applyQuaternion(Q[0])); PW[0].copy(bones[0].position);
    for (const i of folge) { const p = par[i]; if (p < 0) continue; const k = wirbel[i]; QW[i].copy(Q[i]); if (k) QW[i].premultiply(ein.identity().slerp(hd, k)); if (k || p === 0 || wirbel[p]) bones[i].quaternion.copy(q.copy(QW[p]).invert()).multiply(QW[i]); PW[i].copy(W[i]).applyQuaternion(QW[p]).add(PW[p]); }
    let kurz = 0; for (const g of G) if (g.v > 0) { Z.copy(M[g.g]).sub(W[g.g]).applyQuaternion(Q[g.e]).add(PM[g.e]).sub(PW[g.o]); const d = Z.length() - g.l * .9985; if (d > 0 && Z.y < 0) kurz = Math.max(kurz, d / Math.max(.5, -Z.y / Z.length())); }
    if (kurz) { kurz = Math.min(kurz, .03) * auf; bones[0].position.y -= kurz; for (const p of PW) p.y -= kurz; }
    for (const g of G) {
      S0.copy(PW[g.o]); Z.copy(M[g.g]).sub(W[g.g]).applyQuaternion(Q[g.e]).add(PM[g.e]); if (g.v < 0) { const w = a.copy(Z).sub(S0), d = w.length(), k = Math.max(-.035, Math.min(.035, d - Math.min(PM[g.e].distanceTo(PM[g.o]) * g.l / g.lm, g.l * .9985))); bones[g.o].position.copy(W[g.o]); if (k) { w.multiplyScalar(k / d); S0.add(w); PW[g.u].add(w); PW[g.e].add(w); bones[g.o].position.add(w.applyQuaternion(q.copy(QW[par[g.o]]).invert())); } } /* the shoulder goes along a little, so that her elbow is bent as his */ // the ball of the foot, the root of the middle finger meet
      const v1 = a.copy(PW[g.u]).sub(S0), v2 = b.copy(PW[g.e]).sub(PW[g.u]), l1 = v1.length(), l2 = v2.length(), w = c.copy(Z).sub(S0), d = Math.min(w.length(), (l1 + l2) * .9995), h_ = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - h_ * h_)); w.normalize();
      E1.copy(PM[g.u]).sub(PM[g.o]); { const u = Z2.copy(PM[g.e]).sub(PM[g.o]).normalize(); E1.addScaledVector(u, -E1.dot(u)); } E1.add(Z2.set(0, 0, .012 * g.v).applyQuaternion(Q[g.z ?? g.o])); E1.addScaledVector(w, -E1.dot(w)).normalize(); if (g.v > 0) { const i = +(g.e === tief[1]), l = sm((PM[tief[1 - i]].y - PM[tief[i]].y - .02) / .42); if (l) E1.applyAxisAngle(w, (i ? -1 : 1) * HUEFTE.knie * l * auf * sm(h / .12)); } E1.multiplyScalar(h).addScaledVector(w, h_); // her elbow or knee, seen from the shoulder or hip
      r1.setFromUnitVectors(v1.normalize(), Z2.copy(E1).normalize()); v2.applyQuaternion(r1).normalize(); r2.setFromUnitVectors(v2, Z2.copy(w).multiplyScalar(d).sub(E1).normalize());
      q.copy(QW[par[g.o]]).invert(); bones[g.o].quaternion.copy(q).multiply(r1).multiply(Q[g.o]); welt.copy(r2).multiply(r1).multiply(Q[g.u]); q.copy(r1).multiply(Q[g.z ?? g.o]).invert(); bones[g.u].quaternion.copy(q).multiply(welt); bones[g.e].quaternion.copy(welt.invert()).multiply(Q[g.e]);
    }
    for (const [i, j] of helfer) bones[i].quaternion.identity().slerp(bones[j].quaternion, .5);
  };
}
const Z2 = V();
/** how much further than his: tilt to the side and turn (share), tilt to the front and knee to the inside on one leg (radian) */
export const HUEFTE = { kipp: .60, dreh: .30, vor: .035, knie: .16 };
/** table of the activation over the clip from the values of the phases */
export function verlauf(clip, phasen) {
  const n = clip.n, T_ = n / clip.fps, zy = !!clip.kreis, out = new Float32Array(n * 50), P = clip.phasen, L = P.length, W = P.map(([k]) => { const w = new Float32Array(50), v = phasen[k]?.werte || {}; for (const m in v) { w[NR[m] * 2] = Math.min(1, v[m][0] / 100); w[NR[m] * 2 + 1] = Math.min(1, v[m][1] / 100); } return w; });
  // every border is a soft passage; force begins a little before the visible movement (delay of the muscle about 40 ms)
  const weich = i => { const a = P[i], b = P[(i + 1) % L]; return Math.min(.10, .38 * (a[2] - a[1]), .38 * (b[2] - b[1])); };
  for (let f = 0; f < n; f++) { const t = f / clip.fps + .03; for (let p = 0; p < L; p++) { let g = 0; for (const o of zy ? [-T_, 0, T_] : [0]) { const a = P[p][1] + o, b = P[p][2] + o, wa = weich((p + L - 1) % L), wb = weich(p); g = Math.max(g, (p === 0 && !zy ? 1 : sm((t - a + wa) / (2 * wa))) * (p === L - 1 && !zy ? 1 : 1 - sm((t - b + wb) / (2 * wb)))); } if (g) for (let c = 0; c < 50; c++) out[f * 50 + c] += W[p][c] * g; } }
  if (!zy) { const P9 = P[L - 1], a = P9[1] + .45; for (let f = 0; f < n; f++) { const t = f / clip.fps; if (t > a) { const d = 1 - .62 * sm((t - a) / .7); for (let c = 0; c < 50; c++) out[f * 50 + c] *= d; } } }
  else if (clip.versatz) { const h = n / 2; for (let c = 0; c < 25; c++) for (let f = 0; f < n; f++) { const x = (f + h) % n, i = Math.floor(x), u = x - i; out[f * 50 + c * 2 + 1] = out[i * 50 + c * 2] * (1 - u) + out[((i + 1) % n) * 50 + c * 2] * u; } }
  return out;
}
