// Equipment of the football match situations. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), schwarz = () => stoff({ color: '#23282b', roughness: .85 });
  const stab = (g, a, b, r, m, r2 = r, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r2, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const netz = (R, m) => { const P = [], F = [], w = R[0].length; R.forEach(r => r.forEach(p => P.push(...p))); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < w; j++) { const a = i * w + j; F.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(F); g.computeVertexNormals(); return new T.Mesh(g, m); };
  return {
  };
};
