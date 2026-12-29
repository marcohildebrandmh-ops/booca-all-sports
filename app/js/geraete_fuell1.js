// Equipment of the first filling batch. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), holz = () => stoff({ color: '#c79a5b', roughness: .7 }), gummi = () => stoff({ color: '#23282b', roughness: .9 });
  const stab = (g, a, b, r, m, n = 24) => { const u = V(...a), v = V(...b), l = u.distanceTo(v), q = new T.Mesh(new T.CylinderGeometry(r, r, l, n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  return {
    // downhill pole: grip along y, the shaft bends backwards and goes past the hip; k.seite 1 left, -1 right
    fu_abfahrtsstock: k => { const g = new T.Group(), m = stoff({ color: '#c9402f', roughness: .35, metalness: .3 }), s = k.seite, P = [[0, -.06, 0], [0, -.13, -.02], [s * .02, -.22, -.10], [s * .16, -.40, -.30], [s * .19, -.62, -.64], [s * .21, -.80, -.92]].map(p => V(...p)); stab(g, [0, -.075, 0], [0, .075, 0], .0148, gummi()); g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 60, .0065, 12), m)); const c = new T.Mesh(new T.ConeGeometry(.024, .05, 18), gummi()); c.position.copy(P[5]); c.quaternion.setFromUnitVectors(V(0, 1, 0), P[4].clone().sub(P[5]).normalize()); g.add(c); return g; },
    // two low bars for planche and handstand: wooden grips of 36 mm at the height k.h, k.x beside the middle, along z
    fu_parallettes: k => { const g = new T.Group(), w = holz(), m = stahl(), s = gummi(), L = .21; for (const x of [-k.x, k.x]) { stab(g, [x, k.h, -L - .02], [x, k.h, L + .02], .018, w); for (const e of [-1, 1]) { const c = new T.Mesh(new T.SphereGeometry(.018, 20, 12), w); c.position.set(x, k.h, e * (L + .02)); g.add(c); const z = e * (L - .03); stab(g, [x, .02, z], [x, k.h - .012, z], .013, m); stab(g, [x - .10, .014, z], [x + .10, .014, z], .013, m); for (const f of [-.10, .10]) stab(g, [x + f - .012, .015, z], [x + f + .012, .015, z], .0155, s); } } return g; },
  };
};
