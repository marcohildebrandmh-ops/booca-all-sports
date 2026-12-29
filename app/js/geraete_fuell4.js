// Equipment of the fourth filling batch. x = his left, y up, z forward; metres; the clip gives place and turn
export default (T, stoff, d) => {
  const V = (...p) => new T.Vector3(...p), stahl = () => stoff({ color: '#3f474b', roughness: .55, metalness: .35 }), schwarz = () => stoff({ color: '#23282b', roughness: .85 });
  const stab = (g, a, b, r, m, r2 = r, n = 20) => { const u = V(...a), v = V(...b), q = new T.Mesh(new T.CylinderGeometry(r2, r, u.distanceTo(v), n), m); q.position.copy(u).add(v).multiplyScalar(.5); q.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize()); g.add(q); return q; };
  const kiste = (g, x, y, z, a, b, c, m) => { const q = new T.Mesh(new T.BoxGeometry(x, y, z), m); q.position.set(a, b, c); g.add(q); return q; };
  const netz = (R, m) => { const P = [], F = [], w = R[0].length; R.forEach(r => r.forEach(p => P.push(...p))); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < w; j++) { const a = i * w + j; F.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(F); g.computeVertexNormals(); return new T.Mesh(g, m); };
  return {
    // yoke: origin in the middle of the padded crossbar; uprights at x = +-k.x, runners k.h below the bar, discs on them
    fu_yoke: k => {
      const g = new T.Group(), m = stahl(), p = schwarz(), h = k.h, x = k.x; stab(g, [-x, 0, 0], [x, 0, 0], .030, m); stab(g, [-.34, 0, 0], [.34, 0, 0], .052, p);
      for (const s of [-1, 1]) { kiste(g, .055, h + .32, .055, s * x, (.32 - h) / 2, .06, m); kiste(g, .06, .05, 1.0, s * x, -h + .025, .03, m); stab(g, [s * x, -h + .05, .46], [s * x, -.42, .09], .016, m); stab(g, [s * x, -h + .05, -.40], [s * x, -.42, .03], .016, m); stab(g, [s * x, -h + .26, .06], [s * (x + .26), -h + .26, .06], .022, m); for (const [q, r] of [[.075, .205], [.125, .205], [.175, .205]]) stab(g, [s * (x + q - .018), -h + .26, .06], [s * (x + q + .018), -h + .26, .06], r, p, r, 48); }
      return g;
    },
    // side wall of the squash court: plane x = 0, court on the side of +x, red line on top, 6 m of it
    sq_wand: () => { const g = new T.Group(), q = kiste(g, .02, 2.6, 6, -.011, 1.3, 0, stoff({ color: '#eef0ef', roughness: .8, transparent: true, opacity: .62 })); q.userData.ohne = 1; const l = kiste(g, .024, .05, 6, -.009, 2.6, 0, stoff({ color: '#c9402f', roughness: .7 })); return g; },
    // scull: origin at the oarlock, handle along +y (k.innen), blade along -y (k.aussen); face of the blade looks along z
    fu_skull: k => {
      const g = new T.Group(), c = stoff({ color: '#e9ecec', roughness: .45 }), n = schwarz(), bl = stoff({ color: '#2f62a8', roughness: .5, side: T.DoubleSide }), L = k.aussen;
      stab(g, [0, k.innen - .12, 0], [0, -L + .42, 0], .0205, c, .0175); stab(g, [0, k.innen - .125, 0], [0, k.innen, 0], .0165, n); stab(g, [0, -.02, 0], [0, .13, 0], .0245, n); stab(g, [0, .0, 0], [0, .022, 0], .043, n, .043, 32);
      const R = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = -L + .44 - .46 * u, o = .018 + (.100 - .018) * Math.pow(Math.min(1, u * 1.35), .8), w = .018 + (.135 - .018) * Math.pow(Math.min(1, u * 1.35), .8), r = []; for (let j = 0; j <= 10; j++) { const v = j / 10; r.push([-w + (w + o) * v, y, .030 * Math.sin(Math.PI * u) * .6 + .012 * Math.cos((v - .5) * Math.PI)]); } R.push(r); } g.add(netz(R, bl)); return g;
    },
    // racing single: origin on the water line under the rower, he looks to +z (the stern); oarlocks at +-k.x, height k.y, place k.z; k.fuss height and place of the balls of the feet
    fu_einer: k => {
      const g = new T.Group(), m = stoff({ color: '#f1f3f3', roughness: .4 }), dk = stoff({ color: '#dfe4e5', roughness: .7 }), a = stahl(), R = [], D = [], z0 = -4.1, z1 = 3.9, b = z => .145 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(z - .1) / 4.05, 2.3)), .8), h = z => .115 + .05 * Math.max(0, 1 - Math.abs(z - .05) / 1.1 > 0 ? 1 : 0) * 0;
      for (let i = 0; i <= 80; i++) { const z = z0 + (z1 - z0) * i / 80, w = Math.max(.004, b(z)), r = []; for (let j = 0; j <= 18; j++) { const t = Math.PI * j / 18; r.push([w * Math.cos(t), h(z) - (h(z) + .07 * Math.min(1, w / .10)) * Math.pow(Math.sin(t), .75), z]); } R.push(r); if (z < -.75 || z > .95) D.push([[-w, h(z), z], [0, h(z) + .018, z], [w, h(z), z]]); }
      g.add(netz(R, Object.assign(m, { side: T.DoubleSide }))); const v = D.filter(r => r[0][2] < 0), n = D.filter(r => r[0][2] > 0), dm = Object.assign(dk, { side: T.DoubleSide }); g.add(netz(v, dm)); g.add(netz(n, dm));
      for (const s of [-1, 1]) { kiste(g, .018, .05, 1.75, s * .150, .125, .10, m); kiste(g, .022, .016, .92, s * .055, .085, -.18, a); for (const dz of [-.26, .10]) stab(g, [s * .15, .13, k.z + dz], [s * k.x, k.y - .045, k.z], .011, a); stab(g, [s * k.x, k.y - .055, k.z], [s * k.x, k.y + .075, k.z], .009, a); kiste(g, .05, .012, .05, s * k.x, k.y - .035, k.z, schwarz()); }
      const f = kiste(g, .27, .30, .012, 0, k.fuss[0] + .007, k.fuss[1] - .023, schwarz()); f.rotation.x = .70; /* lies against the soles when the heels are down */ return g;
    },
    // rolling seat: origin in the middle of the pelvis bones above it
    fu_rollsitz: () => { const g = new T.Group(), p = schwarz(); kiste(g, .27, .022, .22, 0, .128, -.02, p); for (const s of [-1, 1]) for (const z of [-.09, .06]) stab(g, [s * .048, .108, z], [s * .062, .108, z], .016, p); return g; }
  };
};
