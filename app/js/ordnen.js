// Order and filter of the sports, the same bar on the first page and in the overview: by kind or A to Z, all or only Olympic ones.
import { olympisch } from './olympia.js';
import { t, umschalter } from './sprache.js';
const FILTER = ['Alle', 'Olympisch', 'Paralympisch', 'Früher olympisch'], ORDNUNG = [['art', 'Nach Art'], ['az', 'A bis Z']];
export const wahl = { ordnung: 'art', filter: 'Alle', art: '' };
const ART = new Map(); let NAMEN = [];
/** kinds of sport for the choice: [[name, [sports]]], called by kompendium.js */
export function setzArten(l) { ART.clear(); NAMEN = l.filter(x => x[1].length).map(x => x[0]); for (const [n, s] of l) for (const x of s) if (!ART.has(x)) ART.set(x, n); }
const flach = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]/g, '');
export const passt = s => (!wahl.art || ART.get(s) === wahl.art) && (wahl.filter === 'Alle' || olympisch(s) === wahl.filter);
/** is anything filtered */
export const eng = () => !!wahl.art || wahl.filter !== 'Alle';
/** first letter, digits together */
export const buchstabe = s => { const c = flach(t(s))[0] || '#'; return c >= 'a' && c <= 'z' ? c.toUpperCase() : '0–9'; };
export const sortiert = (l, name = x => x) => [...l].sort((a, b) => flach(t(name(a))).localeCompare(flach(t(name(b))), 'de', { numeric: true }));
/** the bar; neu() draws the list again */
export function leiste(neu) {
  const d = document.createElement('div'); d.className = 'ordnen';
  const feld = (name, l, ist, setz) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); for (const [k, t] of l) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset.w = k; b.onclick = e => { e.stopPropagation(); setz(k); d.zeig(); neu(); }; g.append(b); } g.zeig = () => { for (const b of g.children) { const an = b.dataset.w === ist(); b.classList.toggle('an', an); b.setAttribute('aria-pressed', an); } }; d.append(g); return g; };
  const a = feld('Sortieren', ORDNUNG, () => wahl.ordnung, k => { wahl.ordnung = k; }), f = feld('Filtern', FILTER.map(x => [x, x]), () => wahl.filter, k => { wahl.filter = k; }); const k = document.createElement('select'); k.setAttribute('aria-label', 'Kategorie'); k.onclick = e => e.stopPropagation(); k.onchange = () => { wahl.art = k.value; d.zeig(); neu(); };
  d.zeig = () => { a.zeig(); f.zeig(); if (k.options.length !== NAMEN.length + 1) k.replaceChildren(...['', ...NAMEN].map(n => { const o = document.createElement('option'); o.value = n; o.textContent = n || 'Alle Kategorien'; return o; })); k.value = wahl.art; k.classList.toggle('an', !!wahl.art); }; d.zeig(); d.append(k, umschalter()); return d;
}
/** row of letters that jump to their part. ziel(letter) -> element */
export function buchstaben(l, ziel) { const d = document.createElement('div'); d.className = 'abc'; for (const c of l) { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = e => { e.stopPropagation(); ziel(c)?.scrollIntoView({ block: 'start' }); }; d.append(b); } return d; }
