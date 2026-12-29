// first page: film, numbers and all sports; the app loads behind it
import { zaehle } from './stand.js';
import { bild, folgen } from './kompendium.js';
const $ = i => document.getElementById(i), s = $('start'), v = $('film');
export const offen = () => !s.hidden;
let jetzt = () => null; // the address names a motion only inside the app, so a copied link opens this page
const zu = () => { s.hidden = true; v.pause(); if (jetzt()) history.replaceState(null, '', '#' + jetzt().key); }, auf = () => { s.hidden = false; history.replaceState(null, '', location.pathname + location.search); s.scrollTop = 0; v.play()?.catch(() => {}); };
fetch('./a/start/szenen.json').then(q => q.json()).then(S => { let alt = -1; const zeig = () => { if (offen()) { let i = S.findIndex(x => v.currentTime < x[0]); if (i < 0) i = S.length - 1; if (i !== alt) { alt = i; const t = document.createElement('span'); t.textContent = ' ' + S[i][2]; $('gerade').replaceChildren(S[i][1], t); } } requestAnimationFrame(zeig); }; zeig(); }).catch(() => {});
if (matchMedia('(prefers-reduced-motion:reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; } else if (offen()) v.play()?.catch(() => { v.controls = true; });
/** numbers and pictures from the data; geh opens a sport */
export function start({ daten, folge, geh, akt, bereich }) {
  jetzt = () => akt()?.fremd ? null : akt(); const oeffne = b => { zu(); if (b !== 'uebungen' || akt()?.fremd) bereich(b); }; for (const b of $('bereiche').children) b.onclick = () => oeffne(b.dataset.b); $('bereiche').classList.add('da');
  const l = daten.filter(x => x.art !== 'floss'), z = { s: new Set(l.map(x => x.sport)).size, b: l.length }, q = zaehle(l); z.v = q[3]; z.t = q[2]; z.o = q[1]; z.m = q[3] + q[2]; for (const e of s.querySelectorAll('[data-n]')) e.textContent = z[e.dataset.n];
  $('wand').replaceChildren(...folge.filter(n => l.some(x => x.sport === n)).map(n => { const b = document.createElement('button'), i = new Image(); i.alt = ''; i.width = 320; i.height = 240; i.loading = 'lazy'; i.src = bild(n); b.append(i, n); b.onclick = () => { zu(); geh(n); }; return b; }));
  const w = folgen(daten), e = $('folgt'), kopf = document.createElement('h2'), zahl = document.createElement('p'); kopf.textContent = 'Coming Soon'; zahl.textContent = `${w.reduce((a, x) => a + x[1].length, 0).toLocaleString('de-DE')} weitere Sportarten und Disziplinen auf der Liste`;
  e.replaceChildren(kopf, zahl, ...w.map(([n, l]) => { const d = document.createElement('details'), k = document.createElement('summary'), i = document.createElement('small'), p = document.createElement('p'); d.name = 'folgt'; i.textContent = l.length; k.append(n, i); p.textContent = l.join(' · '); d.append(k, p); return d; })); return auf;
}
