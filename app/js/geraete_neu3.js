// Equipment of the third group of new sports. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), schwarz = () => stoff({ color: '#23282b', roughness: .85 });
  const stab = (g, a, b, r, m, r2 = r, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r2, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const netz = (R, m) => { const P = [], F = [], w = R[0].length; R.forEach(r => r.forEach(p => P.push(...p))); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < w; j++) { const a = i * w + j; F.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(F); g.computeVertexNormals(); return new T.Mesh(g, m); };
  return {
    // air rifle, grip at the origin, sights 12.5 cm above it
    // target on its stand, 17 cm paper with the black disc, middle at the origin
    n3_scheibe: () => { const g = new T.Group(); kiste(g, .30, .30, .02, 0, 0, .012, stoff({ color: '#e9ecec', roughness: .8 })); const s = new T.Mesh(new T.CylinderGeometry(.030, .030, .004, 40).rotateX(Math.PI / 2), schwarz()); g.add(s); stab(g, [0, -1.4, .02], [0, -.15, .02], .02, stahl()); kiste(g, .5, .02, .4, 0, -1.39, .02, stahl()); return g; },
    n3_pistole: () => { const g = new T.Group(), a = stoff({ color: '#8d969b', roughness: .4, metalness: .5 }), m = schwarz(), h = stoff({ color: '#a0703f', roughness: .6 }); const q = kiste(g, .034, .115, .050, 0, -.012, -.010, h); q.rotation.x = -.22; kiste(g, .046, .016, .085, 0, -.070, -.010, h); kiste(g, .026, .036, .15, 0, .050, .045, m); stab(g, [0, .058, .10], [0, .058, .27], .0075, a); stab(g, [0, .036, .10], [0, .036, .25], .012, a); kiste(g, .004, .010, .003, 0, .072, .262, m); kiste(g, .020, .010, .006, 0, .072, -.030, m); return g; },
    // over and under shotgun
    n3_flinte: () => { const g = new T.Group(), a = stoff({ color: '#5a6368', roughness: .35, metalness: .6 }), h = stoff({ color: '#8a5a32', roughness: .55 }); stab(g, [0, .088, .06], [0, .088, .80], .0105, a); stab(g, [0, .066, .06], [0, .066, .80], .0105, a); kiste(g, .032, .058, .15, 0, .062, .015, a); kiste(g, .036, .036, .24, 0, .040, .28, h); const q = kiste(g, .030, .085, .042, 0, -.006, -.030, h); q.rotation.x = -.45; const r = kiste(g, .030, .070, .27, 0, .030, -.21, h); r.rotation.x = .12; kiste(g, .032, .125, .020, 0, .008, -.350, schwarz()); stab(g, [0, .103, .78], [0, .103, .79], .003, stoff({ color: '#e8e4d6' })); return g; },
    n3_scheibchen: () => { const g = new T.Group(), s = new T.Mesh(new T.CylinderGeometry(.040, .085, .042, 40), stoff({ color: '#e06a2a', roughness: .6 })); s.scale.setScalar(2.2); g.add(s); return g; },
    n3_scherbe: () => { const g = new T.Group(); kiste(g, .09, .02, .06, 0, 0, 0, stoff({ color: '#e06a2a', roughness: .7 })); return g; },
  };
};
