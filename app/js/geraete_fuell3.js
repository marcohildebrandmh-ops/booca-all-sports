// Equipment of the third filling batch. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => ({
  // big tractor tyre for the tyre flip: middle of the tyre at the origin, axis along y, k.r outer radius, k.b width
  fu_grossreifen: k => {
    const g = new T.Group(), r = k.r, h = k.b / 2, gummi = stoff({ color: '#2b2f31', roughness: .92, side: T.DoubleSide }), stolle = stoff({ color: '#1f2224', roughness: .95 });
    // cross-section: inner bead, side wall, shoulder, tread and back again
    const q = [[r * .50, -h * .62], [r * .55, -h * .86], [r * .74, -h], [r * .90, -h * .97], [r - .045, -h * .86], [r - .035, 0], [r - .045, h * .86], [r * .90, h * .97], [r * .74, h], [r * .55, h * .86], [r * .50, h * .62], [r * .56, h * .50], [r * .84, h * .55], [r * .87, 0], [r * .84, -h * .55], [r * .56, -h * .50], [r * .50, -h * .62]];
    g.add(new T.Mesh(new T.LatheGeometry(q.map(([a, b]) => new T.Vector2(a, b)), 72), gummi));
    // slanted lugs, left and right half set off against each other
    const n = 22, form = new T.BoxGeometry(.062, h * .98, .075), m = new T.InstancedMesh(form, stolle, n * 2), o = new T.Object3D();
    for (let i = 0; i < n * 2; i++) { const s = i % 2 ? 1 : -1, w = i / 2 * 2 * Math.PI / n; o.rotation.set(0, 0, 0); o.position.set((r - .031) * Math.cos(w), s * h * .47, (r - .031) * Math.sin(w)); o.rotation.set(0, -w, 0); o.rotateX(s * .62); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
    m.castShadow = m.receiveShadow = true; g.add(m); return g;
  },
  // kicking tee: origin on the ground under the ball, k.h height of the bowl
  rb_tee: k => {
    const g = new T.Group(), m = stoff({ color: k.farbe || '#d9822b', roughness: .7, side: T.DoubleSide }), h = k.h || .05;
    g.add(new T.Mesh(new T.LatheGeometry([[.030, 0], [.082, 0], [.078, .012], [.050, h * .55], [.058, h], [.050, h], [.034, h * .5], [.030, 0]].map(([a, b]) => new T.Vector2(a, b)), 40), m)); return g;
  }
});
