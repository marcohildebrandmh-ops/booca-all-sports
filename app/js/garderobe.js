// The switch "Kleidung" on the stage: muscles only, or jersey, shorts and boots for everybody on it.
export function garderobe({ merk, bu, Q }) {
  let wahl = 0, modul = null, eigen = 0; const stuecke = new Map(), el = document.createElement('div'); el.id = 'kleid'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Kleidung'); el.innerHTML = '<button data-k="0">Muskeln</button><button data-k="1">Trikot</button>'; bu.append(el);
  const zeig = () => { for (const b of el.children) { b.classList.toggle('an', +b.dataset.k === wahl); b.setAttribute('aria-pressed', +b.dataset.k === wahl); } };
  const FARBEN = [
    { trikot: { oben: '#11707c', unten: '#24447a', seite: '#0d1a38', akzent: '#ff5a43', zahl: '#ff6a52', hose: '#111f42', hoseseite: '#11707c', nummer: '10' }, schuh: { socke: '#0e1a40', bund: '#11707c', schuh: '#ff5a43', akzent: '#5a1746', sohle: '#d9f3f2' } },
    { trikot: { oben: '#ece8de', unten: '#e2ddd1', seite: '#24282c', akzent: '#1fd15a', zahl: '#24282c', hose: '#e2ddd1', hoseseite: '#24282c', nummer: '4' }, schuh: { socke: '#e9e5da', bund: '#24282c', akzentS: '#1fd15a', schuh: '#1fd15a', akzent: '#22272a', sohle: '#dff7e6' } }];
  FARBEN.push({ ...FARBEN[0], trikot: { ...FARBEN[0].trikot, nummer: '7' } }); let team = false, sport = ''; const traegt = new Map();   // the second person as a team mate
  const api = {
    /** what a motion needs: 1 dressed (somebody pulls the jersey), 0 bare (in the water, on the raft), null as the person chose; mit: the second one is a team mate; art: name of the sport, it decides about the shoes */
    passend(w, mit = false, art = '') { team = mit; sport = art; el.hidden = w !== null; const z = w ?? eigen; if (z !== wahl) api.wahl(z); },
    async wahl(w) { if (w) modul ??= await import('./kleidung.js'); wahl = w; zeig(); for (const [v, s] of stuecke) if (traegt.get(s.f) === v) s.k?.an(!!w); },
    zeit(A, ca, B, cb, t) { [[A, ca], [B, cb]].forEach(([f, c], i) => { if (!f || !wahl || !modul) return; if (!c || !f.root.visible) return; const v = i && team ? 2 : i; let s = stuecke.get(v); if (traegt.get(f) !== v) { stuecke.get(traegt.get(f))?.k?.an(false); traegt.set(f, v); s?.k?.an(true); } if (!s) { stuecke.set(v, s = { f }); s.warten = modul.machKleidung(f, { ...FARBEN[v], sport, sparen: !Q.has('still') }).then(k => { s.k = k; k.an(!!wahl && traegt.get(f) === v); }); } if (!s.k) return; s.k.schuhe(sport); if (s.c !== c) { s.c = c; s.k.setze(c, i ? ca : cb); } s.k.zeit(t); }); },
    fertig: () => Promise.all([...stuecke.values()].map(s => s.warten.then(() => s.k.wartet))), stuecke,
  };
  el.onclick = e => { const k = e.target.dataset.k; if (k !== undefined) { eigen = +k; api.wahl(eigen); } }; zeig(); return api;
}
