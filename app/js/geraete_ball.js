// equipment of the special moves. x = his left, y up, z forward; the clip gives place and turn
export default (T, stoff, d) => ({
  /** handball goal 3 x 2 m (inside), posts 8 cm, red and white; origin in the middle of the goal line, the net hangs behind it (-z) */
  handballtor: () => {
    const g = new T.Group(), rot = stoff({ color: '#d2322a', roughness: .45 }), weiss = stoff({ color: '#fbfbf9', roughness: .45 }), b = .08, st = .2;
    const balken = (n, f) => { for (let i = 0; i < n; i++) f(i, i % 2 ? weiss : rot); };
    for (const s of [-1, 1]) balken(10, (i, m) => { const q = new T.Mesh(new T.BoxGeometry(b, st, b), m); q.position.set(s * 1.54, 1.9 - i * st, 0); g.add(q); });
    balken(15, (i, m) => { const q = new T.Mesh(new T.BoxGeometry(st, b, b), m); q.position.set(-1.4 + i * st, 2.04, 0); g.add(q); });
    for (const s of [-1, 1]) { const q = new T.Mesh(new T.BoxGeometry(b, b, b), rot); q.position.set(s * 1.54, 2.04, 0); g.add(q); }
    const P = [], l = (...a) => P.push(...a), o = -.8, u = -1.0, n = 30; // net: roof .8 m deep, back slanting to 1.0 m
    for (let i = 0; i <= n; i++) { const x = -1.5 + i * .1; l(x, 2, 0, x, 2, o, x, 2, o, x, 0, u); }
    for (let k = 1; k <= 8; k++) l(-1.5, 2, o * k / 8, 1.5, 2, o * k / 8);
    for (let k = 0; k < 20; k++) { const y = k * .1, z = u + (o - u) * y / 2; l(-1.5, y, z, 1.5, y, z); for (const s of [-1.5, 1.5]) l(s, y, 0, s, y, z); }
    for (let k = 1; k <= 8; k++) for (const s of [-1.5, 1.5]) l(s, 0, u * k / 8, s, 2, o * k / 8);
    g.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(P, 3)), new T.LineBasicMaterial({ color: '#8f999c', transparent: true, opacity: .45 }))); return g; },
});
