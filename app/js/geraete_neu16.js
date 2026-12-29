// Equipment of the added motions: water jump of the steeplechase. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const boden = (g, x, z, a, b, c, m, dreh = 0) => { const q = new T.Mesh(new T.PlaneGeometry(x, z).rotateX(-Math.PI / 2 + dreh), m); q.position.set(a, b, c); q.receiveShadow = true; q.userData.ohne = 1; g.add(q); return q; };
  return {
    // water jump: beam 0.914 m high and 3.66 m wide at the origin, behind it the pit 3.66 m long, 0.70 m deep at the beam, the bottom rises to the level of the track
    n16_graben: () => { const g = new T.Group(), bahn = stoff({ color: '#b5593f', roughness: .95 }), rasen = stoff({ color: '#6f8f5c', roughness: 1 }), beton = stoff({ color: '#9aa7a6', roughness: .9, side: T.DoubleSide }), weiss = stoff({ color: '#f2efe6', roughness: .6 }), rot = stoff({ color: '#c0392b', roughness: .6 }), b = 3.66, L = 3.66, z0 = .06, t = .70;
      boden(g, b, 24, 0, 0, z0 - 12, bahn); boden(g, b, 20, 0, 0, L + z0 + 10, bahn); for (const s of [-1, 1]) boden(g, 9, 44 + L, s * (b / 2 + 4.5), 0, L / 2 + z0 - 2, rasen);
      const w = Math.atan2(t, L); boden(g, b, Math.hypot(t, L), 0, -t / 2, z0 + L / 2, beton, -w); const rueck = new T.Mesh(new T.PlaneGeometry(b, t), beton); rueck.position.set(0, -t / 2, z0); g.add(rueck);
      for (const s of [-1, 1]) { const f = new T.Shape([new T.Vector2(0, 0), new T.Vector2(L, 0), new T.Vector2(0, -t)]), q = new T.Mesh(new T.ShapeGeometry(f), beton); q.rotation.y = -Math.PI / 2; q.position.set(s * b / 2, 0, z0); g.add(q); kiste(g, .05, .012, L, s * (b / 2 + .025), .006, z0 + L / 2, weiss); }
      const m = new T.MeshPhysicalMaterial({ color: '#4f93a8', roughness: .08, transparent: true, opacity: .55, side: T.DoubleSide, depthWrite: false }); const wa = boden(g, b, L - .12, 0, -.02, z0 + (L - .12) / 2, m); wa.receiveShadow = false; wa.renderOrder = 2;
      const N = 9; for (let i = 0; i < N; i++) kiste(g, b / N, .127, .127, (i - (N - 1) / 2) * b / N, .914 - .0635, 0, i % 2 ? rot : weiss); for (const s of [-1, 1]) kiste(g, .10, .79, .10, s * (b / 2 - .25), .395, 0, weiss);
      return g; },
    // staff of light wood, k.l long, middle at the origin, axis y
    n16_stock: k => { const g = new T.Group(), q = new T.Mesh(new T.CylinderGeometry(.0125, .0155, k.l, 24), stoff({ color: '#c79a5b', roughness: .55 })); g.add(q); for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(s < 0 ? .0155 : .0125, 16, 10), stoff({ color: '#a87c42', roughness: .6 })); e.position.y = s * k.l / 2; g.add(e); } return g; },
  };
};
