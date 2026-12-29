// Exercise guide: a muscle figure on the raft tube paddles a clean forward stroke; the muscle groups light up when they work.
//   const m = await machMuskel(T, { base: './a/', renderer }); scene.add(m.root); every frame: m.update(seconds)
//   he sits on an old log raft; with assets (result of loadCrew) he has the real paddle; wasser: water round it; paddel: another paddle to hold, upright, top of the grip at y .76, flat side to z
//   m.aktiv {ruecken, schulter, arme, brust, rumpf, beine} 0..1 live · m.zeige('ruecken'|null) one group alone · m.seite 'beide'|'rechts'|'links' · m.dispose()
// Metres, Y up, he looks to -Z and sits at the origin; hips about .5, head about 1.35 high. 4.6 MB, loads only when called.
import { GLTFLoader } from './../lib/GLTFLoader.js';
import { bild } from './laden.js';
import { Person, loadCrew, makeRaftCrew } from './crew.js';

export const GRUPPEN = ['ruecken', 'schulter', 'arme', 'brust', 'rumpf', 'beine'];
const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** work of a muscle over the stroke: rises from a to b, falls from c to d (phase, may run over 1) */
const arbeit = (p, a, b, c, d) => { let m = 0; for (const o of [0, 1]) { const x = p + o; m = Math.max(m, sm((x - a) / (b - a)) * (1 - sm((x - c) / (d - c)))); } return m; };
// [side of the lower hand, side of the upper hand] per group; phase 0 catch, .5 exit, then the way back through the air
const PLAN = {
  ruecken: p => [arbeit(p, -.05, .16, .30, .52), .42 * arbeit(p, -.04, .12, .30, .48)],                                              // latissimus pulls
  schulter: p => [.25 + .55 * arbeit(p, .50, .62, .84, .98), .30 + .60 * Math.max(arbeit(p, -.12, .02, .16, .34), arbeit(p, .52, .66, .82, .95))], // lift, reach
  arme: p => [.28 + .72 * arbeit(p, .06, .28, .42, .56), .30 + .15 * arbeit(p, 0, .1, .3, .5)],                                     // elbow bends late, both hands hold
  brust: p => [.18 * arbeit(p, 0, .1, .3, .5), .95 * arbeit(p, -.05, .10, .30, .48)],                                               // upper hand pushes
  rumpf: p => [.12 + .80 * arbeit(p, -.02, .24, .40, .58), .12 + .62 * arbeit(p, -.02, .24, .38, .56)],                             // the turn of the trunk
  beine: p => [.16 + .50 * arbeit(p, -.08, .06, .26, .50), .12 + .32 * arbeit(p, -.06, .08, .26, .48)],                             // feet press against the raft
};

export async function machMuskel(T, { base = './a/', renderer = null, assets = null, paddel = null, wasser = true, schatten = true, takt = 2.3, wechsel = 4 } = {}) {
  const S = T.TSL, d = base + 'muskel/', [fl, fc, fn, g, c, n] = await Promise.all([new GLTFLoader().loadAsync(d + 'floss.glb'), bild(d + 'floss_c.webp', { srgb: true, aniso: 8 }), bild(d + 'floss_n.webp', { aniso: 8 }), new GLTFLoader().loadAsync(d + 'muskel.glb'), bild(d + 'muskel_c.webp', { srgb: true, aniso: 8 }), bild(d + 'muskel_n.webp', { aniso: 8 })]);
  let boot = null; if (assets) try { if ((assets.boot || 'raft') !== 'raft') assets = await loadCrew(T, { base, renderer }); boot = makeRaftCrew(T, assets, { paddel: 'stech', shadows: schatten, leute: false }); } catch (e) { console.warn('muskel: raft', e); boot = null; }
  const root = new T.Group(), welt = new T.Group(), weg = []; root.name = 'muskel'; root.add(welt); const behalte = x => (weg.push(x), x);
  // --- material
  const uL1 = S.uniform(new T.Vector4()), uR1 = S.uniform(new T.Vector4()), uL2 = S.uniform(new T.Vector2()), uR2 = S.uniform(new T.Vector2()), uDim = S.uniform(0), mat = behalte(new T.MeshStandardNodeMaterial());
  const g1 = S.attribute('_g1', 'vec4'), g2 = S.attribute('_g2', 'vec4'), rechts = g2.z, kraft = S.varying(g1.dot(S.mix(uL1, uR1, rechts)).add(g2.xy.dot(S.mix(uL2, uR2, rechts)))).clamp(0, 1), tx = S.texture(c, S.uv()).rgb, hell = tx.dot(S.vec3(.3, .59, .11)).toVar();
  const slip = S.smoothstep(.20, .13, hell).oneMinus(); // the briefs stay grey
  const sehne = S.smoothstep(.50, .72, hell).oneMinus().mul(.85).add(.15), k = kraft.mul(slip).mul(sehne).toVar(), faser = hell.div(.36).clamp(.25, 1.7), ruhe = S.mix(S.vec3(hell), tx, .55).mul(S.vec3(1.02, .97, .92)).mul(uDim.mul(-.45).add(1));
  const rot = S.mix(S.color('#8c2018'), S.color('#e8491c'), S.smoothstep(.30, 1, k)).mul(faser.pow(1.35)), rand = S.normalView.dot(S.positionViewDirection).saturate().oneMinus().pow(2.5);
  mat.colorNode = S.mix(ruhe, rot, S.smoothstep(.03, .55, k)); mat.normalNode = S.normalMap(S.texture(n, S.uv()), S.vec2(.9, .9)); mat.roughnessNode = S.mix(S.float(.62), S.float(.40), k); mat.metalnessNode = S.float(0);
  mat.emissiveNode = S.color('#ff4a14').mul(k.mul(k)).mul(rand.mul(.75).add(.07)).mul(faser.pow(1.6));
  // --- figure
  const halter = new T.Group(); welt.add(halter); const rig = g.scene.getObjectByName('muskel_rig') || g.scene; halter.add(rig); root.updateMatrixWorld(true);
  const me = g.scene.getObjectByName('muskel') || rig.getObjectByProperty('isSkinnedMesh', true); me.material = mat; me.frustumCulled = false; me.castShadow = me.receiveShadow = schatten; behalte(me.geometry);
  const seat = boot ? boot.player.seat.clone() : new T.Vector3(.80, .47, -.42), P = new Person(T, halter, { body: me }, seat, false); P.sig = P.side = 1;
  const D = boot ? boot.D : { point: v => v, hull: v => v, quat: (p, q) => q.identity() };
  // --- paddle
  const teil = (geo, m, p, zu = welt) => { const o = new T.Mesh(behalte(geo), m); o.position.set(...p); o.castShadow = o.receiveShadow = schatten; zu.add(o); return o; };
  if (!boot) {
  const schaft = behalte(new T.MeshStandardNodeMaterial({ color: '#23282d', roughness: .45 })), blatt = behalte(new T.MeshStandardNodeMaterial({ color: '#f0a81c', roughness: .4 }));
  const pad = new T.Group(); welt.add(pad); P.paddle = pad; if (paddel) pad.add(paddel); else { teil(new T.CylinderGeometry(.0155, .0155, 1.18, 14), schaft, [0, .15, 0], pad); teil(new T.CapsuleGeometry(.0165, .078, 6, 12).rotateZ(Math.PI / 2), blatt, [0, .742, 0], pad);
  { const f = new T.Shape(), w = .1, a = -.29, b = -.75; f.moveTo(-.014, a); f.bezierCurveTo(-.05, a - .03, -w, a - .07, -w, a - .16); f.lineTo(-w * .96, b + .07); f.quadraticCurveTo(-w * .9, b, -w * .45, b); f.lineTo(w * .45, b); f.quadraticCurveTo(w * .9, b, w * .96, b + .07); f.lineTo(w, a - .16); f.bezierCurveTo(w, a - .07, .05, a - .03, .014, a); teil(new T.ExtrudeGeometry(f, { depth: .004, bevelEnabled: true, bevelThickness: .002, bevelSize: .002, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -.002), blatt, [0, 0, 0], pad); } }
  } else {
    welt.add(boot.root); P.paddle = boot.player.paddle; const ruhig = new Set();
    // of the real raft only the paddle is seen: he sits on the old log raft
    const zeig = new Set(); P.paddle.traverse(o => zeig.add(o)); boot.root.traverse(o => { if (o.isMesh && !zeig.has(o)) o.visible = false; }); boot.wet.value = 0;
  }
  // --- the old log raft (tools/floss/floss.py): logs, two crates to sit on, a board between them; it slides with the change of sides
  { const h = new T.MeshStandardNodeMaterial({ roughness: .86, metalness: 0, vertexColors: false }); behalte(h); const f = S.texture(fc, S.uv()).rgb, ao = S.attribute('color', 'vec4').r.pow(.85); h.colorNode = f.mul(ao.mul(.78).add(.22)).mul(uDim.mul(-.18).add(1)); h.normalNode = S.normalMap(S.texture(fn, S.uv()), S.vec2(1, 1)); h.aoNode = ao;
    for (const n of ['floss', 'kisten']) { const o = fl.scene.getObjectByName(n); if (n === 'kisten' && boot) o.position.y -= .018; o.traverse(q => { if (q.isMesh) { q.material = h; q.castShadow = q.receiveShadow = schatten; behalte(q.geometry); } }); welt.add(o); } }
  {
    if (wasser) { // a calm patch of river that fades out
      const w = behalte(new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false })), p = S.positionWorld.xz, u = S.time.mul(.12), n1 = S.mx_noise_vec3(S.vec3(p.mul(2.1).add(S.vec2(0, u.mul(2))), u)), n2 = S.mx_noise_vec3(S.vec3(p.mul(6.3), u.mul(1.7)));
      const nn = S.vec3(n1.x.mul(.16).add(n2.x.mul(.10)), 1, n1.y.mul(.16).add(n2.y.mul(.10))).normalize(), v = S.cameraPosition.sub(S.positionWorld).normalize(), fr = nn.dot(v).saturate().oneMinus().pow(4), gl = S.reflect(v.negate(), nn).dot(S.vec3(.47, .73, -.50)).saturate().pow(38);
      w.colorNode = S.color('#0f2624').mul(n1.z.mul(.35).add(1)).add(S.color('#5c8086').mul(fr.mul(.55))).add(S.color('#ffe9c4').mul(gl.mul(.22)));
      w.opacityNode = S.smoothstep(.8, 3.5, p.length()).oneMinus().mul(.75); const o = new T.Mesh(behalte(new T.CircleGeometry(3.6, 48).rotateX(-Math.PI / 2)), w); o.name = 'wasser'; o.position.y = -.085; o.receiveShadow = schatten; o.renderOrder = 1; root.add(o); }
  }
  // --- run
  const aktiv = { ruecken: 0, schulter: 0, arme: 0, brust: 0, rumpf: 0, beine: 0 }, zst = { side: 1, phase: 0, active: 1, jolt: null }, w = GRUPPEN.map(() => [0, 0]); let nur = null, dim = 0, alt = null, schlag = 0;
  const api = {
    root, boot, aktiv, seite: 'beide', takt, phase: 0,
    zeige(gruppe) { nur = GRUPPEN.includes(gruppe) ? gruppe : null; },
    /** t: running seconds */
    update(t) {
      let dt = alt === null ? 1 / 60 : t - alt; alt = t; if (!(dt > 0)) dt = 0; dt = Math.min(dt, .1);
      const v = schlag; schlag += dt / api.takt; const seite = api.seite === 'rechts' ? 1 : api.seite === 'links' ? -1 : Math.floor((schlag + .30) / wechsel) % 2 ? -1 : 1; // changes sides on the way back
      zst.side = seite; api.phase = zst.phase = schlag % 1; boot?.update(zst, dt); P.update(zst, dt, D);
      dim += ((nur ? 1 : 0) - dim) * (1 - Math.exp(-dt * 6)); uDim.value = dim; const e = 1 - Math.exp(-dt * 14), wechselt = Math.abs(P.sig) < .9 ? .4 : 1;
      GRUPPEN.forEach((n, i) => { const [zug, druck] = PLAN[n](api.phase), r = seite > 0 ? zug : druck, l = seite > 0 ? druck : zug, f = nur && nur !== n ? .04 : wechselt, b = nur === n ? .35 : 0; w[i][0] += (Math.max(l * f, b) - w[i][0]) * e; w[i][1] += (Math.max(r * f, b) - w[i][1]) * e; aktiv[n] = Math.max(w[i][0], w[i][1]); });
      uL1.value.set(w[0][0], w[1][0], w[2][0], w[3][0]); uR1.value.set(w[0][1], w[1][1], w[2][1], w[3][1]); uL2.value.set(w[4][0], w[5][0]); uR2.value.set(w[4][1], w[5][1]);
      welt.position.x = -P.P.x; welt.position.z = -seat.z;   // he stays in the middle, the raft slides under him
    },
    dispose() { root.removeFromParent(); boot?.dispose(); for (const x of weg) x.dispose(); c.dispose(); n.dispose(); fc.dispose(); fn.dispose(); me.skeleton.dispose(); },
  };
  for (let i = 0; i < 40; i++) { boot?.update(zst, .05); P.update(zst, .05, D); } api.update(0); return api;
}
