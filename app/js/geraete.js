// Equipment, all built here: balls, racket, golf club. Metres.
import * as T from 'three/webgpu';
import ball from './geraete_ball.js';
import schlaeger from './geraete_schlaeger.js';
import kampf from './geraete_kampf.js';
import fuell3 from './geraete_fuell3.js';
import fuell4 from './geraete_fuell4.js';
import fuell5 from './geraete_fuell5.js';
import fuell6 from './geraete_fuell6.js';
import fuell7 from './geraete_fuell7.js';
import fuell8 from './geraete_fuell8.js';
import fuss4 from './geraete_fuss4.js';
import fuss2 from './geraete_fuss2.js';
import neu4 from './geraete_neu4.js';
import neu24 from './geraete_neu24.js';
import neu22 from './geraete_neu22.js';
import neu21 from './geraete_neu21.js';
import neu20 from './geraete_neu20.js';
import neu19 from './geraete_neu19.js';
import neu18 from './geraete_neu18.js';
import neu17 from './geraete_neu17.js';
import neu16 from './geraete_neu16.js';
import neu15 from './geraete_neu15.js';
import neu14 from './geraete_neu14.js';
import neu13 from './geraete_neu13.js';
import neu12 from './geraete_neu12.js';
import neu11 from './geraete_neu11.js';
import neu10 from './geraete_neu10.js';
import neu9 from './geraete_neu9.js';
import neu8 from './geraete_neu8.js';
import neu7 from './geraete_neu7.js';
import neu6 from './geraete_neu6.js';
import neu5 from './geraete_neu5.js';
import neu3 from './geraete_neu3.js';
import fit3 from './geraete_fit3.js';
import fuell2 from './geraete_fuell2.js';
import neu1 from './geraete_neu1.js';
import neu2 from './geraete_neu2.js';
import dehnen from './geraete_dehnen.js';
import besser from './geraete_besser.js';
import fuell1 from './geraete_fuell1.js';
import fit2 from './geraete_fit2.js';
import indoor from './geraete_indoor.js';
import reiten from './geraete_reiten.js';
import komp4 from './geraete_komp4.js';
import komp3 from './geraete_komp3.js';
import komp1 from './geraete_komp1.js';
import { RUNDEN } from './geraete_runden.js';
import n2dodge from './geraete_n2dodge.js';
import n2outdoor from './geraete_n2outdoor.js';
import n2show from './geraete_n2show.js';
import n2wrestling from './geraete_n2wrestling.js';
import handschuhe from './geraete_handschuhe.js';
import stiefel from './geraete_stiefel.js';
import luecken from './geraete_luecken.js';
import komp2 from './geraete_komp2.js';
import fit from './geraete_fit.js';
import neusport from './geraete_neusport.js';
import wasser from './geraete_wasser.js';
import haut from './geraete_haut.js';
import tausch from './geraete_tausch.js';
import gewehr from './geraete_gewehr.js';
import r122 from './geraete_r122.js'; // shotgun, bolt, sling, glasses and ear muffs, also for older motions
const leinwand = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const stoff = (o) => new T.MeshStandardMaterial({ roughness: .6, ...o });
const kugel = (r, map, o = {}) => { const m = new T.Mesh(new T.SphereGeometry(r, 48, 32), stoff({ map, ...o })); return m; };
/** colours a sphere point by point: f(direction) -> css colour parts [r,g,b] */
const rundum = (w, f) => leinwand(w, w / 2, (x, W, H) => { const im = x.createImageData(W, H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const th = (j + .5) / H * Math.PI, ph = (i + .5) / W * 2 * Math.PI, d = [-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)], c = f(d), k = (j * W + i) * 4; im.data[k] = c[0]; im.data[k + 1] = c[1]; im.data[k + 2] = c[2]; im.data[k + 3] = 255; } x.putImageData(im, 0, 0); });
const G = (1 + Math.sqrt(5)) / 2, N = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const FUENF = []; for (const a of [-1, 1]) for (const b of [-G, G]) FUENF.push(N([0, a, b]), N([a, b, 0]), N([b, 0, a]));
const SECHS = []; for (const a of [-1, 1]) for (const b of [-1, 1]) { for (const c of [-1, 1]) SECHS.push(N([a, b, c])); SECHS.push(N([0, a / G, b * G]), N([a / G, b * G, 0]), N([a * G, 0, b / G])); }
const flicken = (dunkel, hell, naht, breit = .012) => d => { let a = -2, b = -2, w = 0; FUENF.forEach(p => { const q = dot(p, d) + .0185; if (q > a) { b = a; a = q; w = 1; } else if (q > b) b = q; }); SECHS.forEach(p => { const q = dot(p, d); if (q > a) { b = a; a = q; w = 0; } else if (q > b) b = q; }); return a - b < breit ? naht : w ? dunkel : hell; };
const BAU = {
  fussball: k => kugel(k.r, rundum(1024, flicken([24, 26, 30], [246, 246, 244], [150, 150, 150])), { roughness: .42 }),
  volleyball: k => kugel(k.r, rundum(1024, ([x, y, z]) => { const a = [Math.abs(x), Math.abs(y), Math.abs(z)], i = a.indexOf(Math.max(...a)), q = [y / a[0], z / a[1], x / a[2]][i], s = Math.min(Math.abs(q - .333), Math.abs(q + .333)), kante = [...a].sort((u, v) => v - u), k2 = kante[0] - kante[1]; return s < .022 || k2 < .018 ? [70, 76, 84] : Math.abs(q) < .333 ? [252, 208, 40] : i === 1 ? [246, 246, 242] : [28, 84, 190]; }), { roughness: .65 }),
  handball: k => kugel(k.r, rundum(1024, flicken([20, 92, 190], [246, 200, 40], [60, 60, 60], .016)), { roughness: .7 }),
  basketball: k => kugel(k.r, rundum(1024, ([x, y, z]) => { const e = .022, o = Math.abs(Math.abs(x) - .60 - .22 * y * y * 0 - .16 * (z * z)); return Math.abs(y) < e || Math.abs(z) < e || o < e ? [28, 22, 20] : [206 + 10 * Math.sin(x * 160) * Math.sin(y * 160) * Math.sin(z * 160), 98, 36]; }), { roughness: .8 }),
  baseball: k => kugel(k.r, rundum(512, ([x, y, z]) => { const a = Math.atan2(z, x), s = .62 * Math.sin(2 * a) * 1, q = Math.abs(y - s * .75); return q < .05 ? [200, 40, 36] : [244, 240, 230]; })),
  tennisball: k => kugel(k.r, rundum(512, ([x, y, z]) => { const a = Math.atan2(z, x), q = Math.abs(y - .5 * Math.sin(2 * a)); return q < .06 ? [250, 250, 245] : [205, 232, 48]; }), { roughness: .95 }),
  golfball: k => kugel(k.r, null, { color: '#ffffff', roughness: .35 }),
  football: () => { const p = []; for (let i = 0; i <= 40; i++) { const u = -1 + i / 20; p.push(new T.Vector2(.0845 * Math.pow(Math.max(0, 1 - u * u), .72), u * .14)); } const g = new T.Group(), geo = new T.LatheGeometry(p, 48); geo.rotateX(Math.PI / 2);
    const map = leinwand(1024, 512, (x, W, H) => { x.fillStyle = '#7c3a1c'; x.fillRect(0, 0, W, H); for (let i = 0; i < 26000; i++) { x.fillStyle = i % 2 ? 'rgba(255,200,150,.07)' : 'rgba(0,0,0,.10)'; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); } x.fillStyle = '#f3efe6'; x.fillRect(0, H * .20, W, 13); x.fillRect(0, H * .77, W, 13); x.strokeStyle = 'rgba(30,10,4,.6)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo((i + .5) * W / 4, 0); x.lineTo((i + .5) * W / 4, H); x.stroke(); } });
    g.add(new T.Mesh(geo, stoff({ map, roughness: .55 }))); const w = stoff({ color: '#f6f2ea' }), z = (a, b, c, zz) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), w); m.position.set(0, .0855, zz); g.add(m); }; z(.006, .004, .10, 0); for (let i = 0; i < 8; i++) z(.024, .005, .005, -.045 + i * .0128); return g; },
  schlaeger: () => { const g = new T.Group(), rahm = stoff({ color: '#1f5fd6', roughness: .3, metalness: .1 }), sch = stoff({ color: '#15181c', roughness: .8 }), sait = stoff({ color: '#e9e6cf', roughness: .5 }), a = .125, b = .165, cy = .50; // racket along y, strings face z; the hand holds it at the origin
    const pt = []; for (let i = 0; i < 48; i++) { const t = i / 48 * 2 * Math.PI; pt.push(new T.Vector3(a * Math.sin(t), cy + b * Math.cos(t), 0)); } g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt, true), 96, .0105, 10, true), rahm));
    for (const s of [-1, 1]) g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.006 * s, .13], [.022 * s, .24], [.066 * s, .360]].map(p => new T.Vector3(p[0], p[1], 0))), 24, .009, 8), rahm));
    const gr = new T.Mesh(new T.CylinderGeometry(.0165, .0175, .24, 8), sch); gr.position.y = .02; g.add(gr); const f = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), m = new T.Mesh(new T.CylinderGeometry(.0009, .0009, l, 4), sait); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = -Math.atan2(x1 - x0, y1 - y0); g.add(m); };
    for (let i = -7; i <= 7; i++) { const x = i * .0155, h = b * Math.sqrt(1 - (x / a) ** 2); f(x, cy - h, x, cy + h); } for (let i = -9; i <= 9; i++) { const y = i * .0165, h = a * Math.sqrt(Math.max(0, 1 - (y / b) ** 2)); f(-h, cy + y, h, cy + y); } return g; },
  baseballschlaeger: () => { const p = [[0, -.045], [.022, -.045], [.022, -.03], [.0125, -.02], [.0125, .25], [.018, .36], [.032, .55], [.033, .74], [.026, .775], [0, .785]].map(q => new T.Vector2(...q)), m = new T.Mesh(new T.LatheGeometry(p, 24), stoff({ color: '#c99a5b', roughness: .5 })), g = new T.Group(); g.add(m); const w = new T.Mesh(new T.CylinderGeometry(.0138, .0138, .25, 14), stoff({ color: '#22262a', roughness: .9 })); w.position.y = .10; g.add(w); return g; },
  korb: () => { const g = new T.Group(), rot = stoff({ color: '#e2561f', roughness: .5 }), r = new T.Mesh(new T.TorusGeometry(.228, .010, 10, 40).rotateX(Math.PI / 2), rot); g.add(r); const n = new T.MeshBasicMaterial({ color: '#ffffff' }); for (let i = 0; i < 16; i++) for (const d of [-1, 1]) { const P = []; for (let k = 0; k <= 6; k++) { const a = (i + d * k * .33) / 16 * 2 * Math.PI, q = .222 - .10 * Math.pow(k / 6, .7); P.push(new T.Vector3(q * Math.cos(a), -k * .068, q * Math.sin(a))); } g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 8, .0028, 4), n)); } const b = new T.Mesh(new T.BoxGeometry(1.8, 1.05, .03), new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .55, roughness: .2 })); b.position.set(0, .40, .40); b.userData.ohne = 1; g.add(b); for (const [w, h, x, y] of [[.59, .02, 0, .12], [.59, .02, 0, .57], [.02, .45, -.295, .345], [.02, .45, .295, .345]]) { const l = new T.Mesh(new T.BoxGeometry(w, h, .034), rot); l.position.set(x, y, .40); g.add(l); } const a = new T.Mesh(new T.BoxGeometry(.12, .05, .2), rot); a.position.set(0, -.01, .31); g.add(a); return g; },
  tor: () => { const g = new T.Group(), w = stoff({ color: '#fdfdfb', roughness: .4 }), z = (a, b, r = .06) => { const u = new T.Vector3(...a), v = new T.Vector3(...b), l = u.distanceTo(v), m = new T.Mesh(new T.CylinderGeometry(r, r, l, 14), w); m.position.copy(u).add(v).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.sub(u).normalize()); g.add(m); }; z([-3.66, 0, 0], [-3.66, 2.44, 0]); z([3.66, 0, 0], [3.66, 2.44, 0]); z([-3.72, 2.44, 0], [3.72, 2.44, 0]); const n = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: '#9aa5a8', transparent: true, opacity: .55 })), P = []; const f = (u, v) => [-3.66 + 7.32 * u, 2.44 * (1 - v), -.4 - 1.4 * v]; for (let i = 0; i <= 48; i++) P.push(...f(i / 48, 0), ...f(i / 48, 1)); for (let i = 0; i <= 16; i++) P.push(...f(0, i / 16), ...f(1, i / 16)); n.geometry.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.add(n); return g; },
  volleynetz: () => { const g = new T.Group(), P = []; for (let i = 0; i <= 40; i++) P.push(-2 + i * .1, 1.43, 0, -2 + i * .1, 2.43, 0); for (let i = 0; i <= 10; i++) P.push(-2, 1.43 + i * .1, 0, 2, 1.43 + i * .1, 0); const n = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(P, 3)), new T.LineBasicMaterial({ color: '#3a4346', transparent: true, opacity: .6 })); g.add(n); const b = new T.Mesh(new T.BoxGeometry(4, .07, .012), stoff({ color: '#ffffff' })); b.position.y = 2.41; g.add(b); return g; },
  langhantel: k => { const g = new T.Group(), st = stoff({ color: '#c4cacf', roughness: .25, metalness: .7 }), z = (r, l, x, m) => { const q = new T.Mesh(new T.CylinderGeometry(r, r, l, 32).rotateZ(Math.PI / 2), m); q.position.x = x; g.add(q); }; z(.014, 1.31, 0, st); for (const s of [-1, 1]) { z(.025, .42, s * .87, st); (k.scheiben || [[.225, .045, '#c8372d'], [.225, .035, '#2458b8']]).reduce((x, [r, d, f]) => { const c = stoff({ color: f, roughness: .55 }); z(r, d, s * (x + d / 2), c); z(r * .32, d + .008, s * (x + d / 2), st); return x + d + .004; }, .67); } return g; },
  kurzhantel: () => { const g = new T.Group(), z = (r, l, y, f) => { const q = new T.Mesh(new T.CylinderGeometry(r, r, l, f === 1 ? 14 : 8), stoff(f === 1 ? { color: '#c4cacf', roughness: .25, metalness: .7 } : { color: '#23282b', roughness: .7 })); q.position.y = y; g.add(q); }; z(.015, .16, 0, 1); z(.062, .085, .115, 0); z(.062, .085, -.115, 0); return g; },
  bank: k => { const g = new T.Group(), p = stoff({ color: '#23282b', roughness: .75 }), st = stoff({ color: '#8d979b', roughness: .4, metalness: .5 }), q = (a, b, c, x, y, z, m) => { const e = new T.Mesh(new T.BoxGeometry(a, b, c), m); e.position.set(x, y, z); g.add(e); }, L = k.lang || 1.2; q(k.breit || .30, .07, L, 0, -.035, 0, p); for (const s of [-1, 1]) { q(.05, (k.hoch || .45) - .07, .05, 0, -.07 - ((k.hoch || .45) - .07) / 2, s * L * .36, st); q(.42, .04, .05, 0, -(k.hoch || .45) + .02, s * L * .36, st); } return g; },
  klimmzug: () => { const g = new T.Group(), st = stoff({ color: '#5d686c', roughness: .4, metalness: .5 }), z = (r, l, x, y, zz, quer) => { const q = new T.Mesh(new T.CylinderGeometry(r, r, l, 18), st); if (quer) q.rotation.z = Math.PI / 2; q.position.set(x, y, zz); g.add(q); }; z(.016, 1.5, 0, 0, 0, 1); for (const s of [-1, 1]) z(.03, 2.36, s * .75, -1.14, 0); return g; },
  rolle: () => { const g = new T.Group(), q = new T.Mesh(new T.CylinderGeometry(.05, .05, .5, 20).rotateZ(Math.PI / 2), stoff({ color: '#23282b', roughness: .8 })); g.add(q); for (const s of [-1, 1]) { const b = new T.Mesh(new T.BoxGeometry(.03, .24, .03), stoff({ color: '#8d979b', metalness: .5 })); b.position.set(s * .26, -.10, 0); g.add(b); } return g; },
  matte: k => { const m = new T.Mesh(new T.BoxGeometry(k.b || .75, .012, k.l || 1.9), stoff({ color: '#5f86a3', roughness: .95 })), g = new T.Group(); m.position.y = .004; g.add(m); return g; },
  stufe: () => { const m = new T.Mesh(new T.BoxGeometry(.6, .10, .32), stoff({ color: '#3a4346', roughness: .8 })), g = new T.Group(); m.position.set(0, -.05, .10); g.add(m); return g; },
  startblock: () => { const g = new T.Group(), a = stoff({ color: '#8d979b', roughness: .4, metalness: .5 }), r = stoff({ color: '#e2400f', roughness: .7 }), q = (w, h, d, x, y, z, m, rx = 0) => { const e = new T.Mesh(new T.BoxGeometry(w, h, d), m); e.position.set(x, y, z); e.rotation.x = rx; g.add(e); }; q(.06, .035, .95, 0, .018, 0, a); q(.13, .18, .025, .139, .117, .018, r, -.709); q(.13, .18, .025, -.139, .122, -.258, r, -.641); /* behind the soles */ for (const [x, z] of [[.139, .018], [-.139, -.258]]) q(.05, .07, .03, x * .85, .040, z - .012, a); return g; },
  golfschlaeger: k => { const g = new T.Group(), L = k.laenge, st = stoff({ color: '#c9ced3', roughness: .22, metalness: .75 }), gr = stoff({ color: '#17191c', roughness: .85 }), z = (r0, r1, h, y, m) => { const q = new T.Mesh(new T.CylinderGeometry(r0, r1, h, 14), m); q.position.y = y; g.add(q); }; z(.013, .0105, .27, .0, gr); z(.007, .0048, L - .12, -(L + .12) / 2, st);
    const f = new T.Shape(); f.moveTo(-.004, .012); f.quadraticCurveTo(-.012, -.02, .004, -.026); f.lineTo(.07, -.022); f.quadraticCurveTo(.09, -.01, .082, .022); f.quadraticCurveTo(.03, .004, -.004, .012); const h = new T.Mesh(new T.ExtrudeGeometry(f, { depth: .012, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 2 }), st); h.rotation.y = -Math.PI / 2; h.rotation.order = 'YXZ'; h.position.set(.006, -L, 0); g.add(h); return g; },
};
const MEHR = [haut, tausch, gewehr, r122, handschuhe, stiefel, ...RUNDEN, n2wrestling, n2show, n2outdoor, n2dodge, fuss4, fuss2, neu24, neu22, neu21, neu20, neu19, neu18, neu17, neu16, neu15, neu14, neu13, neu12, neu11, neu10, neu9, neu8, neu7, neu6, neu5, neu4, neu3, fuell8, fuell7, fuell6, fuell5, fuell4, fuell3, fuell2, fuell1, komp3, ball, schlaeger, kampf, wasser, neusport, fit, fit2, fit3, komp2, komp1, luecken, komp4, reiten, indoor, besser, dehnen, neu2, neu1];
export function geraet(d) { if (d.art === 'sprungbrett' && d.h === undefined) d = { ...d, art: 'turnbrett' }; /* the vault's board, not the diving board */ const o = BAU[d.art] ? BAU[d.art](d) : MEHR.map(m => m(T, stoff, d)).find(m => m[d.art])[d.art](d); o.traverse(q => { if (q.isMesh && !q.userData.ohne) q.castShadow = q.receiveShadow = true; }); return o; }
