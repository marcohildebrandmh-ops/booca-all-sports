// Equipment of the new parkour, skateboard, bicycle and breaking moves. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), mesh = (g, geo, m, p) => { const q = new T.Mesh(geo, m); if (p) q.position.set(...p); g.add(q); return q; };
  const stab = (g, a, b, r, m, r2 = r, n = 18) => { const u = V(...a), v = V(...b), l = u.distanceTo(v), q = new T.Mesh(new T.CylinderGeometry(r2, r, l, n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, a, b, c, x, y, z, m) => mesh(g, new T.BoxGeometry(a, b, c), m, [x, y, z]);
  const rohr = (g, P, r, m) => mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p => V(...p))), 48, r, 12), m), rot = () => stoff({ color: '#c9402f', roughness: .45 }), schwarz = () => stoff({ color: '#1f2325', roughness: .85 }), grau = () => stoff({ color: '#8d979b', roughness: .5, metalness: .35 });
  const stahl = () => stoff({ color: '#aeb6ba', roughness: .3, metalness: .7 }), dunkel = () => stoff({ color: '#3a4347', roughness: .6, metalness: .3 });
  return {
    // two bars across the way, uprights of 6 cm: k.o height of the upper bar, k.u of the lower one; the origin is on the ground below them
    n17_rahmen: k => { const g = new T.Group(), p = dunkel(); stab(g, [-1.0, k.o, 0], [1.0, k.o, 0], .017, stahl()); stab(g, [-1.0, k.u, 0], [1.0, k.u, 0], .021, rot()); for (const s of [-1, 1]) { stab(g, [s * 1.0, 0, 0], [s * 1.0, k.o + .10, 0], .03, p, .03, 24); mesh(g, new T.SphereGeometry(.03, 20, 12), p, [s * 1.0, k.o + .10, 0]); mesh(g, new T.CylinderGeometry(.10, .10, .012, 28), p, [s * 1.0, .006, 0]); } return g; },
    // wall that is stepped on from the side: the face is the plane x = 0 and looks to +x, middle at z = 0
    n17_wand: k => { const g = new T.Group(); kiste(g, k.d, k.h, k.l, -k.d / 2, k.h / 2, 0, stoff({ color: '#b3b6b4', roughness: .95 })); kiste(g, k.d + .06, .06, k.l + .06, -k.d / 2, k.h + .03, 0, stoff({ color: '#8d979b', roughness: .9 })); for (let i = 1; i < k.l; i++) kiste(g, .004, k.h, .012, .0002, k.h / 2, -k.l / 2 + i, stoff({ color: '#9ba09d', roughness: .95 })); return g; },
  };
};
