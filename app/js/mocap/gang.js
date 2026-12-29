// Gait analysis from a recording: steps, joint angles and the comparison of left and right. Only what one camera can see: from the side bending and stretching, from the front pelvis, trunk and knee axis.
import * as T from 'three/webgpu';
import { punkte, glaetten, feinteile } from '../koerper.js';
const RAD = 180 / Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), med = l => { const s = l.filter(Number.isFinite).sort((a, b) => a - b); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; }, mit = l => l.reduce((a, b) => a + b, 0) / l.length;
/** recording -> evenly timed frames {t, w, b, s}; hz pictures per second */
export function gleich(F, hz) { const o = [], n = Math.max(2, Math.floor((F[F.length - 1].t - F[0].t) * hz) + 1); let j = 0; for (let i = 0; i < n; i++) { const t = F[0].t + i / hz; while (j < F.length - 2 && F[j + 1].t < t) j++; const a = F[j], b = F[Math.min(F.length - 1, j + 1)], u = b.t > a.t ? Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))) : 0; o.push({ t: i / hz, w: a.w.map((p, k) => p.clone().lerp(b.w[k], u)), b: a.b.map((p, k) => p.clone().lerp(b.b[k], u)), s: a.s, x: a.x && mische(a.x, b.x, u) }); } return o; }
const mische = (a, b, u) => { const o = {}; for (const s of ['Left', 'Right']) if (a[s]) { const x = a[s].H, y = b[s]?.H || x; o[s] = { H: x ? x.clone().slerp(y, u) : null, p: a[s].p.map((p, k) => p.clone().lerp(b[s].p[k], u)) }; } if (a.K) o.K = a.K.clone().slerp(b.K, u); return o; };
/** One camera guesses the depth, and it likes to bend and lean people who stand straight. But a limb that shows its full length in the picture lies flat to the camera: so the picture limits how far each limb may reach into the depth. F: smoothed frames */
export const aus_ = { tiefe: false }; // for tests: without the limit
const KETTE = [[[23, 24], [11, 12], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]], [[11], [13], [13, 15, 17, 19, 21]], [[12], [14], [14, 16, 18, 20, 22]], [[13], [15], [15, 17, 19, 21]], [[14], [16], [16, 18, 20, 22]], [[23], [25], [25, 27, 29, 31]], [[24], [26], [26, 28, 30, 32]], [[25], [27], [27, 29, 31]], [[26], [28], [28, 30, 32]]];
export function tiefe(F) {
  const mi = (p, l) => l.length > 1 ? p[l[0]].clone().add(p[l[1]]).multiplyScalar(.5) : p[l[0]], L = KETTE.map(([a, b]) => med(F.map(f => mi(f.w, a).distanceTo(mi(f.w, b))))), r = F.map(f => KETTE.map(([a, b], i) => mi(f.b, a).distanceTo(mi(f.b, b)) / L[i]).sort((x, y) => x - y)[7]), n = F.length, s = r.map((_, i) => { const q = r.slice(Math.max(0, i - 12), i + 13).sort((x, y) => x - y); return q[Math.floor(q.length * .7)]; });
  // its real length: what it once showed in the picture, at most an eighth less than the recognition believes (it adds length where it adds lean)
  KETTE.forEach(([a, b], k) => { const q = F.map((f, i) => mi(f.b, a).distanceTo(mi(f.b, b)) / s[i]).sort((x, y) => x - y); L[k] = Math.max(L[k] * .875, Math.min(L[k], q[Math.floor((n - 1) * .95)])); });
  F.forEach((f, i) => { const w = f.w; KETTE.forEach(([a, b, mit_], k) => { const d = mi(w, b).z - mi(w, a).z, flach = Math.min(L[k], mi(f.b, a).distanceTo(mi(f.b, b)) / s[i]), g = Math.sqrt(L[k] * L[k] - flach * flach) + .02; if (Math.abs(d) > g) { const x = Math.sign(d) * g - d; for (const j of mit_) w[j].z += x; } }); }); return F;
}
export function bereit(roh, seite, glatt = .02, R = null) { const F = glaetten(roh.map(r => ({ t: r.t, ...punkte(r.a, seite, false) })), glatt), x = R && feinteile(R, roh, seite); if (x) F.forEach((f, i) => { f.x = x[i]; }); return aus_.tiefe ? F : tiefe(F); }
const weich = (x, s) => { const n = x.length, r = Math.ceil(s * 3); if (s < .3) return [...x]; return x.map((_, i) => { let a = 0, g = 0; for (let k = -r; k <= r; k++) { const j = i + k; if (j < 0 || j >= n) continue; const w = Math.exp(-k * k / (2 * s * s)); a += w * x[j]; g += w; } return a / g; }); };
/** time between two steps of the same foot, from the distance of the feet */
function takt(x, hz) { const n = x.length, m = mit(x), y = x.map(v => v - m), c0 = y.reduce((a, b) => a + b * b, 0) / n; let best = 0, wo = 0; const C = []; for (let k = Math.round(.38 * hz); k < Math.min(n * .75, 2.2 * hz); k++) { let s = 0; for (let i = 0; i + k < n; i++) s += y[i] * y[i + k]; C.push([k, s / (n - k) / c0]); } for (let i = 1; i < C.length - 1; i++) if (C[i][1] > C[i - 1][1] && C[i][1] >= C[i + 1][1] && C[i][1] > best + .12) { best = C[i][1]; wo = C[i][0]; } return { n: wo, gut: best }; }
function gipfel(x, abst, hub) { const o = []; for (let i = 1; i < x.length - 1; i++) { if (!(x[i] >= x[i - 1] && x[i] > x[i + 1])) continue; const a = Math.max(0, i - Math.round(abst)), b = Math.min(x.length, i + Math.round(abst)); if (Math.max(...x.slice(a, b)) > x[i] || x[i] - Math.min(...x.slice(a, b)) < hub) continue; o.push(i); } return o; }
const eben = (a, b, c) => { const x = Math.atan2(b.x - a.x, a.y - b.y), y = Math.atan2(c.x - b.x, b.y - c.y); return (x - y) * RAD; };
const STUFE = .07; // share of the foot's height below which it counts as down
/** the whole analysis. G: frames from gleich(), hz, fps: pictures per second of the video */
export function gang(G, hz, { fps = 30 } = {}) {
  const n = G.length, blick = V(), mitte = (f, a, b) => f[a].clone().add(f[b]).multiplyScalar(.5); for (const g of G) { const x = g.w[23].clone().sub(g.w[24]).add(g.w[11]).sub(g.w[12]), hoch = mitte(g.w, 11, 12).sub(mitte(g.w, 23, 24)); blick.add(V().crossVectors(x, hoch).normalize()); } blick.y = 0; blick.normalize();
  const ansicht = Math.abs(blick.x) > .72 ? 'seite' : Math.abs(blick.z) > .8 ? (blick.z > 0 ? 'vorn' : 'hinten') : 'schraeg', seite = ansicht === 'seite', ri = Math.sign(blick.x) || 1;
  // the picture is more exact than the guessed depth: from the side everything is read in the picture, in metres of the body
  const laenge = (f, L) => L.reduce((s, [a, b]) => s + f[a].distanceTo(f[b]), 0), TEILE = [[23, 25], [25, 27], [24, 26], [26, 28]], M = med(G.map(g => laenge(g.w, TEILE))) / med([...G.map(g => laenge(g.b, TEILE))].sort((a, b) => a - b).slice(Math.floor(n * .5)));
  const P = G.map(g => { const q = seite ? g.b.map(p => V(p.x * ri * M, p.y * M, 0)) : g.w.map(p => V(p.x * blick.x + p.z * blick.z, p.y, 0)); q.h = q[23].clone().add(q[24]).multiplyScalar(.5); return q; });
  const vor = (i, k) => P[i][k].x - P[i].h.x, sig = .022 * hz, ab = weich(P.map((_, i) => vor(i, 27) - vor(i, 28)), sig), z = takt(ab, hz), O = { ansicht, richtung: ri, hz, n, dauer: n / hz, takt: z.n / hz, sicherheit: z.gut };
  if (!z.n || z.gut < .3) return { ...O, fehler: 'Ich erkenne keine gleichmäßigen Schritte. Geh oder lauf mindestens drei bis vier Schritte durch das Bild, oder auf dem Laufband.' };
  const hub = (Math.max(...ab) - Math.min(...ab)) * .22, hoehe = weich(G.map(g => (g.b[23].y + g.b[24].y) / 2 * M), sig), S = { l: {}, r: {} };
  { const d = weich(P.map((_, i) => Math.abs(ab[i])), sig), a = mit(d), lang_ = weich(hoehe, z.n * .5); let q = 0; for (let i = 0; i < n; i++) q += (d[i] - a) * (hoehe[i] - lang_[i]); O.laufen = q > 0; }
  for (const [s, o] of [['l', 0], ['r', 1]]) {
    const he = weich(P.map((_, i) => vor(i, 29 + o)), sig), ze = weich(P.map((_, i) => vor(i, 31 + o)), sig), hf = weich(P.map(p => p[29 + o].y), sig), zf = weich(P.map(p => p[31 + o].y), sig), tief = hf.map((x, i) => Math.min(x, zf[i])), W = Math.round(z.n * .55), grund = i => Math.min(...tief.slice(Math.max(0, i - W), i + W)), hu = Math.max(...tief) - Math.min(...tief);
    // the foot is furthest in front at the landing (Zeni 2008); in running it still falls a moment longer until it is down
    S[s].auf = gipfel(he, z.n * .45, hub).map(i => { if (!O.laufen) return i; const g = grund(i); let j = i; while (j < Math.min(n - 1, i + z.n * .22) && tief[j] - g > hu * STUFE) j++; return j; });
    S[s].ab = gipfel(ze.map(x => -x), z.n * .45, hub).map(i => { if (!O.laufen) return i; const g = Math.min(...zf.slice(Math.max(0, i - W), i + W)), hz_ = Math.max(...zf) - g; let j = i; while (j > Math.max(0, i - z.n * .22) && zf[j] - g > hz_ * STUFE) j--; return j; });
  }
  // angles over time; from the side in the picture, else in space
  const w3 = (g, a, b, c) => { const x = g.w[b].clone().sub(g.w[a]), y = g.w[c].clone().sub(g.w[b]); return x.angleTo(y) * RAD; }, X = O.kurven = { knie_l: [], knie_r: [], huefte_l: [], huefte_r: [], fuss_l: [], fuss_r: [], rumpf: [], becken: [], schulter: [], achse_l: [], achse_r: [], hoehe: [] };
  const quer = V(blick.z, 0, -blick.x), lang = V(0, 1, 0); // his left as seen from him
  G.forEach((g, i) => { const p = P[i], sm = p[11].clone().add(p[12]).multiplyScalar(.5); X.rumpf.push(Math.atan2(sm.x - p.h.x, sm.y - p.h.y) * RAD); X.hoehe.push(p.h.y * 100);
    for (const [s, o] of [['l', 0], ['r', 1]]) { X['knie_' + s].push(seite ? eben(p[23 + o], p[25 + o], p[27 + o]) : w3(g, 23 + o, 25 + o, 27 + o)); X['huefte_' + s].push(Math.atan2(p[25 + o].x - p[23 + o].x, p[23 + o].y - p[25 + o].y) * RAD); X['fuss_' + s].push(Math.atan2(p[31 + o].y - p[29 + o].y, p[31 + o].x - p[29 + o].x) * RAD); }
    const F = (a, b) => { const d = g.b[a].clone().sub(g.b[b]); return Math.atan2(d.y, Math.abs(d.x)) * RAD; }; X.becken.push(F(23, 24)); /* + left side higher */ const a = g.b[11].clone().add(g.b[12]).multiplyScalar(.5), h = g.b[23].clone().add(g.b[24]).multiplyScalar(.5), li = Math.sign(g.b[23].x - g.b[24].x) || 1; X.schulter.push(Math.atan2((a.x - h.x) * li, a.y - h.y) * RAD); /* + leans to his left */
    for (const [s, o, v] of [['l', 0, 1], ['r', 1, -1]]) { const A = g.b[23 + o], K = g.b[25 + o], E = g.b[27 + o]; X['achse_' + s].push(-(Math.atan2((K.x - A.x) * li * v, A.y - K.y) - Math.atan2((E.x - K.x) * li * v, K.y - E.y)) * RAD); /* + knee falls to the inside */ } });
  for (const k in X) X[k] = weich(X[k], sig * .8);
  const zy = {}; for (const s of ['l', 'r']) { const a = S[s].auf, Z = zy[s] = []; for (let i = 0; i + 1 < a.length; i++) { const d = a[i + 1] - a[i]; if (d > z.n * .7 && d < z.n * 1.35) Z.push([a[i], a[i + 1]]); } }
  O.auf = S; O.zyklen = zy; const alle = [...S.l.auf.map(i => ['l', i]), ...S.r.auf.map(i => ['r', i])].sort((a, b) => a[1] - b[1]), schr = { l: [], r: [] }; for (let i = 1; i < alle.length; i++) { const d = alle[i][1] - alle[i - 1][1]; if (alle[i][0] !== alle[i - 1][0] && d > z.n * .25 && d < z.n * .8) schr[alle[i][0]].push(d / hz); }
  O.schritte = alle.length; O.kadenz = 120 / O.takt; if (zy.l.length + zy.r.length) O.kadenz = 120 / med([...zy.l, ...zy.r].map(([a, b]) => (b - a) / hz));
  const W = O.werte = [], zeile = (k, name, einheit, f, was, st = 0) => { const v = {}; for (const s of ['l', 'r']) v[s] = f(s); if (Number.isFinite(v.l) || Number.isFinite(v.r)) W.push({ k, name, einheit, l: v.l, r: v.r, was, st }); }, bei = (K, I) => med(I.map(i => X[K][i])), stand = s => S[s].auf.map(a => { const b = S[s].ab.find(x => x > a + z.n * .12 && x < a + z.n * .85); return b ? [a, b] : null; }).filter(Boolean), vh = weich(G.map(g => (g.b[27].y - g.b[28].y) * M), sig), mst = s => gipfel(s === 'r' ? vh : vh.map(x => -x), z.n * .45, (Math.max(...vh) - Math.min(...vh)) * .3); // middle of the stand from the front: the other foot is highest O.stand = { l: stand('l'), r: stand('r') };
  if (ansicht !== 'vorn' && ansicht !== 'hinten') zeile('schritt', 'Schrittzeit', 's', s => med(schr[s]), 'Zeit vom Aufsetzen des anderen Fußes bis zu diesem', 2);
  const kontakt = seite && fps >= 120 && hz >= 100; O.kontakt = kontakt; if (kontakt) zeile('boden', 'Bodenkontakt', 'ms', s => med(stand(s).map(([a, b]) => (b - a) / hz * 1000)), 'Zeit, in der der Fuß am Boden ist');
  if (ansicht !== 'vorn' && ansicht !== 'hinten') {
    zeile('knie_auf', 'Knie beim Aufsetzen', '°', s => bei('knie_' + s, S[s].auf), '0° heißt gestreckt');
    zeile('knie_stand', 'Knie gebeugt im Stand', '°', s => med(stand(s).map(([a, b]) => Math.max(...X['knie_' + s].slice(a, Math.round(a + (b - a) * .65) + 1)))), 'Größte Beugung, während der Fuß trägt');
    zeile('knie_schwung', 'Knie gebeugt im Schwung', '°', s => med(zy[s].map(([a, b]) => Math.max(...X['knie_' + s].slice(a, b)))), 'Größte Beugung, während das Bein nach vorn schwingt');
    zeile('huefte_vor', 'Hüfte nach vorn', '°', s => med(zy[s].map(([a, b]) => Math.max(...X['huefte_' + s].slice(a, b)))), 'Oberschenkel gegen die Senkrechte');
    zeile('huefte_rueck', 'Hüfte nach hinten', '°', s => med(zy[s].map(([a, b]) => -Math.min(...X['huefte_' + s].slice(a, b)))), 'Oberschenkel gegen die Senkrechte');
    zeile('fuss', 'Fuß beim Aufsetzen', '°', s => bei('fuss_' + s, S[s].auf), 'Über 0: Ferse zuerst. Nur grob, eher zu flach gemessen');
    zeile('vor', 'Fuß vor der Hüfte', 'cm', s => med(S[s].auf.map(i => vor(i, s === 'l' ? 27 : 28) * 100)), 'Abstand von Knöchel und Hüfte beim Aufsetzen');
    O.rumpf = med(X.rumpf);
  } else {
    { const Z = [...zy.l, ...zy.r]; if (Z.length) O.kippen = med(Z.map(([a, b]) => { const q = X.becken.slice(a, b); return Math.max(...q) - Math.min(...q); })); } // the recognition follows the pelvis a little late, so only its whole swing counts, not a moment
    { const tr = {}; for (const [s, o] of [['l', 0], ['r', 1]]) tr[s] = weich(G.map(g => w3(g, 23 + o, 25 + o, 27 + o)), sig); X.achse_l = X.achse_l.map((v, i) => tr.l[i] > 45 ? NaN : v); X.achse_r = X.achse_r.map((v, i) => tr.r[i] > 45 ? NaN : v); } // a bent knee points to the camera, its axis cannot be read then
    zeile('achse', 'Knie fällt nach innen', '°', s => med(mst(s).map(i => X['achse_' + s][i])), 'Über 0: nach innen, unter 0: nach außen');
    zeile('neig', 'Rumpf neigt sich zum Standbein', '°', s => med(mst(s).map(i => X.schulter[i] * (s === 'l' ? 1 : -1))), 'Während dieses Bein trägt');
  }
  { const Z = [...zy.l, ...zy.r]; if (seite && Z.length) O.hub = med(Z.map(([a, b]) => { const h = X.hoehe.slice(a, b + 1), k = (h[h.length - 1] - h[0]) / (h.length - 1), y = h.map((x, i) => x - k * i); return Math.max(...y) - Math.min(...y); })); }
  // mean curve of a cycle, 0 to 100 per cent, landing to landing
  O.zyklus = {}; for (const k in X) { const s = k.slice(-2) === '_l' ? 'l' : k.slice(-2) === '_r' ? 'r' : null, Z = s ? zy[s] : zy.r.length ? zy.r : zy.l; if (!Z.length) continue; O.zyklus[k] = Array.from({ length: 101 }, (_, p) => mit(Z.map(([a, b]) => { const x = a + (b - a) * p / 100, i = Math.floor(x), u = x - i; return X[k][i] * (1 - u) + (X[k][i + 1] ?? X[k][i]) * u; }))); }
  return O;
}
