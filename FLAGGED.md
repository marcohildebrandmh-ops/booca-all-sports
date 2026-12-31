# Flagged motions

Plain math looked at all 1,928 motions: sliding feet, joints that snap, bent wrists, wrung forearms, elbows, knees, hips and feet beyond what people can do, squeezed skin, bodies inside each other. **869 motions in 233 sports have at least one place worth a look.** 1,059 have none.

**A flag is a question, not a verdict.** Some of these are right: a foot may slide in a dance, a palm that carries weight bends far back, somebody hanging on a rope or a parachute does not fall like a free body. That is where somebody has to know the sport, and that is where you come in. Only a wrung forearm is always a fault, and there is none left.

## Take one

1. Pick a motion below, best from a sport you know, and say so in an issue so that nobody does it twice.
2. Look at it: `python3 tools/check.py closeup out.png man "KEY|second|-40|6|3|Hips"`, or open the app.
3. If it is a fault, refine it with [AllSports MCP](studio/README.md) and send your `proposal` as a pull request. If it is right as it is, tell us in the issue, that helps just as much.

The list was made by `tools/check/scan.py` and `tools/check/list.py`. Equipment that touches the body is not in it, the check for that is too strict.

## The worst first

- [ ] **Rowing, Double Sculls** (`ru_zweier`): right wrist bent 42 degrees sideways at 1.50 s, over the limit for 52 % of the time
- [ ] **Weightlifting, Power Clean** (`gw_standumsetzen`): left wrist bent 63 degrees sideways at 2.23 s, over the limit for 58 % of the time
- [ ] **Bobsleigh, Cornering** (`bob_fahrt`): left wrist bent 74 degrees sideways at 1.45 s, over the limit for 100 % of the time
- [ ] **Weightlifting, Front Squat** (`gw_frontknie`): left wrist bent 60 degrees sideways at 2.80 s, over the limit for 100 % of the time
- [ ] **Weightlifting, Power Jerk** (`gw_ausstossen`): left wrist bent 61 degrees sideways at 0.92 s, over the limit for 52 % of the time
- [ ] **Bobsleigh, Two-Man Start** (`bob_start`): right wrist bent 73 degrees sideways at 4.98 s, over the limit for 23 % of the time
- [ ] **Olympic Wrestling, Arm Drag** (`ri_armzug`): left elbow changes 44 degrees in one frame (51 to 6) at 0.85 s
- [ ] **Sailing, Roll Tack** (`se_rollwende`): right wrist bent 73 degrees sideways at 1.18 s, over the limit for 52 % of the time
- [ ] **Sailing, Jibe** (`se_halse`): left wrist bent 66 degrees sideways at 2.35 s, over the limit for 80 % of the time
- [ ] **Sambo, Hip Throw with Over-Back Grip** (`sa_wurf`): right wrist bent 69 degrees sideways at 0.15 s, over the limit for 17 % of the time
- [ ] **Breaking, Six-Step** (`br_footwork`): left wrist bent 81 degrees up/down at 1.57 s, over the limit for 59 % of the time
- [ ] **Breaking, Baby Freeze** (`br_babyfreeze`): left wrist bent 97 degrees up/down at 2.02 s, over the limit for 69 % of the time
- [ ] **Wheelchair Rugby, Side Hit** (`wr_treffer`): left wrist bent 80 degrees sideways at 0.13 s, over the limit for 93 % of the time
- [ ] **Judo, Osoto-gari** (`osoto`): right wrist bent 61 degrees sideways at 0.80 s, over the limit for 23 % of the time
- [ ] **Judo, Tai-otoshi** (`ju_taiotoshi`): left wrist bent 60 degrees sideways at 0.00 s, over the limit for 40 % of the time
- [ ] **Ju-Jitsu, Straight Armbar Takedown** (`jj_armhebel`): right wrist bent 65 degrees sideways at 0.58 s, over the limit for 25 % of the time
- [ ] **Ice Hockey, Body Check** (`ho_check`): left wrist bent 74 degrees sideways at 1.15 s, over the limit for 100 % of the time
- [ ] **Skeleton, Cornering** (`skel_fahrt`): left wrist bent 76 degrees sideways at 0.72 s, over the limit for 100 % of the time
- [ ] **Track and Field, Pole Vault** (`la_stab`): right wrist bent 56 degrees sideways at 1.13 s, over the limit for 27 % of the time
- [ ] **Rowing, Sweep Stroke** (`ru_riemen`): right wrist bent 84 degrees sideways at 0.98 s, over the limit for 48 % of the time
- [ ] **Lacrosse, Face-Off** (`lx_faceoff`): left wrist bent 50 degrees sideways at 1.30 s, over the limit for 31 % of the time
- [ ] **Judo, O-goshi** (`ju_ogoshi`): right wrist bent 70 degrees sideways at 0.27 s, over the limit for 13 % of the time
- [ ] **Football (Soccer), Low Dive and Roll** (`ft_abrollen`): left wrist bent 68 degrees sideways at 1.68 s, over the limit for 41 % of the time
- [ ] **Pole Dance, Invert** (`po_invert`): left wrist bent 71 degrees sideways at 0.48 s, over the limit for 29 % of the time
- [ ] **Olympic Wrestling, Gut Wrench** (`ri_durchdreher`): forearm in trunk or leg right 7.4 cm at 1.67 s

## By sport

### Acro Yoga

- [ ] **Back Bird** (`r44ay_rueckvogel`): left wrist bent 86 degrees up/down at 1.82 s, over the limit for 17 % of the time; right wrist bent 86 degrees up/down at 1.80 s, over the limit for 17 % of the time; left elbow sideways -32 degrees at 2.43 s, beyond the limit for 19 % of the time; right elbow sideways -36 degrees at 2.95 s, beyond the limit for 18 % of the time

### Aerial silks

- [ ] **Silk climb** (`r4vt_klettern`): in the air from 0.00 to 5.02 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Split upside down** (`r4vt_spagat`): in the air from 0.00 to 6.02 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s

### Aerial Straps

- [ ] **One-arm hang, spinning** (`r42sp_drehung`): in the air from 0.00 to 1.80 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Roll up to inverted hang** (`r42sp_umkehr`): in the air from 0.00 to 7.62 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s

### Aerial Yoga

- [ ] **Plank to pike, feet in hammock** (`r101ay_stuetz`): right wrist bent 87 degrees up/down at 4.32 s, over the limit for 100 % of the time; left wrist bent 86 degrees up/down at 4.32 s, over the limit for 100 % of the time
- [ ] **Supported inversion** (`r101ay_umkehr`): left wrist bent 43 degrees sideways at 0.78 s, over the limit for 15 % of the time; right wrist bent 43 degrees sideways at 0.78 s, over the limit for 14 % of the time; in the air from 0.62 to 5.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.62 s

### Aikido

- [ ] **Shihonage** (`ai_shiho`): right wrist bent 76 degrees sideways at 1.65 s, over the limit for 27 % of the time; left wrist bent 73 degrees sideways at 0.78 s, over the limit for 25 % of the time; left wrist bent 66 degrees sideways at 2.57 s, over the limit for 41 % of the time; left foot slides about 12 cm while it stands (1.25 to 1.92 s) at 1.25 s; and 1 more
- [ ] **Shikko** (`ai_shikko`): right foot slides about 24 cm while it stands (0.20 to 1.40 s) at 0.20 s; left foot slides about 17 cm while it stands (0.00 to 0.60 s) at 0.00 s; foot left of the woman: 10 % of the skin out of shape at 0.60 s (usual up to 5 %); foot right of the woman: 9 % of the skin out of shape at 1.20 s (usual up to 5 %)
- [ ] **Tenkan** (`ai_tenkan`): right wrist bent 44 degrees sideways at 1.07 s, over the limit for 38 % of the time

### Alpine Skiing

- [ ] **Downhill Tuck** (`ski_abfahrt`): left wrist bent 72 degrees sideways at 0.17 s, over the limit for 100 % of the time; right wrist bent 72 degrees sideways at 0.17 s, over the limit for 100 % of the time; in the air from 0.00 to 2.40 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Giant Slalom** (`ski_schwung`): right wrist bent 63 degrees sideways at 0.00 s, over the limit for 100 % of the time; left wrist bent 62 degrees sideways at 1.48 s, over the limit for 100 % of the time; in the air from 0.00 to 2.90 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Slalom** (`ski_slalom`): left wrist bent 51 degrees sideways at 1.42 s, over the limit for 100 % of the time; right wrist bent 50 degrees sideways at 0.55 s, over the limit for 100 % of the time
- [ ] **Start** (`ski_start`): left wrist bent 78 degrees sideways at 1.52 s, over the limit for 15 % of the time; right wrist bent 78 degrees sideways at 1.67 s, over the limit for 15 % of the time

### American Football

- [ ] **Shotgun Snap** (`af_snap`): football: 7.3 to 356.4 m/s, but nobody touches it (436 cm away) at 1.55 s; left wrist bent 51 degrees sideways at 1.50 s, over the limit for 37 % of the time; right wrist bent 41 degrees sideways at 1.62 s, over the limit for 31 % of the time; forearm in trunk or leg right 7.0 cm at 1.03 s
- [ ] **Tackle** (`af_tackle`): left wrist bent 60 degrees sideways at 1.20 s, over the limit for 63 % of the time; right wrist bent 53 degrees sideways at 1.23 s, over the limit for 51 % of the time; right elbow changes 42 degrees in one frame (49 to 7) at 0.82 s (2 times)
- [ ] **One-Handed Catch** (`af_fang`): right wrist bent 61 degrees sideways at 2.22 s, over the limit for 36 % of the time; left wrist bent 43 degrees sideways at 2.25 s, over the limit for 30 % of the time
- [ ] **Field Goal Kick** (`af_kick`): left foot slides about 15 cm while it stands (2.13 to 2.80 s) at 2.13 s

### Amputee Football

- [ ] **Running on one leg and crutches** (`r124kf_lauf`): in the air from 0.00 to 0.28 s, but the body falls with -1.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Shot between the crutches** (`r124kf_schuss`): in the air from 0.92 to 1.67 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.92 s

### Archery

- [ ] **Pulling Arrows** (`bo_pfeilziehen`): right wrist bent 72 degrees sideways at 2.97 s, over the limit for 90 % of the time
- [ ] **Nocking an Arrow** (`bo_einnocken`): right wrist bent 41 degrees sideways at 0.08 s, over the limit for 44 % of the time

### Arm Wrestling

- [ ] **Toproll** (`ar_toproll`): left wrist bent 43 degrees sideways at 4.12 s, over the limit for 47 % of the time; left wrist bent 43 degrees sideways at 4.57 s, over the limit for 42 % of the time
- [ ] **Hook** (`ar_hook`): left wrist bent 52 degrees sideways at 4.72 s, over the limit for 35 % of the time
- [ ] **Start and Pin** (`ar_kampf`): left wrist bent 50 degrees sideways at 4.25 s, over the limit for 35 % of the time

### Australian Football

- [ ] **Running Bounce** (`aus_prellen`): left wrist bent 68 degrees sideways at 0.85 s, over the limit for 77 % of the time; n9_aftball: 1.0 to 4.0 m/s, but nobody touches it (56 cm away) at 0.67 s
- [ ] **Handball** (`aus_handball`): right wrist bent 51 degrees sideways at 0.75 s, over the limit for 61 % of the time; right elbow sideways -34 degrees at 0.77 s, beyond the limit for 10 % of the time
- [ ] **High Mark** (`aus_mark`): left wrist bent 87 degrees up/down at 1.78 s, over the limit for 33 % of the time

### Axe Throwing

- [ ] **Two-Handed Throw** (`ax_wurf`): right wrist bent 60 degrees sideways at 1.80 s, over the limit for 12 % of the time; left wrist bent 48 degrees sideways at 1.80 s, over the limit for 9 % of the time

### Badminton

- [ ] **Backhand Clear** (`bm_rueckhand`): right wrist bent 54 degrees sideways at 1.42 s, over the limit for 14 % of the time; right wrist bent 86 degrees up/down at 0.57 s, over the limit for 23 % of the time; lower legs in each other 5.9 cm at 0.85 s; thigh and shin in each other 4.7 cm at 0.83 s; and 1 more
- [ ] **High Serve** (`bm_aufschlag`): right foot slides about 11 cm while it stands (0.00 to 1.33 s) at 0.00 s; right wrist bent 47 degrees sideways at 1.53 s, over the limit for 21 % of the time; right wrist bent 79 degrees up/down at 0.00 s, over the limit for 14 % of the time
- [ ] **Drop Shot** (`bm_drop`): right wrist bent 86 degrees sideways at 1.57 s, over the limit for 16 % of the time; right wrist bent 92 degrees up/down at 1.53 s, over the limit for 8 % of the time
- [ ] **Clear** (`bm_clear`): right wrist bent 61 degrees sideways at 1.42 s, over the limit for 17 % of the time
- [ ] **Low Serve** (`bm_kurz`): right wrist bent 47 degrees sideways at 1.37 s, over the limit for 10 % of the time
- [ ] **Jump Smash** (`bm_smash`): right wrist bent 42 degrees sideways at 1.18 s, over the limit for 8 % of the time

### Ballet

- [ ] **Pirouette en Dehors** (`ba_pirouette`): left hip turns 86 degrees at 2.73 s, beyond the limit for 35 % of the time; lower legs in each other 4.8 cm at 3.18 s
- [ ] **Grand Plié** (`ba_plie`): right foot slides about 31 cm while it stands (6.02 to 7.20 s) at 6.02 s (2 times)
- [ ] **Grand Jeté** (`ba_jete`): right hip forward/back -49 degrees at 1.68 s, beyond the limit for 13 % of the time

### Bandy

- [ ] **Goalkeeper without a stick** (`r9ba_tor`): in the air from 0.00 to 3.12 s, but the body falls with -0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hit on the ball** (`r9ba_schlag`): in the air from 0.00 to 2.62 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### BASE Jumping

- [ ] **Exit from the Edge** (`r6ba_absprung`): in the air from 0.00 to 2.62 s, but the body falls with 4.8 instead of 9.8 m/s2 at 0.00 s

### Baseball

- [ ] **Swing** (`schlag`): right foot slides about 11 cm while it stands (0.98 to 2.05 s) at 0.98 s; left foot slides about 9 cm while it stands (0.80 to 1.88 s) at 0.80 s; left wrist bent 45 degrees sideways at 1.13 s, over the limit for 11 % of the time
- [ ] **Catching a Fly Ball** (`bb_flugball`): lower legs in each other 5.9 cm at 0.50 s; thigh and shin in each other 5.1 cm at 0.53 s
- [ ] **Diving Catch** (`bb_hecht`): in the air from 0.87 to 3.28 s, but the body falls with -0.6 instead of 9.8 m/s2 at 0.87 s; hand in trunk or head right 4.8 cm at 0.80 s
- [ ] **Field and Throw** (`bb_aufnahme`): forearm in trunk or leg left 4.5 cm at 0.42 s; forearm in trunk or leg right 4.3 cm at 0.40 s
- [ ] **Pitch** (`baseball`): left foot slides about 7 cm while it stands (1.52 to 2.35 s) at 1.52 s
- [ ] **Slide into Base** (`bb_slide`): in the air from 1.52 to 2.03 s, but the body falls with 0.7 instead of 9.8 m/s2 at 1.52 s
- [ ] **Catcher Throwdown** (`bb_catcher`): forearm in trunk or leg right 4.7 cm at 0.47 s

### Basketball

- [ ] **Step-Back Jumper** (`bk_stepback`): right elbow changes 44 degrees in one frame (95 to 52) at 1.35 s (2 times); right wrist bent 67 degrees sideways at 1.75 s, over the limit for 10 % of the time; left wrist bent 82 degrees up/down at 0.77 s, over the limit for 18 % of the time
- [ ] **Drawing a Charge** (`bk_offensivfoul`): left foot slides about 6 cm while it stands (1.78 to 2.42 s) at 1.78 s; right foot slides about 6 cm while it stands (1.78 to 2.42 s) at 1.78 s
- [ ] **Crossover** (`bk_crossover`): right wrist bent 44 degrees sideways at 0.08 s, over the limit for 10 % of the time; hand in thigh left 5.3 cm at 1.47 s
- [ ] **Chest Pass** (`bk_brustpass`): hand in trunk or head right 4.3 cm at 0.35 s; hand in trunk or head left 4.1 cm at 0.35 s
- [ ] **One-Legged Fadeaway** (`bk_fadeaway`): right wrist bent 66 degrees sideways at 1.50 s, over the limit for 9 % of the time
- [ ] **Jump Shot** (`basketball`): right foot slides about 11 cm while it stands (1.10 to 2.02 s) at 1.10 s
- [ ] **Blocking a Jump Shot** (`bk_wurfblock`): right foot slides about 11 cm while it stands (1.10 to 2.02 s) at 1.10 s
- [ ] **Setting a Screen** (`bk_schirm`): left foot slides about 8 cm while it stands (0.00 to 0.40 s) at 0.00 s
- [ ] **Pivot** (`bk_sternschritt`): right wrist bent 44 degrees sideways at 2.72 s, over the limit for 29 % of the time
- [ ] **Free Throw** (`bk_freiwurf`): left wrist bent 80 degrees up/down at 1.20 s, over the limit for 18 % of the time
- [ ] **Layup** (`korbleger`): left wrist bent 79 degrees up/down at 0.38 s, over the limit for 16 % of the time
- [ ] **Defensive Slides** (`bk_defense`): hand in thigh left 5.8 cm at 0.60 s
- [ ] **Skyhook** (`bk_skyhook`): right wrist bent 79 degrees up/down at 0.37 s, over the limit for 11 % of the time
- [ ] **Box Out and Rebound** (`bk_ausboxen`): arms of B in arms of A 4.2 cm at 1.52 s

### Baton Twirling

- [ ] **High toss with a spin** (`r42bt_hochwurf`): left foot slides about 6 cm while it stands (0.00 to 3.92 s) at 0.00 s

### Beach Handball

- [ ] **Spin Shot** (`r1bh_pirouette`): body 4.1 cm in the floor at 1.58 s
- [ ] **In-Flight Shot** (`r1bh_flieger`): body 3.1 cm in the floor at 1.45 s

### Beach Soccer

- [ ] **Free Kick from a Sand Mound** (`r1bs_freistoss`): in the air from 0.75 to 0.98 s, but the body falls with -0.4 instead of 9.8 m/s2 at 0.75 s
- [ ] **Bicycle Kick in the Sand** (`r1bs_fallrueck`): body 4.4 cm in the floor at 2.70 s (2 times)

### Beach Volleyball

- [ ] **Poke** (`bv_poke`): left foot slides about 7 cm while it stands (1.67 to 1.97 s) at 1.67 s
- [ ] **Poke over the Block** (`bv_poke_block`): left foot slides about 7 cm while it stands (1.72 to 2.02 s) at 1.72 s

### Biathlon

- [ ] **Uphill Skating** (`bi_skating`): left wrist bent 66 degrees sideways at 0.33 s, over the limit for 65 % of the time; right wrist bent 63 degrees sideways at 0.48 s, over the limit for 60 % of the time; in the air from 0.63 to 0.90 s, but the body falls with 3.0 instead of 9.8 m/s2 at 0.63 s (2 times)
- [ ] **Getting into Prone Position** (`bi_anschlag`): right wrist bent 62 degrees sideways at 1.08 s, over the limit for 59 % of the time; left wrist bent 49 degrees sideways at 3.02 s, over the limit for 17 % of the time; in the air from 2.62 to 3.17 s, but the body falls with 1.5 instead of 9.8 m/s2 at 2.62 s; body 4.8 cm in the floor at 4.22 s (4 times)

### Big Wave Surfing

- [ ] **Drop in a Deep Crouch** (`r6bw_abfahrt`): left foot turns -56 degrees at 2.72 s, beyond the limit for 83 % of the time; right foot turns 61 degrees at 0.72 s, beyond the limit for 82 % of the time; right foot up/down 117 degrees at 2.68 s, beyond the limit for 79 % of the time
- [ ] **Bottom Turn on the High Wall** (`r6bw_bottomturn`): right foot up/down 85 degrees at 0.73 s, beyond the limit for 100 % of the time; right foot turns 61 degrees at 0.75 s, beyond the limit for 100 % of the time; right foot tilts -48 degrees at 1.93 s, beyond the limit for 43 % of the time

### Billiards

- [ ] **Jump Shot** (`bl_jump`): right wrist bent 63 degrees sideways at 1.75 s, over the limit for 100 % of the time; left wrist bent 45 degrees sideways at 1.90 s, over the limit for 96 % of the time
- [ ] **Break Shot** (`bl_anstoss`): left wrist bent 50 degrees sideways at 2.65 s, over the limit for 64 % of the time; right wrist bent 54 degrees sideways at 2.50 s, over the limit for 27 % of the time
- [ ] **Finesse Shot** (`bl_stoss`): right wrist bent 58 degrees sideways at 2.98 s, over the limit for 31 % of the time

### Biribol

- [ ] **Block at the Net** (`r63bi_block`): right foot slides about 6 cm while it stands (1.78 to 2.82 s) at 1.78 s
- [ ] **Spike at the Net** (`r63bi_schlag`): in the air from 1.22 to 1.98 s, but the body falls with 5.9 instead of 9.8 m/s2 at 1.22 s

### BMX

- [ ] **Tabletop** (`bx_tabletop`): left wrist bent 68 degrees sideways at 1.85 s, over the limit for 13 % of the time; left hip forward/back 157 degrees at 2.45 s, beyond the limit for 14 % of the time; thigh and shin in each other 4.5 cm at 1.87 s; thigh/hip left of the man: 16 % of the skin out of shape at 2.40 s (usual up to 12 %)
- [ ] **Double Jump** (`bx_double`): thigh/hip left of the man: 16 % of the skin out of shape at 2.40 s (usual up to 12 %)

### Bobsleigh

- [ ] **Cornering** (`bob_fahrt`): left wrist bent 74 degrees sideways at 1.45 s, over the limit for 100 % of the time; right wrist bent 74 degrees sideways at 3.65 s, over the limit for 100 % of the time; body 34.1 cm in the floor at 0.63 s (5 times); body 32.6 cm in the floor at 0.08 s (5 times); and 6 more
- [ ] **Two-Man Start** (`bob_start`): right wrist bent 73 degrees sideways at 4.98 s, over the limit for 23 % of the time; right wrist bent 73 degrees sideways at 3.22 s, over the limit for 12 % of the time; left wrist bent 72 degrees sideways at 3.22 s, over the limit for 12 % of the time; left wrist bent 66 degrees sideways at 4.37 s, over the limit for 23 % of the time; and 6 more
- [ ] **Braking** (`bob_bremsen`): forearm in trunk or leg right 9.4 cm at 1.52 s; forearm in trunk or leg left 7.4 cm at 1.50 s; left wrist bent 42 degrees sideways at 0.77 s, over the limit for 15 % of the time

### Bodybuilding

- [ ] **Side Chest** (`by_brustseite`): left wrist bent 55 degrees sideways at 4.47 s, over the limit for 50 % of the time; left foot slides about 22 cm while it stands (0.00 to 6.62 s) at 0.00 s; right foot slides about 20 cm while it stands (0.62 to 5.83 s) at 0.62 s (3 times)
- [ ] **Double Biceps** (`by_doppelbizeps`): left foot slides about 23 cm while it stands (0.00 to 6.42 s) at 0.00 s

### Boomerang Throwing

- [ ] **Throw** (`r7bu_wurf`): right foot slides about 23 cm while it stands (0.00 to 1.60 s) at 0.00 s (2 times)

### Bouldering

- [ ] **Slab Balance** (`bl_platte`): right wrist bent 59 degrees sideways at 2.58 s, over the limit for 62 % of the time; left wrist bent 49 degrees sideways at 1.08 s, over the limit for 31 % of the time; right foot turns -60 degrees at 3.35 s, beyond the limit for 52 % of the time; right wrist bent 85 degrees up/down at 4.68 s, over the limit for 28 % of the time; and 2 more
- [ ] **Mantle Top-Out** (`bl_mantel`): left wrist bent 69 degrees sideways at 1.62 s, over the limit for 12 % of the time; right wrist bent 57 degrees sideways at 1.87 s, over the limit for 10 % of the time; right foot tilts 67 degrees at 1.02 s, beyond the limit for 15 % of the time; right hip turns 101 degrees at 1.02 s, beyond the limit for 15 % of the time; and 3 more
- [ ] **Lock-Off** (`bl_blockieren`): right wrist bent 48 degrees sideways at 4.20 s, over the limit for 100 % of the time; left hip turns 106 degrees at 2.63 s, beyond the limit for 79 % of the time; right foot tilts 52 degrees at 1.35 s, beyond the limit for 50 % of the time; left wrist bent 46 degrees sideways at 1.92 s, over the limit for 26 % of the time
- [ ] **Heel Hook** (`bl_ferse`): right foot up/down 47 degrees at 1.65 s, beyond the limit for 82 % of the time; right hip forward/back 168 degrees at 4.12 s, beyond the limit for 67 % of the time; left wrist bent 42 degrees sideways at 0.63 s, over the limit for 38 % of the time; thigh/hip right of the man: 19 % of the skin out of shape at 3.80 s (usual up to 14 %); and 1 more
- [ ] **Toe Hook** (`bl_zehen`): right foot tilts 58 degrees at 0.58 s, beyond the limit for 77 % of the time; right wrist bent 42 degrees sideways at 1.13 s, over the limit for 43 % of the time
- [ ] **Two-Handed Dyno** (`bl_dyno`): left wrist bent 42 degrees sideways at 0.38 s, over the limit for 35 % of the time; right wrist bent 42 degrees sideways at 0.38 s, over the limit for 35 % of the time

### Boules

- [ ] **Squatting Point** (`bou_legen`): forearm in trunk or leg right 7.1 cm at 1.60 s; hand in thigh right 6.6 cm at 1.60 s; hand in thigh left 4.3 cm at 1.50 s
- [ ] **Shooting** (`bou_schiessen`): hand in thigh right 4.6 cm at 1.55 s
- [ ] **High Lob (Portée)** (`bou_portee`): hand in thigh right 4.0 cm at 1.57 s

### Bowling

- [ ] **Two-Handed Delivery** (`kg_zweihand`): right wrist bent 90 degrees up/down at 1.32 s, over the limit for 18 % of the time; forearm in trunk or leg left 4.9 cm at 1.70 s; arms in each other 4.1 cm at 1.45 s
- [ ] **One-Step Drill** (`kg_einschritt`): left foot slides about 9 cm while it stands (2.05 to 3.62 s) at 2.05 s (2 times)
- [ ] **Approach and Release** (`kg_wurf`): left foot slides about 8 cm while it stands (0.00 to 0.82 s) at 0.00 s (2 times)

### Boxing

- [ ] **Clinch** (`bx_clinch`): right foot slides about 12 cm while it stands (0.78 to 2.38 s) at 0.78 s (2 times); right foot slides about 11 cm while it stands (2.70 to 4.02 s) at 2.70 s (2 times); left foot slides about 8 cm while it stands (0.65 to 1.57 s) at 0.65 s
- [ ] **Slip and Uppercut** (`bx_aufwaerts`): right foot slides about 19 cm while it stands (0.00 to 1.23 s) at 0.00 s (2 times); left foot slides about 11 cm while it stands (1.52 to 2.62 s) at 1.52 s; arms of B in arms of A 5.1 cm at 0.97 s
- [ ] **Body Shot** (`bx_koerper`): left foot slides about 9 cm while it stands (1.25 to 2.32 s) at 1.25 s (2 times); right foot slides about 8 cm while it stands (1.15 to 2.32 s) at 1.15 s; arms of A in arms of B 4.5 cm at 0.83 s
- [ ] **Slip and Counter** (`bx_konter`): right foot slides about 18 cm while it stands (0.00 to 1.07 s) at 0.00 s (2 times); left foot slides about 13 cm while it stands (1.33 to 2.52 s) at 1.33 s
- [ ] **Liver Shot** (`leberhaken`): right foot slides about 17 cm while it stands (0.00 to 2.02 s) at 0.00 s
- [ ] **Jab, Cross, Hook** (`boxen`): right foot slides about 9 cm while it stands (0.75 to 2.52 s) at 0.75 s (2 times)
- [ ] **Bob and Weave Counter** (`pendeln`): left foot slides about 7 cm while it stands (0.00 to 2.52 s) at 0.00 s

### Boxing Fitness

- [ ] **Jab and cross on the bag** (`r101bf_gerade`): left elbow changes 44 degrees in one frame (81 to 37) at 0.40 s

### Brazilian Jiu-Jitsu

- [ ] **Triangle Choke** (`bj_triangel`): left wrist bent 73 degrees sideways at 1.57 s, over the limit for 50 % of the time; left knee sideways -21 degrees at 2.80 s, beyond the limit for 34 % of the time; left wrist bent 46 degrees sideways at 0.75 s, over the limit for 14 % of the time; arms of B in legs of A 5.4 cm at 2.97 s; and 3 more
- [ ] **Bridge Escape (Upa)** (`bj_upa`): right wrist bent 73 degrees sideways at 2.35 s, over the limit for 57 % of the time; left wrist bent 65 degrees sideways at 0.37 s, over the limit for 23 % of the time; left foot slides about 8 cm while it stands (0.62 to 1.25 s) at 0.62 s; arms of A in arms of B 4.1 cm at 1.73 s
- [ ] **Guard Pass** (`bj_passieren`): right foot slides about 8 cm while it stands (2.70 to 3.07 s) at 2.70 s (2 times); body 2.9 cm in the floor at 2.88 s; arms of A in legs of B 4.3 cm at 1.67 s; thigh/hip left of the woman: 17 % of the skin out of shape at 2.60 s (usual up to 11 %); and 3 more
- [ ] **Rear Naked Choke** (`bj_rnc`): right wrist bent 62 degrees sideways at 3.58 s, over the limit for 21 % of the time; left wrist bent 49 degrees sideways at 1.65 s, over the limit for 11 % of the time; arms of A in trunk of B 6.5 cm at 1.63 s; the two bodies lie 6.6 cm inside each other at 1.70 s (4 times); and 1 more
- [ ] **Scissor Sweep** (`bj_schere`): left wrist bent 75 degrees sideways at 0.88 s, over the limit for 65 % of the time; legs of A in legs of B 5.0 cm at 2.05 s; foot right of the woman: 9 % of the skin out of shape at 1.00 s (usual up to 5 %)
- [ ] **Shrimping** (`bj_shrimp`): body 3.2 cm in the floor at 2.77 s (3 times)

### Breaking

- [ ] **Six-Step** (`br_footwork`): left wrist bent 81 degrees up/down at 1.57 s, over the limit for 59 % of the time; right wrist bent 81 degrees up/down at 0.35 s, over the limit for 59 % of the time; body 11.5 cm in the floor at 1.32 s (3 times); right foot tilts -70 degrees at 1.43 s, beyond the limit for 15 % of the time; and 7 more
- [ ] **Baby Freeze** (`br_babyfreeze`): left wrist bent 97 degrees up/down at 2.02 s, over the limit for 69 % of the time; right wrist bent 93 degrees up/down at 0.60 s, over the limit for 71 % of the time; forearm in trunk or leg left 6.4 cm at 3.45 s; forearm in trunk or leg right 6.2 cm at 3.48 s; and 6 more
- [ ] **Windmill** (`br_windmill`): left wrist bent 50 degrees sideways at 0.45 s, over the limit for 11 % of the time; right wrist bent 50 degrees sideways at 0.75 s, over the limit for 11 % of the time; in the air from 0.00 to 0.35 s, but the body falls with 0.5 instead of 9.8 m/s2 at 0.00 s (2 times); forearm in head left 4.9 cm at 0.72 s; and 1 more
- [ ] **One-Handed Freeze** (`br_freeze`): left foot slides about 6 cm while it stands (0.52 to 0.73 s) at 0.52 s; right wrist bent 80 degrees up/down at 0.90 s, over the limit for 15 % of the time; thigh and shin in each other 4.0 cm at 0.25 s
- [ ] **Backspin** (`br_backspin`): in the air from 0.43 to 3.18 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.43 s

### Broomball

- [ ] **Shot** (`r61bb_schuss`): right foot slides about 9 cm while it stands (0.00 to 2.22 s) at 0.00 s

### Bubble Football

- [ ] **Bump** (`r62bu_zusammenstoss`): left foot slides about 16 cm while it stands (1.28 to 3.62 s) at 1.28 s
- [ ] **Roll in the Bubble** (`r62bu_purzelbaum`): right foot slides about 9 cm while it stands (0.53 to 1.13 s) at 0.53 s

### Calisthenics

- [ ] **Human Flag** (`ca_flagge`): left wrist bent 76 degrees sideways at 0.28 s, over the limit for 87 % of the time; right wrist bent 43 degrees sideways at 0.57 s, over the limit for 74 % of the time; in the air from 0.80 to 4.55 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.80 s; forearm in head right 5.1 cm at 0.27 s
- [ ] **Planche** (`ca_planche`): left wrist bent 44 degrees sideways at 4.45 s, over the limit for 48 % of the time; right wrist bent 44 degrees sideways at 2.67 s, over the limit for 48 % of the time; in the air from 0.98 to 5.87 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.98 s
- [ ] **Handstand Push-Up** (`ca_hspu`): left wrist bent 89 degrees up/down at 0.33 s, over the limit for 75 % of the time; right wrist bent 89 degrees up/down at 0.33 s, over the limit for 75 % of the time
- [ ] **L-Sit** (`ca_lsitz`): left wrist bent 47 degrees sideways at 4.93 s, over the limit for 24 % of the time; right wrist bent 47 degrees sideways at 4.92 s, over the limit for 24 % of the time; in the air from 0.88 to 4.37 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.88 s
- [ ] **Pistol Squat** (`ca_pistol`): right foot slides about 17 cm while it stands (3.83 to 4.40 s) at 3.83 s (2 times)

### Candlepin bowling

- [ ] **Three-step delivery** (`r123ca_wurf`): right foot slides about 8 cm while it stands (2.12 to 2.88 s) at 2.12 s

### Canoe

- [ ] **Kayak Roll** (`ka_rolle`): left wrist bent 71 degrees sideways at 3.60 s, over the limit for 53 % of the time; right wrist bent 51 degrees sideways at 0.50 s, over the limit for 11 % of the time; forearm in trunk or leg right 6.5 cm at 2.67 s; hand in thigh right 6.0 cm at 2.83 s; and 1 more
- [ ] **Canoe Sprint** (`ka_canadier`): left wrist bent 52 degrees sideways at 0.75 s, over the limit for 86 % of the time; right wrist bent 50 degrees sideways at 0.23 s, over the limit for 57 % of the time; forearm in head left 6.8 cm at 0.17 s; hand in trunk or head left 6.1 cm at 0.77 s
- [ ] **Sweep Stroke** (`ka_bogen`): right wrist bent 89 degrees sideways at 1.98 s, over the limit for 39 % of the time; left wrist bent 65 degrees sideways at 0.93 s, over the limit for 34 % of the time
- [ ] **Kayak Sprint** (`ka_kajak`): left wrist bent 58 degrees sideways at 0.40 s, over the limit for 45 % of the time; right wrist bent 58 degrees sideways at 0.92 s, over the limit for 45 % of the time
- [ ] **J-Stroke** (`ka_jschlag`): right wrist bent 68 degrees sideways at 1.62 s, over the limit for 38 % of the time; left wrist bent 44 degrees sideways at 1.00 s, over the limit for 28 % of the time

### Canoe Slalom

- [ ] **Boof off a Ledge** (`kn_boof`): left wrist bent 79 degrees sideways at 2.98 s, over the limit for 39 % of the time; right wrist bent 78 degrees sideways at 2.42 s, over the limit for 29 % of the time; body 30.9 cm in the floor at 2.03 s (4 times); in the air from 0.00 to 1.92 s, but the body falls with 0.7 instead of 9.8 m/s2 at 0.00 s
- [ ] **Whitewater Sprint** (`kn_spurt`): left wrist bent 78 degrees sideways at 0.37 s, over the limit for 36 % of the time; right wrist bent 78 degrees sideways at 0.92 s, over the limit for 36 % of the time
- [ ] **Draw Stroke** (`kn_ziehschlag`): right wrist bent 54 degrees sideways at 2.53 s, over the limit for 56 % of the time; left wrist bent 55 degrees sideways at 0.45 s, over the limit for 43 % of the time; forearm in head left 4.4 cm at 1.52 s
- [ ] **Upstream Gate** (`kn_tor`): left wrist bent 72 degrees sideways at 3.42 s, over the limit for 32 % of the time; right wrist bent 72 degrees sideways at 0.35 s, over the limit for 24 % of the time

### Capoeira

- [ ] **Macaco** (`ca_macaco`): left wrist bent 74 degrees sideways at 1.22 s, over the limit for 24 % of the time; right wrist bent 55 degrees sideways at 1.67 s, over the limit for 25 % of the time; right wrist bent 89 degrees up/down at 0.63 s, over the limit for 30 % of the time; right foot slides about 6 cm while it stands (2.00 to 3.18 s) at 2.00 s; and 1 more
- [ ] **Esquiva** (`ca_esquiva`): left wrist bent 89 degrees up/down at 1.03 s, over the limit for 32 % of the time; left hip forward/back 156 degrees at 1.40 s, beyond the limit for 31 % of the time; forearm in trunk or leg left 4.5 cm at 1.83 s; thigh/hip left of the man: 16 % of the skin out of shape at 1.20 s (usual up to 12 %); and 1 more
- [ ] **Meia Lua de Compasso** (`ca_kompass`): left wrist bent 47 degrees sideways at 0.97 s, over the limit for 13 % of the time; left wrist bent 81 degrees up/down at 1.22 s, over the limit for 8 % of the time; thigh/hip left of the man: 16 % of the skin out of shape at 0.80 s (usual up to 12 %); thigh/hip left of the woman: 15 % of the skin out of shape at 0.80 s (usual up to 11 %)
- [ ] **Queda de Rins** (`ca_queda`): right wrist bent 86 degrees up/down at 3.02 s, over the limit for 62 % of the time; forearm in trunk or leg right 4.7 cm at 0.68 s
- [ ] **Aú (Cartwheel)** (`ca_au`): right wrist bent 88 degrees up/down at 1.38 s, over the limit for 13 % of the time

### Carriage Driving

- [ ] **Groom in a tight turn** (`r83ku_beifahrer`): left foot up/down 48 degrees at 3.40 s, beyond the limit for 38 % of the time

### Charleston

- [ ] **Charleston kicks** (`r41ch_kick`): right foot slides about 11 cm while it stands (1.13 to 2.40 s) at 1.13 s

### Cheerleading

- [ ] **Toss to Hands** (`ch_hebung`): right wrist bent 50 degrees sideways at 1.67 s, over the limit for 9 % of the time; left wrist bent 44 degrees sideways at 1.67 s, over the limit for 9 % of the time; upper arm/shoulder left of the man: 23 % of the skin out of shape at 4.20 s (usual up to 16 %); upper arm/shoulder left of the woman: 15 % of the skin out of shape at 3.80 s (usual up to 10 %); and 2 more

### Chinese Pole

- [ ] **Walking up** (`r42cm_klettern`): in the air from 0.00 to 5.25 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s; right hip turns 93 degrees at 2.75 s, beyond the limit for 17 % of the time; left hip turns 92 degrees at 3.48 s, beyond the limit for 16 % of the time
- [ ] **Head-first slide** (`r42cm_rutschen`): in the air from 0.00 to 3.12 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Flag** (`r42cm_flagge`): in the air from 0.70 to 4.78 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.70 s

### Climbing

- [ ] **Layback** (`kl_piaz`): left wrist bent 51 degrees sideways at 2.93 s, over the limit for 94 % of the time; right foot up/down 75 degrees at 0.88 s, beyond the limit for 100 % of the time; left foot up/down 51 degrees at 1.67 s, beyond the limit for 35 % of the time; left foot turns -47 degrees at 1.67 s, beyond the limit for 29 % of the time; and 1 more
- [ ] **Dynamic Move** (`kl_dynamo`): right wrist bent 77 degrees sideways at 1.03 s, over the limit for 30 % of the time; left wrist bent 69 degrees sideways at 1.02 s, over the limit for 29 % of the time
- [ ] **Overhang Heel Hook** (`kl_ueberhang`): left hip turns -124 degrees at 0.48 s, beyond the limit for 100 % of the time; left wrist bent 45 degrees sideways at 3.40 s, over the limit for 69 % of the time
- [ ] **Mantle** (`kl_mantle`): forearm in trunk or leg right 6.9 cm at 2.82 s; in the air from 0.57 to 4.62 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.57 s; thigh/hip right of the man: 18 % of the skin out of shape at 2.40 s (usual up to 14 %)

### Club Swinging

- [ ] **Outward Circle with Two Clubs** (`r44kw_kreis`): the loop does not close: 18 degrees between the last and the first picture at 2.40 s
- [ ] **Steel Mace 360** (`r44kw_mace`): forearm in head right 5.3 cm at 1.03 s
- [ ] **Steel Mace 10-to-2** (`r44kw_zehnzwei`): forearm in head right 4.9 cm at 4.42 s

### Contortion

- [ ] **Back bend to bridge** (`r42ko_bruecke`): left wrist bent 93 degrees up/down at 5.53 s, over the limit for 32 % of the time; right wrist bent 93 degrees up/down at 5.53 s, over the limit for 32 % of the time; trunk forward/back -104 degrees at 4.23 s, beyond the limit for 62 % of the time
- [ ] **Split with back bend** (`r42ko_spagat`): right hip forward/back -61 degrees at 2.12 s, beyond the limit for 80 % of the time; trunk forward/back -89 degrees at 3.73 s, beyond the limit for 35 % of the time; in the air from 0.00 to 0.60 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s; trunk of the man: 12 % of the skin out of shape at 3.80 s (usual up to 8 %)
- [ ] **King cobra** (`r42ko_kobra`): left wrist bent 83 degrees up/down at 7.85 s, over the limit for 40 % of the time; right wrist bent 83 degrees up/down at 7.85 s, over the limit for 40 % of the time; trunk forward/back -99 degrees at 3.28 s, beyond the limit for 46 % of the time

### Cricket

- [ ] **Forward Defense** (`cr_verteidigung`): right wrist bent 72 degrees sideways at 0.95 s, over the limit for 54 % of the time; left wrist bent 68 degrees sideways at 0.70 s, over the limit for 23 % of the time
- [ ] **Fast Bowling** (`cr_wurf`): right foot slides about 6 cm while it stands (2.92 to 3.27 s) at 2.92 s; hand in thigh right 6.3 cm at 1.90 s; lower legs in each other 4.3 cm at 1.17 s
- [ ] **Cover Drive** (`cr_drive`): right wrist bent 53 degrees sideways at 1.22 s, over the limit for 33 % of the time; left wrist bent 44 degrees sideways at 2.22 s, over the limit for 13 % of the time
- [ ] **Spin Bowling** (`cr_spin`): lower legs in each other 5.0 cm at 1.10 s

### Cross-Country Skiing

- [ ] **Uphill V1 Skate** (`ll_zweitakter`): right wrist bent 70 degrees sideways at 1.22 s, over the limit for 85 % of the time; left wrist bent 69 degrees sideways at 0.78 s, over the limit for 81 % of the time; in the air from 0.00 to 1.25 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Herringbone** (`ll_graeten`): right wrist bent 88 degrees sideways at 0.77 s, over the limit for 78 % of the time; left wrist bent 87 degrees sideways at 0.35 s, over the limit for 78 % of the time
- [ ] **V2 Skate** (`ll_skating`): right wrist bent 65 degrees sideways at 1.72 s, over the limit for 81 % of the time; left wrist bent 66 degrees sideways at 0.77 s, over the limit for 77 % of the time; in the air from 0.00 to 1.93 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Diagonal Stride** (`ll_diagonal`): right wrist bent 74 degrees sideways at 0.07 s, over the limit for 76 % of the time; left wrist bent 74 degrees sideways at 0.58 s, over the limit for 74 % of the time
- [ ] **Double Poling** (`ll_doppelstock`): left wrist bent 63 degrees sideways at 0.60 s, over the limit for 51 % of the time; right wrist bent 63 degrees sideways at 0.60 s, over the limit for 51 % of the time

### Crossminton

- [ ] **Serve** (`r61cm_aufschlag`): right foot slides about 10 cm while it stands (0.00 to 1.47 s) at 0.00 s

### Curling

- [ ] **Stone Delivery** (`cu_abgabe`): left wrist bent 53 degrees sideways at 0.90 s, over the limit for 100 % of the time; left foot slides about 35 cm while it stands (0.00 to 1.33 s) at 0.00 s; right wrist bent 42 degrees sideways at 2.03 s, over the limit for 41 % of the time; right elbow sideways -25 degrees at 3.38 s, beyond the limit for 19 % of the time; and 1 more
- [ ] **Sweeping** (`cu_wischen`): left wrist bent 70 degrees sideways at 0.45 s, over the limit for 100 % of the time; right wrist bent 61 degrees sideways at 0.35 s, over the limit for 81 % of the time
- [ ] **Skip Calling the Shot** (`cu_skip`): right wrist bent 48 degrees sideways at 1.67 s, over the limit for 55 % of the time; right foot slides about 15 cm while it stands (0.00 to 5.02 s) at 0.00 s
- [ ] **Stick Delivery** (`cu_stock`): right wrist bent 61 degrees sideways at 0.80 s, over the limit for 100 % of the time

### Cycling

- [ ] **Time Trial Position** (`rad_aero`): left wrist bent 80 degrees sideways at 0.47 s, over the limit for 100 % of the time; right wrist bent 80 degrees sideways at 0.15 s, over the limit for 100 % of the time
- [ ] **Sprint** (`rad_sprint`): left wrist bent 56 degrees sideways at 0.12 s, over the limit for 50 % of the time; right wrist bent 56 degrees sideways at 0.37 s, over the limit for 50 % of the time

### Cyr Wheel

- [ ] **Circular cartwheel** (`r42cy_seitrad`): left wrist bent 84 degrees up/down at 2.35 s, over the limit for 14 % of the time; right wrist bent 84 degrees up/down at 2.85 s, over the limit for 14 % of the time; in the air from 0.68 to 1.07 s, but the body falls with -0.9 instead of 9.8 m/s2 at 0.68 s (5 times)
- [ ] **Waltz** (`r42cy_walzer`): in the air from 0.00 to 11.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Dabke

- [ ] **Basic step with stamps** (`r104da_grund`): right wrist bent 41 degrees sideways at 2.10 s, over the limit for 100 % of the time

### Dance

- [ ] **Salsa Basic Step** (`ta_salsa`): left foot slides about 9 cm while it stands (1.73 to 2.48 s) at 1.73 s; right foot slides about 8 cm while it stands (1.45 to 1.90 s) at 1.45 s; forearm in trunk or leg left 6.1 cm at 1.57 s
- [ ] **Waltz Box Step** (`ta_walzer`): left foot slides about 8 cm while it stands (0.55 to 1.63 s) at 0.55 s; right foot slides about 7 cm while it stands (2.63 to 3.53 s) at 2.63 s
- [ ] **Arabesque** (`ta_arabesque`): right hip forward/back -57 degrees at 2.03 s, beyond the limit for 45 % of the time
- [ ] **Double Pirouette** (`ta_pirouette`): in the air from 0.85 to 2.22 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.85 s

### Dandiya Raas

- [ ] **Own sticks** (`r103dr_solo`): left foot slides about 8 cm while it stands (0.00 to 0.42 s) at 0.00 s

### Darts

- [ ] **Throw from the Side of the Oche** (`da_seitlich`): left foot slides about 12 cm while it stands (0.00 to 3.62 s) at 0.00 s; right wrist bent 41 degrees sideways at 1.82 s, over the limit for 23 % of the time

### Disc Golf

- [ ] **Drive with Run-Up** (`dsg_drive`): forearm in trunk or leg right 4.9 cm at 0.27 s

### Dodgeball

- [ ] **Body Hit** (`dob_treffer`): left wrist bent 56 degrees sideways at 0.18 s, over the limit for 10 % of the time
- [ ] **Power Throw** (`dob_wurf`): left wrist bent 56 degrees sideways at 0.18 s, over the limit for 10 % of the time

### Dragon Boat

- [ ] **Race Stroke** (`drb_schlag`): left wrist bent 66 degrees sideways at 0.32 s, over the limit for 100 % of the time; right wrist bent 64 degrees sideways at 0.02 s, over the limit for 60 % of the time; forearm in head left 7.4 cm at 0.00 s
- [ ] **Starting Strokes** (`drb_start`): left wrist bent 66 degrees sideways at 3.90 s, over the limit for 99 % of the time; right wrist bent 66 degrees sideways at 1.22 s, over the limit for 66 % of the time; upper arm/shoulder left of the man: 20 % of the skin out of shape at 0.40 s (usual up to 16 %)

### E-Foiling

- [ ] **From kneeling to flight** (`r60ef_start`): right foot up/down 49 degrees at 2.65 s, beyond the limit for 65 % of the time

### Fan Dance

- [ ] **Wave with two fans** (`r103fa_welle`): left foot slides about 6 cm while it stands (0.00 to 4.00 s) at 0.00 s; right foot slides about 6 cm while it stands (0.00 to 4.00 s) at 0.00 s

### Fencing

- [ ] **Parry-Riposte** (`fe_riposte`): right wrist bent 65 degrees sideways at 1.23 s, over the limit for 100 % of the time; right wrist bent 61 degrees sideways at 0.60 s, over the limit for 100 % of the time
- [ ] **Flèche** (`fe_fleche`): right wrist bent 69 degrees sideways at 1.02 s, over the limit for 52 % of the time; right wrist bent 42 degrees sideways at 1.00 s, over the limit for 100 % of the time
- [ ] **Lunge with Touch** (`fe_ausfall`): right wrist bent 46 degrees sideways at 0.98 s, over the limit for 100 % of the time; right wrist bent 41 degrees sideways at 0.85 s, over the limit for 51 % of the time
- [ ] **Balestra Lunge** (`fe_ballestra`): right wrist bent 53 degrees sideways at 1.48 s, over the limit for 100 % of the time
- [ ] **Feint and Disengage** (`fe_umgehung`): right wrist bent 51 degrees sideways at 0.78 s, over the limit for 100 % of the time

### Field Hockey

- [ ] **Slap Hit** (`fh_schrubben`): right wrist bent 79 degrees sideways at 1.30 s, over the limit for 51 % of the time; left wrist bent 60 degrees sideways at 0.92 s, over the limit for 36 % of the time; left wrist bent 84 degrees up/down at 0.00 s, over the limit for 25 % of the time; left hip forward/back 160 degrees at 1.07 s, beyond the limit for 14 % of the time; and 3 more
- [ ] **Forehand Hit** (`fh_schlag`): left wrist bent 73 degrees sideways at 0.57 s, over the limit for 31 % of the time; right foot slides about 11 cm while it stands (0.00 to 1.60 s) at 0.00 s; left wrist bent 88 degrees up/down at 1.17 s, over the limit for 27 % of the time; right wrist bent 49 degrees sideways at 1.23 s, over the limit for 14 % of the time; and 1 more
- [ ] **Drag Flick** (`fh_schlenzer`): right wrist bent 54 degrees sideways at 1.07 s, over the limit for 76 % of the time; lower legs in each other 4.5 cm at 0.38 s
- [ ] **Trapping** (`fh_stoppen`): left wrist bent 82 degrees up/down at 0.40 s, over the limit for 27 % of the time; left wrist bent 41 degrees sideways at 0.00 s, over the limit for 29 % of the time
- [ ] **Push Pass** (`fh_push`): right wrist bent 42 degrees sideways at 2.10 s, over the limit for 13 % of the time
- [ ] **Indian Dribble** (`fh_dribbling`): in the air from 0.53 to 0.80 s, but the body falls with 2.6 instead of 9.8 m/s2 at 0.53 s (2 times)

### Fierljeppen

- [ ] **Jump-Off and Landing** (`r84fj_landung`): body 73.6 cm in the floor at 1.48 s (6 times); left wrist bent 82 degrees up/down at 1.65 s, over the limit for 9 % of the time; right wrist bent 82 degrees up/down at 1.65 s, over the limit for 9 % of the time; in the air from 0.00 to 1.15 s, but the body falls with 5.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Run-Up and Jump to the Pole** (`r84fj_einsprung`): in the air from 1.18 to 3.02 s, but the body falls with 1.4 instead of 9.8 m/s2 at 1.18 s; body 2.9 cm in the floor at 0.77 s (2 times)
- [ ] **Climbing the Pole** (`r84fj_klettern`): in the air from 0.00 to 3.77 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s

### Figure Skating

- [ ] **Axel** (`ek_axel`): in the air from 0.00 to 1.65 s, but the body falls with -0.5 instead of 9.8 m/s2 at 0.00 s (2 times)
- [ ] **Sit Spin** (`ek_sitzpirouette`): in the air from 0.00 to 5.02 s, but the body falls with -0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Camel Spin** (`ek_waage`): in the air from 0.00 to 5.42 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Upright Spin** (`ek_stand`): in the air from 0.00 to 5.02 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Triple Toe Loop** (`ek_toeloop`): in the air from 0.00 to 2.92 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s

### Fitness

- [ ] **Archer Push-Up** (`fit_liege_bogen`): left wrist bent 86 degrees up/down at 4.33 s, over the limit for 63 % of the time; right wrist bent 83 degrees up/down at 2.25 s, over the limit for 65 % of the time; left foot slides about 7 cm while it stands (0.00 to 5.00 s) at 0.00 s; left wrist bent 46 degrees sideways at 3.85 s, over the limit for 31 % of the time; and 1 more
- [ ] **Plank Shoulder Tap** (`fit_schultertippen`): right wrist bent 83 degrees up/down at 1.90 s, over the limit for 75 % of the time; left wrist bent 83 degrees up/down at 0.30 s, over the limit for 74 % of the time; left foot slides about 14 cm while it stands (0.00 to 2.20 s) at 0.00 s; right foot slides about 14 cm while it stands (0.00 to 2.20 s) at 0.00 s
- [ ] **Bird Dog** (`fit_birddog`): left wrist bent 88 degrees up/down at 0.00 s, over the limit for 65 % of the time; right wrist bent 88 degrees up/down at 0.00 s, over the limit for 65 % of the time; right foot slides about 10 cm while it stands (0.00 to 3.00 s) at 0.00 s; left foot slides about 7 cm while it stands (2.30 to 5.20 s) at 2.30 s (2 times)
- [ ] **Fire Hydrant** (`fit_hydrant`): left wrist bent 88 degrees up/down at 0.88 s, over the limit for 100 % of the time; right wrist bent 88 degrees up/down at 0.03 s, over the limit for 100 % of the time; left foot slides about 24 cm while it stands (2.20 to 2.95 s) at 2.20 s (2 times)
- [ ] **Push-Up with Rotation** (`fit_liege_dreh`): right wrist bent 82 degrees up/down at 2.62 s, over the limit for 40 % of the time; left wrist bent 82 degrees up/down at 6.40 s, over the limit for 35 % of the time; left wrist bent 41 degrees sideways at 0.83 s, over the limit for 28 % of the time; right wrist bent 41 degrees sideways at 0.83 s, over the limit for 28 % of the time
- [ ] **Stability Ball Pike** (`fit_ballpike`): left wrist bent 89 degrees up/down at 0.68 s, over the limit for 100 % of the time; right wrist bent 89 degrees up/down at 0.68 s, over the limit for 100 % of the time
- [ ] **Crab Walk** (`fit_krebsgang`): left wrist bent 88 degrees up/down at 0.75 s, over the limit for 100 % of the time; right wrist bent 88 degrees up/down at 0.23 s, over the limit for 100 % of the time
- [ ] **Wall Handstand** (`fit_handstand`): left wrist bent 88 degrees up/down at 1.55 s, over the limit for 100 % of the time; right wrist bent 88 degrees up/down at 1.55 s, over the limit for 100 % of the time
- [ ] **Quadruped Kickback** (`fit_kick_vier`): left wrist bent 88 degrees up/down at 0.00 s, over the limit for 100 % of the time; right wrist bent 88 degrees up/down at 0.00 s, over the limit for 100 % of the time
- [ ] **Ab Wheel Pike** (`fit_rad_pike`): left wrist bent 87 degrees up/down at 3.00 s, over the limit for 100 % of the time; right wrist bent 87 degrees up/down at 3.00 s, over the limit for 100 % of the time
- [ ] **Single-Leg Squat with Side Slide** (`fit_seitgleiten`): left foot slides about 59 cm while it stands (0.00 to 2.32 s) at 0.00 s (2 times); hand in trunk or head left 4.3 cm at 0.00 s; hand in trunk or head right 4.2 cm at 2.57 s
- [ ] **Stability Ball Knee Tuck** (`fit_ball_kniezug`): left wrist bent 86 degrees up/down at 1.08 s, over the limit for 100 % of the time; right wrist bent 86 degrees up/down at 1.12 s, over the limit for 100 % of the time
- [ ] **Dumbbell Pullover** (`fit_kh_ueberzug`): left wrist bent 85 degrees up/down at 0.82 s, over the limit for 100 % of the time; right wrist bent 85 degrees up/down at 0.82 s, over the limit for 100 % of the time
- [ ] **Suspension Straddle** (`fit_schlingen_gr`): left wrist bent 85 degrees up/down at 0.17 s, over the limit for 100 % of the time; right wrist bent 85 degrees up/down at 0.17 s, over the limit for 100 % of the time
- [ ] **Push-Up** (`liegestuetz`): left wrist bent 84 degrees up/down at 2.30 s, over the limit for 100 % of the time; right wrist bent 84 degrees up/down at 2.30 s, over the limit for 100 % of the time
- [ ] **Kettlebell Figure Eight** (`fit_achter`): left wrist bent 56 degrees sideways at 0.32 s, over the limit for 69 % of the time; right wrist bent 56 degrees sideways at 1.57 s, over the limit for 67 % of the time
- [ ] **Single-Leg Glute Bridge** (`fit_bruecke`): left elbow sideways -25 degrees at 2.03 s, beyond the limit for 100 % of the time; right elbow sideways -25 degrees at 2.03 s, beyond the limit for 100 % of the time
- [ ] **Glute Bridge** (`fit_bruecke_zwei`): left elbow sideways -25 degrees at 2.03 s, beyond the limit for 100 % of the time; right elbow sideways -25 degrees at 2.03 s, beyond the limit for 100 % of the time
- [ ] **Slider Leg Curl** (`fit_gleit_curl`): left elbow sideways -33 degrees at 1.42 s, beyond the limit for 100 % of the time; right elbow sideways -33 degrees at 1.42 s, beyond the limit for 100 % of the time
- [ ] **Suspension Leg Curl** (`fit_schlingen_curl`): left elbow sideways -36 degrees at 2.20 s, beyond the limit for 100 % of the time; right elbow sideways -36 degrees at 2.20 s, beyond the limit for 100 % of the time
- [ ] **Close-Heel Glute Bridge** (`fit_bruecke_nah`): left elbow sideways -25 degrees at 2.13 s, beyond the limit for 100 % of the time; right elbow sideways -25 degrees at 2.15 s, beyond the limit for 100 % of the time
- [ ] **Stability Ball Leg Curl** (`fit_ballcurl`): left elbow sideways -36 degrees at 2.38 s, beyond the limit for 100 % of the time; right elbow sideways -36 degrees at 2.38 s, beyond the limit for 100 % of the time
- [ ] **Clap Push-Up** (`fit_liege_klatsch`): left wrist bent 86 degrees up/down at 0.00 s, over the limit for 62 % of the time; right wrist bent 86 degrees up/down at 0.00 s, over the limit for 62 % of the time
- [ ] **Handstand Push-Up** (`fit_handstanddr`): left wrist bent 88 degrees up/down at 0.02 s, over the limit for 50 % of the time; right wrist bent 88 degrees up/down at 0.02 s, over the limit for 50 % of the time
- [ ] **Decline Push-Up** (`fit_liege_hoch`): left wrist bent 90 degrees up/down at 2.22 s, over the limit for 42 % of the time; right wrist bent 90 degrees up/down at 2.22 s, over the limit for 42 % of the time
- [ ] **Push-Up Plus** (`fit_liege_plus`): left wrist bent 84 degrees up/down at 2.00 s, over the limit for 56 % of the time; right wrist bent 84 degrees up/down at 2.00 s, over the limit for 56 % of the time
- [ ] **Concentration Curl** (`fit_konzentration`): left wrist bent 85 degrees up/down at 0.00 s, over the limit for 100 % of the time; forearm in trunk or leg right 6.5 cm at 2.45 s
- [ ] **Bear Crawl** (`fit_baerengang`): right wrist bent 89 degrees up/down at 0.77 s, over the limit for 43 % of the time; left wrist bent 89 degrees up/down at 0.15 s, over the limit for 41 % of the time
- [ ] **Plank Pull-Through** (`fit_durchziehen`): left foot slides about 15 cm while it stands (0.00 to 3.00 s) at 0.00 s; right foot slides about 15 cm while it stands (0.00 to 3.00 s) at 0.00 s
- [ ] **Inchworm** (`fit_raupe`): right wrist bent 91 degrees up/down at 2.67 s, over the limit for 40 % of the time; left wrist bent 89 degrees up/down at 3.18 s, over the limit for 33 % of the time
- [ ] **One-Arm Push-Up** (`fit_liege_ein`): right wrist bent 83 degrees up/down at 0.00 s, over the limit for 29 % of the time; the loop does not close: 4 degrees between the last and the first picture at 3.40 s; forearm in trunk or leg right 4.4 cm at 1.07 s
- [ ] **Stability Ball Skier** (`fit_ball_ski`): left wrist bent 84 degrees up/down at 1.73 s, over the limit for 44 % of the time; right wrist bent 84 degrees up/down at 1.77 s, over the limit for 44 % of the time
- [ ] **Renegade Row** (`fit_renegade`): right foot slides about 9 cm while it stands (1.37 to 3.80 s) at 1.37 s; left foot slides about 7 cm while it stands (0.00 to 3.80 s) at 0.00 s
- [ ] **Incline Push-Up** (`fit_liege_schraeg`): left wrist bent 79 degrees up/down at 2.42 s, over the limit for 53 % of the time; right wrist bent 79 degrees up/down at 2.42 s, over the limit for 53 % of the time
- [ ] **Bent-Over Row** (`rudern`): left wrist bent 41 degrees sideways at 2.37 s, over the limit for 52 % of the time; right wrist bent 41 degrees sideways at 2.37 s, over the limit for 52 % of the time
- [ ] **Kettlebell Sumo High Pull** (`fit_sumo_zug`): left wrist bent 46 degrees sideways at 1.63 s, over the limit for 37 % of the time; right wrist bent 46 degrees sideways at 1.63 s, over the limit for 36 % of the time
- [ ] **Low-to-High Cable Chop** (`fit_kabel_diagonal`): right wrist bent 48 degrees sideways at 3.02 s, over the limit for 52 % of the time; left wrist bent 42 degrees sideways at 2.12 s, over the limit for 26 % of the time
- [ ] **Push-Up, Feet on Ball** (`fit_liege_ball`): left wrist bent 83 degrees up/down at 2.63 s, over the limit for 35 % of the time; right wrist bent 83 degrees up/down at 2.63 s, over the limit for 35 % of the time
- [ ] **Medicine Ball Slam** (`fit_slam`): left wrist bent 53 degrees sideways at 0.12 s, over the limit for 13 % of the time; right wrist bent 53 degrees sideways at 0.12 s, over the limit for 13 % of the time
- [ ] **Stability Ball March** (`fit_ball_marsch`): hand in thigh left 4.6 cm at 1.90 s; hand in trunk or head left 4.3 cm at 0.75 s; hand in trunk or head right 4.1 cm at 1.90 s
- [ ] **Cable Hip Abduction** (`fit_abduktion`): right foot slides about 23 cm while it stands (2.57 to 3.35 s) at 2.57 s (2 times); hand in trunk or head right 4.2 cm at 0.00 s
- [ ] **Burpee** (`fit_burpee`): left wrist bent 83 degrees up/down at 0.88 s, over the limit for 28 % of the time; right wrist bent 83 degrees up/down at 0.88 s, over the limit for 27 % of the time
- [ ] **Wall Ball** (`fit_wallball`): left wrist bent 81 degrees up/down at 0.40 s, over the limit for 29 % of the time; right wrist bent 81 degrees up/down at 0.40 s, over the limit for 29 % of the time
- [ ] **Banded Hip Thrust** (`fit_band_hipthrust`): left elbow sideways -21 degrees at 1.00 s, beyond the limit for 32 % of the time; right elbow sideways -21 degrees at 1.00 s, beyond the limit for 32 % of the time
- [ ] **Single-Leg Hip Thrust** (`fit_hipthrust_ein`): left elbow sideways -21 degrees at 1.00 s, beyond the limit for 32 % of the time; right elbow sideways -21 degrees at 1.00 s, beyond the limit for 32 % of the time
- [ ] **Staggered Push-Up** (`fit_liege_versetzt`): right wrist bent 93 degrees up/down at 0.12 s, over the limit for 100 % of the time
- [ ] **Close-Grip Push-Up** (`fit_enge_liege`): left wrist bent 79 degrees up/down at 2.37 s, over the limit for 27 % of the time; right wrist bent 79 degrees up/down at 2.37 s, over the limit for 27 % of the time
- [ ] **Stability Ball Crunch** (`fit_ballcrunch`): hand in trunk or head left 7.1 cm at 0.00 s; hand in trunk or head right 6.8 cm at 3.05 s
- [ ] **Russian Twist** (`fit_russian`): forearm in trunk or leg left 7.0 cm at 0.00 s; forearm in trunk or leg right 6.9 cm at 1.07 s
- [ ] **Cross-Body Crunch** (`fit_kreuzcrunch`): hand in trunk or head left 7.0 cm at 3.02 s; hand in trunk or head right 6.8 cm at 2.78 s
- [ ] **Sit-Up** (`fit_situp`): forearm in trunk or leg right 6.7 cm at 1.05 s; forearm in trunk or leg left 6.5 cm at 1.05 s
- [ ] **Sandbag Clean** (`fit_sandsack`): left wrist bent 44 degrees sideways at 2.20 s, over the limit for 13 % of the time; right wrist bent 44 degrees sideways at 2.20 s, over the limit for 13 % of the time
- [ ] **Dumbbell Row** (`fit_kh_rudern`): left wrist bent 83 degrees up/down at 0.00 s, over the limit for 100 % of the time
- [ ] **Deadlift** (`kreuzheben`): forearm in trunk or leg left 5.2 cm at 1.57 s; forearm in trunk or leg right 4.9 cm at 1.57 s
- [ ] **Standing Slider** (`fit_gleiter`): left foot slides about 27 cm while it stands (1.40 to 2.58 s) at 1.40 s (3 times)
- [ ] **Cable Kickback** (`fit_kickback`): right foot slides about 25 cm while it stands (1.75 to 2.38 s) at 1.75 s
- [ ] **Curl-Up** (`fit_curlup`): hand in trunk or head left 4.4 cm at 2.67 s; hand in trunk or head right 4.4 cm at 1.07 s
- [ ] **Banded Lateral Walk** (`fit_bandgang`): hand in trunk or head left 4.3 cm at 0.95 s; hand in trunk or head right 4.1 cm at 0.18 s
- [ ] **Banded Neck Isometric** (`fit_nacken_band`): hand in trunk or head left 4.3 cm at 1.07 s; hand in trunk or head right 4.1 cm at 1.07 s
- [ ] **Kettlebell Halo** (`fit_halo`): forearm in head right 4.4 cm at 0.77 s; forearm in head left 4.0 cm at 1.22 s
- [ ] **Banded Monster Walk** (`fit_monster`): hand in trunk or head left 4.3 cm at 1.03 s; hand in trunk or head right 4.0 cm at 0.55 s
- [ ] **Kneeling One-Arm Lat Pulldown** (`fit_knie_latzug`): hand in thigh left 4.3 cm at 3.17 s; hand in trunk or head left 4.0 cm at 0.18 s
- [ ] **Cable Pull-Through** (`fit_pullthrough`): forearm in trunk or leg left 4.1 cm at 1.23 s; forearm in trunk or leg right 4.0 cm at 1.23 s
- [ ] **Landmine Rotation** (`fit_landmine_dreh`): right wrist bent 47 degrees sideways at 0.00 s, over the limit for 58 % of the time
- [ ] **Curtsy Lunge** (`fit_knicks`): left foot slides about 15 cm while it stands (1.15 to 1.98 s) at 1.15 s (3 times)
- [ ] **Standing Cable Leg Curl** (`fit_beincurl_steh`): right foot slides about 14 cm while it stands (2.70 to 3.25 s) at 2.70 s
- [ ] **Turkish Get-Up** (`fit_getup`): left foot slides about 9 cm while it stands (3.87 to 5.95 s) at 3.87 s
- [ ] **Lunge** (`ausfallschritt`): right foot slides about 6 cm while it stands (0.00 to 0.28 s) at 0.00 s
- [ ] **Reverse Lunge** (`fit_ausfall_rueck`): left foot slides about 6 cm while it stands (0.00 to 0.30 s) at 0.00 s
- [ ] **Kettlebell Clean** (`fit_kb_clean`): right wrist bent 49 degrees sideways at 0.33 s, over the limit for 12 % of the time
- [ ] **Y-Balance Test** (`fit_reichtest`): the loop does not close: 17 degrees between the last and the first picture at 7.70 s
- [ ] **Standing Hip Hike** (`fit_beckenheben`): the loop does not close: 14 degrees between the last and the first picture at 3.30 s
- [ ] **Pull-Up** (`klimmzug`): in the air from 0.00 to 3.15 s, but the body falls with -0.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Belt Squat** (`fit_gurtbeuge`): in the air from 0.00 to 3.50 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Calf Raise** (`wadenheben`): in the air from 0.00 to 2.65 s, but the body falls with -0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hack Squat** (`fit_hack`): in the air from 0.00 to 3.60 s, but the body falls with -0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Superman** (`fit_superman`): in the air from 0.07 to 0.45 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.07 s (2 times)
- [ ] **Decline Board Squat** (`fit_schraegbrett`): in the air from 0.00 to 4.60 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Seated Calf Raise** (`fit_wade_sitz`): in the air from 0.00 to 3.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Seal Row** (`fit_seal`): in the air from 0.00 to 3.20 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Dead Hang** (`fit_haengen`): in the air from 0.00 to 4.30 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Backward Treadmill Walk** (`fit_rueckgang`): in the air from 0.00 to 1.23 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Floor Swimmer** (`fit_schwimmer`): in the air from 0.00 to 1.10 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Incline Treadmill Walk** (`fit_berggehen`): in the air from 0.00 to 1.08 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Air Bike** (`fit_luftrad`): in the air from 0.00 to 0.93 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Elliptical Trainer** (`fit_crosstrainer`): in the air from 0.00 to 1.15 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Lying Leg Curl** (`fit_beinbeuger`): in the air from 0.00 to 3.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hip Abduction Machine** (`fit_abduktor`): in the air from 0.00 to 3.40 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Prone Y Raise** (`fit_bauch_y`): in the air from 0.00 to 3.40 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hanging Windshield Wiper** (`fit_haenge_wischer`): in the air from 0.00 to 4.40 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Treadmill Run** (`fit_laufband`): in the air from 0.00 to 0.72 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hip Adduction Machine** (`fit_adduktor`): in the air from 0.00 to 3.40 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Prone Arm Extension** (`fit_bauch_rueck`): in the air from 0.00 to 3.40 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **L-Sit** (`fit_lsit`): in the air from 0.00 to 3.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Stair Climber** (`fit_treppe`): in the air from 0.00 to 1.10 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Donkey Calf Raise** (`fit_esel_wade`): in the air from 0.00 to 3.50 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Scapular Pull-Up** (`fit_scap`): in the air from 0.00 to 3.00 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Reverse Hyper** (`fit_revhyper`): in the air from 0.00 to 3.25 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hanging Knee Raise** (`fit_knieheben`): in the air from 0.00 to 3.15 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hanging Leg Raise** (`fit_beinheben`): in the air from 0.00 to 3.55 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Captain's Chair Knee Raise** (`fit_knieheb_stuetz`): in the air from 0.00 to 3.15 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Glute-Ham Raise** (`fit_ghr`): in the air from 0.00 to 3.90 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Towel Pull-Up** (`fit_handtuch`): in the air from 0.00 to 3.55 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Band-Assisted Pull-Up** (`fit_klimm_band`): in the air from 0.00 to 3.55 s, but the body falls with 0.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Neutral-Grip Pull-Up** (`fit_klimm_neutral`): in the air from 0.00 to 3.55 s, but the body falls with 0.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Chin-Up** (`fit_chinup`): in the air from 0.00 to 3.55 s, but the body falls with 0.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Kipping Pull-Up** (`fit_klimm_schwung`): in the air from 0.00 to 2.05 s, but the body falls with 0.6 instead of 9.8 m/s2 at 0.00 s
- [ ] **Prone Hip Abduction** (`fit_bauch_abduk`): body 3.1 cm in the floor at 0.00 s (10 times)
- [ ] **One-Arm Swing** (`fit_swing_ein`): forearm in trunk or leg right 4.6 cm at 0.00 s
- [ ] **Jefferson Deadlift** (`fit_jefferson`): forearm in trunk or leg right 4.4 cm at 2.83 s
- [ ] **Landmine Press** (`fit_landmine`): hand in trunk or head left 4.3 cm at 1.02 s
- [ ] **Cable Internal Rotation** (`fit_innenrot`): hand in trunk or head left 4.3 cm at 0.65 s
- [ ] **One-Arm Cable Row** (`fit_einarm_kabel`): hand in trunk or head left 4.3 cm at 0.00 s
- [ ] **Cable Front Raise** (`fit_kabel_front`): hand in trunk or head left 4.3 cm at 0.92 s
- [ ] **90° External Rotation** (`fit_aussen90`): hand in trunk or head left 4.3 cm at 2.25 s
- [ ] **Cable Hip Adduction** (`fit_adduktion`): hand in trunk or head left 4.3 cm at 3.08 s
- [ ] **Isometric Low Row** (`fit_tiefrudern`): hand in trunk or head left 4.3 cm at 0.00 s
- [ ] **One-Arm Triceps Pushdown** (`fit_trizeps_ein`): hand in trunk or head left 4.3 cm at 0.33 s
- [ ] **Cable External Rotation** (`fit_aussenrot`): hand in trunk or head left 4.3 cm at 2.03 s
- [ ] **Lawn Mower Pull** (`fit_rasenmaeher`): hand in trunk or head left 4.2 cm at 2.23 s
- [ ] **Sissy Squat** (`fit_sissy`): hand in trunk or head right 4.2 cm at 0.00 s
- [ ] **Eccentric Heel Drop** (`fit_fersen_senken`): hand in trunk or head right 4.2 cm at 1.72 s
- [ ] **Forearm Rotation** (`fit_unterarm_dreh`): hand in thigh left 4.2 cm at 0.00 s
- [ ] **Cable Knee Raise** (`fit_kabel_knie`): hand in trunk or head right 4.1 cm at 0.00 s
- [ ] **One-Arm Overhead Dumbbell Extension** (`fit_kh_ueberkopf`): hand in trunk or head left 4.0 cm at 0.00 s

### Flag Football

- [ ] **Flag Pull** (`flg_ziehen`): right wrist bent 58 degrees sideways at 0.93 s, over the limit for 8 % of the time
- [ ] **Spin Move** (`flg_drehung`): hand in thigh right 8.0 cm at 1.47 s

### Flamenco

- [ ] **Arm work and turn (braceo, vuelta)** (`r4fl_vuelta`): left foot slides about 21 cm while it stands (0.00 to 1.83 s) at 0.00 s (2 times); right foot slides about 8 cm while it stands (2.43 to 2.63 s) at 2.43 s (2 times)

### Floorball

- [ ] **Drag Shot** (`fl_schlenzer`): right wrist bent 88 degrees sideways at 1.92 s, over the limit for 100 % of the time; left wrist bent 48 degrees sideways at 1.55 s, over the limit for 42 % of the time; right foot slides about 11 cm while it stands (0.00 to 1.97 s) at 0.00 s; forearm in trunk or leg left 4.3 cm at 1.80 s
- [ ] **Dribbling** (`fl_dribbling`): left wrist bent 52 degrees sideways at 0.48 s, over the limit for 90 % of the time; right wrist bent 53 degrees sideways at 0.07 s, over the limit for 74 % of the time; hand in trunk or head left 4.3 cm at 0.88 s
- [ ] **Receive and Pass** (`fl_passen`): left wrist bent 54 degrees sideways at 2.17 s, over the limit for 38 % of the time; right wrist bent 44 degrees sideways at 1.45 s, over the limit for 10 % of the time
- [ ] **Goalie Hand Save** (`fl_torwart`): left wrist bent 81 degrees up/down at 0.93 s, over the limit for 8 % of the time; body 4.6 cm in the floor at 0.57 s (5 times)

### Football (Soccer)

- [ ] **Low Dive and Roll** (`ft_abrollen`): left wrist bent 68 degrees sideways at 1.68 s, over the limit for 41 % of the time; forearm in trunk or leg left 11.0 cm at 2.12 s; right wrist bent 47 degrees sideways at 1.35 s, over the limit for 25 % of the time; in the air from 0.63 to 1.47 s, but the body falls with -1.6 instead of 9.8 m/s2 at 0.63 s; and 4 more
- [ ] **Block, Arms Behind Back** (`fm_haende`): left wrist bent 43 degrees sideways at 1.15 s, over the limit for 75 % of the time; right wrist bent 41 degrees sideways at 1.12 s, over the limit for 72 % of the time; right elbow sideways -31 degrees at 0.58 s, beyond the limit for 56 % of the time; hand in trunk or head left 9.3 cm at 0.47 s; and 1 more
- [ ] **Smothering the Ball** (`ft_boden`): right wrist bent 65 degrees sideways at 0.82 s, over the limit for 74 % of the time; left wrist bent 64 degrees sideways at 0.82 s, over the limit for 74 % of the time; right foot slides about 9 cm while it stands (0.00 to 0.55 s) at 0.00 s; in the air from 1.98 to 2.52 s, but the body falls with 0.0 instead of 9.8 m/s2 at 1.98 s
- [ ] **Getting Up from the Stomach** (`zk_auf_bauch`): left foot slides about 7 cm while it stands (0.90 to 1.48 s) at 0.90 s; right wrist bent 92 degrees up/down at 0.93 s, over the limit for 12 % of the time; forearm in trunk or leg right 6.4 cm at 1.22 s; in the air from 2.10 to 2.42 s, but the body falls with 0.2 instead of 9.8 m/s2 at 2.10 s
- [ ] **Clash of Heads** (`fz_doppelkopf`): right foot slides about 6 cm while it stands (0.53 to 0.92 s) at 0.53 s; left foot slides about 6 cm while it stands (0.58 to 0.97 s) at 0.58 s; forearm in trunk or leg left 6.1 cm at 1.25 s; hand in thigh left 5.9 cm at 0.73 s
- [ ] **Low Save Right** (`tw_tief`): right wrist bent 50 degrees sideways at 1.40 s, over the limit for 46 % of the time; right wrist bent 83 degrees up/down at 0.80 s, over the limit for 17 % of the time; in the air from 1.25 to 2.02 s, but the body falls with -0.1 instead of 9.8 m/s2 at 1.25 s; forearm in head right 5.8 cm at 1.35 s
- [ ] **Climbing on an Opponent** (`fz_aufstuetzen`): right foot slides about 7 cm while it stands (0.57 to 0.95 s) at 0.57 s; left foot slides about 6 cm while it stands (0.53 to 0.92 s) at 0.53 s; arms of B in arms of A 5.6 cm at 0.97 s; arms of B in trunk of A 5.3 cm at 0.97 s
- [ ] **Chest-High Catch** (`tw_brust`): left wrist bent 49 degrees sideways at 0.53 s, over the limit for 13 % of the time; right wrist bent 49 degrees sideways at 0.53 s, over the limit for 13 % of the time; left wrist bent 83 degrees up/down at 0.72 s, over the limit for 12 % of the time; right wrist bent 83 degrees up/down at 0.72 s, over the limit for 12 % of the time
- [ ] **Keeper vs. Striker in the Air** (`fz_tw_luft`): left wrist bent 60 degrees sideways at 0.85 s, over the limit for 19 % of the time; right wrist bent 60 degrees sideways at 0.85 s, over the limit for 19 % of the time; right foot slides about 6 cm while it stands (0.33 to 0.72 s) at 0.33 s
- [ ] **First Touch and Turn** (`fa_drehung`): left foot slides about 14 cm while it stands (0.00 to 1.35 s) at 0.00 s; lower legs in each other 6.3 cm at 2.17 s; left knee sideways 26 degrees at 1.70 s, beyond the limit for 11 % of the time; thigh and shin in each other 4.7 cm at 2.38 s
- [ ] **Knee Slide** (`ju_knie`): left foot slides about 16 cm while it stands (2.15 to 3.38 s) at 2.15 s; right foot slides about 16 cm while it stands (2.15 to 3.38 s) at 2.15 s; hand in trunk or head right 5.3 cm at 0.80 s
- [ ] **Rounding the Keeper** (`fz_umkurven`): right wrist bent 49 degrees sideways at 1.62 s, over the limit for 52 % of the time; left foot slides about 6 cm while it stands (0.53 to 0.70 s) at 0.53 s; right wrist bent 82 degrees up/down at 1.05 s, over the limit for 12 % of the time
- [ ] **Keeper Smothers at the Feet** (`zk_torwart`): right wrist bent 49 degrees sideways at 1.57 s, over the limit for 55 % of the time; right wrist bent 82 degrees up/down at 1.03 s, over the limit for 11 % of the time; left wrist bent 79 degrees up/down at 0.87 s, over the limit for 16 % of the time
- [ ] **Knock Past on the Outside** (`fz_vorbeilegen`): left foot slides about 6 cm while it stands (0.45 to 0.92 s) at 0.45 s; hand in thigh left 7.8 cm at 1.23 s; hand in trunk or head left 4.6 cm at 1.48 s
- [ ] **Running Throw-In** (`fd_einwurf`): left wrist bent 64 degrees sideways at 1.57 s, over the limit for 24 % of the time; right wrist bent 64 degrees sideways at 1.57 s, over the limit for 23 % of the time
- [ ] **Diagonal Ball Under Pressure** (`fz_diagonal`): left wrist bent 49 degrees sideways at 0.62 s, over the limit for 15 % of the time; right wrist bent 47 degrees sideways at 0.63 s, over the limit for 17 % of the time; right foot up/down 83 degrees at 0.68 s, beyond the limit for 12 % of the time
- [ ] **Cartwheel** (`ju_rad`): right wrist bent 89 degrees up/down at 1.27 s, over the limit for 14 % of the time; left wrist bent 83 degrees up/down at 1.42 s, over the limit for 13 % of the time; in the air from 0.70 to 1.53 s, but the body falls with 2.6 instead of 9.8 m/s2 at 0.70 s
- [ ] **Push in the Back** (`fz_schubser`): left foot slides about 7 cm while it stands (2.58 to 3.18 s) at 2.58 s; right wrist bent 81 degrees up/down at 2.83 s, over the limit for 10 % of the time; forearm in trunk or leg right 4.4 cm at 2.92 s
- [ ] **Cross-Legged Sit** (`ju_meditation`): right foot slides about 8 cm while it stands (1.93 to 2.37 s) at 1.93 s; forearm in trunk or leg right 4.4 cm at 3.75 s; forearm in trunk or leg left 4.2 cm at 4.82 s
- [ ] **Outside-Foot First Touch** (`fa_aussen`): lower legs in each other 5.9 cm at 1.73 s; thigh and shin in each other 5.6 cm at 1.80 s; left knee sideways 22 degrees at 1.78 s, beyond the limit for 13 % of the time
- [ ] **Give-and-Go** (`fp_doppel`): hand in thigh left 6.6 cm at 1.88 s; hand in thigh right 5.0 cm at 2.13 s; hand in trunk or head left 4.9 cm at 2.12 s
- [ ] **Pressing** (`fw_pressing`): left foot slides about 8 cm while it stands (1.05 to 1.68 s) at 1.05 s (2 times); right foot slides about 7 cm while it stands (1.77 to 2.55 s) at 1.77 s
- [ ] **Punch** (`tw_faust`): left wrist bent 54 degrees sideways at 0.88 s, over the limit for 17 % of the time; right wrist bent 53 degrees sideways at 0.88 s, over the limit for 17 % of the time
- [ ] **Scoop Pickup** (`tw_aufnehmen`): left foot slides about 10 cm while it stands (0.68 to 1.53 s) at 0.68 s; forearm in trunk or leg right 5.8 cm at 1.25 s
- [ ] **Getting Up After a Slide** (`zk_auf_graetsche`): left wrist bent 89 degrees up/down at 0.12 s, over the limit for 28 % of the time; in the air from 1.25 to 1.57 s, but the body falls with 0.4 instead of 9.8 m/s2 at 1.25 s
- [ ] **Keeper-Striker Collision** (`fz_tw_zusammenstoss`): right wrist bent 49 degrees sideways at 1.80 s, over the limit for 34 % of the time; right wrist bent 80 degrees up/down at 1.23 s, over the limit for 11 % of the time
- [ ] **Hold-Up Play** (`fm_schirmen`): left wrist bent 58 degrees sideways at 1.20 s, over the limit for 93 % of the time
- [ ] **Slide Tackle from Behind** (`zk_graetsche_hinten`): left foot slides about 7 cm while it stands (2.65 to 3.25 s) at 2.65 s; forearm in trunk or leg right 4.1 cm at 2.98 s
- [ ] **Speed Dribble** (`fk_tempo`): hand in thigh left 7.1 cm at 1.52 s; hand in thigh right 5.4 cm at 2.78 s
- [ ] **Cut Left** (`la_haken`): in the air from 0.33 to 0.67 s, but the body falls with -7.6 instead of 9.8 m/s2 at 0.33 s (2 times); hand in thigh right 4.7 cm at 0.43 s
- [ ] **Cross** (`bg_flanke`): in the air from 0.73 to 1.43 s, but the body falls with -2.5 instead of 9.8 m/s2 at 0.73 s (2 times); hand in trunk or head left 4.7 cm at 1.95 s
- [ ] **Belly Slide** (`ju_diver`): in the air from 0.87 to 2.88 s, but the body falls with -0.8 instead of 9.8 m/s2 at 0.87 s; hand in trunk or head right 5.0 cm at 0.80 s
- [ ] **Penalty Save** (`ft_elfmeter`): in the air from 0.85 to 1.68 s, but the body falls with -1.8 instead of 9.8 m/s2 at 0.85 s (2 times); body 3.3 cm in the floor at 1.30 s
- [ ] **Dive** (`fw_schwalbe`): left wrist bent 42 degrees sideways at 3.40 s, over the limit for 23 % of the time; forearm in head left 4.1 cm at 2.47 s
- [ ] **Fall and Get Up** (`la_sturz`): forearm in trunk or leg right 5.5 cm at 3.23 s; in the air from 0.45 to 0.88 s, but the body falls with 3.5 instead of 9.8 m/s2 at 0.45 s
- [ ] **Low Cross** (`fp_hereingabe`): hand in thigh right 6.6 cm at 0.45 s; hand in trunk or head left 4.1 cm at 0.43 s
- [ ] **Side Volley** (`seitfall`): lower legs in each other 5.6 cm at 0.33 s; thigh and shin in each other 4.6 cm at 0.30 s
- [ ] **Cutback vs. Slide Tackle** (`fz_kappen`): lower legs in each other 6.0 cm at 1.58 s; thigh and shin in each other 4.1 cm at 1.60 s
- [ ] **Inside Cut** (`fk_kappen`): lower legs in each other 6.0 cm at 1.58 s; thigh and shin in each other 4.1 cm at 1.60 s
- [ ] **Knuckleball Free Kick** (`bg_freistoss`): in the air from 1.50 to 1.78 s, but the body falls with 1.1 instead of 9.8 m/s2 at 1.50 s; lower legs in each other 4.0 cm at 2.53 s
- [ ] **Block Slide Tackle** (`zk_graetsche_vorn`): body 2.8 cm in the floor at 1.82 s; hand in thigh left 4.0 cm at 0.87 s
- [ ] **Sprint Duel and Cross** (`fz_laufduell`): hand in trunk or head left 4.4 cm at 0.17 s; arms of B in arms of A 4.1 cm at 0.15 s
- [ ] **Sliding Shot** (`fx_graetsche`): left wrist bent 87 degrees up/down at 1.28 s, over the limit for 52 % of the time
- [ ] **Shirt Pull** (`trikot`): left wrist bent 61 degrees sideways at 0.70 s, over the limit for 18 % of the time
- [ ] **Backpedaling Header** (`fm_rueckkopf`): left foot slides about 16 cm while it stands (1.43 to 2.18 s) at 1.43 s
- [ ] **Slide Tackle** (`la_graetsche`): left wrist bent 89 degrees up/down at 1.33 s, over the limit for 42 % of the time
- [ ] **Keeper K-Block** (`fz_tw_spreiz`): left foot slides about 9 cm while it stands (0.60 to 1.18 s) at 0.60 s
- [ ] **One-on-One Block** (`tw_block`): left foot slides about 9 cm while it stands (0.58 to 1.17 s) at 0.58 s
- [ ] **Long Overarm Throw** (`tw_abwurf`): right foot slides about 8 cm while it stands (0.38 to 0.88 s) at 0.38 s
- [ ] **Trip** (`zk_beinhaken`): right foot slides about 7 cm while it stands (2.62 to 3.18 s) at 2.62 s
- [ ] **Backward Stumble** (`la_stolpern`): left foot slides about 7 cm while it stands (1.23 to 1.70 s) at 1.23 s
- [ ] **Claiming a Cross vs. Striker** (`fm_fangen`): right foot slides about 6 cm while it stands (0.25 to 0.63 s) at 0.25 s
- [ ] **Header** (`kopfball`): right foot slides about 6 cm while it stands (0.53 to 0.92 s) at 0.53 s
- [ ] **Flick-On Header** (`fp_verlaengern`): right foot slides about 6 cm while it stands (0.52 to 0.90 s) at 0.52 s
- [ ] **Aerial Duel** (`zk_kopfball`): right foot slides about 6 cm while it stands (0.53 to 0.92 s) at 0.53 s
- [ ] **90° Right Turn** (`la_dreh_r`): left foot slides about 6 cm while it stands (0.00 to 0.67 s) at 0.00 s
- [ ] **Running Turn** (`la_wende`): left foot slides about 6 cm while it stands (0.45 to 0.92 s) at 0.45 s
- [ ] **Turning a Defender** (`fz_wegdrehen`): right foot slides about 6 cm while it stands (0.58 to 1.05 s) at 0.58 s
- [ ] **Free Kick Wall** (`fb_mauer`): fussball: 0.0 to 18.8 m/s, but nobody touches it (804 cm away) at 0.92 s
- [ ] **Sprint** (`la_sprint`): hand in thigh left 7.1 cm at 0.02 s
- [ ] **Disappointment** (`ju_enttaeuscht`): hand in trunk or head left 6.9 cm at 1.10 s
- [ ] **Drop Kick** (`tw_abschlag`): in the air from 0.75 to 1.05 s, but the body falls with -3.4 instead of 9.8 m/s2 at 0.75 s (3 times)
- [ ] **Goalkeeper Dive** (`hecht`): in the air from 0.68 to 2.22 s, but the body falls with -1.7 instead of 9.8 m/s2 at 0.68 s
- [ ] **Diving Save Left** (`tw_lenken`): in the air from 0.70 to 2.37 s, but the body falls with -1.7 instead of 9.8 m/s2 at 0.70 s
- [ ] **Kickoff** (`fd_anstoss`): lower legs in each other 6.3 cm at 1.98 s
- [ ] **Panenka** (`bg_panenka`): in the air from 0.70 to 1.47 s, but the body falls with -1.3 instead of 9.8 m/s2 at 0.70 s
- [ ] **Corner Kick** (`fd_ecke`): in the air from 0.75 to 0.98 s, but the body falls with -0.4 instead of 9.8 m/s2 at 0.75 s
- [ ] **Free Kick Around the Wall** (`fd_freistoss`): in the air from 0.75 to 0.98 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.75 s
- [ ] **Goal Kick** (`fd_abstoss`): in the air from 0.75 to 0.98 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.75 s
- [ ] **Penalty Kick** (`fd_elfmeter`): in the air from 0.75 to 0.98 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.75 s
- [ ] **Diving Header** (`fb_flugkopfball`): in the air from 2.63 to 2.87 s, but the body falls with 0.0 instead of 9.8 m/s2 at 2.63 s (2 times)
- [ ] **Getting Up from the Back** (`zk_auf_ruecken`): in the air from 2.20 to 2.52 s, but the body falls with 0.1 instead of 9.8 m/s2 at 2.20 s
- [ ] **Scorpion Kick** (`fx_skorpion`): in the air from 0.57 to 1.32 s, but the body falls with 2.0 instead of 9.8 m/s2 at 0.57 s
- [ ] **Corner Kick Jostling** (`fz_gerangel`): hand in thigh right 5.5 cm at 2.53 s
- [ ] **Cross at Full Speed** (`fp_flanke`): hand in thigh right 5.4 cm at 0.10 s
- [ ] **Carioca** (`fu_kreuz`): lower legs in each other 5.4 cm at 0.65 s
- [ ] **Tip Over the Bar** (`ft_latte`): lower legs in each other 5.4 cm at 0.50 s
- [ ] **Late Slide Tackle** (`zk_graetsche_foul`): right foot up/down 67 degrees at 0.92 s, beyond the limit for 12 % of the time
- [ ] **Archer** (`ju_bogen`): hand in trunk or head right 5.2 cm at 0.93 s
- [ ] **Clearance** (`fw_befreiung`): in the air from 0.58 to 0.92 s, but the body falls with 4.2 instead of 9.8 m/s2 at 0.58 s
- [ ] **Losing the Marker** (`fz_freilaufen`): hand in thigh left 5.0 cm at 1.97 s
- [ ] **Acceleration** (`la_antritt`): hand in thigh left 5.0 cm at 1.18 s
- [ ] **Front Flip** (`ju_salto`): hand in trunk or head right 4.8 cm at 0.92 s
- [ ] **Cruyff Turn** (`tr_cruyff`): lower legs in each other 4.6 cm at 1.17 s
- [ ] **Rabona** (`tr_rabona`): lower legs in each other 4.5 cm at 1.00 s
- [ ] **Arm Hold** (`zk_armhalten`): arms of B in arms of A 4.5 cm at 1.33 s
- [ ] **Hook Slide Tackle** (`zk_graetsche_seite`): hand in thigh left 4.0 cm at 0.87 s
- [ ] **Hurdling the Slide Tackle** (`fz_springen`): hand in thigh left 4.0 cm at 0.87 s
- [ ] **Shot on the Turn** (`fx_drehschuss`): lower legs in each other 4.0 cm at 0.23 s
- [ ] **Blocking a Cross** (`fz_flanke_block`): upper arm/shoulder right of the man: 21 % of the skin out of shape at 1.00 s (usual up to 17 %)

### Footvolley

- [ ] **Serve from a Sand Mound** (`r1fv_aufschlag`): in the air from 0.80 to 1.05 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.80 s
- [ ] **Shark Attack** (`r1fv_shark`): body 3.0 cm in the floor at 0.73 s (2 times)

### Four-Man Bobsleigh

- [ ] **Push and Loading** (`r81vb_start`): thigh/hip right of the woman: 15 % of the skin out of shape at 3.20 s (usual up to 10 %); thigh/hip right of the man: 18 % of the skin out of shape at 3.20 s (usual up to 14 %)

### Freestyle Football

- [ ] **Sitting Juggle** (`r1fr_sitzen`): left wrist bent 86 degrees up/down at 0.32 s, over the limit for 100 % of the time; right wrist bent 86 degrees up/down at 0.97 s, over the limit for 100 % of the time; right elbow sideways -21 degrees at 0.97 s, beyond the limit for 15 % of the time; left elbow sideways -21 degrees at 0.32 s, beyond the limit for 13 % of the time

### Freestyle Skiing

- [ ] **Safety Grab** (`fs_grab`): left hip forward/back 155 degrees at 1.67 s, beyond the limit for 11 % of the time; right hip forward/back 158 degrees at 1.67 s, beyond the limit for 11 % of the time; forearm in trunk or leg left 4.6 cm at 1.25 s; thigh/hip left of the woman: 16 % of the skin out of shape at 1.60 s (usual up to 11 %); and 3 more
- [ ] **Moguls** (`fs_buckel`): left wrist bent 52 degrees sideways at 0.43 s, over the limit for 25 % of the time; right wrist bent 52 degrees sideways at 0.93 s, over the limit for 25 % of the time; body 18.4 cm in the floor at 0.73 s (2 times)

### Frontenis

- [ ] **Forehand** (`r61fr_vorhand`): right foot slides about 17 cm while it stands (0.30 to 1.65 s) at 0.30 s (2 times)
- [ ] **Serve** (`r61fr_aufschlag`): right foot slides about 15 cm while it stands (0.00 to 2.52 s) at 0.00 s

### Functional Fitness

- [ ] **Rope Climb** (`ff_seil`): right wrist bent 71 degrees sideways at 1.67 s, over the limit for 100 % of the time; left wrist bent 68 degrees sideways at 0.70 s, over the limit for 90 % of the time; in the air from 0.00 to 4.02 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s; forearm in trunk or leg left 5.0 cm at 1.18 s; and 1 more
- [ ] **Burpee Broad Jump** (`ff_burpeesprung`): left foot slides about 10 cm while it stands (0.85 to 1.68 s) at 0.85 s (2 times); right foot slides about 10 cm while it stands (0.85 to 1.68 s) at 0.85 s (2 times); left wrist bent 84 degrees up/down at 2.12 s, over the limit for 19 % of the time; right wrist bent 84 degrees up/down at 2.12 s, over the limit for 19 % of the time; and 2 more
- [ ] **Sled Pull** (`ff_ziehen`): left wrist bent 72 degrees sideways at 1.35 s, over the limit for 100 % of the time; right wrist bent 71 degrees sideways at 0.92 s, over the limit for 100 % of the time
- [ ] **Sandbag Lunge** (`ff_ausfall`): left wrist bent 44 degrees sideways at 3.18 s, over the limit for 100 % of the time; right wrist bent 43 degrees sideways at 3.57 s, over the limit for 100 % of the time
- [ ] **Kettlebell Snatch** (`ff_reissen`): right wrist bent 53 degrees sideways at 0.98 s, over the limit for 14 % of the time

### Futsal

- [ ] **Goalkeeper Split Block** (`r1fu_block`): left foot slides about 12 cm while it stands (0.47 to 1.72 s) at 0.47 s

### Goalball

- [ ] **Ready Position on the Line** (`gb_abwehr`): left wrist bent 61 degrees sideways at 2.02 s, over the limit for 44 % of the time; right foot slides about 13 cm while it stands (0.00 to 0.88 s) at 0.00 s; left foot slides about 10 cm while it stands (0.00 to 0.75 s) at 0.00 s
- [ ] **Lying Block** (`gb_block`): in the air from 1.07 to 2.72 s, but the body falls with 0.1 instead of 9.8 m/s2 at 1.07 s; body 7.2 cm in the floor at 1.90 s (2 times); lower legs in each other 5.3 cm at 0.78 s
- [ ] **Spin Throw** (`gb_wurf`): right foot slides about 10 cm while it stands (1.03 to 1.38 s) at 1.03 s (2 times); lower legs in each other 5.8 cm at 0.80 s

### Golf

- [ ] **Bunker Shot** (`go_bunker`): left wrist bent 64 degrees sideways at 0.27 s, over the limit for 95 % of the time; right wrist bent 54 degrees sideways at 1.15 s, over the limit for 47 % of the time; right foot slides about 8 cm while it stands (0.00 to 1.28 s) at 0.00 s; left foot slides about 7 cm while it stands (0.00 to 2.15 s) at 0.00 s; and 2 more
- [ ] **Full Swing** (`golf`): left wrist bent 62 degrees sideways at 1.40 s, over the limit for 96 % of the time; right wrist bent 60 degrees sideways at 1.05 s, over the limit for 66 % of the time; left foot slides about 8 cm while it stands (0.00 to 2.63 s) at 0.00 s; forearm in trunk or leg right 7.4 cm at 1.43 s
- [ ] **Pitch** (`go_pitch`): left wrist bent 59 degrees sideways at 1.37 s, over the limit for 21 % of the time; right wrist bent 42 degrees sideways at 1.73 s, over the limit for 49 % of the time
- [ ] **Putt** (`putt`): right elbow bends -43 degrees at 1.38 s, beyond the limit for 71 % of the time; right elbow sideways -44 degrees at 2.32 s, beyond the limit for 37 % of the time

### Gymnastics

- [ ] **Pommel Horse Circles** (`tu_pauschen`): left wrist bent 87 degrees up/down at 0.00 s, over the limit for 53 % of the time; right wrist bent 87 degrees up/down at 0.00 s, over the limit for 53 % of the time; left wrist bent 61 degrees sideways at 0.18 s, over the limit for 20 % of the time; right wrist bent 61 degrees sideways at 0.82 s, over the limit for 20 % of the time
- [ ] **Cartwheel** (`tu_rad`): left wrist bent 101 degrees up/down at 0.67 s, over the limit for 17 % of the time; right wrist bent 102 degrees up/down at 1.13 s, over the limit for 13 % of the time; right foot slides about 6 cm while it stands (1.27 to 1.53 s) at 1.27 s; body 3.4 cm in the floor at 1.08 s
- [ ] **Back Layout** (`tu_gestreckt`): left wrist bent 107 degrees up/down at 1.03 s, over the limit for 9 % of the time; right wrist bent 107 degrees up/down at 1.03 s, over the limit for 9 % of the time
- [ ] **Handstand** (`tu_handstand`): left wrist bent 91 degrees up/down at 2.08 s, over the limit for 31 % of the time; right wrist bent 91 degrees up/down at 2.08 s, over the limit for 31 % of the time
- [ ] **Back Handspring** (`tu_flickflack`): left wrist bent 94 degrees up/down at 1.25 s, over the limit for 15 % of the time; right wrist bent 94 degrees up/down at 1.25 s, over the limit for 15 % of the time

### Handball

- [ ] **Fake and Breakthrough** (`hb_taeuschung`): left knee changes 33 degrees in one frame (40 to 72) at 0.98 s (3 times); left wrist bent 58 degrees sideways at 0.82 s, over the limit for 10 % of the time; right foot slides about 6 cm while it stands (2.30 to 3.12 s) at 2.30 s
- [ ] **Defensive Tie-Up** (`hb_festmachen`): left knee changes 31 degrees in one frame (41 to 9) at 0.60 s
- [ ] **Catch and Pass** (`hb_fangpass`): right foot slides about 8 cm while it stands (0.00 to 1.73 s) at 0.00 s
- [ ] **Jump Shot Block** (`hb_block`): right foot slides about 6 cm while it stands (1.60 to 2.42 s) at 1.60 s
- [ ] **Jump Shot** (`handball`): right foot slides about 6 cm while it stands (1.60 to 2.42 s) at 1.60 s
- [ ] **Falling Shot** (`fallwurf`): in the air from 1.60 to 2.12 s, but the body falls with 0.0 instead of 9.8 m/s2 at 1.60 s
- [ ] **Kempa Trick** (`hb_kempa`): hand in thigh right 5.1 cm at 1.43 s
- [ ] **Overarm Throw** (`hb_schlagwurf`): hand in thigh right 4.4 cm at 1.62 s

### Hanetsuki

- [ ] **Agebane: Solo Tapping** (`r120ht_agebane`): right foot slides about 16 cm while it stands (0.00 to 4.02 s) at 0.00 s

### Highland Games

- [ ] **Weight over Bar** (`hg_gewicht`): right wrist bent 78 degrees sideways at 2.18 s, over the limit for 43 % of the time
- [ ] **Caber Toss** (`hg_stamm`): left wrist bent 63 degrees sideways at 2.77 s, over the limit for 50 % of the time

### Highlining

- [ ] **Sit Start** (`r6hl_sitzstart`): left foot tilts 71 degrees at 1.25 s, beyond the limit for 28 % of the time; thigh/hip left of the woman: 16 % of the skin out of shape at 1.40 s (usual up to 11 %); thigh/hip left of the man: 16 % of the skin out of shape at 1.40 s (usual up to 12 %)

### Hiking

- [ ] **Downhill** (`r84wa_bergab`): body 8.7 cm in the floor at 0.53 s (3 times)
- [ ] **Uphill** (`r84wa_bergauf`): body 7.4 cm in the floor at 0.78 s (3 times)

### Horseshoe Pitching

- [ ] **One and Three Quarter Turn** (`r22hu_weit`): right foot slides about 9 cm while it stands (0.00 to 2.62 s) at 0.00 s
- [ ] **One and a Quarter Turn** (`r22hu_dreh`): right foot slides about 9 cm while it stands (0.00 to 2.17 s) at 0.00 s

### Hurling

- [ ] **Strike from the Hand** (`hur_schlag`): right wrist bent 85 degrees sideways at 1.42 s, over the limit for 44 % of the time; left wrist bent 68 degrees sideways at 1.28 s, over the limit for 30 % of the time; right foot slides about 8 cm while it stands (0.00 to 2.37 s) at 0.00 s; hand in trunk or head right 5.4 cm at 1.53 s
- [ ] **Roll Lift** (`hur_heben`): right wrist bent 75 degrees sideways at 0.00 s, over the limit for 24 % of the time

### Ice Climbing

- [ ] **Figure Four** (`ei_figur4`): right wrist bent 55 degrees sideways at 0.60 s, over the limit for 49 % of the time; left wrist bent 53 degrees sideways at 0.55 s, over the limit for 39 % of the time; thigh and shin in each other 5.6 cm at 1.92 s; lower legs in each other 4.4 cm at 1.95 s
- [ ] **Ice Tool Swing** (`ei_schlag`): right wrist bent 59 degrees sideways at 1.58 s, over the limit for 42 % of the time; left wrist bent 84 degrees up/down at 1.27 s, over the limit for 36 % of the time; right foot turns -50 degrees at 1.87 s, beyond the limit for 26 % of the time
- [ ] **Kicking In the Feet** (`ei_tritt`): right wrist bent 81 degrees up/down at 3.83 s, over the limit for 22 % of the time

### Ice Cross

- [ ] **Start and First Strides** (`r6ic_start`): in the air from 0.00 to 2.77 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Jump over the Roller** (`r6ic_sprung`): in the air from 0.00 to 2.62 s, but the body falls with 2.1 instead of 9.8 m/s2 at 0.00 s

### Ice Hockey

- [ ] **Body Check** (`ho_check`): left wrist bent 74 degrees sideways at 1.15 s, over the limit for 100 % of the time; left wrist bent 57 degrees sideways at 1.23 s, over the limit for 100 % of the time; right wrist bent 46 degrees sideways at 0.98 s, over the limit for 50 % of the time; left foot up/down 58 degrees at 1.47 s, beyond the limit for 38 % of the time; and 2 more
- [ ] **Tight Turn** (`ho_kurve`): right wrist bent 57 degrees sideways at 0.95 s, over the limit for 44 % of the time; left wrist bent 50 degrees sideways at 0.25 s, over the limit for 46 % of the time; right foot up/down 52 degrees at 1.60 s, beyond the limit for 41 % of the time; in the air from 1.55 to 2.72 s, but the body falls with 0.9 instead of 9.8 m/s2 at 1.55 s (2 times)
- [ ] **Stickhandling** (`ho_dribbling`): left wrist bent 61 degrees sideways at 0.88 s, over the limit for 62 % of the time; left wrist bent 88 degrees up/down at 0.60 s, over the limit for 48 % of the time; in the air from 0.00 to 1.00 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Crossovers** (`ho_uebersetzen`): left wrist bent 55 degrees sideways at 1.75 s, over the limit for 100 % of the time; in the air from 0.00 to 1.93 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Backward Skating** (`ho_rueckwaerts`): left wrist bent 81 degrees up/down at 1.20 s, over the limit for 79 % of the time; in the air from 0.00 to 1.40 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Wrist Shot** (`ho_handgelenk`): left wrist bent 62 degrees sideways at 0.55 s, over the limit for 15 % of the time; in the air from 0.00 to 2.02 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hockey Stop** (`ho_bremsen`): in the air from 0.00 to 2.52 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Slap Shot** (`ho_schuss`): in the air from 0.00 to 2.52 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Forward Stride** (`ho_laufen`): in the air from 0.00 to 1.03 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### Ice Stock Sport

- [ ] **Target Shot** (`est_mass`): right foot slides about 7 cm while it stands (0.00 to 4.10 s) at 0.00 s

### Indiaca

- [ ] **Underhand Serve** (`r62in_angabe`): hand in thigh right 4.6 cm at 1.15 s

### Indoor Cycling

- [ ] **Sprint** (`ic_sprint`): left wrist bent 72 degrees sideways at 5.02 s, over the limit for 100 % of the time; right wrist bent 72 degrees sideways at 4.72 s, over the limit for 80 % of the time; forearm in trunk or leg right 5.8 cm at 1.67 s
- [ ] **Hover** (`ic_hover`): left wrist bent 82 degrees sideways at 0.07 s, over the limit for 100 % of the time; right wrist bent 82 degrees sideways at 0.47 s, over the limit for 100 % of the time
- [ ] **Standing Climb** (`ic_stehberg`): left wrist bent 69 degrees sideways at 0.42 s, over the limit for 100 % of the time; right wrist bent 69 degrees sideways at 0.88 s, over the limit for 100 % of the time
- [ ] **Jumps** (`ic_jumps`): left wrist bent 49 degrees sideways at 3.05 s, over the limit for 100 % of the time; right wrist bent 49 degrees sideways at 2.72 s, over the limit for 100 % of the time
- [ ] **Standing Run** (`ic_stehend`): left wrist bent 43 degrees sideways at 0.02 s, over the limit for 100 % of the time; right wrist bent 43 degrees sideways at 0.35 s, over the limit for 100 % of the time
- [ ] **Seated Climb** (`ic_sitzberg`): left wrist bent 42 degrees sideways at 0.75 s, over the limit for 100 % of the time; right wrist bent 42 degrees sideways at 0.25 s, over the limit for 100 % of the time

### Inline Hockey

- [ ] **Skating with the Ball** (`r61ih_laufen`): in the air from 0.00 to 1.37 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Slap Shot** (`r61ih_schuss`): in the air from 0.00 to 2.52 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### Inline Skating

- [ ] **Parallel Slalom** (`in_slalom`): right foot up/down 55 degrees at 0.52 s, beyond the limit for 100 % of the time; in the air from 0.00 to 0.80 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **T-Stop** (`in_tstop`): in the air from 0.00 to 3.62 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Skating Stride** (`in_gleiten`): in the air from 0.00 to 1.30 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Crossover** (`in_kurve`): in the air from 0.00 to 2.22 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Frontside Grind** (`in_grind`): in the air from 0.00 to 3.52 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Backward Swizzle** (`in_rueckwaerts`): in the air from 0.00 to 1.30 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s

### Ju-Jitsu

- [ ] **Straight Armbar Takedown** (`jj_armhebel`): right wrist bent 65 degrees sideways at 0.58 s, over the limit for 25 % of the time; right foot slides about 21 cm while it stands (0.00 to 1.42 s) at 0.00 s; left wrist bent 55 degrees sideways at 0.98 s, over the limit for 14 % of the time; left wrist bent 41 degrees sideways at 2.55 s, over the limit for 44 % of the time; and 5 more
- [ ] **Punch Block and Trip** (`jj_beinstellen`): left wrist bent 72 degrees sideways at 0.67 s, over the limit for 80 % of the time; legs of A in legs of B 5.7 cm at 1.37 s; legs of B in legs of A 5.7 cm at 1.37 s; the two bodies lie 5.5 cm inside each other at 1.30 s (2 times)
- [ ] **Knife Defense** (`jj_messer`): left wrist bent 63 degrees sideways at 0.67 s, over the limit for 15 % of the time; right wrist bent 60 degrees sideways at 1.65 s, over the limit for 21 % of the time; right wrist bent 57 degrees sideways at 0.62 s, over the limit for 12 % of the time; arms of A in arms of B 4.1 cm at 1.13 s
- [ ] **Choke Escape** (`jj_wuergen`): left wrist bent 51 degrees sideways at 0.00 s, over the limit for 32 % of the time; arms of A in arms of B 5.3 cm at 0.92 s; the two bodies lie 5.4 cm inside each other at 1.15 s

### Judo

- [ ] **Osoto-gari** (`osoto`): right wrist bent 61 degrees sideways at 0.80 s, over the limit for 23 % of the time; left wrist bent 48 degrees sideways at 0.00 s, over the limit for 55 % of the time; left foot slides about 6 cm while it stands (2.03 to 2.72 s) at 2.03 s; right wrist bent 50 degrees sideways at 1.23 s, over the limit for 15 % of the time; and 5 more
- [ ] **Tai-otoshi** (`ju_taiotoshi`): left wrist bent 60 degrees sideways at 0.00 s, over the limit for 40 % of the time; left wrist bent 64 degrees sideways at 0.32 s, over the limit for 22 % of the time; right wrist bent 63 degrees sideways at 0.00 s, over the limit for 16 % of the time; right wrist bent 60 degrees sideways at 1.23 s, over the limit for 9 % of the time; and 5 more
- [ ] **O-goshi** (`ju_ogoshi`): right wrist bent 70 degrees sideways at 0.27 s, over the limit for 13 % of the time; left wrist bent 62 degrees sideways at 0.00 s, over the limit for 21 % of the time; arms of A in trunk of B 8.3 cm at 1.38 s; the two bodies lie 6.3 cm inside each other at 1.40 s; and 4 more
- [ ] **Uchi-mata** (`uchimata`): left wrist bent 67 degrees sideways at 1.40 s, over the limit for 36 % of the time; left wrist bent 54 degrees sideways at 0.13 s, over the limit for 9 % of the time; the two bodies lie 4.6 cm inside each other at 1.35 s; arms of A in arms of B 4.7 cm at 1.35 s; and 3 more
- [ ] **Tomoe-nage** (`ju_tomoe`): left elbow changes 42 degrees in one frame (24 to 66) at 1.75 s; right elbow changes 42 degrees in one frame (24 to 66) at 1.75 s; right hip turns 163 degrees at 1.45 s, beyond the limit for 19 % of the time; upper arm/shoulder left of the man: 21 % of the skin out of shape at 2.40 s (usual up to 16 %); and 2 more
- [ ] **Shoulder Throw** (`judo`): left wrist bent 67 degrees sideways at 0.23 s, over the limit for 18 % of the time; right wrist bent 60 degrees sideways at 0.25 s, over the limit for 23 % of the time; left wrist bent 55 degrees sideways at 0.00 s, over the limit for 32 % of the time; arms of A in arms of B 4.5 cm at 0.82 s
- [ ] **Kesa-gatame** (`ju_kesa`): forearm in head right 5.4 cm at 1.88 s; the two bodies lie 6.0 cm inside each other at 2.75 s (3 times); body 4.4 cm in the floor at 2.13 s (3 times); arms of A in arms of B 4.1 cm at 0.00 s; and 2 more
- [ ] **Juji-gatame** (`ju_juji`): left wrist bent 50 degrees sideways at 0.47 s, over the limit for 8 % of the time; right wrist bent 44 degrees sideways at 0.42 s, over the limit for 20 % of the time; arms of B in legs of A 4.7 cm at 0.62 s
- [ ] **Judo Roll** (`judorolle`): in the air from 0.52 to 1.00 s, but the body falls with 3.5 instead of 9.8 m/s2 at 0.52 s; left foot tilts -53 degrees at 1.05 s, beyond the limit for 11 % of the time
- [ ] **Back Breakfall** (`ju_rueckfall`): forearm in trunk or leg left 5.2 cm at 0.60 s; forearm in trunk or leg right 5.1 cm at 0.60 s

### Jump Rope

- [ ] **Crisscross** (`ss_kreuz`): right wrist bent 64 degrees sideways at 0.95 s, over the limit for 53 % of the time; left wrist bent 64 degrees sideways at 0.97 s, over the limit for 50 % of the time; forearm in trunk or leg left 4.2 cm at 1.00 s
- [ ] **Basic Jump** (`ss_grund`): left wrist bent 46 degrees sideways at 0.35 s, over the limit for 41 % of the time; right wrist bent 46 degrees sideways at 0.35 s, over the limit for 41 % of the time
- [ ] **Double Under** (`ss_doppel`): left wrist bent 45 degrees sideways at 0.18 s, over the limit for 40 % of the time; right wrist bent 45 degrees sideways at 0.18 s, over the limit for 40 % of the time

### Kabaddi

- [ ] **Ankle Hold** (`kbd_knoechel`): left foot slides about 11 cm while it stands (0.80 to 3.02 s) at 0.80 s; left wrist bent 52 degrees sideways at 0.98 s, over the limit for 12 % of the time; arms of B in legs of A 4.7 cm at 1.37 s

### Karate

- [ ] **Block Against Attacker** (`ka_kumite`): right foot slides about 9 cm while it stands (0.00 to 1.32 s) at 0.00 s; hand in trunk or head right 4.9 cm at 1.93 s; upper arm/shoulder right of the man: 22 % of the skin out of shape at 2.60 s (usual up to 17 %)
- [ ] **Shuto-Uke** (`kt_shuto`): right foot slides about 14 cm while it stands (0.00 to 1.77 s) at 0.00 s; hand in trunk or head right 4.5 cm at 2.22 s
- [ ] **Side Kick** (`seittritt`): right foot slides about 11 cm while it stands (0.12 to 0.45 s) at 0.12 s
- [ ] **Front Kick** (`maegeri`): right knee changes 31 degrees in one frame (60 to 90) at 0.68 s (2 times)
- [ ] **Roundhouse Kick** (`mawashi`): left foot slides about 8 cm while it stands (0.75 to 1.42 s) at 0.75 s
- [ ] **Spinning Hook Kick** (`hakentritt`): hand in thigh right 6.0 cm at 0.98 s
- [ ] **Spinning Jump Kick** (`sprungtritt`): in the air from 2.15 to 2.47 s, but the body falls with 4.3 instead of 9.8 m/s2 at 2.15 s
- [ ] **Kizami-/Gyaku-Zuki** (`ka_kombi`): arms of A in arms of B 4.8 cm at 0.77 s

### Kendo

- [ ] **Men-Uchi** (`kd_men`): left wrist bent 62 degrees sideways at 2.13 s, over the limit for 36 % of the time; left wrist bent 46 degrees sideways at 1.27 s, over the limit for 22 % of the time
- [ ] **Kote-Uchi** (`kd_kote`): right foot slides about 11 cm while it stands (1.63 to 2.62 s) at 1.63 s; right wrist bent 42 degrees sideways at 1.02 s, over the limit for 13 % of the time
- [ ] **Sonkyo** (`kd_sonkyo`): left foot slides about 31 cm while it stands (0.00 to 4.62 s) at 0.00 s

### Kick to the Body

- [ ] **Front Kick, Abs Relaxed** (`bauch_locker`): left foot slides about 6 cm while it stands (0.00 to 1.23 s) at 0.00 s; legs of B in trunk of A 4.5 cm at 0.92 s
- [ ] **Front Kick, Abs Braced** (`bauch_fest`): right foot slides about 8 cm while it stands (0.00 to 2.10 s) at 0.00 s

### Kickball

- [ ] **Pitch (Rolling the Ball)** (`r1kb_rollen`): right foot slides about 21 cm while it stands (0.00 to 1.98 s) at 0.00 s
- [ ] **Running Kick** (`r1kb_kick`): in the air from 0.75 to 1.03 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.75 s

### Kickboxing

- [ ] **Clinch Knee** (`mt_knie`): right wrist bent 57 degrees sideways at 1.13 s, over the limit for 80 % of the time; left wrist bent 55 degrees sideways at 1.13 s, over the limit for 17 % of the time
- [ ] **High Kick into the Guard** (`kb_highkick`): right knee changes 30 degrees in one frame (53 to 23) at 0.83 s (2 times); arms of B in legs of A 4.0 cm at 0.85 s

### Kitesurfing

- [ ] **Water Start** (`ks_wasserstart`): left wrist bent 57 degrees sideways at 1.52 s, over the limit for 70 % of the time
- [ ] **Back Roll** (`ks_rolle`): left wrist bent 47 degrees sideways at 2.80 s, over the limit for 65 % of the time
- [ ] **Jump** (`ks_sprung`): left wrist bent 45 degrees sideways at 3.88 s, over the limit for 51 % of the time
- [ ] **Basic Transition** (`ks_wende`): right wrist bent 44 degrees sideways at 2.25 s, over the limit for 38 % of the time
- [ ] **Body Drag** (`ks_bodydrag`): the loop does not close: 4 degrees between the last and the first picture at 3.20 s

### Korbball

- [ ] **Shot over the Defender** (`kob_wurf`): left wrist bent 82 degrees up/down at 1.28 s, over the limit for 22 % of the time; right wrist bent 82 degrees up/down at 1.28 s, over the limit for 22 % of the time

### Kubb

- [ ] **Underhand baton throw** (`r7ku_wurf`): right foot slides about 6 cm while it stands (0.00 to 1.93 s) at 0.00 s

### Kung Fu

- [ ] **Low Stances** (`kf_stellungen`): right foot slides about 16 cm while it stands (0.00 to 3.17 s) at 0.00 s; right hip turns 121 degrees at 2.62 s, beyond the limit for 16 % of the time; lower legs in each other 5.1 cm at 0.85 s
- [ ] **Snap Kick with Punch** (`kf_tantui`): left hip forward/back -48 degrees at 1.85 s, beyond the limit for 45 % of the time; right hip forward/back -48 degrees at 0.32 s, beyond the limit for 14 % of the time
- [ ] **Tornado Kick** (`kf_wirbel`): forearm in head right 5.9 cm at 1.55 s; in the air from 0.00 to 2.63 s, but the body falls with 0.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Staff Strike and Thrust** (`kf_stock`): right wrist bent 66 degrees sideways at 1.80 s, over the limit for 29 % of the time
- [ ] **Bow Stance and Kick** (`kf_form`): right foot slides about 17 cm while it stands (0.00 to 1.47 s) at 0.00 s

### Lacrosse

- [ ] **Face-Off** (`lx_faceoff`): left wrist bent 50 degrees sideways at 1.30 s, over the limit for 31 % of the time; right wrist bent 83 degrees up/down at 1.72 s, over the limit for 41 % of the time; left hip forward/back 169 degrees at 0.98 s, beyond the limit for 39 % of the time; forearm in trunk or leg left 5.7 cm at 1.20 s; and 5 more
- [ ] **Ground Ball Scoop** (`lx_scoop`): right wrist bent 71 degrees sideways at 0.53 s, over the limit for 43 % of the time; left wrist bent 60 degrees sideways at 0.13 s, over the limit for 24 % of the time; hand in thigh left 7.4 cm at 0.77 s; forearm in trunk or leg left 6.7 cm at 0.83 s; and 1 more
- [ ] **Overhand Shot** (`lx_schuss`): left wrist bent 83 degrees sideways at 0.68 s, over the limit for 68 % of the time; right wrist bent 87 degrees sideways at 1.38 s, over the limit for 26 % of the time
- [ ] **Catch and Pass** (`lx_fangen`): right wrist bent 76 degrees sideways at 1.95 s, over the limit for 60 % of the time; left wrist bent 56 degrees sideways at 1.35 s, over the limit for 52 % of the time

### Lawn Bowls

- [ ] **Drive** (`r22lb_feuern`): right foot slides about 12 cm while it stands (0.00 to 2.78 s) at 0.00 s

### Leg Rowing

- [ ] **Leg Stroke** (`r64er_zug`): right foot turns 63 degrees at 2.18 s, beyond the limit for 48 % of the time
- [ ] **Wrapping the Leg round the Oar** (`r64er_einhaken`): right foot turns 62 degrees at 2.57 s, beyond the limit for 42 % of the time

### Lezginka

- [ ] **Eagle arms on the balls of the feet** (`r104le_adler`): right foot slides about 7 cm while it stands (0.18 to 0.62 s) at 0.18 s

### Lifesaving

- [ ] **Beach Flags Start** (`ret_flaggen`): left foot slides about 13 cm while it stands (0.00 to 0.87 s) at 0.00 s; right foot slides about 8 cm while it stands (0.87 to 1.50 s) at 0.87 s; body 3.0 cm in the floor at 0.62 s

### Limbo

- [ ] **Under the bar** (`r41li_durch`): left foot slides about 15 cm while it stands (0.58 to 1.77 s) at 0.58 s (2 times); right foot slides about 15 cm while it stands (0.88 to 1.52 s) at 0.88 s (2 times); left foot up/down 48 degrees at 2.22 s, beyond the limit for 39 % of the time; right foot up/down 46 degrees at 1.95 s, beyond the limit for 13 % of the time
- [ ] **Low bar** (`r41li_tief`): left foot slides about 16 cm while it stands (0.72 to 2.37 s) at 0.72 s; right foot slides about 16 cm while it stands (1.02 to 2.13 s) at 1.02 s; left foot up/down 48 degrees at 2.37 s, beyond the limit for 23 % of the time

### Locking

- [ ] **Wrist roll and point** (`r100lk_zeigen`): left foot slides about 10 cm while it stands (2.00 to 4.45 s) at 2.00 s; right foot slides about 9 cm while it stands (4.23 to 4.45 s) at 4.23 s

### Logrolling

- [ ] **Match for Two** (`r64lo_duell`): body 147.1 cm in the floor at 4.78 s; left foot slides about 21 cm while it stands (3.50 to 4.08 s) at 3.50 s

### Longue Paume

- [ ] **Couper: Stopping the Ball** (`r120lp_couper`): left foot slides about 23 cm while it stands (0.70 to 2.62 s) at 0.70 s; right foot slides about 6 cm while it stands (1.00 to 1.72 s) at 1.00 s
- [ ] **Tir (Serve)** (`r120lp_tir`): right foot slides about 20 cm while it stands (0.00 to 2.72 s) at 0.00 s

### Luge

- [ ] **Start** (`rl_start`): left wrist bent 60 degrees sideways at 1.78 s, over the limit for 51 % of the time; right wrist bent 60 degrees sideways at 1.78 s, over the limit for 51 % of the time; hand in trunk or head left 4.4 cm at 4.53 s; hand in trunk or head right 4.4 cm at 4.53 s
- [ ] **Braking** (`rl_bremsen`): forearm in trunk or leg right 7.2 cm at 0.97 s; forearm in trunk or leg left 7.0 cm at 0.95 s

### MMA

- [ ] **Double-Leg Takedown** (`mm_doubleleg`): right foot slides about 8 cm while it stands (1.75 to 3.32 s) at 1.75 s; right knee sideways -17 degrees at 2.00 s, beyond the limit for 38 % of the time; forearm in trunk or leg right 6.3 cm at 1.88 s; arms of A in legs of B 5.9 cm at 2.48 s; and 2 more
- [ ] **Sprawl** (`mm_sprawl`): right foot slides about 17 cm while it stands (0.83 to 2.72 s) at 0.83 s; arms of A in arms of B 5.2 cm at 1.12 s; thigh/hip left of the man: 18 % of the skin out of shape at 1.00 s (usual up to 12 %); thigh/hip left of the woman: 16 % of the skin out of shape at 1.00 s (usual up to 11 %)
- [ ] **Top Position in Guard** (`mm_boden`): right wrist bent 54 degrees sideways at 2.48 s, over the limit for 8 % of the time
- [ ] **Armbar Submission** (`mm_armhebel`): forearm in trunk or leg left 5.3 cm at 0.53 s
- [ ] **Spinning Backfist** (`mm_backfist`): lower legs in each other 5.1 cm at 1.02 s

### Motorsport

- [ ] **Chicane Hang-Off** (`mo_motorrad`): right wrist bent 75 degrees sideways at 2.47 s, over the limit for 76 % of the time; left wrist bent 75 degrees sideways at 3.97 s, over the limit for 65 % of the time; head forward/back -90 degrees at 6.13 s, beyond the limit for 64 % of the time; left foot turns -46 degrees at 1.68 s, beyond the limit for 29 % of the time; and 1 more
- [ ] **Pit Stop Tire Change** (`mo_boxenstopp`): right wrist bent 70 degrees sideways at 2.47 s, over the limit for 100 % of the time; left wrist bent 76 degrees sideways at 2.70 s, over the limit for 81 % of the time; left wrist bent 86 degrees up/down at 2.32 s, over the limit for 30 % of the time
- [ ] **Braking and Left Turn** (`mo_formel`): right wrist bent 45 degrees sideways at 2.38 s, over the limit for 83 % of the time; left wrist bent 43 degrees sideways at 1.42 s, over the limit for 63 % of the time
- [ ] **Kart Cornering** (`mo_kart`): right wrist bent 58 degrees sideways at 2.43 s, over the limit for 91 % of the time

### Mountainboarding

- [ ] **Linked Turns on Grass** (`r82mn_kurven`): right hip turns 87 degrees at 1.42 s, beyond the limit for 14 % of the time

### Muay Thai

- [ ] **Clinch Elbow** (`mt_clinch_ellbogen`): the two bodies lie 5.0 cm inside each other at 0.05 s (5 times); arms of A in arms of B 4.1 cm at 0.88 s
- [ ] **Flying Knee** (`mt_sprungknie`): right foot slides about 7 cm while it stands (1.22 to 2.02 s) at 1.22 s
- [ ] **Jumping Elbow** (`mt_sprungellbogen`): right foot slides about 7 cm while it stands (1.40 to 1.65 s) at 1.40 s

### Mölkky

- [ ] **Standing throw** (`r7mo_wurf`): right foot slides about 7 cm while it stands (0.00 to 1.97 s) at 0.00 s

### Netball

- [ ] **Goal Shot** (`nb_wurf`): right elbow changes 47 degrees in one frame (53 to 6) at 1.52 s; right wrist bent 60 degrees sideways at 0.63 s, over the limit for 34 % of the time; right wrist bent 89 degrees up/down at 0.48 s, over the limit for 8 % of the time
- [ ] **Catch, Pivot, Pass** (`nb_fangen`): right elbow changes 51 degrees in one frame (57 to 6) at 2.35 s; left elbow changes 49 degrees in one frame (59 to 9) at 2.35 s
- [ ] **Shoulder Pass** (`nb_schulterpass`): right wrist bent 57 degrees sideways at 1.00 s, over the limit for 17 % of the time; right wrist bent 80 degrees up/down at 0.48 s, over the limit for 8 % of the time

### Ninepin Bowling

- [ ] **Picking Up the Ball** (`keg_aufnehmen`): right wrist bent 68 degrees sideways at 3.75 s, over the limit for 44 % of the time; left wrist bent 67 degrees sideways at 3.73 s, over the limit for 44 % of the time; right foot slides about 12 cm while it stands (2.20 to 4.62 s) at 2.20 s; lower legs in each other 5.8 cm at 1.80 s
- [ ] **Approach and Release** (`keg_anlauf`): left wrist bent 68 degrees sideways at 0.25 s, over the limit for 20 % of the time; right foot slides about 10 cm while it stands (2.20 to 2.57 s) at 2.20 s; left foot slides about 7 cm while it stands (1.15 to 1.70 s) at 1.15 s; thigh/hip left of the man: 16 % of the skin out of shape at 2.60 s (usual up to 12 %); and 1 more
- [ ] **Standing Release** (`keg_ausfall`): left wrist bent 70 degrees sideways at 0.17 s, over the limit for 15 % of the time; right foot slides about 16 cm while it stands (0.00 to 1.65 s) at 0.00 s (2 times); left hip forward/back 153 degrees at 2.10 s, beyond the limit for 25 % of the time; thigh/hip left of the man: 17 % of the skin out of shape at 2.20 s (usual up to 12 %); and 1 more

### Nordic Walking

- [ ] **Basic Technique** (`nw_technik`): left wrist bent 74 degrees sideways at 0.67 s, over the limit for 30 % of the time; right wrist bent 73 degrees sideways at 0.15 s, over the limit for 30 % of the time

### Obstacle Course Racing

- [ ] **Crawl under the net** (`r7hi_netz`): left foot slides about 8 cm while it stands (0.13 to 1.08 s) at 0.13 s; right foot slides about 6 cm while it stands (0.98 to 1.70 s) at 0.98 s; left hip turns 86 degrees at 1.12 s, beyond the limit for 20 % of the time; right hip turns 86 degrees at 0.27 s, beyond the limit for 20 % of the time

### Ocean Sailing

- [ ] **Climbing the Mast** (`r6hs_mast`): left hip turns 100 degrees at 2.25 s, beyond the limit for 85 % of the time; right hip turns 101 degrees at 2.30 s, beyond the limit for 77 % of the time

### Odissi

- [ ] **Chauka and tribhangi** (`r103od_wechsel`): left foot up/down 46 degrees at 1.98 s, beyond the limit for 20 % of the time; right foot up/down 46 degrees at 4.47 s, beyond the limit for 20 % of the time

### Olympic Wrestling

- [ ] **Arm Drag** (`ri_armzug`): left elbow changes 44 degrees in one frame (51 to 6) at 0.85 s; left wrist bent 64 degrees sideways at 0.87 s, over the limit for 9 % of the time; left foot slides about 15 cm while it stands (1.07 to 2.72 s) at 1.07 s; right wrist bent 53 degrees sideways at 0.40 s, over the limit for 26 % of the time; and 6 more
- [ ] **Gut Wrench** (`ri_durchdreher`): forearm in trunk or leg right 7.4 cm at 1.67 s; upper arm/shoulder left of the man: 27 % of the skin out of shape at 1.40 s (usual up to 16 %); arms of A in trunk of B 6.8 cm at 2.88 s; the two bodies lie 6.3 cm inside each other at 2.90 s (8 times); and 5 more
- [ ] **Double-Leg Takedown** (`ri_beinangriff`): left wrist bent 66 degrees sideways at 1.15 s, over the limit for 12 % of the time; arms of A in legs of B 6.5 cm at 1.43 s; the two bodies lie 6.3 cm inside each other at 1.45 s (2 times); body 4.4 cm in the floor at 1.68 s; and 1 more
- [ ] **Sprawl** (`ri_sprawl`): right foot slides about 11 cm while it stands (1.10 to 2.82 s) at 1.10 s; left foot slides about 7 cm while it stands (1.00 to 2.82 s) at 1.00 s; thigh/hip left of the man: 18 % of the skin out of shape at 0.80 s (usual up to 12 %); thigh/hip left of the woman: 17 % of the skin out of shape at 0.80 s (usual up to 11 %); and 1 more
- [ ] **Single-Leg Takedown** (`ri_einbein`): right foot slides about 7 cm while it stands (0.00 to 1.98 s) at 0.00 s; arms of A in legs of B 5.2 cm at 0.83 s; the two bodies lie 5.4 cm inside each other at 0.85 s (2 times)

### Orienteering

- [ ] **Punching a Control** (`ol_posten`): right wrist bent 65 degrees sideways at 0.88 s, over the limit for 37 % of the time; hand in thigh right 6.8 cm at 2.68 s

### Pair Skating

- [ ] **Overhead Lift** (`r81pl_hebung`): left wrist bent 96 degrees up/down at 1.70 s, over the limit for 50 % of the time; right wrist bent 96 degrees up/down at 4.30 s, over the limit for 50 % of the time
- [ ] **Backward Outside Death Spiral** (`r81pl_spirale`): thigh/hip left of the woman: 16 % of the skin out of shape at 1.60 s (usual up to 11 %)

### Pallone col Bracciale

- [ ] **Serve from the Ramp** (`r63pb_battuta`): in the air from 0.00 to 1.13 s, but the body falls with 0.6 instead of 9.8 m/s2 at 0.00 s

### Para alpine skiing

- [ ] **Giant slalom on the monoski (LW12)** (`r23sk_schwung`): in the air from 0.00 to 2.90 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Monoski start (LW12)** (`r23sk_start`): in the air from 0.00 to 3.72 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Para badminton

- [ ] **Overhead clear from the chair (WH2)** (`r23bm_clear`): right elbow changes 56 degrees in one frame (67 to 11) at 1.07 s

### Para Dance Sport

- [ ] **Basic step in combi** (`r124td_schritt`): left foot slides about 20 cm while it stands (1.53 to 2.40 s) at 1.53 s

### Para Ice Hockey

- [ ] **Double-Pole Push** (`ps_schub`): left wrist bent 58 degrees sideways at 0.35 s, over the limit for 73 % of the time; right wrist bent 58 degrees sideways at 0.35 s, over the limit for 73 % of the time
- [ ] **Wrist Shot** (`ps_schuss`): right wrist bent 90 degrees up/down at 1.78 s, over the limit for 57 % of the time; right wrist bent 44 degrees sideways at 1.28 s, over the limit for 15 % of the time
- [ ] **Turn and Stop** (`ps_kurve`): right wrist bent 43 degrees sideways at 0.57 s, over the limit for 12 % of the time

### Para Snowboard

- [ ] **Banked turn** (`r124sn_kurve`): in the air from 0.00 to 3.32 s, but the body falls with 0.4 instead of 9.8 m/s2 at 0.00 s

### Parkour

- [ ] **Jump and Roll** (`pk_rolle`): left wrist bent 56 degrees sideways at 2.68 s, over the limit for 8 % of the time; forearm in trunk or leg left 6.5 cm at 2.28 s; in the air from 0.00 to 1.57 s, but the body falls with 1.0 instead of 9.8 m/s2 at 0.00 s (2 times); body 3.8 cm in the floor at 2.73 s; and 1 more
- [ ] **Cat Leap Climb-Up** (`pk_aufschwung`): left wrist bent 88 degrees up/down at 2.48 s, over the limit for 9 % of the time; right wrist bent 88 degrees up/down at 2.63 s, over the limit for 8 % of the time; in the air from 0.00 to 3.92 s, but the body falls with -0.4 instead of 9.8 m/s2 at 0.00 s; thigh/hip left of the man: 17 % of the skin out of shape at 2.80 s (usual up to 12 %); and 1 more
- [ ] **Kong Vault over the Box** (`pk_kong`): left wrist bent 94 degrees up/down at 0.93 s, over the limit for 9 % of the time; right wrist bent 94 degrees up/down at 0.93 s, over the limit for 9 % of the time
- [ ] **Underbar** (`pk_unterstange`): in the air from 0.47 to 2.37 s, but the body falls with -0.4 instead of 9.8 m/s2 at 0.47 s
- [ ] **Precision Jump** (`pk_praezision`): in the air from 0.00 to 2.62 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Cat Leap** (`pk_armsprung`): in the air from 0.00 to 2.62 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Wall Run** (`pk_wandlauf`): in the air from 0.47 to 2.52 s, but the body falls with 0.6 instead of 9.8 m/s2 at 0.47 s
- [ ] **Tic-Tac** (`pk_tictac`): forearm in trunk or leg left 4.6 cm at 1.45 s
- [ ] **Dash Vault** (`pk_dash`): forearm in trunk or leg left 4.4 cm at 1.50 s

### Pickleball

- [ ] **Serve** (`pb_aufschlag`): right wrist bent 63 degrees sideways at 0.00 s, over the limit for 35 % of the time; right foot slides about 12 cm while it stands (0.00 to 2.12 s) at 0.00 s
- [ ] **Third Shot Drop** (`pb_drittball`): right wrist bent 48 degrees sideways at 0.00 s, over the limit for 37 % of the time; right foot slides about 7 cm while it stands (0.28 to 2.42 s) at 0.28 s
- [ ] **Overhead Smash** (`pb_ueberkopf`): right wrist bent 66 degrees sideways at 1.48 s, over the limit for 57 % of the time
- [ ] **Dink** (`pb_dink`): right foot slides about 11 cm while it stands (0.43 to 1.53 s) at 0.43 s

### Pilates

- [ ] **Shoulder Bridge** (`pi_bruecke`): left elbow sideways -39 degrees at 0.00 s, beyond the limit for 100 % of the time; right elbow sideways -39 degrees at 0.00 s, beyond the limit for 100 % of the time
- [ ] **Side Kick** (`pi_seitkick`): right wrist bent 85 degrees up/down at 0.00 s, over the limit for 100 % of the time; forearm in trunk or leg right 4.8 cm at 0.00 s
- [ ] **Swimming** (`pi_schwimmen`): in the air from 0.00 to 1.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Platform Tennis

- [ ] **Off the Wire Screen** (`r120pt_draht`): right foot slides about 12 cm while it stands (0.73 to 2.02 s) at 0.73 s

### Pole Dance

- [ ] **Invert** (`po_invert`): left wrist bent 71 degrees sideways at 0.48 s, over the limit for 29 % of the time; right wrist bent 53 degrees sideways at 6.05 s, over the limit for 76 % of the time; forearm in trunk or leg left 9.8 cm at 4.83 s; right foot slides about 8 cm while it stands (0.00 to 0.63 s) at 0.00 s; and 2 more
- [ ] **Fireman Spin** (`po_feuerwehr`): right wrist bent 81 degrees sideways at 0.73 s, over the limit for 84 % of the time; left hip turns -67 degrees at 2.27 s, beyond the limit for 27 % of the time; body 6.9 cm in the floor at 2.85 s; thigh and shin in each other 4.7 cm at 2.95 s; and 2 more
- [ ] **Pole Climb** (`po_klettern`): right wrist bent 70 degrees sideways at 1.95 s, over the limit for 100 % of the time; left wrist bent 68 degrees sideways at 3.50 s, over the limit for 100 % of the time
- [ ] **Gemini Leg Hang** (`po_gemini`): right wrist bent 67 degrees sideways at 4.65 s, over the limit for 22 % of the time; left elbow bends -189 degrees at 4.72 s, beyond the limit for 47 % of the time; left elbow sideways 88 degrees at 1.68 s, beyond the limit for 37 % of the time
- [ ] **Shoulder Mount** (`po_schulter`): right wrist bent 78 degrees sideways at 0.83 s, over the limit for 100 % of the time

### Prellball

- [ ] **Reception** (`r62pr_annahme`): hand in thigh right 5.7 cm at 1.28 s; forearm in trunk or leg right 5.6 cm at 1.28 s
- [ ] **Attack Hit** (`r62pr_angriff`): right foot slides about 15 cm while it stands (0.00 to 1.57 s) at 0.00 s

### Pro Wrestling

- [ ] **Top-Rope Elbow Drop** (`n2w_elbow`): right wrist bent 63 degrees sideways at 1.97 s, over the limit for 43 % of the time; forearm in head right 7.1 cm at 2.75 s; right elbow sideways -69 degrees at 1.88 s, beyond the limit for 18 % of the time; upper arm/shoulder right of the man: 23 % of the skin out of shape at 2.20 s (usual up to 17 %)
- [ ] **Vertical Suplex** (`n2w_suplex`): left wrist bent 67 degrees sideways at 1.52 s, over the limit for 9 % of the time; right foot slides about 15 cm while it stands (0.00 to 3.72 s) at 0.00 s; left wrist bent 58 degrees sideways at 1.68 s, over the limit for 11 % of the time
- [ ] **Body Slam** (`n2w_slam`): right wrist bent 44 degrees sideways at 2.25 s, over the limit for 15 % of the time; arms of A in legs of B 6.4 cm at 2.35 s; the two bodies lie 5.5 cm inside each other at 2.35 s; arms of B in arms of A 4.2 cm at 2.32 s
- [ ] **Rope Rebound** (`n2w_seile`): left foot slides about 9 cm while it stands (1.20 to 1.47 s) at 1.20 s; left wrist bent 48 degrees sideways at 1.00 s, over the limit for 23 % of the time; right wrist bent 46 degrees sideways at 1.00 s, over the limit for 22 % of the time
- [ ] **Clothesline** (`n2w_clothesline`): left wrist bent 62 degrees sideways at 0.92 s, over the limit for 18 % of the time; arms of B in arms of A 4.8 cm at 0.70 s; body 2.6 cm in the floor at 1.23 s
- [ ] **Flying Crossbody** (`n2w_crossbody`): arms of B in arms of A 4.6 cm at 1.75 s; arms of B in legs of A 4.3 cm at 1.77 s; arms of A in arms of B 4.1 cm at 1.75 s
- [ ] **Dropkick** (`n2w_dropkick`): body 2.5 cm in the floor at 1.52 s

### Quadball

- [ ] **Shot through the hoop** (`r9qu_wurf`): right foot slides about 9 cm while it stands (0.40 to 1.32 s) at 0.40 s

### Quoits

- [ ] **Throw at the hob** (`r123qu_wurf`): right foot slides about 8 cm while it stands (0.00 to 1.90 s) at 0.00 s

### Racquetball

- [ ] **Drive Serve** (`rq_aufschlag`): right foot slides about 23 cm while it stands (0.80 to 2.20 s) at 0.80 s; right wrist bent 51 degrees sideways at 1.95 s, over the limit for 16 % of the time
- [ ] **Forehand** (`rq_vorhand`): right foot slides about 12 cm while it stands (0.00 to 2.42 s) at 0.00 s; right wrist bent 51 degrees sideways at 1.62 s, over the limit for 17 % of the time
- [ ] **Backhand** (`rq_rueckhand`): left foot slides about 12 cm while it stands (0.00 to 2.42 s) at 0.00 s

### Rafting

- [ ] **High Side** (`raft_hochseite`): left wrist bent 65 degrees sideways at 1.30 s, over the limit for 30 % of the time; lower legs in each other 6.3 cm at 1.75 s; left foot tilts 53 degrees at 0.80 s, beyond the limit for 22 % of the time; thigh and shin in each other 6.1 cm at 1.40 s
- [ ] **Stern Steering** (`raft_steuern`): left wrist bent 75 degrees sideways at 1.80 s, over the limit for 100 % of the time
- [ ] **Forward Stroke** (`raft_zug`): left wrist bent 61 degrees sideways at 1.12 s, over the limit for 67 % of the time

### Rasenkraftsport (German Throwing Sports)

- [ ] **Standing hammer throw** (`r101rk_hammer`): left foot slides about 10 cm while it stands (0.00 to 5.48 s) at 0.00 s; right wrist bent 42 degrees sideways at 3.02 s, over the limit for 20 % of the time
- [ ] **Weight throw** (`r101rk_gewicht`): left foot slides about 9 cm while it stands (1.55 to 3.70 s) at 1.55 s

### Real Tennis

- [ ] **Cut Forehand** (`r61jp_vorhand`): right foot slides about 14 cm while it stands (0.27 to 1.87 s) at 0.27 s

### Reformer Pilates

- [ ] **Frog in straps** (`r101rp_schlaufen`): in the air from 0.00 to 4.80 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Footwork** (`r101rp_fuss`): in the air from 0.00 to 4.90 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Knee stretch** (`r101rp_knie`): in the air from 0.00 to 6.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Rhythmic Gymnastics

- [ ] **Hoop Toss** (`rs_reifen`): left foot slides about 17 cm while it stands (0.00 to 4.02 s) at 0.00 s; right foot slides about 17 cm while it stands (0.90 to 4.02 s) at 0.90 s

### Roller Derby

- [ ] **Hip Check** (`rd_hipcheck`): arms of B in arms of A 4.2 cm at 1.48 s; arms of A in arms of B 4.1 cm at 1.43 s
- [ ] **Crossovers in the Turn** (`rd_kurve`): in the air from 0.00 to 1.83 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Rounders

- [ ] **One-Handed Hit** (`r61ro_schlag`): right foot slides about 9 cm while it stands (0.00 to 2.02 s) at 0.00 s
- [ ] **Bowl** (`r61ro_wurf`): right foot slides about 7 cm while it stands (0.00 to 1.20 s) at 0.00 s

### Roundnet

- [ ] **Serve** (`rnd_aufschlag`): right foot slides about 8 cm while it stands (0.00 to 1.55 s) at 0.00 s

### Rowing

- [ ] **Double Sculls** (`ru_zweier`): right wrist bent 42 degrees sideways at 1.50 s, over the limit for 52 % of the time; right wrist bent 42 degrees sideways at 1.50 s, over the limit for 52 % of the time; left wrist bent 42 degrees sideways at 1.50 s, over the limit for 51 % of the time; left wrist bent 42 degrees sideways at 1.50 s, over the limit for 51 % of the time; and 15 more
- [ ] **Sweep Stroke** (`ru_riemen`): right wrist bent 84 degrees sideways at 0.98 s, over the limit for 48 % of the time; left wrist bent 46 degrees sideways at 0.08 s, over the limit for 44 % of the time; right hip forward/back 173 degrees at 0.03 s, beyond the limit for 34 % of the time; left hip forward/back 170 degrees at 0.03 s, beyond the limit for 33 % of the time; and 4 more
- [ ] **Sculling Stroke** (`ru_skull`): right hip forward/back 169 degrees at 1.65 s, beyond the limit for 27 % of the time; left hip forward/back 169 degrees at 1.65 s, beyond the limit for 26 % of the time; thigh/hip left of the man: 17 % of the skin out of shape at 0.00 s (usual up to 12 %); thigh/hip left of the woman: 16 % of the skin out of shape at 0.00 s (usual up to 11 %); and 2 more
- [ ] **Rowing Machine Stroke** (`ru_schlag`): in the air from 0.00 to 2.30 s, but the body falls with -0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Rowing Machine Start** (`ru_start`): in the air from 0.00 to 5.72 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### Rucking

- [ ] **Brisk ruck walk** (`r101ru_marsch`): left foot slides about 6 cm while it stands (0.58 to 1.07 s) at 0.58 s; right foot slides about 6 cm while it stands (0.05 to 0.55 s) at 0.05 s

### Rugby

- [ ] **Scrum** (`rb_gedraenge`): right foot slides about 12 cm while it stands (1.00 to 2.50 s) at 1.00 s; left foot slides about 10 cm while it stands (1.02 to 2.60 s) at 1.02 s; right foot slides about 10 cm while it stands (1.02 to 3.00 s) at 1.02 s; left foot slides about 10 cm while it stands (1.02 to 2.90 s) at 1.02 s; and 3 more
- [ ] **Spin Pass** (`rb_pass`): left wrist bent 63 degrees sideways at 1.22 s, over the limit for 26 % of the time; right wrist bent 41 degrees sideways at 1.10 s, over the limit for 51 % of the time; right elbow sideways -55 degrees at 1.07 s, beyond the limit for 37 % of the time; in the air from 0.53 to 0.80 s, but the body falls with 2.9 instead of 9.8 m/s2 at 0.53 s (4 times)
- [ ] **Lineout Throw** (`rb_einwurf`): left wrist bent 57 degrees sideways at 1.02 s, over the limit for 19 % of the time; right wrist bent 57 degrees sideways at 1.02 s, over the limit for 19 % of the time; left wrist bent 80 degrees up/down at 0.23 s, over the limit for 14 % of the time; right wrist bent 80 degrees up/down at 0.23 s, over the limit for 14 % of the time
- [ ] **Side Tackle** (`rb_tackle`): left elbow sideways 33 degrees at 2.40 s, beyond the limit for 20 % of the time; arms of A in legs of B 4.2 cm at 1.43 s
- [ ] **Punt** (`rb_kick`): right wrist bent 43 degrees sideways at 0.37 s, over the limit for 22 % of the time
- [ ] **Sidestep** (`rb_sidestep`): lower legs in each other 6.5 cm at 1.53 s

### Sailing

- [ ] **Roll Tack** (`se_rollwende`): right wrist bent 73 degrees sideways at 1.18 s, over the limit for 52 % of the time; left wrist bent 56 degrees sideways at 5.52 s, over the limit for 53 % of the time; forearm in trunk or leg right 10.0 cm at 4.48 s; forearm in trunk or leg left 9.8 cm at 4.37 s; and 6 more
- [ ] **Jibe** (`se_halse`): left wrist bent 66 degrees sideways at 2.35 s, over the limit for 80 % of the time; right wrist bent 66 degrees sideways at 1.55 s, over the limit for 58 % of the time; forearm in trunk or leg right 10.7 cm at 3.07 s; hand in trunk or head left 5.7 cm at 2.12 s; and 6 more
- [ ] **Trapeze and Tack** (`se_trapez`): right wrist bent 62 degrees sideways at 2.85 s, over the limit for 63 % of the time; left wrist bent 44 degrees sideways at 1.52 s, over the limit for 52 % of the time; hand in thigh right 5.8 cm at 1.62 s; hand in thigh left 4.3 cm at 3.07 s; and 1 more
- [ ] **Sail Pumping** (`se_pumpen`): right wrist bent 73 degrees sideways at 0.45 s, over the limit for 100 % of the time; left wrist bent 46 degrees sideways at 0.90 s, over the limit for 100 % of the time
- [ ] **Hiking Out** (`se_ausreiten`): right wrist bent 61 degrees sideways at 2.40 s, over the limit for 100 % of the time

### Sambo

- [ ] **Hip Throw with Over-Back Grip** (`sa_wurf`): right wrist bent 69 degrees sideways at 0.15 s, over the limit for 17 % of the time; left wrist bent 64 degrees sideways at 1.52 s, over the limit for 28 % of the time; left wrist bent 63 degrees sideways at 0.10 s, over the limit for 17 % of the time; right elbow sideways -53 degrees at 0.83 s, beyond the limit for 28 % of the time; and 6 more
- [ ] **Kneebar** (`sa_kniehebel`): left wrist bent 46 degrees sideways at 4.00 s, over the limit for 100 % of the time; left elbow sideways 49 degrees at 4.00 s, beyond the limit for 100 % of the time; right hip turns 95 degrees at 2.13 s, beyond the limit for 51 % of the time; body 7.7 cm in the floor at 3.43 s (3 times); and 3 more
- [ ] **Achilles Lock** (`sa_fusshebel`): left wrist bent 73 degrees sideways at 4.20 s, over the limit for 29 % of the time; left hip turns 121 degrees at 0.00 s, beyond the limit for 100 % of the time; right elbow sideways -22 degrees at 2.18 s, beyond the limit for 47 % of the time; right wrist bent 48 degrees sideways at 4.17 s, over the limit for 15 % of the time

### Sandboarding

- [ ] **Climbing the Dune** (`r81sa_aufstieg`): body 52.9 cm in the floor at 0.03 s (4 times); left foot slides about 10 cm while it stands (0.00 to 0.80 s) at 0.00 s (2 times); right foot slides about 10 cm while it stands (0.62 to 1.42 s) at 0.62 s; in the air from 2.10 to 3.73 s, but the body falls with 0.1 instead of 9.8 m/s2 at 2.10 s
- [ ] **Turns on the Dune** (`r81sa_abfahrt`): body 587.9 cm in the floor at 4.60 s; in the air from 0.00 to 2.28 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s

### Sardana

- [ ] **Long steps: llargs** (`r104sa_llargs`): left foot slides about 14 cm while it stands (7.93 to 8.70 s) at 7.93 s (6 times); right foot slides about 14 cm while it stands (3.27 to 4.03 s) at 3.27 s (6 times); left foot slides about 14 cm while it stands (7.93 to 8.70 s) at 7.93 s (6 times); right foot slides about 14 cm while it stands (3.27 to 4.03 s) at 3.27 s (6 times)

### Schuhplattler

- [ ] **Fast six** (`r41sp_schnell`): right elbow changes 43 degrees in one frame (19 to 62) at 0.07 s (4 times)

### Sheaf Toss

- [ ] **Spearing the Sheaf** (`r84gh_aufnehmen`): right foot slides about 6 cm while it stands (0.00 to 2.78 s) at 0.00 s
- [ ] **Toss over the Bar** (`r84gh_wurf`): upper arm/shoulder right of the man: 23 % of the skin out of shape at 1.60 s (usual up to 17 %)

### Short Track

- [ ] **Relay Push Exchange** (`st_staffel`): left wrist bent 46 degrees sideways at 0.00 s, over the limit for 68 % of the time; left wrist bent 58 degrees sideways at 1.02 s, over the limit for 18 % of the time; right wrist bent 57 degrees sideways at 1.02 s, over the limit for 17 % of the time; right foot up/down 73 degrees at 1.08 s, beyond the limit for 50 % of the time; and 1 more
- [ ] **Inside Pass** (`st_ueberholen`): left wrist bent 81 degrees up/down at 0.52 s, over the limit for 100 % of the time; left wrist bent 81 degrees up/down at 0.10 s, over the limit for 100 % of the time; body 3.3 cm in the floor at 0.68 s (3 times); body 3.3 cm in the floor at 0.27 s (3 times)
- [ ] **Tight Turn, Hand on Ice** (`st_kurve`): left wrist bent 84 degrees up/down at 0.45 s, over the limit for 100 % of the time; in the air from 0.00 to 0.42 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s (2 times)
- [ ] **Start** (`st_start`): in the air from 0.00 to 2.23 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s; right hip turns 103 degrees at 0.95 s, beyond the limit for 11 % of the time; left hip turns 101 degrees at 0.75 s, beyond the limit for 10 % of the time

### Sidecar Racing

- [ ] **Left-Hander: Over the Rear Wheel** (`r82sg_links`): right hip turns 95 degrees at 1.35 s, beyond the limit for 62 % of the time; right foot turns -55 degrees at 3.77 s, beyond the limit for 25 % of the time; arms of B in trunk of A 4.1 cm at 0.77 s

### Sitting Volleyball

- [ ] **Seated Block** (`si_block`): left wrist bent 81 degrees sideways at 1.52 s, over the limit for 25 % of the time; right wrist bent 79 degrees sideways at 1.52 s, over the limit for 30 % of the time
- [ ] **Sliding Forearm Pass** (`si_bagger`): right wrist bent 58 degrees sideways at 0.50 s, over the limit for 9 % of the time; arms in each other 4.0 cm at 0.90 s
- [ ] **Seated Spike** (`si_angriff`): right wrist bent 52 degrees sideways at 1.38 s, over the limit for 17 % of the time

### Skateboard

- [ ] **Kickturn** (`sk_kickturn`): in the air from 0.00 to 2.72 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Pushing** (`sk_anschieben`): in the air from 0.68 to 2.48 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.68 s (2 times)
- [ ] **Backside 180** (`sk_180`): in the air from 0.00 to 2.47 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Ollie** (`sk_ollie`): in the air from 0.00 to 2.42 s, but the body falls with 0.2 instead of 9.8 m/s2 at 0.00 s
- [ ] **Kickflip** (`sk_kickflip`): in the air from 0.00 to 2.48 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Heelflip** (`sk_heelflip`): in the air from 0.00 to 2.48 s, but the body falls with 0.3 instead of 9.8 m/s2 at 0.00 s

### Skeleton

- [ ] **Cornering** (`skel_fahrt`): left wrist bent 76 degrees sideways at 0.72 s, over the limit for 100 % of the time; right wrist bent 76 degrees sideways at 0.55 s, over the limit for 100 % of the time; left wrist bent 89 degrees up/down at 1.90 s, over the limit for 95 % of the time; right wrist bent 89 degrees up/down at 2.92 s, over the limit for 95 % of the time
- [ ] **Braking** (`skel_bremsen`): right wrist bent 79 degrees sideways at 0.38 s, over the limit for 58 % of the time; left wrist bent 79 degrees sideways at 0.38 s, over the limit for 57 % of the time; right elbow sideways -43 degrees at 1.85 s, beyond the limit for 20 % of the time; left elbow sideways -45 degrees at 1.85 s, beyond the limit for 16 % of the time; and 2 more
- [ ] **Steering** (`skel_lenken`): left wrist bent 82 degrees sideways at 1.23 s, over the limit for 100 % of the time; right wrist bent 82 degrees sideways at 2.92 s, over the limit for 100 % of the time
- [ ] **Start** (`skel_start`): right wrist bent 81 degrees sideways at 4.05 s, over the limit for 24 % of the time; left wrist bent 76 degrees sideways at 3.53 s, over the limit for 24 % of the time; left wrist bent 94 degrees up/down at 3.57 s, over the limit for 20 % of the time

### Ski Jumping

- [ ] **Inrun Position** (`sj_anfahrt`): in the air from 0.00 to 1.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s; forearm in trunk or leg right 4.3 cm at 1.48 s; forearm in trunk or leg left 4.1 cm at 1.52 s
- [ ] **Inrun and Takeoff** (`sj_absprung`): left foot up/down 47 degrees at 3.20 s, beyond the limit for 10 % of the time; right foot up/down 47 degrees at 3.20 s, beyond the limit for 10 % of the time
- [ ] **Flight and Telemark** (`sj_landung`): right foot up/down 47 degrees at 0.62 s, beyond the limit for 17 % of the time

### Ski Mountaineering

- [ ] **Kick Turn** (`bs_kehre`): left wrist bent 94 degrees sideways at 0.38 s, over the limit for 18 % of the time; right wrist bent 69 degrees sideways at 2.52 s, over the limit for 10 % of the time; upper arm/shoulder left of the man: 20 % of the skin out of shape at 0.80 s (usual up to 16 %)
- [ ] **Bootpack, Skis on Pack** (`bs_tragen`): left wrist bent 58 degrees sideways at 0.43 s, over the limit for 55 % of the time; right wrist bent 58 degrees sideways at 0.97 s, over the limit for 55 % of the time
- [ ] **Skinning Uphill** (`bs_steigen`): left wrist bent 55 degrees sideways at 0.60 s, over the limit for 55 % of the time; right wrist bent 55 degrees sideways at 1.27 s, over the limit for 54 % of the time

### Slackline

- [ ] **Butt Bounce** (`sl_sitz`): in the air from 0.00 to 2.35 s, but the body falls with -1.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Slackline Walk** (`sl_gehen`): in the air from 0.00 to 6.62 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### Snow Tubing

- [ ] **Seated Spin** (`r81st_sitz`): body 311.0 cm in the floor at 4.60 s; in the air from 0.00 to 2.58 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Belly Start** (`r81st_bauch`): in the air from 0.00 to 0.35 s, but the body falls with -0.7 instead of 9.8 m/s2 at 0.00 s (2 times)

### Snowboard

- [ ] **Carved Turn** (`sb_carving`): in the air from 0.00 to 1.03 s, but the body falls with 0.6 instead of 9.8 m/s2 at 0.00 s (2 times)
- [ ] **Method Grab** (`sb_grab`): left elbow sideways -45 degrees at 1.75 s, beyond the limit for 17 % of the time

### Snowboard Halfpipe

- [ ] **Method Air** (`r81hp_method`): body 927.5 cm in the floor at 3.75 s (4 times); right foot up/down 50 degrees at 2.07 s, beyond the limit for 17 % of the time
- [ ] **Drop-In** (`r81hp_dropin`): body 770.3 cm in the floor at 2.95 s; in the air from 0.00 to 1.27 s, but the body falls with 3.0 instead of 9.8 m/s2 at 0.00 s

### Snowkiting

- [ ] **Kite Jump** (`r81sk_sprung`): left foot up/down 50 degrees at 1.08 s, beyond the limit for 10 % of the time

### Soft Tennis

- [ ] **Same-Face Backhand** (`r120st_rueckhand`): left foot slides about 12 cm while it stands (0.47 to 1.30 s) at 0.47 s
- [ ] **Forehand** (`r120st_vorhand`): right foot slides about 10 cm while it stands (0.47 to 1.28 s) at 0.47 s
- [ ] **Underhand Cut Serve** (`r120st_cut`): right foot slides about 10 cm while it stands (0.00 to 1.42 s) at 0.00 s

### Softball

- [ ] **Slap Hit** (`so_slap`): right wrist bent 83 degrees sideways at 0.92 s, over the limit for 57 % of the time; left wrist bent 65 degrees sideways at 1.15 s, over the limit for 16 % of the time; lower legs in each other 5.3 cm at 1.33 s
- [ ] **Long Outfield Throw** (`so_wurf`): right foot slides about 7 cm while it stands (2.00 to 2.62 s) at 2.00 s

### Speed Skating

- [ ] **Gliding Stride** (`es_gleiten`): right wrist bent 42 degrees sideways at 0.65 s, over the limit for 100 % of the time; left wrist bent 41 degrees sideways at 1.52 s, over the limit for 100 % of the time; in the air from 0.00 to 1.80 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Finish Lunge** (`es_ziel`): right foot up/down 60 degrees at 0.47 s, beyond the limit for 62 % of the time; in the air from 0.00 to 2.62 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Crossover Turn** (`es_kurve`): in the air from 0.00 to 2.10 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Start** (`es_start`): in the air from 0.00 to 2.42 s, but the body falls with -0.0 instead of 9.8 m/s2 at 0.00 s

### Sprint

- [ ] **Block Start** (`start`): hand in thigh right 6.5 cm at 0.53 s; in the air from 0.00 to 0.85 s, but the body falls with -1.2 instead of 9.8 m/s2 at 0.00 s; hand in trunk or head right 5.2 cm at 0.82 s
- [ ] **Acceleration** (`sprint_antritt`): left knee changes 32 degrees in one frame (41 to 9) at 0.35 s (5 times)

### Squash

- [ ] **Forehand Drop** (`sq_drop`): right wrist bent 79 degrees up/down at 0.63 s, over the limit for 14 % of the time; forearm in trunk or leg right 4.4 cm at 1.18 s
- [ ] **Volley** (`sq_volley`): right foot slides about 8 cm while it stands (0.00 to 1.82 s) at 0.00 s
- [ ] **Boast** (`sq_boast`): lower legs in each other 5.9 cm at 0.42 s
- [ ] **Lob Serve** (`sq_aufschlag`): lower legs in each other 5.4 cm at 1.72 s

### Stair Running

- [ ] **Two Steps with Handrail** (`r84tl_doppel`): body 14.7 cm in the floor at 0.15 s (3 times)
- [ ] **Step by Step** (`r84tl_einzeln`): body 6.9 cm in the floor at 0.05 s (2 times)

### Stand-up Paddling

- [ ] **Forward Stroke** (`sup_zug`): right wrist bent 56 degrees sideways at 1.12 s, over the limit for 100 % of the time; left wrist bent 51 degrees sideways at 1.48 s, over the limit for 47 % of the time; the loop does not close: 28 degrees between the last and the first picture at 1.50 s; forearm in head left 7.6 cm at 1.30 s; and 1 more
- [ ] **Pivot Turn** (`sup_wende`): left wrist bent 83 degrees sideways at 2.63 s, over the limit for 100 % of the time; right wrist bent 81 degrees sideways at 0.68 s, over the limit for 43 % of the time
- [ ] **Kneeling Paddle** (`sup_kniend`): left wrist bent 50 degrees sideways at 1.50 s, over the limit for 97 % of the time; right wrist bent 59 degrees sideways at 1.00 s, over the limit for 38 % of the time
- [ ] **Sweep Stroke** (`sup_bogen`): right wrist bent 69 degrees sideways at 0.00 s, over the limit for 69 % of the time
- [ ] **Beach Start** (`sup_start`): right wrist bent 49 degrees sideways at 2.35 s, over the limit for 22 % of the time
- [ ] **Standing Up** (`sup_aufstehen`): right hip forward/back 156 degrees at 1.50 s, beyond the limit for 14 % of the time

### Standing High Jump

- [ ] **Tuck Jump** (`r84sh_hocke`): in the air from 1.13 to 3.02 s, but the body falls with -1.3 instead of 9.8 m/s2 at 1.13 s
- [ ] **Side-On Scissors** (`r84sh_schere`): in the air from 1.15 to 3.12 s, but the body falls with -1.1 instead of 9.8 m/s2 at 1.15 s

### Stone Lifting

- [ ] **Bavarian stone lift** (`r101sh_lupfen`): in the air from 0.00 to 5.40 s, but the body falls with 0.1 instead of 9.8 m/s2 at 0.00 s

### Stretching

- [ ] **World's Greatest Stretch** (`de_groesste`): right wrist bent 82 degrees up/down at 2.88 s, over the limit for 67 % of the time; left wrist bent 85 degrees up/down at 4.75 s, over the limit for 46 % of the time; thigh/hip left of the woman: 16 % of the skin out of shape at 1.00 s (usual up to 11 %); thigh/hip left of the man: 16 % of the skin out of shape at 2.00 s (usual up to 12 %)
- [ ] **Cat-Cow** (`de_katze`): left wrist bent 86 degrees up/down at 0.00 s, over the limit for 68 % of the time; right wrist bent 86 degrees up/down at 0.00 s, over the limit for 68 % of the time
- [ ] **Kneeling Hip Flexor Stretch** (`de_hueftbeuger`): forearm in trunk or leg right 8.3 cm at 0.00 s; hand in trunk or head right 7.3 cm at 0.00 s; hand in thigh right 5.1 cm at 5.60 s
- [ ] **Sleeper Stretch** (`de_sleeper`): left wrist bent 56 degrees sideways at 0.02 s, over the limit for 100 % of the time; in the air from 1.68 to 6.85 s, but the body falls with 0.0 instead of 9.8 m/s2 at 1.68 s (2 times)
- [ ] **Seated Twist** (`de_drehsitz`): right wrist bent 91 degrees up/down at 6.17 s, over the limit for 100 % of the time; lower legs in each other 4.2 cm at 0.00 s
- [ ] **Overhead Triceps Stretch** (`de_trizeps`): left wrist bent 82 degrees up/down at 0.00 s, over the limit for 18 % of the time; forearm in head left 5.7 cm at 7.63 s; arms in each other 4.2 cm at 8.17 s
- [ ] **Child's Pose** (`de_kind`): left foot slides about 8 cm while it stands (0.00 to 9.00 s) at 0.00 s; right foot slides about 8 cm while it stands (0.00 to 9.00 s) at 0.00 s
- [ ] **Inchworm** (`de_raupe`): right wrist bent 85 degrees up/down at 4.28 s, over the limit for 29 % of the time; left wrist bent 81 degrees up/down at 4.60 s, over the limit for 23 % of the time
- [ ] **Straight-Knee Calf Stretch** (`de_wade_gerade`): left wrist bent 81 degrees up/down at 0.00 s, over the limit for 8 % of the time; right wrist bent 81 degrees up/down at 0.00 s, over the limit for 8 % of the time
- [ ] **Wrist Flexor Stretch** (`de_hand_beuger`): left wrist bent 68 degrees sideways at 0.00 s, over the limit for 33 % of the time
- [ ] **Knee to Chest** (`de_knie_brust`): right wrist bent 42 degrees sideways at 0.00 s, over the limit for 100 % of the time
- [ ] **Figure-Four Stretch** (`de_vier`): hand in thigh right 5.6 cm at 0.00 s; forearm in trunk or leg right 4.3 cm at 1.33 s
- [ ] **Standing Quad Stretch** (`de_quad_stand`): right wrist bent 56 degrees sideways at 1.58 s, over the limit for 14 % of the time
- [ ] **Side-Lying Quad Stretch** (`de_quad_seite`): right wrist bent 42 degrees sideways at 0.00 s, over the limit for 11 % of the time
- [ ] **Side-to-Side Leg Swings** (`de_beinpendel_seit`): lower legs in each other 4.7 cm at 1.65 s
- [ ] **Butterfly Stretch** (`de_schmetterling`): body 2.7 cm in the floor at 5.82 s (8 times)
- [ ] **Seated Hamstring Stretch** (`de_ham_sitz`): lower legs in each other 4.5 cm at 1.87 s
- [ ] **Supine Twist** (`de_drehung_liegen`): hand in thigh left 4.0 cm at 0.53 s

### Strongman

- [ ] **Tire Flip** (`sm_reifen`): left wrist bent 82 degrees up/down at 0.35 s, over the limit for 21 % of the time; right wrist bent 82 degrees up/down at 2.32 s, over the limit for 21 % of the time; right wrist bent 41 degrees sideways at 2.47 s, over the limit for 11 % of the time; left wrist bent 41 degrees sideways at 2.47 s, over the limit for 10 % of the time
- [ ] **Yoke Walk** (`sm_yoke`): left wrist bent 43 degrees sideways at 0.08 s, over the limit for 100 % of the time; right wrist bent 43 degrees sideways at 0.42 s, over the limit for 100 % of the time
- [ ] **Atlas Stone** (`sm_stein`): left wrist bent 89 degrees up/down at 3.82 s, over the limit for 8 % of the time; right wrist bent 89 degrees up/down at 3.82 s, over the limit for 8 % of the time

### Sumo

- [ ] **Oshi-dashi** (`su_tachiai`): right foot slides about 9 cm while it stands (3.13 to 3.35 s) at 3.13 s; left wrist bent 82 degrees up/down at 1.63 s, over the limit for 34 % of the time; right wrist bent 80 degrees up/down at 1.50 s, over the limit for 36 % of the time; left wrist bent 79 degrees up/down at 1.50 s, over the limit for 36 % of the time; and 3 more
- [ ] **Teppo** (`su_teppo`): left foot slides about 24 cm while it stands (0.00 to 3.00 s) at 0.00 s; right foot slides about 24 cm while it stands (0.00 to 3.00 s) at 0.00 s
- [ ] **Yori-kiri** (`su_yorikiri`): arms of B in trunk of A 5.4 cm at 1.08 s; arms of B in arms of A 4.6 cm at 1.80 s; arms of A in arms of B 4.1 cm at 2.50 s

### Surfing

- [ ] **Duck Dive** (`su_ducktauchen`): left wrist bent 73 degrees sideways at 0.43 s, over the limit for 89 % of the time; right wrist bent 73 degrees sideways at 0.43 s, over the limit for 89 % of the time
- [ ] **Paddling** (`su_paddeln`): left wrist bent 86 degrees up/down at 0.88 s, over the limit for 14 % of the time; right wrist bent 86 degrees up/down at 0.27 s, over the limit for 14 % of the time; left wrist bent 42 degrees sideways at 0.68 s, over the limit for 18 % of the time; right wrist bent 42 degrees sideways at 0.07 s, over the limit for 18 % of the time
- [ ] **Pop-Up** (`su_popup`): right wrist bent 84 degrees up/down at 0.75 s, over the limit for 16 % of the time; left wrist bent 81 degrees up/down at 0.68 s, over the limit for 11 % of the time
- [ ] **Cutback** (`su_cutback`): right hip turns 106 degrees at 1.42 s, beyond the limit for 19 % of the time

### Swimming

- [ ] **Open Turn** (`sw_offenewende`): right wrist bent 88 degrees up/down at 0.95 s, over the limit for 18 % of the time

### Swimrun

- [ ] **Exit over the Rocks** (`r84sr_ausstieg`): in the air from 1.00 to 3.62 s, but the body falls with 0.4 instead of 9.8 m/s2 at 1.00 s

### Swiss Wrestling

- [ ] **Kurz** (`swi_kurz`): left wrist bent 56 degrees sideways at 0.95 s, over the limit for 83 % of the time; right foot slides about 12 cm while it stands (0.70 to 3.92 s) at 0.70 s; left foot slides about 8 cm while it stands (2.13 to 3.92 s) at 2.13 s; arms of B in arms of A 5.2 cm at 0.63 s; and 2 more

### Table Tennis

- [ ] **Forehand Serve** (`tt_aufschlag`): right wrist bent 60 degrees sideways at 1.13 s, over the limit for 23 % of the time

### Tai Chi

- [ ] **Part the Wild Horse's Mane** (`tc_maehne`): left foot slides about 18 cm while it stands (0.00 to 1.28 s) at 0.00 s; right foot slides about 12 cm while it stands (0.00 to 6.78 s) at 0.00 s (2 times)
- [ ] **Stepping Cloud Hands** (`tc_wolken`): left foot slides about 7 cm while it stands (0.00 to 0.82 s) at 0.00 s (2 times); right foot slides about 7 cm while it stands (0.00 to 3.82 s) at 0.00 s (2 times)

### Tambourelli

- [ ] **Overhead Stroke** (`r120ta_ueberkopf`): left foot slides about 18 cm while it stands (0.70 to 2.22 s) at 0.70 s; right foot slides about 9 cm while it stands (1.48 to 2.22 s) at 1.48 s
- [ ] **Underarm Serve** (`r120ta_aufschlag`): right foot slides about 7 cm while it stands (0.00 to 2.32 s) at 0.00 s

### Tamburello

- [ ] **Overhead return** (`r9ta_ueber`): right foot slides about 11 cm while it stands (0.40 to 1.32 s) at 0.40 s
- [ ] **Serve** (`r9ta_aufschlag`): right foot slides about 8 cm while it stands (0.00 to 1.43 s) at 0.00 s

### Tango

- [ ] **Basic step in eight** (`r4tg_grundschritt`): left foot slides about 9 cm while it stands (2.23 to 3.37 s) at 2.23 s (2 times); left foot slides about 8 cm while it stands (5.35 to 6.22 s) at 5.35 s (2 times); right foot slides about 6 cm while it stands (0.00 to 0.63 s) at 0.00 s

### Tchoukball

- [ ] **Low Defence** (`r1tc_abwehr`): right foot slides about 13 cm while it stands (0.00 to 1.83 s) at 0.00 s; forearm in trunk or leg left 4.2 cm at 1.47 s
- [ ] **Jump Shot at the Rebound Frame** (`r1tc_wurf`): left knee changes 31 degrees in one frame (41 to 10) at 0.90 s (2 times)

### Tennis

- [ ] **Backhand Slice** (`te_slice`): left wrist bent 57 degrees sideways at 0.70 s, over the limit for 16 % of the time; left foot slides about 8 cm while it stands (0.27 to 1.42 s) at 0.27 s; right foot slides about 7 cm while it stands (0.63 to 1.80 s) at 0.63 s
- [ ] **Two-Handed Backhand** (`rueckhand`): right wrist bent 51 degrees sideways at 0.70 s, over the limit for 46 % of the time; left wrist bent 55 degrees sideways at 1.50 s, over the limit for 22 % of the time; hand in thigh left 4.7 cm at 0.82 s
- [ ] **Jumping Overhead Smash** (`te_smash`): right foot slides about 8 cm while it stands (1.58 to 2.42 s) at 1.58 s; left foot slides about 6 cm while it stands (1.97 to 2.42 s) at 1.97 s; right wrist bent 42 degrees sideways at 1.22 s, over the limit for 10 % of the time
- [ ] **Forehand** (`vorhand`): right foot slides about 17 cm while it stands (0.27 to 2.02 s) at 0.27 s; right wrist bent 48 degrees sideways at 1.03 s, over the limit for 11 % of the time
- [ ] **One-Handed Backhand** (`te_einhand`): left foot slides about 12 cm while it stands (0.27 to 1.13 s) at 0.27 s
- [ ] **Return of Serve** (`te_return`): right foot slides about 11 cm while it stands (1.23 to 2.12 s) at 1.23 s (2 times)
- [ ] **Forehand Volley** (`te_volley`): right foot slides about 7 cm while it stands (0.00 to 1.02 s) at 0.00 s
- [ ] **Diving Volley** (`te_hechtvolley`): in the air from 0.68 to 2.32 s, but the body falls with -1.7 instead of 9.8 m/s2 at 0.68 s
- [ ] **Tweener** (`te_tweener`): hand in trunk or head right 6.1 cm at 1.43 s

### Tent Pegging

- [ ] **Picking up the peg** (`r83te_stechen`): upper arm/shoulder right of the man: 21 % of the skin out of shape at 2.00 s (usual up to 17 %)

### Tetherball

- [ ] **Two-Handed Return** (`r62te_rueckschlag`): right foot slides about 14 cm while it stands (0.00 to 2.72 s) at 0.00 s
- [ ] **Serve** (`r62te_aufschlag`): right foot slides about 8 cm while it stands (0.00 to 1.40 s) at 0.00 s

### Track and Field

- [ ] **Pole Vault** (`la_stab`): right wrist bent 56 degrees sideways at 1.13 s, over the limit for 27 % of the time; right knee changes 31 degrees in one frame (67 to 36) at 0.98 s (6 times); left knee changes 30 degrees in one frame (76 to 46) at 1.23 s (8 times); left wrist bent 47 degrees sideways at 1.12 s, over the limit for 17 % of the time; and 4 more
- [ ] **High Jump (Flop)** (`la_hoch`): right knee changes 32 degrees in one frame (42 to 10) at 0.32 s (6 times); left knee changes 30 degrees in one frame (74 to 44) at 1.45 s (7 times); in the air from 1.72 to 3.92 s, but the body falls with 0.0 instead of 9.8 m/s2 at 1.72 s
- [ ] **Relay Handoff** (`la_staffel`): right knee changes 34 degrees in one frame (11 to 45) at 0.00 s (8 times); right knee changes 34 degrees in one frame (11 to 45) at 0.00 s (8 times)
- [ ] **Hammer Throw** (`la_hammer`): left wrist bent 57 degrees sideways at 0.90 s, over the limit for 30 % of the time; left foot slides about 9 cm while it stands (2.77 to 4.62 s) at 2.77 s
- [ ] **Water Jump** (`la_wassergraben`): body 19.6 cm in the floor at 2.07 s; hand in thigh right 4.7 cm at 0.07 s; in the air from 1.27 to 1.98 s, but the body falls with 7.3 instead of 9.8 m/s2 at 1.27 s
- [ ] **Rotational Shot Put** (`la_drehstoss`): right wrist bent 46 degrees sideways at 1.68 s, over the limit for 61 % of the time
- [ ] **Discus Throw** (`la_diskus`): left knee changes 37 degrees in one frame (70 to 33) at 1.82 s (4 times)
- [ ] **Hurdles** (`la_huerde`): right knee changes 34 degrees in one frame (43 to 76) at 0.97 s (8 times)
- [ ] **Long Jump** (`la_weit`): left knee changes 31 degrees in one frame (10 to 41) at 0.03 s (8 times)

### Trail Running

- [ ] **Steep uphill, hands on knees** (`r7tr_bergauf`): body 11.1 cm in the floor at 0.73 s (3 times)
- [ ] **Downhill over stones** (`r7tr_bergab`): body 4.6 cm in the floor at 0.03 s (2 times)

### Trampoline

- [ ] **Double Somersault** (`tr_doppelsalto`): left wrist bent 48 degrees sideways at 2.02 s, over the limit for 25 % of the time; right wrist bent 48 degrees sideways at 2.02 s, over the limit for 25 % of the time; hand in thigh right 5.9 cm at 2.00 s; hand in thigh left 5.8 cm at 2.00 s

### Trapeze

- [ ] **Standing swing** (`r42tz_schwung`): in the air from 0.00 to 3.62 s, but the body falls with -0.3 instead of 9.8 m/s2 at 0.00 s
- [ ] **Hocks hang** (`r42tz_kniehang`): in the air from 0.00 to 7.02 s, but the body falls with -0.1 instead of 9.8 m/s2 at 0.00 s
- [ ] **Front balance** (`r42tz_waage`): in the air from 0.00 to 7.22 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Triathlon

- [ ] **Flying Dismount** (`tn_abstieg`): lower legs in each other 5.9 cm at 1.18 s

### Trick Riding

- [ ] **Flag** (`r7tk_fahne`): right hip forward/back -56 degrees at 0.15 s, beyond the limit for 100 % of the time

### Tug of War

- [ ] **Start** (`tz_start`): right wrist bent 67 degrees sideways at 2.47 s, over the limit for 86 % of the time; left elbow bends -44 degrees at 3.07 s, beyond the limit for 42 % of the time; left elbow sideways 42 degrees at 3.00 s, beyond the limit for 42 % of the time; forearm in trunk or leg left 4.1 cm at 2.05 s; and 1 more
- [ ] **Backward Pull** (`tz_ziehen`): right wrist bent 56 degrees sideways at 1.00 s, over the limit for 100 % of the time; right wrist bent 56 degrees sideways at 0.17 s, over the limit for 100 % of the time; forearm in trunk or leg left 4.1 cm at 0.58 s; upper arm/shoulder left of the man: 20 % of the skin out of shape at 0.20 s (usual up to 16 %)
- [ ] **Anchor** (`tz_anker`): right wrist bent 59 degrees sideways at 0.37 s, over the limit for 100 % of the time; left elbow bends -31 degrees at 0.98 s, beyond the limit for 100 % of the time; left elbow sideways 42 degrees at 0.98 s, beyond the limit for 100 % of the time
- [ ] **Hold** (`tz_halten`): right wrist bent 52 degrees sideways at 1.97 s, over the limit for 100 % of the time; left elbow bends -30 degrees at 1.12 s, beyond the limit for 100 % of the time; left elbow sideways 46 degrees at 1.10 s, beyond the limit for 100 % of the time

### Tumbling

- [ ] **Round-off and back handspring** (`r4tm_radwende`): right wrist bent 88 degrees up/down at 1.10 s, over the limit for 16 % of the time; left wrist bent 85 degrees up/down at 1.83 s, over the limit for 22 % of the time
- [ ] **Layout somersault with full twist** (`r4tm_schraube`): left wrist bent 89 degrees up/down at 1.07 s, over the limit for 8 % of the time; right wrist bent 89 degrees up/down at 1.07 s, over the limit for 8 % of the time

### Ultimate

- [ ] **Forehand** (`ul_vorhand`): right wrist bent 60 degrees sideways at 1.03 s, over the limit for 59 % of the time
- [ ] **Hammer** (`ul_hammer`): right wrist bent 54 degrees sideways at 0.72 s, over the limit for 55 % of the time
- [ ] **Fake and Backhand** (`ul_sternschritt`): right wrist bent 56 degrees sideways at 1.97 s, over the limit for 42 % of the time
- [ ] **Layout Catch** (`ul_hecht`): in the air from 0.48 to 1.47 s, but the body falls with -2.4 instead of 9.8 m/s2 at 0.48 s

### Vert Skateboarding

- [ ] **Backside Air** (`r82vt_backsideair`): right hip turns 124 degrees at 1.60 s, beyond the limit for 18 % of the time; in the air from 0.00 to 3.22 s, but the body falls with 3.4 instead of 9.8 m/s2 at 0.00 s
- [ ] **Handplant** (`r82vt_handplant`): in the air from 0.00 to 4.38 s, but the body falls with 2.0 instead of 9.8 m/s2 at 0.00 s

### Volleyball

- [ ] **Float Serve** (`vb_flatter`): right foot slides about 6 cm while it stands (1.73 to 2.32 s) at 1.73 s
- [ ] **Diving Dig** (`vb_hechtbagger`): in the air from 1.48 to 2.10 s, but the body falls with -0.1 instead of 9.8 m/s2 at 1.48 s
- [ ] **Double Block** (`vb_doppelblock`): arms of B in arms of A 4.1 cm at 1.67 s

### Wakesurfing

- [ ] **Deep water start** (`r60wa_start`): thigh/hip left of the man: 16 % of the skin out of shape at 0.00 s (usual up to 12 %)

### Water Jousting

- [ ] **Lance hit** (`r60fs_stoss`): body 392.1 cm in the floor at 4.20 s (4 times); left foot slides about 16 cm while it stands (4.12 to 4.62 s) at 4.12 s; right foot slides about 14 cm while it stands (4.03 to 4.62 s) at 4.03 s

### Water Polo

- [ ] **Eggbeater Kick** (`wb_treten`): left wrist bent 42 degrees sideways at 0.35 s, over the limit for 17 % of the time; right wrist bent 42 degrees sideways at 0.83 s, over the limit for 17 % of the time
- [ ] **Goalkeeper Save** (`wb_torwart`): forearm in trunk or leg left 4.9 cm at 2.12 s

### Water Skiing

- [ ] **Wakeboard: Back Roll** (`wk_rolle`): left wrist bent 77 degrees sideways at 2.50 s, over the limit for 74 % of the time; left wrist bent 97 degrees up/down at 1.62 s, over the limit for 21 % of the time; right wrist bent 49 degrees sideways at 0.00 s, over the limit for 13 % of the time; left elbow sideways -75 degrees at 1.37 s, beyond the limit for 25 % of the time; and 2 more
- [ ] **Wakeboard: Grab** (`wk_griff`): left wrist bent 87 degrees sideways at 0.57 s, over the limit for 95 % of the time; forearm in trunk or leg left 11.3 cm at 1.70 s; right wrist bent 49 degrees sideways at 0.00 s, over the limit for 25 % of the time; upper arm/shoulder left of the woman: 16 % of the skin out of shape at 1.60 s (usual up to 10 %); and 1 more
- [ ] **Wakeboard: Wake Jump** (`wk_wakejump`): left wrist bent 73 degrees sideways at 3.00 s, over the limit for 100 % of the time; forearm in trunk or leg left 10.6 cm at 0.57 s
- [ ] **Slalom Turn** (`wk_slalom`): right wrist bent 61 degrees sideways at 0.50 s, over the limit for 52 % of the time; left wrist bent 51 degrees sideways at 2.90 s, over the limit for 62 % of the time

### Weight Throw

- [ ] **Track and Field: 35 Pounds from the Circle** (`r84gw_halle`): left foot slides about 9 cm while it stands (3.20 to 5.35 s) at 3.20 s

### Weightlifting

- [ ] **Power Clean** (`gw_standumsetzen`): left wrist bent 63 degrees sideways at 2.23 s, over the limit for 58 % of the time; right wrist bent 63 degrees sideways at 2.23 s, over the limit for 58 % of the time; right wrist bent 101 degrees up/down at 1.53 s, over the limit for 8 % of the time; left foot slides about 12 cm while it stands (0.00 to 3.52 s) at 0.00 s; and 9 more
- [ ] **Front Squat** (`gw_frontknie`): left wrist bent 60 degrees sideways at 2.80 s, over the limit for 100 % of the time; right wrist bent 60 degrees sideways at 2.80 s, over the limit for 100 % of the time; left wrist bent 87 degrees up/down at 2.28 s, over the limit for 100 % of the time; right wrist bent 87 degrees up/down at 2.28 s, over the limit for 100 % of the time; and 6 more
- [ ] **Power Jerk** (`gw_ausstossen`): left wrist bent 61 degrees sideways at 0.92 s, over the limit for 52 % of the time; right wrist bent 61 degrees sideways at 0.92 s, over the limit for 52 % of the time; left wrist bent 91 degrees up/down at 0.43 s, over the limit for 49 % of the time; right wrist bent 91 degrees up/down at 0.43 s, over the limit for 49 % of the time; and 7 more
- [ ] **Clean and Jerk** (`gw_stossen`): left foot slides about 6 cm while it stands (0.00 to 1.28 s) at 0.00 s; right foot slides about 6 cm while it stands (0.00 to 1.28 s) at 0.00 s; left wrist bent 81 degrees up/down at 1.48 s, over the limit for 19 % of the time; right wrist bent 81 degrees up/down at 1.48 s, over the limit for 19 % of the time; and 2 more

### Wheelchair Basketball

- [ ] **Layup** (`rb_korbleger`): right wrist bent 70 degrees sideways at 0.00 s, over the limit for 57 % of the time; left wrist bent 70 degrees sideways at 0.00 s, over the limit for 53 % of the time
- [ ] **Acceleration** (`rb_antritt`): left wrist bent 51 degrees sideways at 0.18 s, over the limit for 67 % of the time; right wrist bent 51 degrees sideways at 0.18 s, over the limit for 67 % of the time
- [ ] **Free Throw** (`rb_wurf`): right elbow changes 44 degrees in one frame (87 to 43) at 1.10 s; left wrist bent 50 degrees sideways at 2.00 s, over the limit for 38 % of the time
- [ ] **Fast Push** (`rb_fahrt`): left wrist bent 47 degrees sideways at 0.05 s, over the limit for 56 % of the time; right wrist bent 47 degrees sideways at 0.05 s, over the limit for 56 % of the time
- [ ] **Spin and Stop** (`rb_drehstopp`): left wrist bent 48 degrees sideways at 1.67 s, over the limit for 47 % of the time; right wrist bent 45 degrees sideways at 0.90 s, over the limit for 31 % of the time
- [ ] **Chest Pass** (`rbb_pass`): left wrist bent 44 degrees sideways at 1.45 s, over the limit for 30 % of the time; right wrist bent 44 degrees sideways at 1.45 s, over the limit for 30 % of the time

### Wheelchair Racing

- [ ] **Full Stroke** (`rr_voll`): left wrist bent 49 degrees sideways at 0.32 s, over the limit for 53 % of the time; right wrist bent 49 degrees sideways at 0.32 s, over the limit for 53 % of the time
- [ ] **Cornering** (`rr_kurve`): right wrist bent 49 degrees sideways at 1.02 s, over the limit for 60 % of the time; left wrist bent 45 degrees sideways at 2.78 s, over the limit for 39 % of the time
- [ ] **Finish Sprint** (`rr_ziel`): left wrist bent 47 degrees sideways at 0.28 s, over the limit for 34 % of the time; right wrist bent 47 degrees sideways at 0.28 s, over the limit for 34 % of the time
- [ ] **Start** (`rr_start`): left wrist bent 45 degrees sideways at 1.38 s, over the limit for 35 % of the time; right wrist bent 45 degrees sideways at 1.38 s, over the limit for 35 % of the time

### Wheelchair Rugby

- [ ] **Side Hit** (`wr_treffer`): left wrist bent 80 degrees sideways at 0.13 s, over the limit for 93 % of the time; right wrist bent 80 degrees sideways at 0.13 s, over the limit for 93 % of the time; left wrist bent 67 degrees sideways at 0.02 s, over the limit for 88 % of the time; right wrist bent 67 degrees sideways at 0.02 s, over the limit for 88 % of the time
- [ ] **Long One-Handed Pass** (`wr_pass`): left wrist bent 52 degrees sideways at 1.05 s, over the limit for 75 % of the time; right wrist bent 64 degrees sideways at 2.40 s, over the limit for 29 % of the time
- [ ] **Acceleration with Ball** (`wr_start`): left wrist bent 51 degrees sideways at 1.80 s, over the limit for 58 % of the time; right wrist bent 51 degrees sideways at 1.80 s, over the limit for 58 % of the time

### Windsurfing

- [ ] **Sail Pumping** (`ws_pumpen`): left wrist bent 81 degrees sideways at 0.60 s, over the limit for 100 % of the time; right wrist bent 53 degrees sideways at 0.10 s, over the limit for 71 % of the time; left wrist bent 85 degrees up/down at 0.52 s, over the limit for 15 % of the time
- [ ] **Uphauling** (`ws_schotstart`): right wrist bent 81 degrees sideways at 1.67 s, over the limit for 100 % of the time; left wrist bent 76 degrees sideways at 3.05 s, over the limit for 100 % of the time
- [ ] **Power Jibe** (`ws_halse`): right wrist bent 67 degrees sideways at 3.90 s, over the limit for 34 % of the time; left wrist bent 51 degrees sideways at 0.93 s, over the limit for 50 % of the time
- [ ] **Waterstart** (`ws_wasserstart`): left wrist bent 69 degrees sideways at 4.33 s, over the limit for 100 % of the time

### Wingsuit Flying

- [ ] **Turn** (`r6ws_kurve`): in the air from 0.00 to 4.22 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s
- [ ] **Gliding Flight** (`r6ws_gleiten`): in the air from 0.00 to 2.60 s, but the body falls with 0.0 instead of 9.8 m/s2 at 0.00 s

### Wood Chopping

- [ ] **Standing Block Chop** (`hf_stehblock`): left wrist bent 62 degrees sideways at 1.12 s, over the limit for 67 % of the time; right wrist bent 57 degrees sideways at 1.32 s, over the limit for 62 % of the time

### Woodball

- [ ] **Long stroke** (`r123wo_weit`): right wrist bent 41 degrees sideways at 1.43 s, over the limit for 20 % of the time

### Yoga

- [ ] **Wheel Pose** (`yo_rad`): left wrist bent 90 degrees up/down at 0.98 s, over the limit for 84 % of the time; right wrist bent 89 degrees up/down at 0.98 s, over the limit for 84 % of the time; trunk forward/back -89 degrees at 2.47 s, beyond the limit for 47 % of the time
- [ ] **Sun Salutation** (`yo_sonnengruss`): left wrist bent 87 degrees up/down at 9.98 s, over the limit for 28 % of the time; right wrist bent 85 degrees up/down at 10.00 s, over the limit for 28 % of the time; in the air from 9.20 to 10.23 s, but the body falls with 0.3 instead of 9.8 m/s2 at 9.20 s; body 4.8 cm in the floor at 7.92 s
- [ ] **Tree Pose** (`yo_baum`): right wrist bent 90 degrees up/down at 2.53 s, over the limit for 25 % of the time; left wrist bent 88 degrees up/down at 2.72 s, over the limit for 24 % of the time
- [ ] **Warrior I and II** (`yo_krieger`): right foot slides about 11 cm while it stands (2.18 to 7.30 s) at 2.18 s

### Zeibekiko

- [ ] **Eagle arms and cross step** (`r104ze_adler`): left foot slides about 11 cm while it stands (8.97 to 9.37 s) at 8.97 s (2 times); right foot slides about 11 cm while it stands (4.28 to 5.03 s) at 4.28 s (2 times)
- [ ] **Deep crouch and turn** (`r104ze_hocke`): right foot slides about 7 cm while it stands (4.92 to 6.42 s) at 4.92 s
