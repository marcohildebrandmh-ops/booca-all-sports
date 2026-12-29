// Rope and band that lie on the skin: their points are places of the skin (three points of the net each), so they fit the man and the woman in every pose.
// k.p (k.f for the woman, tools/haut_band.py finds both): [a, b, c] three net points of a place on the skin | ['w', i, normal] place i of k.w (mm, one per frame, or one that stays) ; k.zu closed ; k.breit band (width, thickness k.dick) or k.r rope ; k.ab distance from the skin ; k.straff rounds of pulling tight, at most k.hoch away from the skin
export default (T, stoff, d) => {
  const V = () => new T.Vector3();
  return {
    haut_band: k => {
      const g = new T.Group(), n = k.p.length, zu = !!k.zu, fein = k.fein || 6, S = (zu ? n : n - 1) * fein + 1, rund = k.breit ? 4 : 12, P = k.p.map(V), O = k.p.map(V), N = k.p.map(V), Q = k.p.map(V), frei = k.p.map(x => x[0] === 'w'), ab = k.ab ?? (k.breit ? .009 : .003);
      const geo = new T.BufferGeometry(), pos = new Float32Array(S * rund * (k.breit ? 2 : 1) * 3), F = [], nor = new Float32Array(pos.length); const w = k.breit ? 8 : rund;
      for (let i = 0; i < S - 1; i++) { if (k.breit) for (let j = 0; j < 4; j++) { const a = i * 8 + j * 2, b = a + 1, c = a + 8, e = b + 8; F.push(a, b, c, b, e, c); } else for (let j = 0; j < rund; j++) { const a = i * rund + j, b = i * rund + (j + 1) % rund; F.push(a, b, a + rund, b, b + rund, a + rund); } }
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setIndex(F); const m = stoff({ color: k.farbe || '#2f9c95', roughness: .8 }); m.side = T.DoubleSide; const e = new T.Mesh(geo, m); e.frustumCulled = false; g.add(e);
      let me = null, K = k.p, I = 0, U = 0, M = 1; g.zeit = (t, c, i, u) => { I = i; U = u; M = c.n; }; g.koerper = (x, frau) => { me = x; K = frau && k.f || k.p; };
      const a = V(), b = V(), c = V(), t = V(), q = V(), nn = V(), a1 = V(), a2 = V(), inv = new T.Matrix4(), alt = e.updateMatrixWorld.bind(e), nb = (i, s) => zu ? (i + s + n) % n : Math.min(n - 1, Math.max(0, i + s));
      const CR = (A, i, u, z) => { const p0 = A[nb(i, -1)], p1 = A[nb(i, 0)], p2 = A[nb(i, 1)], p3 = A[nb(i, 2)], u2 = u * u, u3 = u2 * u; /* the longer neighbour gives the direction: a free stretch stays straight, the bend lies on the body */ const l = p1.distanceTo(p2); a1.copy(p2).sub(p0).normalize().multiplyScalar(l); a2.copy(p3).sub(p1).normalize().multiplyScalar(l); z.set(0, 0, 0).addScaledVector(p1, 2 * u3 - 3 * u2 + 1).addScaledVector(a1, u3 - 2 * u2 + u).addScaledVector(p2, 3 * u2 - 2 * u3).addScaledVector(a2, u3 - u2); return z; };
      const rechne = () => {
        inv.copy(g.matrixWorld).invert();
        K.forEach((p, i) => { if (frei[i]) { const W = k.w[p[1]], L = W.length / 3, f = Math.min(I, L - 1) * 3, h = (L > 1 ? (I + 1) % L : 0) * 3; P[i].set((W[f] + (W[h] - W[f]) * U) / 1000, (W[f + 1] + (W[h + 1] - W[f + 1]) * U) / 1000, (W[f + 2] + (W[h + 2] - W[f + 2]) * U) / 1000); if (p[2]) N[i].fromArray(p[2]); else N[i].set(0, 0, 0); return; }
          if (!me) return; for (const [o, j] of [[a, 0], [b, 1], [c, 2]]) { me.getVertexPosition(p[j], o); o.applyMatrix4(me.matrixWorld).applyMatrix4(inv); } N[i].copy(b).sub(a).cross(t.copy(c).sub(a)).normalize(); P[i].copy(a).add(b).add(c).multiplyScalar(1 / 3).addScaledVector(N[i], ab + (k.breit ? 0 : k.r)); });
        for (let r = 0; r < (k.weich ?? 2); r++) { N.forEach((x, i) => O[i].copy(x)); N.forEach((x, i) => { if (!frei[i]) x.addScaledVector(O[nb(i, -1)], .5).addScaledVector(O[nb(i, 1)], .5).normalize(); }); }
        const HW = k.p.map(() => k.hoch ?? .035); for (let r = 0; r < (k.straff ?? 60); r++) for (let i = 0; i < n; i++) { if (frei[i]) continue; const A = P[nb(i, -1)], B = P[nb(i, 1)], l1 = A.distanceTo(P[i]), l2 = B.distanceTo(P[i]); q.copy(A).multiplyScalar(l2).addScaledVector(B, l1).multiplyScalar(1 / (l1 + l2 || 1)).sub(P[i]); const h = Math.min(q.dot(N[i]), HW[i]); if (h > 0) { P[i].addScaledVector(N[i], h); HW[i] -= h; } }
        N.forEach((x, i) => { if (frei[i] && !K[i][2]) { const z = N[nb(i, i && !zu ? -1 : 1)]; x.copy(z); if (x.lengthSq() < .1) x.set(0, 0, 1); } });
        for (let s = 0; s < S; s++) { let i = Math.floor(s / fein), u = s / fein - i; if (!zu && i >= n - 1) { i = n - 2; u = 1; } const o = CR(P, i, u, a); CR(P, i, Math.min(1, u + .02), b); CR(P, i, Math.max(0, u - .02), c); t.copy(b).sub(c).normalize(); nn.copy(N[nb(i, 0)]).lerp(N[nb(i, 1)], u); nn.addScaledVector(t, -nn.dot(t)).normalize(); q.crossVectors(t, nn).normalize();
          if (k.breit) { const B = k.breit / 2, D = k.dick || .004, e4 = [[-B, 0], [B, 0], [B, D], [-B, D]], n4 = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (let j = 0; j < 4; j++) for (let z = 0; z < 2; z++) { const [x, y] = e4[(j + z) % 4], f = (s * 8 + j * 2 + z) * 3; for (const [h, ax] of [[0, 'x'], [1, 'y'], [2, 'z']]) { pos[f + h] = o[ax] + q[ax] * x + nn[ax] * y; nor[f + h] = q[ax] * n4[j][0] + nn[ax] * n4[j][1]; } } }
          else for (let j = 0; j < rund; j++) { const w_ = j / rund * 2 * Math.PI, x = Math.cos(w_), y = Math.sin(w_), f = (s * rund + j) * 3; for (const [h, ax] of [[0, 'x'], [1, 'y'], [2, 'z']]) { nor[f + h] = q[ax] * x + nn[ax] * y; pos[f + h] = o[ax] + nor[f + h] * k.r; } } }
        geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
      };
      e.updateMatrixWorld = z => { rechne(); alt(z); }; return g;
    },
  };
};
