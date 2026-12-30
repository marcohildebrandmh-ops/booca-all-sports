// Sports whose typical move is the very same as one the app already has: same body, same equipment, same ground. They open that move and say so; they are never counted as sports of their own.
// Every link was checked by a second examiner on 29.12.2026; ten doubtful ones were taken out.
// [[keys of the moves], names]. A name here must be on the list of folgt.js; as soon as a sport gets its own motions it leaves this list by itself.
const G = [
  // ball
  [['basketball', 'korbleger', 'bk_crossover'], '3x3-Basketball, Streetball, Gehörlosenbasketball'],
  [['volleyball', 'bagger', 'vb_zuspiel'], '9er-Volleyball, Rasenvolleyball, Minivolleyball'],
  [['football', 'af_fang', 'af_tackle'], 'Canadian Football, Arena Football, Six-Man-Football'],
  [['rb_pass', 'rb_sidestep', 'rb_tackle'], 'Rugby League, Rugby Sevens, Rugby Tens'],
  [['rb_pass', 'rb_sidestep'], 'Tag Rugby, Touch Rugby'],
  [['torschuss', 'bg_pass', 'la_dribbeln'], 'Hallenfußball, Kleinfeldfußball, Straßenfußball, Dreiseitiger Fußball, Gehörlosenfußball'],
  [['hb_schlagwurf', 'hb_fangpass'], 'Minihandball, Feldhandball'],
  [['ul_vorhand', 'ul_rueckhand'], 'Goaltimate, Double Disc Court'], [['dsg_drive', 'ul_rueckhand'], 'Disc-Weitwurf'],
  [['tak_innen'], 'Sepak Raga, Chinlone'],
  // bats and rackets
  [['tt_topspin', 'bm_clear', 'sq_vorhand', 'vorhand'], 'Racketlon'], [['tt_topspin', 'tt_konter'], 'Rundlauf'], [['tt_konter', 'tt_schupf'], 'Hardbat-Tischtennis'],
  [['sq_vorhand', 'sq_rueckhand'], 'Squash-Doppel'], [['vorhand', 'rueckhand'], 'Kleinfeldtennis'],
  [['cr_drive', 'cr_wurf', 'cr_fangen'], 'Twenty20-Cricket'], [['cr_drive'], 'Hallencricket'],
  [['golf', 'go_chip', 'putt'], 'Speedgolf'], [['go_pitch', 'putt'], 'Pitch and Putt'], [['golf'], 'Crossgolf'],
  [['fh_push', 'fh_stoppen'], 'Hallenhockey'], [['lx_schuss', 'lx_fangen', 'lx_cradling'], 'Boxlacrosse, Lacrosse Sixes'], [['ho_dribbling'], 'Pondhockey, Shinny'], [['hur_schlag', 'hur_solo', 'hur_heben'], 'Camogie'],
  // martial arts
  [['ka_kata', 'fauststoss', 'maegeri'], 'Shotokan'], [['fauststoss', 'maegeri'], 'Wado-Ryu, Shito-Ryu, Goju-Ryu, Shorin-Ryu, Shukokai, Chito-Ryu'], [['mawashi'], 'Kyokushin, Vollkontaktkarate'],
  [['tk_block', 'tk_apchagi'], 'Poomsae'], [['ju_juji', 'ju_kesa'], 'Kosen Judo'], [['ju_ogoshi', 'ju_kesa'], 'Para-Judo'],
  [['ai_shiho', 'ai_tenkan', 'ai_shikko'], 'Yoshinkan-Aikido, Iwama-Aikido, Ki-Aikido'], [['ai_shiho'], 'Shodokan-Aikido'],
  [['sa_wurf', 'sa_kniehebel'], 'Combat Sambo'], [['ri_beinangriff', 'bj_rnc', 'bj_triangel'], 'Grappling, Luta Livre'], [['ri_einbein', 'ri_beinangriff', 'ri_sprawl'], 'Folkstyle-Ringen'], [['ri_armzug', 'ri_durchdreher'], 'Ringen griechisch-römisch'],
  [['mm_doubleleg', 'mm_boden'], 'Vale Tudo'], [['kb_seitkick', 'kb_highkick'], 'Leichtkontakt-Kickboxen'], [['mt_rundtritt', 'mu_teep', 'mt_ellbogen'], 'Kun Khmer, Tomoi, Muay Lao'],
  [['ca_queda', 'ca_ginga'], 'Capoeira Angola'], [['ca_ginga', 'ca_armada', 'ca_kompass'], 'Capoeira Regional'],
  [['fe_ausfall', 'fe_riposte', 'fe_fleche'], 'Florettfechten, Degenfechten'], [['kd_men', 'kd_kote', 'kd_suburi'], 'Kumdo'],
  [['tc_maehne', 'tc_wolken'], 'Yang-Tai-Chi'], [['kf_form', 'kf_stellungen'], 'Shaolin Kung Fu'], [['kf_wirbel', 'kf_schmetterling', 'kf_stock'], 'Wushu'], [['kf_tantui'], 'Tantui'], [['kf_form', 'kf_wirbel'], 'Changquan'],
  // strength and yoga
  [['ca_muscleup', 'ca_frontlever', 'ca_lsitz'], 'Street Workout'], [['by_doppelbizeps', 'by_brustseite'], 'Natural Bodybuilding, Classic Physique'], [['ru_schlag'], 'Indoor-Rudern'],
  [['yo_sonnengruss', 'yo_krieger', 'yo_dreieck'], 'Hatha-Yoga, Ashtanga-Yoga, Vinyasa-Yoga, Power-Yoga'], [['yo_dreieck', 'yo_krieger'], 'Iyengar-Yoga'], [['yo_dreieck', 'yo_baum'], 'Hot Yoga'], [['yo_kobra', 'yo_vorbeuge'], 'Sivananda-Yoga'], [['yo_baum', 'yo_kobra'], 'Kinderyoga'],
  // running, jumping, throwing
  [['lf_dauer', 'lf_marathon'], '5-km-Lauf, 10-km-Lauf, Halbmarathon, Straßenlauf, Volkslauf, Stundenlauf, Langstreckenlauf, Ekiden'],
  [['lf_dauer'], '100-km-Lauf, 12-Stunden-Lauf, 24-Stunden-Lauf, 6-Tage-Lauf, Ultramarathon, Backyard Ultra, Etappenlauf'], [['lf_berg'], 'Berglauf, Bergmarathon, Ultraberglauf'], [['lf_dauer', 'lf_berg'], 'Crosslauf'],
  [['start', 'la_weit', 'la_kugel', 'la_hoch', 'la_huerde', 'la_diskus', 'la_stab', 'la_speer'], 'Zehnkampf'], [['la_hoch', 'la_kugel', 'la_weit', 'la_speer'], 'Siebenkampf'], [['start', 'la_weit', 'la_kugel', 'la_hoch', 'la_huerde', 'la_stab'], 'Hallensiebenkampf'], [['la_hoch', 'la_kugel', 'la_weit'], 'Hallenfünfkampf'], [['la_hammer', 'la_kugel', 'la_diskus', 'la_speer'], 'Wurf-Fünfkampf'],
  [['la_staffel'], 'Schwedenstaffel'], [['lf_marathon', 'rad_aero', 'tn_abstieg'], 'Duathlon'], [['tn_ausstieg', 'lf_marathon'], 'Aquathlon'], [['tn_ausstieg', 'rad_aero'], 'Aquabike'], [['tn_ausstieg', 'rad_aero', 'lf_marathon'], 'Langdistanz-Triathlon, Ultratriathlon'],
  [['hg_stamm'], 'Baumstammwerfen'], [['hg_gewicht'], 'Gewichthochwurf'], [['pk_wandlauf', 'pk_kong', 'pk_praezision'], 'Freerunning'],
  [['fe_ausfall', 'schwimmen', 'sz_pistole', 'lf_marathon'], 'Moderner Fünfkampf'], [['lf_marathon', 'sz_pistole'], 'Laser Run'], [['lf_marathon', 'schwimmen'], 'Biathle'], [['sz_pistole', 'schwimmen', 'lf_marathon'], 'Triathle'],
  [['tr_doppelsalto', 'tr_hocke'], 'Synchron-Trampolin'], [['sl_gehen'], 'Longline'], [['tu_rad', 'tu_handstand'], 'Kinderturnen'],
  // water
  [['schmetterling', 'ruecken', 'brust', 'schwimmen'], 'Lagenschwimmen'], [['sw_start', 'schwimmen'], 'Staffelschwimmen'], [['schwimmen'], 'Langstreckenschwimmen'],
  [['ka_kajak', 'ka_canadier'], 'Kanumarathon'], [['ka_bogen', 'ka_jschlag'], 'Kanuwandern'], [['kn_boof', 'ka_rolle', 'kn_spurt'], 'Wildwasserkajak'],
  [['se_ausreiten', 'se_rollwende', 'se_halse'], 'Jollensegeln, Team Race'], [['ru_skull', 'ru_riemen'], 'Wanderrudern'],
  // ice and snow
  [['ski_abfahrt', 'ski_start'], 'Abfahrtslauf'], [['ski_schwung', 'ski_abfahrt'], 'Super-G'], [['ski_abfahrt', 'ski_slalom'], 'Alpine Kombination'], [['ski_slalom'], 'Ski-Parallelslalom'],
  [['sj_absprung', 'sj_landung', 'll_skating'], 'Nordische Kombination'], [['sj_absprung', 'sj_landung'], 'Teamspringen, Skifliegen'], [['ll_diagonal', 'll_skating'], 'Skiathlon, Langlauf-Staffel'], [['ll_doppelstock', 'll_diagonal'], 'Skisprint, Skimarathon'], [['bi_liegend', 'bi_stehend', 'bi_skating'], 'Biathlon-Staffel'],
  [['es_gleiten', 'es_kurve'], 'Team-Verfolgung, Massenstart-Eisschnelllauf, Marathon-Eisschnelllauf'], [['es_start'], 'Kortebaan'], [['cu_abgabe', 'cu_wischen'], 'Mixed-Curling'],
  [['sb_360', 'sb_box', 'fs_rail'], 'Slopestyle'], [['fs_720', 'sb_360'], 'Big Air'], [['fs_buckel'], 'Dual Moguls'], [['bs_steigen', 'bs_kehre'], 'Vertical Race, Skitour'], [['est_weit'], 'Eisstock-Weitschuss'], [['rl_start', 'rl_fahrt'], 'Rodel-Teamstaffel'],
  // wheels, horses, engines
  [['rad_sitzen', 'rad_wiegetritt', 'rad_sprint'], 'Straßenradsport, Etappenrennen'], [['rad_sprint', 'rad_kurve'], 'Kriterium'], [['rad_aero'], 'Zeitfahren, Mannschaftszeitfahren'], [['rad_wiegetritt'], 'Bergzeitfahren'], [['rad_sitzen', 'rad_wiegetritt'], 'Gran Fondo, Ultracycling, Randonneuring'],
  [['bx_start', 'bx_double', 'bx_manual'], 'BMX-Race'], [['bx_bunnyhop'], 'BMX-Street'], [['mb_grund', 'mb_drop', 'mb_pumpen'], 'Cross-Country'],
  [['sk_ollie', 'sk_kickflip', 'sk_5050'], 'Street-Skateboard'], [['sk_dropin', 'sk_kickturn'], 'Park-Skateboard'], [['in_gleiten', 'in_kurve'], 'Inline-Speedskating, Inline-Marathon'], [['in_slalom', 'in_rueckwaerts'], 'Freestyle-Slalom'], [['in_grind', 'in_sprung'], 'Aggressive Inline'],
  [['mo_formel', 'mo_boxenstopp'], 'Formelsport'], [['mo_motorrad'], 'Motorradrennen, Superbike'], [['re_schritt', 're_trab'], 'Wanderreiten'], [['re_trab', 're_galopp'], 'Distanzreiten'], [['re_aussitzen', 're_schritt'], 'Dressurreiten'],
  // aiming
  [['bl_anstoss', 'bl_stoss'], '9-Ball'], [['bl_stoss', 'bl_anstoss'], 'Poolbillard, Speed Pool'], [['bl_stoss'], '8-Ball, 10-Ball, 14 und 1 endlos, One Pocket'], [['da_wurf', 'da_rhythmus'], 'E-Dart'], [['bo_schuss', 'bo_einnocken'], 'Hallenbogenschießen'], [['sz_gewehr'], 'Luftgewehr'], [['keg_anlauf', 'keg_ausfall'], 'Asphaltkegeln, Bohlekegeln, Scherekegeln'],
  [['rr_voll', 'rr_start'], 'Para-Leichtathletik'], [['hk_fahren', 'hk_sprint'], 'Para-Radsport']];
import { VERWANDT_NEU } from './verwandt_runden.js';
export const VERWANDT = new Map([...G, ...VERWANDT_NEU].flatMap(([k, n]) => n.split(', ').map(x => [x, k])));
import { AEHNLICH } from './aehnlich.js';
import { ZIEL } from './zuordnung.js';
const WORT = new Map();
/** 'gleiche' or 'ähnliche' */
export const wort = n => WORT.get(n) || 'gleiche';
/** once, with the data: takes in the similar ones, drops keys and names that do not fit the data */
export function fuelle(daten) { const K = new Set(daten.map(x => x.key)), S = new Set(daten.map(x => x.sport)); for (const [k, l] of AEHNLICH) for (const n of l.split(', ')) if (!VERWANDT.has(n)) { VERWANDT.set(n, k); WORT.set(n, 'ähnliche'); } for (const [k, l] of ZIEL) if (K.has(k[0])) for (const n of l.split(', ')) if (VERWANDT.has(n)) VERWANDT.set(n, k); for (const [n, k] of [...VERWANDT]) { const g = k.filter(x => K.has(x)); if (!g.length || S.has(n)) VERWANDT.delete(n); else VERWANDT.set(n, g); } }
