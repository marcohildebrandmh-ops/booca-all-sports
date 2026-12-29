// Equipment of show wrestling. The ring: middle of the canvas at the origin, canvas at y = 0, hall floor at y = -1; metres. Plain colours, no lettering.
// d.zug: ropes that give way [{ s: side 0 +z, 1 +x, 2 -z, 3 -x, r: rope 0 low 1 middle 2 top, k: [[t, place along the side, outwards, up], ...] }]
// d.dellen: the padded floor gives way [{ x, z, r: radius, k: [[t, depth], ...] }]
import * as S from 'three/tsl';
export default (T, stoff, d) => {
  const H = 3, HOCH = [.45, .88, 1.30], RAD = .016;
  const wert = (k, t) => { if (t <= k[0][0]) return k[0]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const u = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); return k[i].map((v, j) => k[i - 1][j] + (v - k[i - 1][j]) * u); } return k[k.length - 1]; };
  return {
    n2_ring: () => {
      const g = new T.Group(), mesh = (geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); g.add(q); return q; };
      // posts and pads that stand close before the camera fade
      const nah = o => { const m = new T.MeshStandardNodeMaterial({ ...o, transparent: true }); m.opacityNode = S.smoothstep(5.2, 6.6, S.cameraPosition.sub(S.positionWorld).length()).mul(.95).add(.05); return m; };
      const plane = stoff({ color: '#cfcbc0', roughness: .95 }), stahl = nah({ color: '#8b9398', roughness: .5, metalness: .3 }), schurz = stoff({ color: '#2b3a4a', roughness: .9 }), polster = nah({ color: '#2b3a4a', roughness: .7 });
      // canvas with a fine grid of points that can sink
      const N = 96, A = 3.35, tuch = new T.PlaneGeometry(2 * A, 2 * A, N, N).rotateX(-Math.PI / 2), tm = mesh(tuch, plane); tm.userData.ohne = 1; tm.receiveShadow = true; const P0 = tuch.attributes.position.array.slice();
      for (const [x, z, w, l] of [[0, A, 2 * A + .02, .02], [0, -A, 2 * A + .02, .02], [A, 0, .02, 2 * A], [-A, 0, .02, 2 * A]]) { mesh(new T.BoxGeometry(w, .84, l), schurz, x, -.58, z); mesh(new T.BoxGeometry(w + .02, .16, l + .02), plane, x, -.082, z); }
      // hall floor with a soft edge
      { const m = new T.MeshStandardNodeMaterial({ roughness: .95, transparent: true }); m.colorNode = S.color('#aeb6b8'); m.opacityNode = S.smoothstep(5, 9, S.positionLocal.length()).oneMinus(); const b = mesh(new T.CircleGeometry(9, 64).rotateX(-Math.PI / 2), m, 0, -1, 0); b.userData.ohne = 1; b.receiveShadow = true; }
      const seil = [];
      const farbe = ['#c23a33', '#eceae4', '#2f62a8'], voll = farbe.map(c => stoff({ color: c, roughness: .55 })), hauch = farbe.map(c => new T.MeshStandardMaterial({ color: c, roughness: .6, transparent: true, opacity: .16, depthWrite: false }));
      const M = 48, K = 9;
      for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        mesh(new T.CylinderGeometry(.055, .055, 2.52, 20), stahl, a * 3.24, .26, b * 3.24); mesh(new T.SphereGeometry(.055, 16, 10), stahl, a * 3.24, 1.52, b * 3.24);
        for (const y of HOCH) { const s = mesh(new T.CylinderGeometry(.016, .016, .30, 10).rotateX(Math.PI / 2), stahl, a * 3.12, y, b * 3.12); s.rotation.y = Math.atan2(a, b); const p = mesh(new T.CapsuleGeometry(.062, .16, 6, 16), polster, a * 2.985, y, b * 2.985); p.rotation.y = 0; p.scale.set(1, 1, 1); }
      }
      // a rope: seen from inside it is solid, from outside only a hint, so that it never stands in front of the people
      for (let s = 0; s < 4; s++) for (let r = 0; r < 3; r++) for (const innen of [1, 0]) {
        const w = innen ? 1.25 : Math.PI, geo = new T.BufferGeometry(), p = new Float32Array((M + 1) * K * 3), n = new Float32Array((M + 1) * K * 3), ix = [];
        for (let i = 0; i < M; i++) for (let j = 0; j < K - 1; j++) { const a = i * K + j, b = a + K; ix.push(a, a + 1, b, a + 1, b + 1, b); }
        geo.setAttribute('position', new T.BufferAttribute(p, 3)); geo.setAttribute('normal', new T.BufferAttribute(n, 3)); geo.setIndex(ix); const q = new T.Mesh(geo, innen ? voll[r] : hauch[r]); q.frustumCulled = false; q.rotation.y = s * Math.PI / 2; if (!innen) { q.userData.ohne = 1; q.renderOrder = 1; } g.add(q);
        const o = { s, r, zug: (d.zug || []).filter(z => z.s === s && z.r === r), form(t) {
          const Z = this.zug.map(z => wert(z.k, t));
          for (let i = 0; i <= M; i++) { const u = -H + 2 * H * i / M; let aus = 0, hoch = 0; for (const [, x, a, y] of Z) { const f = Math.max(0, u < x ? (u + H) / (x + H) : (H - u) / (H - x)), e = Math.sqrt((1 - f) ** 2 + .0016) - .04, h = 1 - e; aus += a * h; hoch += y * h; }
            for (let j = 0; j < K; j++) { const c = -w + 2 * w * j / (K - 1), v = (i * K + j) * 3, nz = -Math.cos(c), ny = Math.sin(c); p[v] = u; p[v + 1] = HOCH[r] + hoch + RAD * ny; p[v + 2] = H + aus + RAD * nz; n[v] = 0; n[v + 1] = ny; n[v + 2] = nz; } }
          geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true; } };
        o.form(0); if (o.zug.length) seil.push(o);
      }
      const DE = d.dellen || [];
      const senken = t => { const p = tuch.attributes.position.array; p.set(P0); for (const e of DE) { const y = wert(e.k, t)[1]; if (Math.abs(y) < 1e-4) continue; for (let i = 0; i < p.length; i += 3) { const q = ((p[i] - e.x) ** 2 + (p[i + 2] - e.z) ** 2) / (e.r * e.r); if (q < 1) p[i + 1] += y * (1 - q) ** 2; } } tuch.attributes.position.needsUpdate = true; tuch.computeVertexNormals(); };
      let zuletzt = -1; if (DE.length) senken(0); g.zeit = t => { if (t === zuletzt) return; zuletzt = t; for (const o of seil) o.form(t); if (DE.length) senken(t); };
      return g; },
  };
};
