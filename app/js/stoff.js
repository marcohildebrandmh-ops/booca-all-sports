// Cloth: the sewn pattern as threads, and the bridge to the solver in a/kleid/stoff.bin (source: tools/stoff.c). Position based dynamics with small steps (XPBD). Threads keep their length from the flat pattern, bending resists softly,
// the skinned skin of the figure pushes the cloth out and drags it along by friction. No three.js in here: the sewing tool uses the same file.
const F = Float32Array, I = Int32Array;
let X = null, mem = null;
export async function motor(bytes) { if (X) return; const m = await WebAssembly.instantiate(bytes, {}); if (X) return; X = m.instance.exports; mem = X.memory; }
const fl = (a, n) => { n ??= a.length ?? a; const q = new F(mem.buffer, X.platz(n * 4), n); if (typeof a !== 'number') q.set(a); return q; }, ga = (a, n) => { n ??= a.length ?? a; const q = new I(mem.buffer, X.platz(n * 4), n); if (typeof a !== 'number') q.set(a); return q; };
/** order threads in fours that share no point; gaps are filled with a thread between two spare points */
function vierer(L, n) { const o = []; let rest = L.slice(); while (rest.length) { const spaeter = []; let g = [], b = new Set(); for (const e of rest) { if (b.has(e[0]) || b.has(e[1])) { spaeter.push(e); continue; } g.push(e); b.add(e[0]); b.add(e[1]); if (g.length === 4) { o.push(...g); g = []; b = new Set(); } } if (g.length && spaeter.length === 0 || g.length === rest.length) { while (g.length < 4) g.push([n + g.length * 2, n + g.length * 2 + 1, 1, 0]); o.push(...g); rest = spaeter; } else rest = [...g, ...spaeter]; if (rest.length && rest.length < 4 && !spaeter.length) break; } return o; }
/** springs and bending elements from the flat pattern. d: {zu (panel corner -> point), t (triangles of corners), flach (2 per corner), art (per corner), n (points)} */
export function weben(d, o = {}) {
  const { zu, t, flach, art, n } = d, E = new Map(), nt = t.length / 3, masse = new F(n), L2 = (a, b) => Math.hypot(flach[a * 2] - flach[b * 2], flach[a * 2 + 1] - flach[b * 2 + 1]), tip = new Uint8Array(n);
  for (let i = 0; i < zu.length; i++) tip[zu[i]] = Math.max(tip[zu[i]], art[i]);
  for (let f = 0; f < nt; f++) { const c = [t[f * 3], t[f * 3 + 1], t[f * 3 + 2]], ar = Math.abs((flach[c[1] * 2] - flach[c[0] * 2]) * (flach[c[2] * 2 + 1] - flach[c[0] * 2 + 1]) - (flach[c[2] * 2] - flach[c[0] * 2]) * (flach[c[1] * 2 + 1] - flach[c[0] * 2 + 1])) / 2, di = art[c[0]] === 2 || art[c[0]] === 4 ? 2.4 : 1;
    for (let k = 0; k < 3; k++) { masse[zu[c[k]]] += ar / 3 * .14 * di; const a = c[k], b = c[(k + 1) % 3], g = c[(k + 2) % 3], i = zu[a], j = zu[b], key = Math.min(i, j) * 65536 + Math.max(i, j); let e = E.get(key); if (!e) E.set(key, e = { i, j, l: 0, m: 0, s: [], art: 0 }); e.l += L2(a, b); e.m++; e.art = Math.max(e.art, art[a]); if (art[a] === 4) { e.lb = L2(a, b); } if (art[a] === 2) e.lk = L2(a, b); e.s.push({ g: zu[g], a: L2(i === e.i ? a : b, g), b: L2(i === e.i ? b : a, g), ar }); } }
  const misch = (i, j) => { const x = Math.sin(i * 12.9898 + j * 78.233) * 43758.5; return x - Math.floor(x); }, kanten = [...E.values()].sort((a, b) => misch(a.i, a.j) - misch(b.i, b.j)), // always the same mixed order: no direction is preferred and nothing trembles
    B = []; let ns = kanten.length, si = new I(ns * 2), sl = new F(ns), sa = new F(ns);
  // a hem is folded and stitched: heavier and a little stiffer
  const saum = new F(n).fill(1); if (d.saum) for (let i = 0; i < zu.length; i++) saum[zu[i]] = Math.min(saum[zu[i]], d.saum[i]);
  for (let i = 0; i < n; i++) if (tip[i] !== 2 && tip[i] !== 4 && saum[i] < .022) masse[i] *= 2.3;
  kanten.forEach((e, q) => { si[q * 2] = e.i; si[q * 2 + 1] = e.j; const l = sl[q] = e.lb ?? e.lk ?? e.l / e.m; sa[q] = 1 / (e.art === 4 ? (o.gummi ?? 130) : e.art === 2 ? 260 : (o.zug ?? 340));
    if (e.s.length === 2) { const [p, r] = e.s, h = (s) => { const x = (s.a * s.a - s.b * s.b + l * l) / (2 * l), y = Math.sqrt(Math.max(1e-9, s.a * s.a - x * x)); return [x, y]; }, [x2, y2] = h(p), [x3, y3] = h(r), c01 = x2 / y2, c02 = x3 / y3, c03 = (l - x2) / y2, c04 = (l - x3) / y3, A = (y2 + y3) * l / 2, st = saum[e.i] < .022 && saum[e.j] < .022;
      B.push([e.i, e.j, p.g, r.g, c03 + c04, c01 + c02, -c01 - c03, -c02 - c04, A / (3 * (e.art === 2 || e.art === 4 ? 6e-5 : st ? 1.6e-4 : (o.steif ?? 1.3e-4)))]); } });
  { const K = vierer(kanten.map((e, q) => [e.i, e.j, sl[q], sa[q]]), n); si = new I(K.length * 2); sl = new F(K.length); sa = new F(K.length); K.forEach((k, q) => { si[q * 2] = k[0]; si[q * 2 + 1] = k[1]; sl[q] = k[2]; sa[q] = k[3]; }); }
  const nb = B.length, bv = new F(nb), bi = new I(nb * 4), bk = new F(nb * 4), ba = new F(nb); B.forEach((b, q) => { for (let k = 0; k < 4; k++) { bi[q * 4 + k] = b[k]; bk[q * 4 + k] = b[4 + k] / 1; } ba[q] = b[8]; });
  // long threads: over 5 and 12 cm the knit does not give way either; this carries the pull on quickly, so the cloth is not rubbery
  let fern = []; { const von = d.teil ?? null, K = new Map(), z = .02, key = (a, b, c) => a * 1e6 + b * 1e3 + c, ab = [0]; let c = 0, tn = new I(zu.length); { const u = new I(zu.length).map((_, i) => i), f = i => { while (u[i] !== i) i = u[i] = u[u[i]]; return i; }; for (let q = 0; q < t.length; q += 3) { const a = f(t[q]), b = f(t[q + 1]), e = f(t[q + 2]); u[b] = a; u[f(e)] = a; } for (let i = 0; i < zu.length; i++) tn[i] = f(i); }
    const Z = i => key(tn[i], Math.floor(flach[i * 2] / z) + 100, Math.floor(flach[i * 2 + 1] / z) + 100); for (let i = 0; i < zu.length; i++) { const q = Z(i); (K.get(q) ?? K.set(q, []).get(q)).push(i); } const bei = (p, x, y, r) => { let b = -1, bd = r * r; const gx = Math.floor(x / z) + 100, gy = Math.floor(y / z) + 100; for (let a = -1; a < 2; a++) for (let e = -1; e < 2; e++) for (const i of K.get(key(p, gx + a, gy + e)) ?? []) { const q = (flach[i * 2] - x) ** 2 + (flach[i * 2 + 1] - y) ** 2; if (q < bd) { bd = q; b = i; } } return b; };
    for (const [R, teil] of [[.05, .45], [.12, .38]]) for (let i = 0; i < zu.length; i++) { if (art[i] === 2 || art[i] === 4 || misch(i, 5) > teil) continue; const w0 = misch(i, 9) * Math.PI; for (let r = 0; r < 3; r++) { const w = w0 + r * Math.PI / 3, X = flach[i * 2], Y = flach[i * 2 + 1], j = bei(tn[i], X + R * Math.cos(w), Y + R * Math.sin(w), .015); if (j < 0 || zu[j] === zu[i]) continue; let ok = 1; for (const h of [.25, .5, .75]) if (bei(tn[i], X + (flach[j * 2] - X) * h, Y + (flach[j * 2 + 1] - Y) * h, .013) < 0) ok = 0; if (ok) { const l = L2(i, j), c = (flach[j * 2] - X) / l, q = (flach[j * 2 + 1] - Y) / l; fern.push([zu[i], zu[j], l * (1.012 + .095 * c * c), 1 / l, c * c - q * q, 2 * c * q]); } /* the knit gives way across, hardly along the body */; } } }
  fern.sort((a, b) => misch(a[0], a[1]) - misch(b[0], b[1])); fern = vierer(fern, n); const nf = fern.length, fi = new I(nf * 2), fl = new F(nf), fr = new F(nf), fw = new F(nf * 2); fern.forEach((f, q) => { fi[q * 2] = f[0]; fi[q * 2 + 1] = f[1]; fl[q] = f[2]; fr[q] = f[3]; fw[q * 2] = f[4] ?? 0; fw[q * 2 + 1] = f[5] ?? 0; });
  // neighbours of every point (for walking and smoothing)
  const N = Array.from({ length: n }, () => []); for (const e of kanten) { N[e.i].push(e.j); N[e.j].push(e.i); } const na = new I(n + 1), nl = []; N.forEach((l, i) => { nl.push(...l); na[i + 1] = nl.length; });
  const w = new F(n); for (let i = 0; i < n; i++) w[i] = 1 / Math.max(masse[i], 1e-6);
  const st = new I(nt * 3); for (let i = 0; i < nt * 3; i++) st[i] = zu[t[i]]; return { n, nt, st, fi, fl, fr, fw, w, masse, si, sl, sa, bi, bk, ba, bv, na, nl: new I(nl), tip, saum };
}
const BILD = 'n nt ns nb nf S dt g luft daempf wind0 wind1 wind2 boden hub dicke abstand ruhe dehn fdehn falz weich_ st si sl sa bi bk ba bv fi fl na nl tip w rb start hoch hautd x v vor no nah hn nsch sch nan ani anA anB ank nurHoehe leine zA zB pA nA pB nB hna hnl nk kap nkl kl nna nai nad X Vv alt kn kd ku kq kf nn ko nx pl kapl kapw dv kasten nka'.split(' '), GANZ = new Set('n nt ns nb nf S nsch nan nurHoehe nk nkl nna nka'.split(' '));
/** distance from the skin: close at shoulders and chest; over the waistband the jersey rises early and gently, so that its hem falls without a step */
export function hautabstand(g) { const w = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, o = new F(g.n); for (let i = 0; i < g.n; i++) { const y = g.pb[i * 3 + 1]; o[i] = g.tip[i] >= 3 ? .0026 : g.tip[i] === 0 ? .0024 + .0034 * (1 - w(1.03, 1.12, y)) + .0075 * (1 - w(.96, 1.10, y)) * w(.02, .09, -g.pb[i * 3 + 2]) : .0024; } return o; }
/** the skin as points: p, n, neighbours (na, nl), four joints with weights */
export class Haut {
  constructor(k) { const m = this.m = k.p.length / 3; this.p = fl(k.p); this.n = fl(k.n); this.na = ga(k.na); this.nl = ga(k.nl); this.j = ga(k.j); this.w = fl(k.w); this.pA = fl(k.p); this.nA = fl(k.n); this.pB = fl(k.p); this.nB = fl(k.n); this.M = fl(66 * 12); }
  /** M: 66 matrices 3x4 (row by row) that move the rest pose; the last pose becomes the start of the step */
  stelle(M, sprung) { this.pA.set(this.pB); this.nA.set(this.nB); this.M.set(M); X.bewege(this.m, this.M.byteOffset, this.p.byteOffset, this.n.byteOffset, this.j.byteOffset, this.w.byteOffset, this.pB.byteOffset, this.nB.byteOffset); if (sprung) { this.pA.set(this.pB); this.nA.set(this.nB); } }
}
export class Stoff {
  /** g: result of weben() plus start (points at rest pose), sj, sw (four joints and weights), schicht (points of the jersey above the shorts), nah (nearest skin point at rest)
      o: anker (points held by the body, their share per small step), leine (how far a point may leave its place), stoesser (points that limbs can push) */
  constructor(g, haut, o = {}) {
    const n = this.n = g.n, s = this.s = {}; this.haut = haut; this.g = g; this.D = new DataView(mem.buffer, X.platz(X.groesse()), X.groesse()); if (X.groesse() !== BILD.length * 4) throw new Error('stoff.bin does not fit');
    for (const k of ['sl', 'sa', 'bk', 'ba', 'bv', 'fl', 'fr', 'fw', 'w']) s[k] = fl(g[k]); for (const k of ['st', 'si', 'bi', 'fi', 'na', 'nl', 'tip']) s[k] = ga(g[k]); this.nahN = g.nah ?? null; this.start = s.start = fl(g.start); this.sj = ga(g.sj ?? n * 4); this.sw = fl(g.sw ?? n * 4);
    this.x = s.x = fl(g.start); for (const k of ['v', 'vor', 'no']) this[k] = s[k] = fl(n * 3); this.nah = s.nah = ga(n).fill(-1); this.hn = s.hn = ga(n).fill(-1); this.schicht = s.sch = ga(g.schicht ?? []); this.anker = o.anker ?? null; if (this.anker) { const a = this.anker; s.ani = a.i = ga(a.i); s.anA = a.A = fl(a.A ?? a.i.length * 3); s.anB = a.B = fl(a.B ?? a.i.length * 3); }
    if (o.leine) { this.leine = s.leine = fl(o.leine); s.zA = fl(g.start); s.zB = fl(g.start); } s.kl = ga(o.stoesser ?? []); s.kap = fl(16 * 16); this.nk = 0; s.nai = ga(64); s.nad = fl(64 * 8); s.kb = fl(8); this.nadeln = 0;
    for (const k of ['X', 'Vv', 'alt', 'kn', 'kd', 'ku', 'kq', 'nn', 'dv']) s[k] = fl((n + 8) * 4); s.X.fill(1); s.kf = fl(n * 2); s.ko = ga(16384); s.nx = ga(n); s.pl = ga(60000); s.kapl = ga(n * 4); s.kapw = fl(n * 2); s.hna = haut.na; s.hnl = haut.nl;
    Object.assign(this, { S: o.S ?? 8, dt: 1 / 60, g: -9.81, luft: 2.2, daempf: 1, wind: [0, 0, 0], boden: 0, hub: .0012, dicke: .011, abstand: .0024, ruhe: .12, dehn: 1.12, fdehn: 1, falz: 1, weich_: 1 }); s.hoch = fl(o.hoch ?? n); if (!o.hoch) s.hoch.fill(9); s.hautd = fl(o.haut ?? n); if (!o.haut) for (let i = 0; i < n; i++) s.hautd[i] = g.tip[i] >= 3 ? .0026 : .0024; s.rb = fl(n); for (let i = 0; i < n; i++) s.rb[i] = g.tip[i] === 3 ? .12 : g.tip[i] === 4 ? .6 : .3;
    s.pA = haut.pA; s.nA = haut.nA; s.pB = haut.pB; s.nB = haut.nB; Object.assign(s, { n, nt: g.nt, ns: s.sl.length, nb: s.ba.length, nf: s.fl.length, nsch: s.sch.length, nan: this.anker?.i.length ?? 0, nurHoehe: +!!this.anker?.nurHoehe, ank: this.anker?.k ?? 0, nkl: s.kl.length });
  }
  haengen(M, L, aus) { if (!L) { const h = this.haut; h.M.set(M); X.bewege(this.n, h.M.byteOffset, this.start.byteOffset, 0, this.sj.byteOffset, this.sw.byteOffset, aus.byteOffset, 0); } }
  /** targets of leash and waistband at the end of the step */
  halte(M, sprung) { const s = this.s; if (!s.zB) return; s.zA.set(s.zB); this.haengen(M, null, s.zB); if (sprung) s.zA.set(s.zB); const a = this.anker; if (a) { a.i.forEach((i, q) => { for (let k = 0; k < 3; k++) { a.A[q * 3 + k] = s.zA[i * 3 + k]; a.B[q * 3 + k] = s.zB[i * 3 + k]; } }); } }
  /** start again: the sewn state moved by the joints, at rest */
  setze(M) { this.haengen(M, null, this.x); this.v.fill(0); this.vor.set(this.x); this.nah.fill(-1); this.hn.fill(-1); }
  /** limbs that can touch cloth they are not dressed in: list of {A, B}: two ends and two radii at start and end of the step */
  glieder(L) { this.nk = L.length; L.forEach((g, q) => { this.s.kap.set(g.A, q * 16); this.s.kap.set(g.B, q * 16 + 8); }); }
  /** points held from outside (a hand): [{i, a, b, staerke}] */
  halten(L) { this.nadeln = L.length; L.forEach((k, q) => { this.s.nai[q] = k.i; this.s.nad.set([...k.a, k.staerke ?? 1, ...k.b, 0], q * 8); }); }
  suche(i) { const p = this.haut.pA, x = this.x; let b = 0, bd = 1e9; for (let j = 0; j < this.haut.m; j++) { const q = (p[j * 3] - x[i * 3]) ** 2 + (p[j * 3 + 1] - x[i * 3 + 1]) ** 2 + (p[j * 3 + 2] - x[i * 3 + 2]) ** 2; if (q < bd) { bd = q; b = j; } } return b; }
  normalen(x, no) { X.normalen(this.n, this.s.nt, this.s.st.byteOffset, (x ?? this.x).byteOffset, (no ?? this.no).byteOffset); }
  weich(c, fest, x, aus, k) { X.weich(this.n, c, this.s.na.byteOffset, this.s.nl.byteOffset, fest.byteOffset, x.byteOffset, aus.byteOffset, k); }
  /** aus: 4 numbers per point: pressed together (share), direction as cos 2w, sin 2w */
  stauung(x, aus) { const s = this.s; X.stauung(this.n, s.nf, s.fi.byteOffset, s.fr.byteOffset, s.fw.byteOffset, x.byteOffset, aus.byteOffset); }
  feld(n) { return fl(n); }
  /** one step of dt seconds; the skin stands at start and end of it */
  schritt(dt) { const s = this.s, D = this.D; s.nka = this.kasten ? 1 : 0; if (this.kasten) s.kb.set(this.kasten); const kasten = s.kb; this.dt = dt; if (this.nah[0] < 0) for (let i = 0; i < this.n; i++) this.nah[i] = this.nahN ? this.nahN[i] : this.suche(i);
    for (let q = 0; q < BILD.length; q++) { const k = BILD[q]; let w = k === 'wind0' ? this.wind[0] : k === 'wind1' ? this.wind[1] : k === 'wind2' ? this.wind[2] : k === 'kasten' ? kasten : k === 'nna' ? this.nadeln : s[k] ?? this[k] ?? 0; if (typeof w === 'number') { if (GANZ.has(k) || w === 0) D.setInt32(q * 4, w, true); else D.setFloat32(q * 4, w, true); } else D.setInt32(q * 4, w.byteOffset, true); }
    X.schritt(D.byteOffset); }
}
