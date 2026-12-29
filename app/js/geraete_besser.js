// pommel horse. x = along the horse, y up, z forward; metres; origin on the ground under the middle
export default (T, stoff, d) => {
  const st = () => stoff({ color: '#c4cacf', roughness: .26, metalness: .7 }), leder = () => stoff({ color: '#b98a55', roughness: .62 }), dunkel = () => stoff({ color: '#23282b', roughness: .8 }), holz = () => stoff({ color: '#e0c08a', roughness: .5 });
  const mesh = (g, geo, m, p) => { const q = new T.Mesh(geo, m); if (p) q.position.set(...p); g.add(q); return q; };
  const stab = (g, a, b, r, m, n = 20) => { const u = new T.Vector3(...a), v = new T.Vector3(...b), l = u.distanceTo(v), q = new T.Mesh(new T.CylinderGeometry(r, r, l, n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  return {
    // body 1.60 m long, 35 cm wide, upper side at 1.15 m; two pommels 12 cm high, 43 cm apart (k.x half of it), their grip at 1.27 m
    be_pauschenpferd: k => { const g = new T.Group(), x = k.x || .215, h = 1.15; const s = new T.Shape(), a = .175, b = .14, r = .07; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
      const f = .035, e = new T.ExtrudeGeometry(s, { depth: 1.6 - 2 * f, bevelEnabled: true, bevelThickness: f, bevelSize: f * .6, bevelOffset: -f * .6, bevelSegments: 6, curveSegments: 14 }).rotateY(Math.PI / 2); mesh(g, e, leder(), [-.8 + f, h - b, 0]);
      for (const q of [-1, 1]) { const P = [[q * x, h - .01, -.135], [q * x, h + .055, -.128], [q * x, h + .105, -.085], [q * x, h + .115, 0], [q * x, h + .105, .085], [q * x, h + .055, .128], [q * x, h - .01, .135]].map(p => new T.Vector3(...p)); mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(P), 60, .0165, 16), holz()); for (const z of [-.135, .135]) mesh(g, new T.CylinderGeometry(.028, .030, .014, 24), st(), [q * x, h + .004, z]);
        mesh(g, new T.BoxGeometry(.012, .284, .356), dunkel(), [q * x * 1.02, h - b, 0]); stab(g, [q * .46, h - .27, 0], [q * .62, .02, 0], .033, st()); stab(g, [q * .62, .02, -.36], [q * .62, .02, .36], .024, st()); for (const z of [-.36, .36]) mesh(g, new T.CylinderGeometry(.045, .05, .02, 20), dunkel(), [q * .62, .01, z]); }
      stab(g, [-.62, .10, 0], [.62, .10, 0], .013, st()); return g; },
  };
};
