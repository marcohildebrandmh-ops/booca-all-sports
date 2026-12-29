// Things for stretching: mat, wall, door frame, post, strap. Real measures in metres, matt and plain. x = his left, y up, z forward; the clip gives place and turn (tools/fb_dehnen.py).
export default (T, stoff) => {
  const V = (...p) => new T.Vector3(...p), mesh = (g, geo, m, p) => { const q = new T.Mesh(geo, m); if (p) q.position.set(...p); g.add(q); return q; };
  // box with round edges in the ground plan: width b, height h, length l, middle at x y z
  const platte = (g, b, h, l, x, y, z, m, r = .02) => { const s = new T.Shape(), a = b / 2 - r, c = l / 2 - r; s.absarc(a, c, r, 0, Math.PI / 2); s.absarc(-a, c, r, Math.PI / 2, Math.PI); s.absarc(-a, -c, r, Math.PI, 1.5 * Math.PI); s.absarc(a, -c, r, 1.5 * Math.PI, 2 * Math.PI); return mesh(g, new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 6 }).rotateX(-Math.PI / 2), m, [x, y - h / 2, z]); };
  const kiste = (g, a, b, c, x, y, z, m) => mesh(g, new T.BoxGeometry(a, b, c), m, [x, y, z]);
  const weiss = () => stoff({ color: '#eceeed', roughness: .85 }), leiste = () => stoff({ color: '#c9ced0', roughness: .8 });
  return {
    // exercise mat, upper side 10 mm over the floor
    dn_matte: k => { const g = new T.Group(); platte(g, k.b || .72, .012, k.l || 1.95, 0, .004, 0, stoff({ color: '#5f8f86', roughness: .97 }), .035); return g; },
    // free piece of wall: the surface lies at the origin and looks to -z
    dn_wand: k => { const g = new T.Group(), b = k.b || 1.1, h = k.h || 2.1; kiste(g, b, h, .08, 0, h / 2, .0405, weiss()); kiste(g, b, .07, .012, 0, .035, -.004, leiste()); return g; },
    // door frame: clear width b, height h; the side he pushes against looks to -z and lies at z = -.05
    dn_rahmen: k => { const g = new T.Group(), b = k.b || .86, h = k.h || 2.05, m = stoff({ color: '#d9c4a3', roughness: .8 }), w = weiss(); for (const s of [-1, 1]) { kiste(g, .09, h + .09, .10, s * (b / 2 + .045), (h + .09) / 2, 0, m); kiste(g, .16, h + .24, .07, s * (b / 2 + .17), (h + .24) / 2, 0, w); } kiste(g, b, .09, .10, 0, h + .045, 0, m); kiste(g, b + .18, .15, .07, 0, h + .165, 0, w); return g; },
    // round post with foot plate
    dn_pfosten: k => { const g = new T.Group(), h = k.h || 2.1, m = stoff({ color: '#8d979b', roughness: .55, metalness: .3 }); mesh(g, new T.CylinderGeometry(.018, .018, h, 28), m, [0, h / 2, 0]); mesh(g, new T.SphereGeometry(.018, 20, 12), m, [0, h, 0]); mesh(g, new T.CylinderGeometry(.17, .18, .016, 40), stoff({ color: '#3a4346', roughness: .85 }), [0, .008, 0]); return g; },
    // strap round the sole: seen from the ankle (y = up the shin, z = to the toes); k.hand: middle of the hands (x mirrored), k.sohle: height of the sole and place of the loop
    dn_gurt: k => { const g = new T.Group(), m = stoff({ color: '#2f5f8f', roughness: .95, side: T.DoubleSide }), [hx, hy, hz] = k.hand, [sy, sz] = k.sohle || [-.088, .085], sx = k.breit || .052, B = .034;
      // middle line from the left hand round the sole to the right hand, with soft corners
      const P = [[hx, hy + .055, hz + .02], [hx, hy, hz], [sx + .012, sy + .075, sz + .012], [sx - .004, sy + .006, sz], [0, sy - .003, sz], [-sx + .004, sy + .006, sz], [-sx - .012, sy + .075, sz + .012], [-hx, hy, hz], [-hx, hy + .055, hz + .02]].map(p => V(...p)), c = new T.CurvePath(); for (let i = 1; i < P.length; i++) c.add(new T.LineCurve3(P[i - 1], P[i]));
      const pos = [], idx = [], N = P.length; for (let i = 0; i < N; i++) { const q = P[i], arm = i < 3 || i > N - 4, zu = P[2].clone().sub(P[1]).normalize(), qz = arm ? V(0, 0, 1).addScaledVector(zu, -zu.z).normalize() : V(0, 0, 1); for (const s of [-1, 1]) pos.push(q.x, q.y + qz.y * s * B / 2, q.z + qz.z * s * B / 2); if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(new T.Mesh(geo, m)); return g; }
  };
};
