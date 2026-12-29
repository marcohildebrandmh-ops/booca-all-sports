// Equipment of the fifth filling batch. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), schwarz = () => stoff({ color: '#23282b', roughness: .85 });
  const stab = (g, a, b, r, m, r2 = r, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r2, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const netz = (R, m) => { const P = [], F = [], w = R[0].length; R.forEach(r => r.forEach(p => P.push(...p))); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < w; j++) { const a = i * w + j; F.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(F); g.computeVertexNormals(); return new T.Mesh(g, m); };
  return {
    // aero bars: pads under the elbows at x = +-k.x, y, z; two extensions run forwards from them
    f5_aerolenker: k => { const g = new T.Group(), m = schwarz(), st = stahl(); for (const s of [-1, 1]) { kiste(g, .085, .022, .115, s * k.x * .92, k.y - .004, k.z + .02, m); stab(g, [s * k.x * .75, k.y - .015, k.z + .02], [s * .05, k.gy, k.gz - .30], .011, st); stab(g, [s * .05, k.gy, k.gz - .32], [s * .052, k.gy, k.gz - .06], .011, st); stab(g, [s * .052, k.gy, k.gz - .07], [s * .052, k.gy + .035, k.gz + .07], .0125, m); stab(g, [s * .05, k.gy, k.gz - .28], [s * .03, .885, .45], .010, st); } return g; },
    // piece of rope, 8 mm: from the origin downwards (-y), k.l long
    f5_seil: k => { const g = new T.Group(); stab(g, [0, 0, 0], [0, -k.l, 0], .005, stoff({ color: '#d8472f', roughness: .9 }), .005, 8); return g; },
    // delivery stick: origin at the upper end, handle, head that sits on the handle of the stone at y = -k.l
    f5_curlingstock: k => { const g = new T.Group(); stab(g, [0, 0, 0], [0, -k.l + .05, 0], .0115, stahl()); stab(g, [0, .012, 0], [0, -.24, 0], .0155, schwarz()); kiste(g, .05, .035, .075, 0, -k.l + .035, 0, schwarz()); return g; },
    // hip quiver: mouth at the origin, tube along -y, nocks of the other arrows look out
    f5_koecher: () => { const g = new T.Group(), m = stoff({ color: '#34302b', roughness: .8 }), q = new T.Mesh(new T.CylinderGeometry(.040, .034, .42, 28, 1, true), m); q.material.side = T.DoubleSide; q.position.y = -.21; g.add(q); stab(g, [0, -.42, 0], [0, -.415, 0], .034, m); for (const [x, z] of [[-.018, .016], [.020, .010], [-.004, -.022], [.014, -.016]]) { stab(g, [x, -.40, z], [x * 1.3, .11, z * 1.3], .0029, schwarz(), .0029, 8); stab(g, [x * 1.3, .10, z * 1.3], [x * 1.3, .12, z * 1.3], .0034, stoff({ color: '#e0a92e', roughness: .5 }), .0034, 8); for (let i = 0; i < 3; i++) { const a = i * 2.094 + x * 50, w = kiste(g, .0012, .045, .011, x * 1.28 + Math.sin(a) * .008, .055, z * 1.28 + Math.cos(a) * .008, stoff({ color: '#c8372d', roughness: .8 })); w.rotation.y = a; } } return g; },
  };
};
