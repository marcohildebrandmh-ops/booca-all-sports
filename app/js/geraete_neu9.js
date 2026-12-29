// Equipment of australian football, hurling and kabaddi. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p);
  const streifen = (g, x, y, z, b, h, l, m) => { const q = new T.Mesh(new T.BoxGeometry(b, h, l), m); q.position.set(x, y, z); g.add(q); return q; };
  return {
    // oval ball, long axis y, 28 x 17.5 cm
    n9_aftball: () => { const g = new T.Group(), a = .14, b = .0875, m = stoff({ color: '#a83224', roughness: .55 }), w = stoff({ color: '#f1eee4', roughness: .8 }), p = []; for (let i = 0; i <= 48; i++) { const u = Math.PI * i / 48; p.push(new T.Vector2(b * Math.sin(u), -a * Math.cos(u))); } g.add(new T.Mesh(new T.LatheGeometry(p, 56), m));
      const n = stoff({ color: '#6e2018', roughness: .7 }); for (let k = 0; k < 4; k++) { const t = new T.Mesh(new T.TorusGeometry(1, .012, 6, 72), n); t.scale.set(b, a, .10); t.rotation.y = k * Math.PI / 4; g.add(t); } for (let i = -4; i <= 4; i++) { const y = i * .011, r = b * Math.sqrt(1 - y * y / a / a); streifen(g, 0, y, r + .001, .026, .003, .004, w); } return g; },
    // hurley along +y, origin at the upper hand near the butt, 0.90 m; the toe looks to +x, the flat sides to +z and -z
    n9_hurley: () => { const g = new T.Group(), h = stoff({ color: '#d8b780', roughness: .6 }), s = new T.Shape(), R = [[.017, -.07], [.0145, .10], [.0145, .40], [.018, .56], [.034, .66], [.070, .74], [.088, .785], [.080, .815], [.040, .828]], L = [[-.010, .822], [-.036, .79], [-.042, .72], [-.032, .62], [-.018, .52], [-.0145, .40], [-.0145, .10], [-.017, -.07]];
      s.moveTo(...R[0]); s.splineThru(R.slice(1).map(q => new T.Vector2(...q))); s.splineThru(L.map(q => new T.Vector2(...q))); s.closePath(); const f = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .005, bevelSize: .004, bevelSegments: 4, curveSegments: 12 }).translate(0, 0, -.006), h); g.add(f);
      const b = stoff({ color: '#2d5f8a', roughness: .85 }), q = new T.Mesh(new T.CylinderGeometry(.0172, .0172, .24, 24), b); q.scale.set(1.06, 1, .80); q.position.y = .045; g.add(q); const m = stoff({ color: '#9aa3a8', roughness: .4, metalness: .7 }); streifen(g, .022, .775, 0, .125, .010, .0235, m); return g; },
    n9_sliotar: k => { const g = new T.Group(), m = stoff({ color: '#e6ee4a', roughness: .6 }), n = stoff({ color: '#30343a', roughness: .8 }), p = []; g.add(new T.Mesh(new T.SphereGeometry(k.r, 40, 28), m)); for (let i = 0; i <= 120; i++) { const u = i / 120 * 2 * Math.PI, a = .9; p.push(V(Math.cos(u) + .35 * Math.cos(3 * u), 1.15 * Math.sin(2 * u) * a, Math.sin(u) - .35 * Math.sin(3 * u)).normalize().multiplyScalar(k.r)); } g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p, true), 160, .0018, 6, true), n)); return g; },
    // strip of a kabaddi mat with a line across it at z = 0
    n9_matte: k => { const g = new T.Group(); streifen(g, 0, -.008, 0, k.b || 5, .012, k.l || 5, stoff({ color: k.farbe || '#d9a441', roughness: .95 })); streifen(g, 0, -.0005, 0, k.b || 5, .002, .05, stoff({ color: '#f4f4f0', roughness: .9 })); return g; },
  };
};
