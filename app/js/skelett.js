// The skeleton inside the figure: every bone fitted to its joints (tools/skelett_bau.py), moved rigidly (skelett_lage.js). Loaded only when it is first chosen.
// Bones: Blender Studio, Human Base Meshes v1.4.1, "Skeleton - Realistic" by Paul Kotelevets, CC0.
import * as T from 'three/webgpu';
import * as S from 'three/tsl';
import { machLage } from './skelett_lage.js';
const ORT = { mann: './a/skelett/skelett.bin', frau: './a/frau/skelett.bin' }, daten = {};
/** key of a part (beginning of its name in the file) -> name, Latin, what it does. {n}: number, {s}: side */
const NAMEN = [
  ['schaedel', 'Schädel', 'Cranium', 'Schützt das Gehirn. Seine Platten sind beim Erwachsenen fest miteinander verzahnt.'],
  ['unterkiefer', 'Unterkiefer', 'Mandibula', 'Der einzige bewegliche Knochen des Schädels, hängt in den Kiefergelenken vor dem Ohr.'],
  ['zungenbein', 'Zungenbein', 'Os hyoideum', 'Hängt an Muskeln und Bändern vor dem dritten Halswirbel, ohne Gelenk zu einem anderen Knochen. Trägt die Zunge und hilft beim Schlucken.'],
  ['zaehne', 'Zähne', 'Dentes', 'Hier 28, ohne die vier Weisheitszähne. Zahnschmelz ist das härteste Gewebe des Körpers.'],
  ['w_c1', 'Atlas, 1. Halswirbel', 'Atlas (C1)', 'Trägt den Kopf. Zwischen ihm und dem Schädel nickt man.'],
  ['w_c2', 'Axis, 2. Halswirbel', 'Axis (C2)', 'Um seinen Zapfen dreht sich der Atlas: etwa die Hälfte der Kopfdrehung entsteht hier.'],
  ['w_c', '{n}. Halswirbel', 'Vertebra cervicalis {r} (C{n})', 'Die Halswirbelsäule ist der beweglichste Teil der Wirbelsäule.'],
  ['w_t', '{n}. Brustwirbel', 'Vertebra thoracica {r} (Th{n})', 'Trägt ein Rippenpaar. Die Brustwirbel drehen gut, beugen aber wenig.'],
  ['w_l', '{n}. Lendenwirbel', 'Vertebra lumbalis {r} (L{n})', 'Die Lendenwirbel tragen die größte Last. Sie beugen und strecken, drehen aber kaum.'],
  ['scheibe', 'Bandscheibe', 'Discus intervertebralis', 'Polster zwischen zwei Wirbeln: fester Faserring, weicher Kern.'],
  ['symphyse', 'Schambeinfuge', 'Symphysis pubica', 'Faserknorpel verbindet hier die beiden Hüftbeine und federt Stöße ab.'],
  ['kreuzbein', 'Kreuzbein', 'Os sacrum', 'Fünf verwachsene Wirbel. Leitet die Last des Rumpfes ins Becken.'],
  ['steissbein', 'Steißbein', 'Os coccygis', 'Rest der Schwanzwirbel, Ansatz für den Beckenboden.'],
  ['hueftbein', 'Hüftbein', 'Os coxae', 'Aus Darmbein, Sitzbein und Schambein verwachsen. In seiner Pfanne sitzt der Kopf des Oberschenkels.'],
  ['manubrium', 'Brustbein, Handgriff', 'Manubrium sterni', 'Hier setzen die Schlüsselbeine an, die einzige Gelenkverbindung zwischen Arm und Rumpf.'],
  ['brustbein', 'Brustbein', 'Sternum', 'Schließt den Brustkorb vorn.'],
  ['rippe', '{n}. Rippe', 'Costa {r}', 'Hängt gelenkig an der Wirbelsäule.'],
  ['schluesselbein', 'Schlüsselbein', 'Clavicula', 'Hält die Schulter auf Abstand. Hebt und dreht sich mit, wenn der Arm nach oben geht.'],
  ['schulterblatt', 'Schulterblatt', 'Scapula', 'Gleitet auf den Rippen. Hebt man den Arm um 3 Grad, kommt etwa 1 Grad davon aus dem Schulterblatt.'],
  ['oberarm', 'Oberarmknochen', 'Humerus', 'Sein Kopf rollt in der kleinen Schulterpfanne, dem beweglichsten Gelenk des Körpers.'],
  ['elle', 'Elle', 'Ulna', 'Bildet mit dem Oberarm das Scharnier im Ellbogen.'],
  ['speiche', 'Speiche', 'Radius', 'Dreht sich um die Elle, wenn man die Handfläche nach unten wendet.'],
  ['handwurzel_kahnbein', 'Kahnbein der Hand', 'Os scaphoideum', 'Handwurzelknochen auf der Daumenseite. Bricht beim Sturz auf die Hand am häufigsten.'],
  ['handwurzel_mondbein', 'Mondbein', 'Os lunatum', 'Mitte der ersten Handwurzelreihe, liegt an der Speiche.'],
  ['handwurzel_dreiecksbein', 'Dreiecksbein', 'Os triquetrum', 'Handwurzelknochen auf der Kleinfingerseite.'],
  ['handwurzel_erbsenbein', 'Erbsenbein', 'Os pisiforme', 'Sitzt wie eine kleine Kniescheibe in der Sehne eines Handbeugers.'],
  ['handwurzel_hakenbein', 'Hakenbein', 'Os hamatum', 'Trägt an der Handfläche einen Haken, an dem Bänder ansetzen.'],
  ['handwurzel_kopfbein', 'Kopfbein', 'Os capitatum', 'Der größte Handwurzelknochen. Um seinen Kopf bewegt sich das Handgelenk.'],
  ['handwurzel_kleinesvieleck', 'Kleines Vieleckbein', 'Os trapezoideum', 'Trägt den Mittelhandknochen des Zeigefingers.'],
  ['handwurzel_grossesvieleck', 'Großes Vieleckbein', 'Os trapezium', 'Bildet mit dem Daumen das Sattelgelenk.'],
  ['mhand', 'Mittelhandknochen', 'Os metacarpi', 'Fünf Strahlen zwischen Handwurzel und Fingern.'],
  ['daumen0', 'Mittelhandknochen des Daumens', 'Os metacarpi I', 'Sitzt in einem Sattelgelenk, deshalb kann der Daumen den Fingern gegenüberstehen.'],
  ['daumen', 'Daumenglied', 'Phalanx pollicis', 'Der Daumen hat zwei Glieder, die anderen Finger drei.'],
  ['finger', 'Fingerknochen', 'Phalanges manus', 'Grund-, Mittel- und Endglied.'],
  ['oberschenkel', 'Oberschenkelknochen', 'Femur', 'Der längste und stärkste Knochen des Körpers.'],
  ['kniescheibe', 'Kniescheibe', 'Patella', 'Liegt in der Sehne des Quadrizeps und verlängert seinen Hebel. Gleitet beim Beugen in einer Rinne nach unten.'],
  ['schienbein', 'Schienbein', 'Tibia', 'Trägt das Körpergewicht zum Fuß. Vorn liegt es direkt unter der Haut.'],
  ['wadenbein', 'Wadenbein', 'Fibula', 'Dünner Begleiter des Schienbeins, bildet den Außenknöchel.'],
  ['sprungbein', 'Sprungbein', 'Talus', 'Sitzt zwischen den Knöcheln: oben hebt und senkt sich der Fuß, unten kippt er zur Seite.'],
  ['fersenbein', 'Fersenbein', 'Calcaneus', 'Der größte Fußknochen, Hebel für die Achillessehne.'],
  ['fusswurzel_kahnbein', 'Kahnbein des Fußes', 'Os naviculare', 'Höchster Punkt des inneren Fußgewölbes.'],
  ['fusswurzel_wuerfelbein', 'Würfelbein', 'Os cuboideum', 'Stützt den äußeren Fußrand.'],
  ['fusswurzel_inneres_keilbein', 'Inneres Keilbein', 'Os cuneiforme mediale', 'Trägt den ersten Mittelfußknochen.'],
  ['fusswurzel_mittleres_keilbein', 'Mittleres Keilbein', 'Os cuneiforme intermedium', 'Der Keil, der das Quergewölbe spannt.'],
  ['fusswurzel_aeusseres_keilbein', 'Äußeres Keilbein', 'Os cuneiforme laterale', 'Trägt den dritten Mittelfußknochen.'],
  ['mfuss', '{n}. Mittelfußknochen', 'Os metatarsi {r}', 'Bildet das Längsgewölbe. Unter seinem Kopf liegt der Ballen.'],
  ['zehe', 'Zehenknochen', 'Phalanges pedis', 'Die große Zehe hat zwei Glieder, die anderen haben drei.']];
const RIPPE = ['', 'Echte Rippe: ihr Knorpel reicht bis zum Brustbein.', 'Falsche Rippe: ihr Knorpel hängt am Knorpel der Rippe darüber.', 'Freie Rippe: sie endet in den Bauchmuskeln.'], ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
/** name, Latin and text of a part of the file */
export function knochenName(n, seite) {
  const e = NAMEN.find(q => n.startsWith(q[0])), z = (n.match(/\d+/) || [''])[0], f = s => s.replaceAll('{n}', z).replaceAll('{r}', ROEM[+z] || ''); let was = e[3]; if (e[0] === 'rippe') was = `${was} ${RIPPE[z < 8 ? 1 : z < 11 ? 2 : 3]}`;
  return { key: n.startsWith('rippe') || n.startsWith('w_') ? n : e[0], name: f(e[1]) + (seite === 'L' ? ', links' : seite === 'R' ? ', rechts' : ''), lat: f(e[2]), was };
}
/** file -> buffers, once for all figures */
async function hole(URL_) {
  const a = await fetch(URL_); if (!a.ok) throw new Error(URL_ + ' ' + a.status); const b = new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()), hl = new DataView(b.buffer).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + hl))), { nv, nf, lo, hi } = h; let o = 4 + hl;
  const nimm = n => b.subarray(o, o += n), p0 = nimm(nv * 3), p1 = nimm(nv * 3), pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), ak = new Uint8Array(nv * 4);
  for (let c = 0; c < 3; c++) { let v = 0; for (let i = 0; i < nv; i++) { v = v + p0[c * nv + i] + (p1[c * nv + i] << 8) & 65535; pos[i * 3 + c] = lo[c] + v / 65535 * (hi[c] - lo[c]); } }
  const n8 = nimm(nv * 3), ao = nimm(nv), K = nimm(nv * 2), m = nimm(nv), C = nimm(nv), E = nimm(nv), si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), I = [0, 1, 2, 3].map(() => nimm(nf * 3)), ix = new Uint32Array(nf * 3); let v = 0;
  for (let i = 0; i < nf * 3; i++) { const u = (I[0][i] | I[1][i] << 8 | I[2][i] << 16 | I[3][i] << 24) >>> 0; v += (u >>> 1) ^ -(u & 1); ix[i] = v; }
  const teil = new Float32Array(nv), art = new Uint8Array(nv); h.teile.forEach(([n, s, a, e], i) => { teil.fill(i, a, e); art.fill(n === 'zaehne' ? 255 : n === 'scheibe' || n === 'symphyse' ? 128 : 0, a, e); });
  for (let i = 0; i < nv; i++) { for (let c = 0; c < 3; c++) nor[i * 4 + c] = n8[c * nv + i] << 24 >> 24; ak.set([ao[i], C[i], art[i], E[i]], i * 4); si[i * 4] = K[i]; si[i * 4 + 1] = K[nv + i]; sw[i * 4] = 255 - m[i]; sw[i * 4 + 1] = m[i]; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 4, true)); g.setAttribute('ak', new T.BufferAttribute(ak, 4, true)); g.setAttribute('teil', new T.BufferAttribute(teil, 1)); g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4, true)); g.setIndex(new T.BufferAttribute(ix, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 2);
  // box of every part for the tapping
  const kasten = h.teile.map(([, , a, e]) => { const q = new T.Box3(), v = new T.Vector3(); for (let i = a; i < e; i++) q.expandByPoint(v.fromArray(pos, i * 3)); return q; }); return { h, g, pos, ix, K, m, nv, kasten };
}
class Starr extends T.Skeleton { update() { } }      // the matrices come from skelett_lage.js, not from a tree of joints
/** ctx: { figur } = what machFigur() gives; muskeln: false leaves the see-through muscles away.
 *  -> { group, update(), sichtbar(yes), treffer(ray), waehle(part or null) }. The group hangs on figur.root: a hidden figure hides its skeleton too. */
export async function skelett({ figur, muskeln = true, ton = '#ffffff' }) {
  const wer = figur.frau ? 'frau' : 'mann', D = await (daten[wer] ??= hole(ORT[wer]).catch(e => { delete daten[wer]; throw e; })), group = new T.Group(), L = machLage(D.h.J, D.h.knochen), bones = D.h.knochen.map(() => new T.Bone()), sk = new Starr(bones, bones.map(() => new T.Matrix4())), joints = {}; group.name = 'skelett'; sk.boneMatrices = L.m;
  for (const b of figur.me.skeleton.bones) joints[b.name.replace(/^m_/, '')] = { b, p: [0, 0, 0], q: [0, 0, 0, 1] };
  // ---- bone: warm ivory, cloudy, darker in the hollows; joint faces and rib cartilage bluish white and smoother; teeth and discs their own
  const ak = S.varying(S.attribute('ak', 'vec4')), ao = ak.x, kn = S.smoothstep(.25, .75, ak.y), zahn = S.smoothstep(.75, .95, ak.z), disc = S.smoothstep(.3, .5, ak.z).sub(zahn).saturate(), pr = S.varying(S.positionGeometry), mat = new T.MeshStandardNodeMaterial();
  const ende = ak.w.mul(kn.oneMinus()), wolke = S.mx_noise_float(pr.mul(38)).mul(.5).add(.5), korn = S.mx_noise_float(pr.mul(620)), nah = S.smoothstep(1.9, .5, S.positionView.z.negate());
  const bein = S.mix(S.mix(S.color('#e6d3ad'), S.color('#f2e6cc'), wolke), S.color('#d3b585'), ende.mul(wolke.mul(.35).add(.45))).mul(korn.mul(nah).mul(ende.mul(.06).add(.03)).add(1)), knorpel = S.mix(S.color('#dde5e4'), S.color('#edf1ee'), wolke), scheibe = S.color('#c9d2d0');
  const roh = S.mix(S.mix(S.mix(bein, knorpel, kn), scheibe, disc), S.color('#f6f1e2'), zahn).mul(S.color(ton)), hohl = S.mix(S.color('#5e3f2b'), S.color('#ffffff'), S.smoothstep(.06, .96, ao)), uTeil = S.uniform(-1), an = S.varying(S.attribute('teil', 'float')).sub(uTeil).abs().lessThan(.5).toFloat(), uAn = S.uniform(0), wahl = an.mul(uAn);
  mat.colorNode = S.mix(roh.mul(hohl), S.color('#ff7a1c').mul(ao.mul(.5).add(.5)), wahl.mul(.72)); mat.emissiveNode = S.color('#ff5a00').mul(wahl.mul(.14)); mat.aoNode = ao.mul(.75).add(.25); mat.roughnessNode = S.mix(S.mix(S.float(.66).add(ende.mul(.16)), S.float(.36), kn.max(disc)), S.float(.22), zahn); mat.metalnessNode = S.float(0);
  { const h = korn.mul(nah).mul(ende.mul(.00006).add(.00003)).mul(zahn.oneMinus()), p = S.positionView, dx = p.dFdx(), dy = p.dFdy(), n = S.normalView, r1 = dy.cross(n), r2 = n.cross(dx), det = dx.dot(r1), gr = det.sign().mul(h.dFdx().mul(r1).add(h.dFdy().mul(r2))); mat.normalNode = det.abs().mul(n).sub(gr).normalize(); }      // fine grain, only from near by
  mat.transparent = true; mat.depthWrite = true;      // drawn after the see-through muscles: the bones stay clean
  const me = new T.SkinnedMesh(D.g, mat); me.name = 'knochen'; me.bind(sk, new T.Matrix4()); me.frustumCulled = false; me.castShadow = me.receiveShadow = true; me.renderOrder = 2; group.add(me);
  // ---- the working muscles as a breath of colour over the bones, the edge of the body as a fine outline
  let mu = null; if (muskeln) {
    const mm = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: T.FrontSide }), k = S.varying(S.attribute('kraft', 'float')).saturate(), blick = S.normalView.dot(S.positionViewDirection).saturate(), rand = blick.oneMinus().pow(3.2), q = S.smoothstep(.16, .85, k);
    mm.colorNode = S.mix(S.color('#8e9aa3'), S.mix(S.color('#e0604a'), S.color('#ff3d0a'), q), S.smoothstep(.05, .35, q)); mm.opacityNode = rand.mul(.42).add(q.mul(blick.mul(.22).add(.30))).min(.62); mu = new T.SkinnedMesh(figur.me.geometry, mm); mu.name = 'durchsicht'; mu.bind(figur.me.skeleton, figur.me.bindMatrix); mu.frustumCulled = false; mu.renderOrder = 1; group.add(mu);
  }
  figur.root.add(group); group.visible = false; const inv = new T.Matrix4(), M4 = new T.Matrix4(), st = new T.Ray(), v = [new T.Vector3(), new T.Vector3(), new T.Vector3()], tr = new T.Vector3(), q3 = new T.Quaternion(), s3 = new T.Vector3(), p3 = new T.Vector3(); let gewaehlt = null;
  const matrix = (t, ziel) => ziel.fromArray(L.m, D.K[D.h.teile[t][2]] * 16);
  const api = {
    group, me, muskeln: mu, lage: L, namen: NAMEN, teile: D.h.teile,
    /** after figur.zeit(): bones to the joints of the figure */
    update() { if (!group.visible) return; figur.root.updateMatrixWorld(true); for (const n in joints) { const j = joints[n]; j.b.matrixWorld.decompose(p3, q3, s3); j.p[0] = p3.x; j.p[1] = p3.y; j.p[2] = p3.z; j.q[0] = q3.x; j.q[1] = q3.y; j.q[2] = q3.z; j.q[3] = q3.w; } L.lage(n => joints[n]); if (sk.boneTexture) sk.boneTexture.needsUpdate = true; },
    sichtbar(ja) { group.visible = ja; if (ja) api.update(); },
    /** the bone under a ray (T.Raycaster): { teil, name, lat, was, abstand } or null */
    treffer(rc) { let best = 1e9, wer = -1; for (let t = 0; t < D.h.teile.length; t++) { const [n, , , , fa, fe] = D.h.teile[t]; matrix(t, M4); inv.copy(M4).invert(); st.copy(rc.ray).applyMatrix4(inv); if (!n.startsWith('scheibe') && !st.intersectsBox(D.kasten[t].clone().expandByScalar(.01))) continue; for (let f = fa * 3; f < fe * 3; f += 3) { for (let c = 0; c < 3; c++) v[c].fromArray(D.pos, D.ix[f + c] * 3); if (!st.intersectTriangle(v[0], v[1], v[2], false, tr)) continue; const d = tr.applyMatrix4(M4).distanceTo(rc.ray.origin); if (d < best) { best = d; wer = t; } } } return wer < 0 ? null : { teil: wer, abstand: best, ...knochenName(D.h.teile[wer][0], D.h.teile[wer][1]) }; },
    waehle(t) { gewaehlt = t && t.teil !== undefined ? t.teil : t; uTeil.value = gewaehlt ?? -1; uAn.value = gewaehlt === null || gewaehlt === undefined ? 0 : 1; },
  };
  return api;
}
