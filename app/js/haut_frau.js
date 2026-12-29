// Skin of the woman: one dressed body (a/frau/haut.*, made by tools/frau_haut.py) over her muscles. It opens softly over a working muscle, as his does.
import * as T from 'three/webgpu';
import * as S from 'three/tsl';
import { bild } from './laden.js';
import { HautMaterial, himmelschein, feinnetz } from './haut.js';
let daten = null; const F = Float32Array, V = (...a) => S.vec3(...a), ss = S.smoothstep, f1 = S.float, BA = (a, n) => new T.BufferAttribute(a, n), dez = (a, q) => F.from(a, x => x / q);
async function lade() {
  const [b, c, n, m] = await Promise.all([fetch('./a/frau/haut.bin').then(r => { if (!r.ok) throw new Error('haut ' + r.status); return r.arrayBuffer(); }), bild('./a/frau/haut_c.webp', { srgb: true, aniso: 8 }), bild('./a/frau/haut_n.webp', { aniso: 8 }), bild('./a/frau/haut_m.webp', { aniso: 4 })]);
  const l = new DataView(b).getUint32(0, true), k = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l))), A = { int16: Int16Array, uint16: Uint16Array, uint32: Uint32Array, uint8: Uint8Array }, d = { c, n, m, fein: feinnetz() };
  for (const x in k.felder) { const [t, o, z] = k.felder[x]; d[x] = new A[t](b, 4 + l + o, z); } return d;
}
/** fig: her figure of figur.js; wer: 1 = the second person, with lighter hair and blue clothes */
export async function machHautFrau(fig, wer = 0) {
  const d = await (daten ??= lade().catch(e => { daten = null; throw e; })), W = fig.welle, grp = new T.Group(), uOffen = S.uniform(1), uKleid = S.uniform(0); grp.name = 'haut';
  const g = new T.BufferGeometry(); g.setAttribute('position', BA(dez(d.p, 16000), 3)); g.setAttribute('normal', BA(dez(d.nn, 32000), 3)); g.setAttribute('uv', BA(dez(d.uv, 65535), 2)); g.setAttribute('skinIndex', BA(new Uint16Array(d.j), 4)); g.setAttribute('skinWeight', BA(dez(d.w, 255), 4)); g.setAttribute('zone', BA(dez(d.z, 255), 1)); g.setIndex(BA(d.i, 1));
  const nv = d.p.length / 3, kr = new F(nv), ka = BA(kr, 1).setUsage(T.DynamicDrawUsage); g.setAttribute('kraft', ka);
  const uv = S.uv(), roh = S.texture(d.c, uv).rgb, M = S.texture(d.m, uv), stoff = M.g, haar = M.b, frei = stoff.add(haar).saturate().oneMinus(), N = S.texture(d.n, uv).xyz.mul(2).sub(1), fn = S.texture(d.fein, uv.mul(95)), kraft = S.varying(S.attribute('kraft', 'float')).clamp(0, 1), off = kraft.mul(S.varying(S.attribute('zone', 'float'))).mul(uOffen).toVar(), glut = ss(.16, .60, off).mul(frei.mul(.6).add(.4)), auf = ss(.33, .74, off).mul(stoff.mul(-.90).add(1)).toVar() /* cloth only lets it shine through */, hell = roh.dot(V(.3, .59, .11));
  const tuch = wer ? S.color('#2f63b8').mul(hell.mul(16).clamp(.4, 1.5)) : S.mix(V(hell), roh, .35).mul(.95), schopf = wer ? S.color('#8a6238').mul(hell.mul(26).clamp(.45, 1.9)) : roh.mul(1.25);
  const farbe = S.mix(S.mix(roh.mul(fn.z.mul(.08).mul(frei).add(.95)), tuch, stoff), schopf, haar), haut = S.mix(farbe, farbe.mul(V(1.22, .56, .44)), glut.mul(.58)), rand = S.normalView.dot(S.positionViewDirection).saturate().oneMinus(), nrm = V(N.xy.add(fn.xy.mul(2).sub(1).mul(.13).mul(frei)), N.z).normalize();
  const bau = klar => { const m = new HautMaterial(); m.ior = 1.42; m.metalnessNode = f1(0); m.colorNode = S.vec4(haut, 1); m.normalNode = S.normalMap(nrm.mul(.5).add(.5), S.vec2(1, 1)); m.roughnessNode = S.mix(S.mix(fn.z.mul(-.08).add(.56), f1(.92), stoff), f1(.50), haar); m.aoNode = M.r.mul(.75).add(.25); m.specularIntensityNode = S.mix(f1(.55), f1(.15), stoff);
    const ort = S.positionGeometry.sub(W.uOrt).length(), gl = (x, b) => x.div(b).pow(2).negate().exp(), dV = S.varying(ort), delle = S.varying(gl(ort, f1(.085)).mul(W.uStoss.x).negate().add(gl(ort.sub(W.uStoss.y), f1(.028)).mul(W.uStoss.z))); m.positionNode = S.positionLocal.add(S.normalLocal.mul(S.attribute('kraft', 'float').pow(2).mul(.0045).add(delle)));
    let e = himmelschein(m.roughnessNode).mul(M.r.mul(M.r)).mul(stoff.mul(-.8).add(1)).mul(.8).add(farbe.mul(rand.pow(4)).mul(.05)).add(W.uWelle.mul(gl(dV.sub(W.uStoss.y), f1(.020)).mul(W.uGlut.x)).mul(.55)).add(W.uKern.mul(gl(dV, f1(.11)).mul(W.uGlut.y)).mul(.4));
    if (klar) { e = e.add(S.color('#ff3a08').mul(auf.mul(auf.oneMinus()).mul(1.3).add(glut.mul(.06)))); m.opacityNode = auf.mul(rand.pow(2).mul(-.45).add(.93)).oneMinus(); m.transparent = true; m.depthWrite = true; } m.emissiveNode = e.add(S.color('#e8301a').mul(stoff).mul(ss(.30, .85, off)).mul(.42)); return m; };
  const zurueck = (m, t) => { const p = S.positionView, a = S.cameraProjectionMatrix.mul(S.vec4(p, 1)), b = S.cameraProjectionMatrix.mul(S.vec4(p.xy, p.z.sub(t), 1)); m.vertexNode = S.vec4(a.xy, b.z.mul(a.w).div(b.w), a.w); return m; }; // depth only: her muscles lie behind every skin
  const dicht = bau(false), offen = bau(true), me = new T.SkinnedMesh(g, dicht); me.bind(fig.me.skeleton, fig.me.bindMatrix); me.frustumCulled = false; me.castShadow = me.receiveShadow = true; grp.add(me); fig.root.add(grp);
  const nackt = fig.me.material, unter = nackt.clone(); unter.maskNode = S.varying(S.attribute('kraft', 'float')).greaterThan(.24); unter.positionNode = nackt.positionNode.sub(S.normalLocal.mul(.0012)); zurueck(unter, .030); let an = true; const c = d.c_, w2 = d.m_;
  const api = { uKleid, uOffen, grp, me, hose: { visible: true },
    an(x) { an = x; grp.visible = x; fig.me.material = x ? unter : nackt; fig.me.castShadow = !x; if (!x) fig.me.visible = true; else api.zeit(); },
    /** after fig.kraft(): force of the muscles onto the skin */
    zeit() { if (!an) return; const w = fig.wert; let mx = 0; for (let i = 0; i < 50; i++) if (w[i] > mx) mx = w[i]; for (let i = 0, o = 0; i < nv; i++, o += 2) kr[i] = (w[c[o]] * w2[o] + w[c[o + 1]] * w2[o + 1]) / 255; ka.needsUpdate = true; const zu = mx * uOffen.value < .33; me.material = zu ? dicht : offen; fig.me.visible = !zu; },
    weg() { grp.removeFromParent(); } };
  api.an(true); return api;
}
