// Equipment of the second football batch. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), schwarz = () => stoff({ color: '#23282b', roughness: .85 });
  const stab = (g, a, b, r, m, r2 = r, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r2, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const netz = (R, m) => { const P = [], F = [], w = R[0].length; R.forEach(r => r.forEach(p => P.push(...p))); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < w; j++) { const a = i * w + j; F.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(F); g.computeVertexNormals(); return new T.Mesh(g, m); };
  return {
    // training wall of five dummies, 1.85 m high, looks to -z
    fu2_mauer: () => { const g = new T.Group(), b = stoff({ color: '#2f62a8', roughness: .7 }), d = stoff({ color: '#e8c34a', roughness: .7 }); for (let i = 0; i < 5; i++) { const x = (i - 2) * .52, q = new T.Mesh(new T.CapsuleGeometry(.19, 1.05, 8, 24), b); q.scale.z = .35; q.position.set(x, .86, 0); g.add(q); const k = new T.Mesh(new T.SphereGeometry(.115, 24, 18), d); k.scale.set(.85, 1.1, .7); k.position.set(x, 1.72, 0); g.add(k); } stab(g, [-1.35, .02, 0], [1.35, .02, 0], .025, stahl()); return g; },
    // corner of the pitch: flag at the origin, lines to -x and +z, quarter circle
    fu2_ecke: () => { const g = new T.Group(), w = stoff({ color: '#fdfdfb', roughness: .8 }); stab(g, [0, 0, 0], [0, 1.55, 0], .014, stoff({ color: '#f4f2ea', roughness: .5 })); const f = new T.Mesh(new T.PlaneGeometry(.40, .28), stoff({ color: '#e0442e', roughness: .7, side: T.DoubleSide })); f.position.set(-.21, 1.40, 0); g.add(f); kiste(g, .10, .002, 8, 0, .003, 4, w); kiste(g, 8, .002, .10, -4, .003, 0, w); for (let i = 0; i < 24; i++) { const u = i / 24 * Math.PI / 2, v = (i + 1) / 24 * Math.PI / 2, a = -Math.cos(u), b = Math.sin(u), c = -Math.cos(v), e = Math.sin(v), k = kiste(g, Math.hypot(c - a, e - b) + .01, .002, .08, (a + c) / 2, .003, (b + e) / 2, w); k.rotation.y = -Math.atan2(e - b, c - a); } return g; },
    // line of the goal area, 5.5 m before the goal
    fu2_fuenfer: () => { const g = new T.Group(); kiste(g, 14, .002, .10, 0, .003, .16, stoff({ color: '#fdfdfb', roughness: .8 })); return g; },
    // touch line
    fu2_aus: () => { const g = new T.Group(); kiste(g, 14, .002, .10, 0, .003, .05, stoff({ color: '#fdfdfb', roughness: .8 })); return g; },
    // centre of the pitch: half-way line along x, spot, circle 9.15 m
    fu2_mitte: () => { const g = new T.Group(), w = stoff({ color: '#fdfdfb', roughness: .8 }); kiste(g, 20, .002, .10, 0, .003, 0, w); const p = new T.Mesh(new T.CylinderGeometry(.11, .11, .003, 40), w); p.position.y = .003; g.add(p); for (let i = 0; i < 72; i++) { const a = (i + .5) / 72 * 2 * Math.PI, k = kiste(g, 2 * Math.PI * 9.15 / 72 + .01, .002, .10, 9.15 * Math.cos(a), .003, 9.15 * Math.sin(a), w); k.rotation.y = Math.PI / 2 - a; } return g; },
  };
};
