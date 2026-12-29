// "Winkel": arcs at the joints with their degrees, straight from the bones of the figure on the stage. The number is the angle inside the joint, so it fits the arc: stretched is 180.
const NS = 'http://www.w3.org/2000/svg', GEL = [['Knie', 'Leg', 'UpLeg', 'Foot', .125], ['Hüfte', 'UpLeg', 'Arm', 'Leg', .15], ['Ellbogen', 'ForeArm', 'Arm', 'Hand', .095], ['Schulter', 'Arm', 'UpLeg', 'ForeArm', .12], ['Fuß', 'Foot', 'Leg', 'ToeBase', .085]];
export function machWinkel({ T, bu, cam, merk, naechstes }) {
  const V = () => new T.Vector3(), svg = document.createElementNS(NS, 'svg'), box = document.createElement('div'), kn = document.createElement('button'); svg.id = 'bogen'; svg.setAttribute('aria-hidden', 'true'); box.id = 'grad'; kn.id = 'winkel'; kn.type = 'button'; kn.textContent = 'Winkel'; kn.title = 'Gelenkwinkel zeigen. Gestreckt sind 180 Grad'; bu.append(svg, box); bu.querySelector('#ansicht').append(kn);
  let W = null, jetztKey = null, pille = null, an = merk.lies('winkel') === '1'; const zeig = () => { kn.classList.toggle('an', an); kn.setAttribute('aria-pressed', an); if (pille) { const x = W?.[jetztKey]; pille.hidden = !an || !x; if (x) { pille.textContent = innerWidth < 560 ? `Winkel ${drin(x)}/${x.w.length}` : `Winkel: ${drin(x)} von ${x.w.length} im Studienbereich`; pille.classList.toggle('passt', !!x.p); } } }; kn.onclick = () => { an = !an; merk.setz('winkel', an ? '1' : '0'); zeig(); naechstes(); }; zeig();
  const L = ['Left', 'Right'].flatMap(s => GEL.map(([name, c, a, b, r], i) => { const g = document.createElementNS(NS, 'g'), f = document.createElementNS(NS, 'path'), l = document.createElementNS(NS, 'path'), p = document.createElement('span'), r0 = document.createElementNS(NS, 'path'), v = document.createElementNS(NS, 'line'), k = document.createElementNS(NS, 'circle'); r0.setAttribute('class', 'hof'); k.setAttribute('r', 3.2); f.setAttribute('class', 'feld'); l.setAttribute('class', 'rand'); g.append(f, r0, l); svg.append(g, v, k); p.innerHTML = `<small>${name}<i> ${s === 'Left' ? 'links' : 'rechts'}</i></small><b></b>`; box.append(p); return { i, name, s, c: s + c, a: s + a, b: s + b, r, g, f, l, r0, v, k, p, z: p.lastChild, C: V(), A: V(), B: V(), ax: V(), alt: null, x: 0, y: 0, neu: 1, wann: 0 }; }));
  // angles compared with studies (tools/winkel_daten.py)
  fetch('./a/winkel.json').then(x => x.json()).then(x => { W = x; zeig(); }).catch(() => {});
  function drin(x) { return x.w.filter(y => y[5] === 0).length; }
  const q = V(), h = V(), o = V(); let sichtbar = false;
  const weg = () => { if (sichtbar || sichtbar === null) { svg.style.display = box.style.display = 'none'; sichtbar = false; for (const x of L) x.neu = 1; } };
  weg(); svg.style.display = box.style.display = 'none';
  return {
    get an() { return an; }, setze(x) { an = !!x; zeig(); }, /** the raft has no such joints */ gibt(x) { kn.hidden = !x; },
    /** beside the title, while the angles are shown: how many lie in the range of the studies */
    marke(x, geh) { jetztKey = x.key; pille = document.createElement('button'); pille.className = 'wstand'; pille.onclick = geh; document.getElementById('titel').append(pille); zeig(); },
    /** the comparison under "Quellen" */
    studien(x, e) {
      const s = W?.[x.key], mann = 'Der Knopf „Winkel“ zeigt den Winkel innen am Gelenk dieser Figur, gestreckt sind 180 Grad. Bei Hüfte, Rumpf und Fuß in der Tabelle steht die Beugung, minus heißt Streckung. Das ist die Haltung der Animation, kein Messwert eines Menschen. Die Ampel oben gilt nur für die Muskelwerte.'; e('p', mann);
      if (!s) return void e('p', 'Die Winkel dieser Bewegung sind nicht mit einer Studie verglichen. Für viele Bewegungen gibt es keine passende.');
      e('p', `${drin(s)} von ${s.w.length} verglichenen Winkeln liegen in dem Bereich, den Studien bei Menschen gemessen haben. Der Bereich ist oft breit, das ist also kein Beweis für Genauigkeit.` + (s.r ? ' Die Bewegung wurde nach diesen Studien nachgestellt.' : ''));
      const t = e('table', ''); t.className = 'wtab'; const k = e('tr', '', t); for (const n of ['Gelenk und Moment', 'Figur', 'Studien']) e('th', n, k);
      for (const [g, m, wir, von, bis, u] of s.w) { const z = e('tr', '', t), a = e('td', g, z); e('small', m, a); const f = e('td', wir + '°', z); f.className = ['drin', 'nah', 'daneben'][u]; f.title = ['im Bereich', 'knapp daneben', 'daneben'][u]; e('td', `${von} bis ${bis}°`, z); }
      const l = e('ol', ''); for (const [n, url] of s.q) { const i = e('li', '', l), a = e('a', n, i); if (/^https?:/.test(url)) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } }
    },
    /** once per picture, when the camera stands */
    zeit(fig, zu, jetzt) {
      if (!an || zu || !fig || kn.hidden) return weg(); if (!sichtbar) { svg.style.display = box.style.display = ''; sichtbar = true; } const W = bu.clientWidth, H = bu.clientHeight, klein = W < 700, P = [], bild = v => { o.copy(v).project(cam); return [(o.x + 1) / 2 * W, (1 - o.y) / 2 * H, o.z]; };
      for (const x of L) { fig.knochen(x.c, x.C); fig.knochen(x.a, x.A); fig.knochen(x.b, x.B); x.A.sub(x.C).normalize(); x.B.sub(x.C).normalize(); x.w = x.A.angleTo(x.B); h.crossVectors(x.A, x.B); if (h.length() > .08 || !x.ax.lengthSq()) x.ax.copy(h).normalize(); x.weit = cam.position.distanceTo(x.C); }
      for (let i = 0; i < 5; i++) { const l = L[i], r = L[i + 5]; l.fern = l.weit - r.weit > .1; r.fern = r.weit - l.weit > .1; }
      for (const x of L) {
        const da = !(klein && x.i > 2), n = 26, pt = []; x.g.style.display = da ? '' : 'none'; if (!da) { x.p.style.display = x.v.style.display = x.k.style.display = 'none'; continue; }
        for (let i = 0; i <= n; i++) pt.push(bild(q.copy(x.A).applyAxisAngle(x.ax, x.w * i / n).multiplyScalar(x.r).add(x.C))); const c = bild(x.C), z = v => v[0].toFixed(1) + ' ' + v[1].toFixed(1), e1 = bild(q.copy(x.A).multiplyScalar(x.r * 1.55).add(x.C)), e2 = bild(q.copy(x.B).multiplyScalar(x.r * 1.55).add(x.C)); if (c[2] > 1) { x.g.style.display = x.p.style.display = x.v.style.display = x.k.style.display = 'none'; continue; }
        const bogen = 'M' + pt.map(z).join('L'); x.f.setAttribute('d', bogen + 'L' + z(c) + 'Z'); for (const l of [x.r0, x.l]) l.setAttribute('d', bogen + 'M' + z(e1) + 'L' + z(c) + 'L' + z(e2)); x.g.setAttribute('class', x.fern ? 'fern' : '');
        const m = pt[n >> 1]; x.X = m[0]; x.Y = m[1]; const schild = !(x.fern && x.i > 2); x.p.style.display = x.v.style.display = x.k.style.display = schild ? '' : 'none'; if (schild) P.push(x); x.p.classList.toggle('fern', x.fern);
        const g = Math.round(x.w * 57.29578); if (x.alt === null || x.neu || Math.abs(jetzt - x.wann) > 90 && g !== x.alt) { x.alt = g; x.wann = jetzt; x.z.textContent = g + '°'; }
      }
      // names and degrees stand left and right of the figure, like the names of the muscles, a line leads to the arc
      fig.knochen('Hips', q); const mi = bild(q)[0], S = [[], []], hoch = klein ? 42 : 48, unten = H - (W >= 760 ? 72 : W > 560 ? 126 : 178) - hoch, kopf = bu.querySelector('header'), oben = kopf.offsetTop + kopf.offsetHeight + 8, platz = Math.max(0, Math.floor((unten - oben) / hoch) + 1), e = globalThis.winkelWeich ?? (jetzt > 1e8 ? 1 : .18);
      for (const x of P) { if (x.neu) x.seite = x.X < mi ? 0 : 1; if (!x.seite && x.X > mi + 34) x.seite = 1; if (x.seite && x.X < mi - 34) x.seite = 0; S[x.seite].push(x); } for (const s of [0, 1]) while (S[s].length > S[1 - s].length + 2 || S[s].length > platz && S[1 - s].length < platz) { S[s].sort((u, v) => Math.abs(u.X - mi) - Math.abs(v.X - mi)); const x = S[s].shift(); x.seite = 1 - s; S[1 - s].push(x); }
      for (const l of S) if (l.length > platz) { l.sort((u, v) => u.fern - v.fern || u.i - v.i); for (const x of l.splice(platz)) { x.p.style.display = x.v.style.display = x.k.style.display = 'none'; x.neu = 1; } }   // only as many names as there is room
      S.forEach((l, s) => { if (!l.length) return; l.sort((u, v) => u.Y - v.Y); let y = oben; for (const x of l) { x.zy = Math.max(y, x.Y - 20); y = x.zy + hoch; } let u = unten; for (let i = l.length - 1; i >= 0; i--) { l[i].zy = Math.min(l[i].zy, u); u = l[i].zy - hoch; }
        const rand = l.reduce((r, x) => s ? Math.max(r, x.X) : Math.min(r, x.X), mi), sp = Math.max(klein ? 74 : 150, H * .2); for (const x of l) { const w = x.breit ||= x.p.offsetWidth, zx = s ? Math.min(W - w - 10, Math.max(mi + sp, rand + 34)) : Math.max(10, Math.min(mi - sp, rand - 34) - w); x.x = x.neu ? zx : x.x + (zx - x.x) * e; x.y = x.neu ? x.zy : x.y + (x.zy - x.y) * e; x.neu = 0; x.p.style.transform = `translate(${x.x.toFixed(1)}px,${x.y.toFixed(1)}px)`; const set = (o, q) => { for (const n in q) o.setAttribute(n, q[n].toFixed(1)); }; set(x.v, { x1: s ? x.x : x.x + w, y1: x.y + 18, x2: x.X, y2: x.Y }); set(x.k, { cx: x.X, cy: x.Y }); } });
    },
  };
}
