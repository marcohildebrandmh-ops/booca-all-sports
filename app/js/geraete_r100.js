// Equipment of round 100 of the new sports: Streetdance. Metres. Every name starts with r100_
export default (T, stoff, d) => {
  const box = (g, b, h, l, x, y, z, m) => { const q = new T.Mesh(new T.BoxGeometry(b, h, l), m); q.position.set(x, y, z); g.add(q); return q; };
  const matt = (c, r = .9) => stoff({ color: c, roughness: r });
  const grund = g => { g.traverse(q => { if (q.isMesh) { q.userData.ohne = 1; q.receiveShadow = true; q.castShadow = false; } }); return g; };
  const Y = -.0075;   // slab 12 mm thick, its top just under the soles
  const platte = (g, b, l, c, x = 0, z = 0, dy = 0, r = .85) => box(g, b, .012, l, x, Y + dy, z, matt(c, r));
  const strich = (g, b, l, c, x, z) => box(g, b, .002, l, x, -.0004, z, matt(c));
  const SORTE = {
    // roll of linoleum with taped edges, as laid out on the pavement
    linoleum: g => { platte(g, 3.0, 2.8, '#b9b3a4'); for (const s of [-1, 1]) { strich(g, 3.0, .05, '#3b4147', 0, s * 1.375); strich(g, .05, 2.8, '#3b4147', s * 1.475, 0); } },
    // black and white squares
    schach: g => { platte(g, 3.2, 3.2, '#f0eee8'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) strich(g, .4, .4, '#33383d', -1.4 + i * .4, -1.4 + j * .4); },
    // coloured squares of a disco floor
    disco: g => { platte(g, 3.2, 3.2, '#2c3036'); const c = ['#d98aa0', '#e8c06a', '#7fb6c9', '#a59ac9', '#e3a077']; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) strich(g, .59, .59, c[(i * 2 + j) % 5], -1.24 + i * .62, -1.24 + j * .62); },
    // runway of a ball
    laufsteg: g => { platte(g, 1.8, 5.2, '#eceae4'); for (const s of [-1, 1]) strich(g, .06, 5.2, '#b58a3c', s * .84, 0); },
    // boards of a club floor
    dielen: g => { platte(g, 3.2, 3.0, '#6f5139'); const c = ['#bfa07c', '#c8ab88', '#b69572']; for (let i = 0; i < 16; i++) strich(g, .192, 2.98, c[(i * 7) % 3], -1.5 + i * .2, 0); },
    // concrete with a chalk circle, the ring of a session
    beton: g => { platte(g, 3.4, 3.2, '#a9aba8', 0, 0, 0, .97); const q = new T.Mesh(new T.RingGeometry(1.36, 1.40, 72), matt('#f4f4ef')); q.rotation.x = -Math.PI / 2; q.position.y = -.0006; g.add(q); },
    // smooth dark club floor with a light edge
    club: g => { platte(g, 3.2, 2.8, '#454b55', 0, 0, 0, .5); for (const s of [-1, 1]) { strich(g, 3.2, .04, '#58c3b4', 0, s * 1.38); strich(g, .04, 2.8, '#58c3b4', s * 1.58, 0); } },
    // stage of an event
    buehne: g => { platte(g, 3.2, 2.8, '#50545b'); for (let i = 0; i < 4; i++) strich(g, .012, 2.8, '#33363b', -1.2 + i * .8, 0); for (const s of [-1, 1]) strich(g, 3.2, .07, '#e2b53a', 0, s * 1.365); },
    // road in front of the sound system
    strasse: g => { platte(g, 3.4, 3.0, '#6b6e70', 0, 0, 0, .97); for (let i = 0; i < 3; i++) strich(g, .7, .08, '#ece9df', -1.15 + i * 1.15, 1.30); },
  };
  return {
    r100_boden: k => { const g = new T.Group(); SORTE[k.sorte](g); return grund(g); },
    // wall mirror of a dance studio with its barre; stands behind the dancer
    r100_spiegel: () => { const g = new T.Group(), r = matt('#8a6a48', .7); box(g, 2.6, 1.9, .02, 0, 1.05, 0, stoff({ color: '#dce8ed', roughness: .35 })); for (const s of [-1, 1]) { box(g, .05, 2.0, .05, s * 1.32, 1.05, 0, r); box(g, 2.69, .05, .05, 0, 1.05 + s * .97, 0, r); } box(g, .012, 1.9, .024, 0, 1.05, .001, matt('#a9bac2')); for (const [x, w] of [[-.85, .10], [-.66, .04], [.45, .10], [.64, .04]]) { const q = box(g, w, 1.5, .002, x, 1.05, .0105, matt('#f1f7f9', .3)); q.rotation.z = -.42; } return g; },
    // mirror ball on its string, 40 cm
    r100_kugel: () => { const g = new T.Group(), m = stoff({ color: '#dfe5ea', roughness: .15, metalness: .8 }); m.flatShading = true; g.add(new T.Mesh(new T.SphereGeometry(.20, 22, 14), m)); box(g, .006, .4, .006, 0, .40, 0, matt('#444')); return g; },
    // stack of loudspeakers of a sound system
    r100_boxen: () => { const g = new T.Group(), h = matt('#3a4a3f'), n = matt('#1e2224', .7), s = matt('#8d969b', .5); for (const [b, y, r] of [[.75, .38, .28], [.75, 1.10, .24]]) { box(g, b, .70, .55, 0, y, 0, h); for (const [q, m, z] of [[r, s, .276], [r - .025, n, .279], [r * .3, s, .283]]) { const c = new T.Mesh(new T.CircleGeometry(q, 40), m); c.position.set(0, y, z); g.add(c); } } box(g, .75, .32, .50, 0, 1.63, 0, h); for (const x of [-.18, .18]) { const c = new T.Mesh(new T.CircleGeometry(.09, 28), n); c.position.set(x, 1.63, .252); g.add(c); } return g; },
  };
};
