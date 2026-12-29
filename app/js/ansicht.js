// The switch "Haut | Muskeln | Skelett" on the stage, and beside it, only where a kit is worn, the small toggle "Trikot".
export const MIT_TRIKOT = new Set(['Fußball', 'Handball', 'Volleyball']);
// second person: his own face, buzz cut and beard, blue briefs
const LEUTE = [{}, { mann: 1, haar: ['#17110d', '#3b2d23'], slip: '#24508f', iris: ['#5a3d22', '#2a1a0e'] }];
export function ansicht({ T, sc, merk, bu, Q, kleid, skelettDa = false }) {
  const el = document.createElement('div'), tr = document.createElement('button'), leiste = document.createElement('div'); leiste.id = 'ansicht'; el.className = 'wahl'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Ansicht der Figur'); el.innerHTML = '<button data-v="haut">Haut</button><button data-v="muskeln">Muskeln</button><button data-v="skelett" hidden>Skelett</button>'; tr.id = 'trikot'; tr.textContent = 'Trikot'; const mf = document.createElement('div'); mf.id = 'figur'; mf.className = 'wahl'; mf.setAttribute('role', 'group'); mf.setAttribute('aria-label', 'Mann oder Frau'); mf.innerHTML = '<button data-g="mann">Mann</button><button data-g="frau">Frau</button>'; leiste.append(mf, el, tr); bu.append(leiste);
  const alt = bu.querySelector('#kleid'); if (alt) alt.style.display = 'none'; // the old switch stays as the motor of the toggle, unseen
  let wahl = merk.lies('ansicht') || 'muskeln', modul = null, skM = null; const leute = new Map(), schweiss = +(Q.get('schweiss') || 0);
  if (wahl === 'skelett' && !skelettDa) wahl = 'haut'; el.children[2].hidden = !skelettDa;
  const angezogen = () => !!alt?.querySelector('[data-k="1"]')?.classList.contains('an'), zeig = () => { for (const b of el.children) { const a = b.dataset.v === wahl; b.classList.toggle('an', a); b.setAttribute('aria-pressed', a); } const a = !!angezogen(); tr.classList.toggle('an', a); tr.setAttribute('aria-pressed', a); };
  if (alt) new MutationObserver(() => zeig()).observe(alt, { subtree: true, attributes: true, attributeFilter: ['class'] });   // the kit loads for a moment before it is on
  tr.onclick = () => { alt.querySelector(`[data-k="${angezogen() ? 0 : 1}"]`).click(); zeig(); };
  let kann = false, spaeter = false, frau = false; const trikot = () => { tr.hidden = !kann || frau || wahl === 'skelett'; };
  const api = {
    get wahl() { return wahl; }, /** 'mann' or 'frau'. The kit is cut for the man */ figur(g) { frau = g === 'frau'; trikot(); }, /** a motion that only he can show */ nur(x) { mf.hidden = x; }, leute, /** skeleton of a figure, once it stands on the stage: for taps on bones */ knochen: f => leute.get(f)?.sk,
    /** sport: name of the sport; fest: the motion itself decides about the kit (jersey pull) */
    passend(sport, fest) { kann = MIT_TRIKOT.has(sport) && !fest; trikot(); leiste.hidden = false; zeig(); }, verstecke(x) { leiste.hidden = x; },
    async setze(v, merken = true) { wahl = v; if (v === 'skelett' && kann && angezogen()) { spaeter = true; alt.querySelector('[data-k="0"]').click(); } else if (v !== 'skelett' && spaeter) { spaeter = false; if (kann) alt.querySelector('[data-k="1"]').click(); } trikot();   /* bones wear no kit */ if (merken) merk.setz('ansicht', v); zeig(); if (v !== 'skelett') return; try { skM ??= await import('./skelett.js'); } catch (e) { console.warn('Skelett:', e); el.children[2].hidden = true; if (wahl === 'skelett') return api.setze('muskeln', false); } },
    /** once per picture, after the muscles have got their force */
    zeit(P, t) { P.forEach((f, i) => { if (!f || !skM) return; let s = leute.get(f); if (!s) leute.set(f, s = {}); const an = wahl === 'skelett'; if (an && !s.skP) s.skP = skM.skelett({ figur: f, ton: i ? '#d9e2ee' : '#ffffff' }).then(x => { s.sk = x; }); if (s.skAn !== an && s.sk) { s.skAn = an; s.sk.sichtbar(an); if (!an) s.sk.waehle?.(null); } if (an) (s.sk?.zeit || s.sk?.update)?.call(s.sk, t); });
      if (wahl === 'skelett') { for (const f of P) if (f) { const s = leute.get(f); if (s?.h && s.an) { s.an = false; s.h.an(false); } f.me.visible = !s?.sk; } return; }
      P.forEach((f, i) => { if (!f) return; let s = leute.get(f); if (wahl !== 'haut') { if (s?.h && s.an !== false) { s.an = false; s.h.an(false); } f.me.visible = true; return; } if (!s) leute.set(f, s = {}); if (!s.warten) { s.warten = (f.frau ? import('./haut_frau.js').then(m => m.machHautFrau(f, i)) : (modul ??= import('./haut.js')).then(m => m.machHaut(f, { ...LEUTE[i], schweiss }))).then(h => { if (Q.has('offen')) h.uOffen.value = +Q.get('offen'); s.h = h; s.an = wahl === 'haut'; h.an(s.an); }).catch(e => { console.warn('Haut:', e); }); } if (!s.h) return; if (!s.an) { s.an = true; s.h.an(true); } const an = !f.frau && angezogen(); s.h.uKleid.value = +an; s.h.hose.visible = !an; s.h.zeit(t, Q.has('still') ? 0 : performance.now() / 1000 + i * 1.7); }); },
    fertig: () => Promise.all([...leute.values()].flatMap(s => [s.warten, s.skP])),
  };
  el.onclick = e => { const v = e.target.dataset.v; if (v) api.setze(v); }; zeig(); if (wahl === 'skelett') api.setze(wahl, false); return api;
}
