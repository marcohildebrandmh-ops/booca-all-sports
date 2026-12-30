// Which variant swaps which equipment of the motion it borrows. { variant: { equipment of the clip: own equipment, or a list for several of the same kind } }; 'dazu': something more, hung on a hand. The motion and the muscle values stay those of the borrowed motion.
const alle = (l, t) => Object.fromEntries(l.split(', ').map(n => [n, t]));
const kart = z => ({ f6_kart: z, f6_kartrad: 'v_nichts', f6_curb: 'v_nichts' });
export const TAUSCH = {
  Handyweitwurf: { speer: 'v_handy' }, Eierwerfen: { speer: 'v_ei' }, Weihnachtsbaumweitwurf: { speer: 'v_tanne' }, Keulenwurf: { speer: 'v_wurfkeule' }, ...alle('Ballwurf, Schlagballwurf', { speer: 'v_schlagball' }),
  Haggiswerfen: { n2o_gewicht: 'v_haggis', n2o_latte: 'v_nichts' }, 'Tiro de Barra': { kugel: 'v_barra' }, Schleuderballwurf: { diskus: { art: 'r63_schleuderball', r: .098, l: .28 } },
  Kuhfladenweitwurf: { cor_sack: 'v_fladen', cor_brett: 'v_nichts' }, 'Lawn Darts': { cor_sack: 'v_rasendart', cor_brett: 'v_ringziel' }, Tuho: { cor_sack: 'v_topfpfeil', cor_brett: ['v_topf', 'v_nichts'] }, Tejo: { cor_sack: 'v_tejo', cor_brett: ['v_tejokiste', 'v_nichts'] },
  Steinehüpfen: { ul_scheibe: 'v_stein' }, Tortenschlacht: { dob_ball: 'v_torte' }, Wasserbombenschlacht: { dob_ball: 'v_wasserbombe' }, Schneeballschlacht: { dob_ball: 'v_schneeball' }, Kissenschlacht: { n6_shinai: 'v_kissen' },
  Keulenjonglage: { n2_jonglierball: 'v_jkeule' }, Feuerjonglage: { n2_jonglierball: 'v_jfackel' }, 'Jonglier-Combat': { n2_jonglierball: 'v_jkeule' }, Hutjonglage: { n2_jonglierball: 'v_jhut' }, 'Flair Bartending': { n2_jonglierball: 'v_jflasche' }, 'Cigar-Box-Jonglage': { n2_jonglierball: 'v_jkiste' },
  ...alle('Fahnenschwingen, Color Guard, Winter Guard', { r42_baton: 'v_fahne' }),
  Badewannenrennen: { kajak: 'v_wanne' }, Kürbisregatta: { kajak: 'v_kuerbis' }, Pappbootrennen: { n18_raft: 'v_pappboot' },
  Bettrennen: { ff_schlitten: 'v_bett' }, Bürostuhlrennen: { ff_schlitten: 'v_buerostuhl' }, Einkaufswagenrennen: { ff_schlitten: 'v_einkaufswagen' }, Kinderwagenrennen: { ff_schlitten: 'v_kinderwagen' }, Schubkarrenrennen: { ff_schlitten: 'v_schubkarre' }, Fassrollen: { ff_schlitten: 'v_fass' }, Strohballenrollen: { ff_schlitten: 'v_strohballen' },
  Bierkistenklettern: { kletterwand: 'v_kistenwand' },
  ...alle('Traktorgeschicklichkeit, Tractor Pulling, Rasenmäherrennen', { f6_kart: 'v_traktor', f6_kartrad: 'v_nichts', f6_curb: 'v_nichts' }), Wettpflügen: { f6_kart: { art: 'v_traktor', pflug: true }, f6_kartrad: 'v_nichts', f6_curb: 'v_nichts' },
  ...alle('Autocross, Autoslalom, Drift, Gymkhana', kart({ art: 'v_auto', farbe: '#2f62a8' })), ...alle('Rallye, Rallycross, Folkrace, Bergrennen', kart({ art: 'v_auto', farbe: '#e8c22c', nummer: 1 })), ...alle('Tourenwagen, Stockcar, Langstreckenrennen, Beschleunigungsrennen', kart({ art: 'v_auto', farbe: '#c9402f', nummer: 1 })), ...alle('Demolition Derby', kart({ art: 'v_auto', farbe: '#7a6a55', nummer: 1 })), Oldtimersport: kart({ art: 'v_auto', farbe: '#1f5a3a' }), Solarmobilrennen: kart({ art: 'v_auto', farbe: '#f2f3f3', dach: 1 }), 'Rallye Raid': kart({ art: 'v_auto', farbe: '#e06a1c', r: .37, nummer: 1 }),
  ...alle('Motorbootrennen, Hydroplane-Rennen, Jetsprint', { ...kart('v_motorboot'), dazu: [{ art: 'wasserfeld', r: 6, v: 9 }] }), Strandsegeln: kart('v_segelwagen'), Eissegeln: kart({ art: 'v_segelwagen', kufen: 1 }),
  Cirit: { r63_horseball: 'v_dscherid', r63_reif: 'v_nichts' }, Sapo: { cor_sack: 'v_tejo' }, 'Rollstuhl-Cricket': { schlaeger: 'cr_schlaeger', r10_tennisfeld: 'v_nichts' }, 'Rollstuhl-Softball': { schlaeger: 'baseballschlaeger', r10_tennisfeld: 'v_nichts' },
  Rollstuhlhandball: { basketball: { art: 'handball', r: .093 } }, 'Rollstuhl-Football': { basketball: 'football' }, 'Rollstuhl-Rugby-League': { basketball: 'rugbyball' },
  Pfannkuchenrennen: { dazu: [{ art: 'v_pfanne', an: 'RightHandMiddle1', o: [-.012, -.035, .27] }] }, Kellnerlauf: { dazu: [{ art: 'v_tablett', an: 'RightHandMiddle1', o: [-.09, .035, .02] }] },
};
/** swaps the equipment of a loaded clip */
export function tausche(c, als) {
  const t = TAUSCH[als]; if (!t) return c; const n = {};
  for (const x of c.d) { let z = t[x.art.art]; if (!z) continue; if (Array.isArray(z)) z = z[Math.min(z.length - 1, n[x.art.art] = (n[x.art.art] ?? -1) + 1)]; x.art = { ...x.art, ...(typeof z === 'string' ? { art: z } : z) }; }
  for (const z of t.dazu || []) c.d.push({ art: { ...z, sicht: null }, p: new Float32Array(c.n * 3), q: Float32Array.from({ length: c.n * 4 }, (_, i) => i % 4 === 3 ? 1 : 0) }); return c;
}
