// Riding and motor sport: horse, stirrups, reins, fence, helmets. Metres.
import { machPferd } from './pferd.js';
import motor from './geraete_motor.js';
export default (T, stoff) => {
  const V = (x, y, z) => new T.Vector3(x, y, z), leder = f => stoff({ color: f || '#4a3021', roughness: .55 }), stahl = () => stoff({ color: '#b9bfc4', roughness: .28, metalness: .75 });
  const rohr = (P, r, m, n = 24, k = 8, zu = false) => new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p => Array.isArray(p) ? V(...p) : p), zu), n, r, k, zu), m);
  const kiste = (a, b, c, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(new T.BoxGeometry(a, b, c), m); o.position.set(x, y, z); return o; };
  /** flat strap along z from 0 to l; bogen: how far it bends outwards (x) in the middle, durch: how far it sags */
  const band = (l, b, d, m, bogen = 0, durch = 0, n = 24) => { const P = [], I = []; for (let i = 0; i <= n; i++) { const u = i / n, s = 4 * u * (1 - u), x = bogen * s, y = -durch * s; for (const [q, h] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(x + h * d / 2, y + q * b / 2, u * l); if (i < n) for (let k = 0; k < 4; k++) { const a = i * 4 + k, e = i * 4 + (k + 1) % 4; I.push(a, a + 4, e, e, a + 4, e + 4); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const h = g.toNonIndexed(); h.computeVertexNormals(); const o = new T.Mesh(h, m); m.side = T.DoubleSide; return o; };
  return {
    ...motor(T, stoff, { rohr, kiste, V }),
    pferd: () => machPferd(),
    /** stirrup iron: eye at the origin, tread 12 cm below, foot goes through along z */
    re_buegel: () => { const g = new T.Group(), m = stahl(), P = [[-.060, -.118, 0], [-.066, -.085, 0], [-.056, -.045, 0], [-.028, -.014, 0], [0, -.004, 0], [.028, -.014, 0], [.056, -.045, 0], [.066, -.085, 0], [.060, -.118, 0]]; g.add(rohr(P, .0055, m, 40)); g.add(kiste(.126, .009, .036, m, 0, -.122, 0)); g.add(kiste(.108, .005, .034, stoff({ color: '#24282a', roughness: .95 }), 0, -.116, 0)); g.add(kiste(.034, .010, .010, m, 0, -.001, 0)); return g; },
    /** stirrup leather or rein: strap along z, d.l long */
    re_riemen: d => { const g = new T.Group(); g.add(band(d.l, d.b || .026, d.d || .006, leder(d.farbe), d.bogen || 0, d.durch || 0)); if (d.lt) g.zeit = (t, c, i, u) => g.scale.setZ((d.lt[i] + (d.lt[(i + 1) % c.n] - d.lt[i]) * u) / d.l); return g; },
    /** the loose end of the reins between the hands, w wide */
    re_zuegelende: d => { const g = new T.Group(), w = d.w / 2; g.add(rohr([[-w, 0, 0], [-w * .92, -.035, .02], [-w * .5, -.085, .045], [0, -.10, .055], [w * .5, -.085, .045], [w * .92, -.035, .02], [w, 0, 0]], .0045, leder('#3a261b'), 30, 6)); return g; },
    /** riding helmet, origin in the joint of the head */
    re_helm: () => { const g = new T.Group(), s = new T.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0, Math.PI * .56), o = new T.Mesh(s, stoff({ color: '#26303c', roughness: .75 })); s.scale(.108, .118, .134); o.position.set(0, .062, .008); o.rotation.x = -.10; o.material.side = T.DoubleSide; g.add(o);
      const pk = new T.Shape(); pk.moveTo(-.082, 0); pk.quadraticCurveTo(-.075, .062, 0, .070); pk.quadraticCurveTo(.075, .062, .082, 0); pk.quadraticCurveTo(0, .030, -.082, 0); const v = new T.Mesh(new T.ExtrudeGeometry(pk, { depth: .004, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 2, curveSegments: 20 }), o.material); v.rotation.x = Math.PI / 2 + .22; v.position.set(0, .072, .104); g.add(v);
      g.add(rohr([[-.104, .045, .012], [-.092, -.03, .028], [-.055, -.088, .062], [0, -.108, .078], [.055, -.088, .062], [.092, -.03, .028], [.104, .045, .012]], .004, leder('#23282b'), 40, 6)); const st = new T.Mesh(new T.TorusGeometry(.1085, .003, 8, 48, Math.PI).scale(1, 1.08, 1), stoff({ color: '#7d8a94', roughness: .5 })); st.rotation.y = Math.PI / 2; st.scale.set(1.225, 1, 1); st.position.set(0, .064, .008); g.add(st); return g; },
    /** vertical fence with four poles, top at d.h */
    re_hindernis: d => { const g = new T.Group(), H = d.h || 1.3, B = 3.4, w = stoff({ color: '#f4f3ef', roughness: .6 }), f = stoff({ color: '#2f63b8', roughness: .55 }), n = 4; for (let i = 0; i < n; i++) { const y = H - .05 - i * (H - .22) / (n - .25); for (let k = 0; k < 7; k++) { const c = new T.Mesh(new T.CylinderGeometry(.05, .05, B / 7, 20).rotateZ(Math.PI / 2), k % 2 ? f : w); c.position.set(-B / 2 + (k + .5) * B / 7, y, 0); g.add(c); } } g.add(kiste(B, .16, .03, w, 0, .10, 0));
      for (const s of [-1, 1]) { const x = s * (B / 2 + .04); for (const q of [0, .52]) { g.add(kiste(.08, H + .34, .08, w, x + s * q, (H + .34) / 2, 0)); g.add(kiste(.07, .06, .52, w, x + s * q, .03, 0)); } for (let i = 0; i < 5; i++) g.add(kiste(.46, .05, .025, i === 4 ? f : w, x + s * .26, .28 + i * (H - .1) / 4.4, 0)); } return g; },
  };
};
