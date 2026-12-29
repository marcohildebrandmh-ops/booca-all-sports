// Equipment of netball and fistball. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stab = (g, a, b, r, m, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const ball = (r, farbe, naht, zahl) => { const g = new T.Group(); g.add(new T.Mesh(new T.SphereGeometry(r, 48, 32), stoff({ color: farbe, roughness: .6 }))); const m = stoff({ color: naht, roughness: .7 }); for (let i = 0; i < zahl; i++) { const q = new T.Mesh(new T.TorusGeometry(r * .998, r * .018, 6, 64), m); q.rotation.set(i === 2 ? Math.PI / 2 : 0, i * Math.PI / (zahl === 4 ? 3 : 2), 0); g.add(q); } return g; };
  return {
    n4_netzball: k => ball(k.r, '#f4f4f0', '#2f7fb8', 3),
    n4_faustball: k => ball(k.r, '#f6f5f1', '#23282b', 4),
    // post 3.05 m high, ring 38 cm wide in front of it, net; the origin lies on the ground under the middle of the ring
    n4_korb: () => { const g = new T.Group(), w = stoff({ color: '#e9ecec', roughness: .5 }), a = stoff({ color: '#3f474b', roughness: .5, metalness: .4 }), z = .19 + .15; stab(g, [0, 0, z], [0, 3.05, z], .038, w); stab(g, [0, 3.05, z], [0, 3.05, .19], .010, a); const r = new T.Mesh(new T.TorusGeometry(.19, .0075, 10, 48).rotateX(Math.PI / 2), a); r.position.y = 3.05; g.add(r); stab(g, [0, 0, z], [0, .03, z], .26, a, 40);
      const n = stoff({ color: '#f2f2ee', roughness: .9 }); for (let i = 0; i < 14; i++) { const u = i / 14 * 2 * Math.PI, v = (i + 1) / 14 * 2 * Math.PI, p = (w, h) => [(.19 - .05 * h) * Math.sin(w), 3.05 - .36 * h, (.19 - .05 * h) * Math.cos(w)]; for (let h = 0; h < 4; h++) { stab(g, p(h % 2 ? v : u, h / 4), p(h % 2 ? u : v, (h + 1) / 4), .0022, n, 5); stab(g, p(h % 2 ? u : v, h / 4), p(h % 2 ? v : u, (h + 1) / 4), .0022, n, 5); } } return g; },
    // the line over the middle of the court, 2 m high between two posts
    n4_leine: k => { const g = new T.Group(), h = k.h || 2, b = k.b || 5, p = stoff({ color: '#e9ecec', roughness: .6 }); for (const s of [-1, 1]) stab(g, [s * b, 0, 0], [s * b, h + .05, 0], .035, p); stab(g, [-b, h, 0], [b, h, 0], .012, stoff({ color: '#d8472f', roughness: .8 })); return g; },
  };
};
