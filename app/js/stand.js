// Three steps, like a traffic light. 3 Verified: studies measured muscles in exactly this motion and in the same phases, and the motion passed the independent check.
// 2 partly backed: studies measured exactly this motion but only as one mean, or single muscles or closely related motions. 1 calculated: estimated or from the body model.
import { MUSKELN } from './figur.js';
// The woman has her own values: his plus what the body model says for her body. "Verified" only holds for her where women were among those measured.
let werteF = null; const wer = { frau: false };
export const alsFrau = async an => { if (an && !werteF) werteF = await fetch('./a/frau/werte.json').then(r => r.json()); wer.frau = an; };
/** phases of a clip with the values of the figure on the stage */
export function phasenFuer(clip, phasen) { const w = wer.frau && werteF?.w[clip]; if (!w) return phasen; return Object.fromEntries(Object.entries(phasen).map(([p, v]) => [p, w[p] ? { ...v, werte: Object.fromEntries(MUSKELN.map(([m], i) => [m, [w[p].charCodeAt(i * 2) - 35, w[p].charCodeAt(i * 2 + 1) - 35]])) } : v])); }
/** places of the studies of a motion that measured women */
export const mitFrauen = x => wer.frau ? werteF?.q[x.key] || [] : null;
const maenner = x => wer.frau && (!mitFrauen(x).length || werteF?.o.includes(x.key)); // o: women took part, but not in a study of the muscles
export const verified = x => !maenner(x) && !x.berechnet && x.gemessen?.length > 0 && !x.reparatur && !x.ungeprueft;
const gemessenM = x => !x.berechnet && x.gemessen?.length > 0 && !x.reparatur && !x.ungeprueft;
export const stufe = x => verified(x) ? 3 : !x.berechnet && !x.reparatur && !x.ungeprueft && (x.mittel || x.teilweise?.length || x.gemessen?.length) ? 2 : 1;
export const STUFEN = { 3: ['ja', 'Verified', 'genau diese Bewegung gemessen'], 2: ['gelb', 'Teilweise belegt', 'Studien zu Teilen oder ähnlichen Bewegungen'], 1: ['offen', 'Berechnet', 'aus Körpermodell und Anatomie'] };
export const zaehle = l => { const z = { 3: 0, 2: 0, 1: 0 }; for (const x of l) z[stufe(x)]++; return z; };
const anzahl = l => new Set((l || []).map(q => q.split(':')[0])).size;
/** what is measured and what is missing, in one sentence */
export function standText(x) {
  const g = anzahl(x.gemessen), t = new Set((x.teilweise || []).map(q => q.split(':')[0]).filter(m => !(x.gemessen || []).some(q => q.startsWith(m + ':')))).size, M = n => n === 1 ? '1 Muskel' : `${n} Muskeln`;
  if (x.reparatur) return 'Berechnet: Bei der Prüfung ist im Ablauf ein Fehler aufgefallen, die Bewegung wird nachgebessert.' + (!x.berechnet && x.gemessen?.length ? ' Muskelstudien dazu liegen schon vor.' : '');
  if (x.ungeprueft) return 'Berechnet: Muskelstudien zu dieser Bewegung liegen vor. Die unabhängige Prüfung des Ablaufs steht noch aus.';
  if (maenner(x) && gemessenM(x)) return `Teilweise belegt: ${M(g)} von 25 sind bei genau dieser Bewegung gemessen, aber nur an Männern oder ohne Angabe des Geschlechts. Für die Frau sind die Werte mit dem Körpermodell umgerechnet.`;
  if (x.dehnung && !verified(x)) return 'Berechnet: Welche Muskeln gedehnt werden, folgt aus der Anatomie. Es fehlt noch eine Studie, die es bei dieser Übung gemessen hat.';
  if (verified(x)) return `Verified: ${M(g)} von 25 ${g === 1 ? 'ist' : 'sind'} in Studien bei dieser Bewegung direkt gemessen, und zwar in genau diesen Phasen` + (t ? `, ${M(t)} teilweise belegt.` : '.') + ' Die übrigen Muskeln sind geschätzt oder berechnet.';
  if (x.mittel) return `Teilweise belegt: Studien haben ${M(t)} bei genau dieser Bewegung gemessen, aber nur als Mittelwert über die ganze Bewegung. Die Aufteilung auf die Phasen und der Rest sind geschätzt.`;
  if (stufe(x) === 2) return `Teilweise belegt: ${M(t)} ${t === 1 ? 'stützt' : 'stützen'} sich auf Studien, die nur einzelne Muskeln, einen Teil dieser Bewegung oder eine ähnliche Bewegung gemessen haben. Der Rest ist geschätzt oder berechnet.`;
  if (!x.berechnet) return 'Berechnet: Für diese Bewegung gibt es noch keine Messung. Die Werte sind geschätzt oder berechnet, Anhaltspunkte stehen unten bei den Quellen.';
  return 'Berechnet: Die Muskelwerte kommen aus einem Körpermodell und der Anatomie. Es fehlt noch eine passende Studie.';
}
/** pill or dot */
export function zeichen(x, kurz) { const [k, n] = STUFEN[stufe(x)], s = document.createElement(kurz ? 'i' : 'button'); s.className = 'stand ' + k; if (kurz) { s.title = n; return s; } s.textContent = n; s.setAttribute('aria-label', standText(x)); return s; }
