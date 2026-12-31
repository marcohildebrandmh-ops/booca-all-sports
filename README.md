# Booca All Sports

**A free 3D compendium of human movement.** One muscle figure, as a man or a woman, 414 sports, 1,928 motions. The working muscles light up and are labelled. Runs in the browser, no build step, made with tablets in mind.

![Motions from the app](media/moves.gif)

[![Watch the film](media/film.jpg)](promo/booca-all-sports.mp4)

[Watch the film](promo/booca-all-sports.mp4) (90 seconds, with sound, recorded straight from the app)


## What's new

- **31 Dec 2026** · Weightlifting corrected after real photographs, feet that slid or hovered now stand, better wrists. New physics check, and every upload is tested automatically
- **31 Dec 2026** · Body check: elbows, shoulders, hand bones and feet repaired. New joint limit check, an idea from a comment. 14 motions that crashed open again. [Before and after](docs/BODY_CHECK.md)
- **30 Dec 2026** · Version 1.1: from 151 to **414 sports**, from 1,351 to **1,928 motions**, in English and German. Put your own 3D model in
- **29 Dec 2026** · Version 1.0

[Full history](CHANGELOG.md) · Want to be in the next line? Pick a motion from [FLAGGED.md](FLAGGED.md)

Free and open source, for games, sport, coaching and education. We do not sell it. The only thing we ask for: **name Booca** ([booca.org](https://booca.org)). Published by Booca, Inc., USA ([legal notice](https://www.booca.org/impressum)).

## Gallery

**[See all 1,928 motions](gallery/README.md)**, moving, sorted by sport. No installation needed.

![All sports at a glance](media/all-sports.jpg)

<table>
<tr>
<td width="33%" align="center"><a href="gallery/football-soccer.md"><img src="gallery/img/fallrueck.webp" width="280" alt="Football"></a><br><a href="gallery/football-soccer.md">Football</a></td>
<td width="33%" align="center"><a href="gallery/pro-wrestling.md"><img src="gallery/img/n2w_splash.webp" width="280" alt="Pro Wrestling"></a><br><a href="gallery/pro-wrestling.md">Pro Wrestling</a></td>
<td width="33%" align="center"><a href="gallery/figure-skating.md"><img src="gallery/img/ek_axel.webp" width="280" alt="Figure Skating"></a><br><a href="gallery/figure-skating.md">Figure Skating</a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="gallery/fitness.md"><img src="gallery/img/kniebeuge.webp" width="280" alt="Fitness"></a><br><a href="gallery/fitness.md">Fitness</a></td>
<td width="33%" align="center"><a href="gallery/judo.md"><img src="gallery/img/uchimata.webp" width="280" alt="Judo"></a><br><a href="gallery/judo.md">Judo</a></td>
<td width="33%" align="center"><a href="gallery/snowboard.md"><img src="gallery/img/sb_360.webp" width="280" alt="Snowboard"></a><br><a href="gallery/snowboard.md">Snowboard</a></td>
</tr>
<tr>
<td width="33%" align="center"><a href="gallery/gymnastics.md"><img src="gallery/img/tu_flickflack.webp" width="280" alt="Gymnastics"></a><br><a href="gallery/gymnastics.md">Gymnastics</a></td>
<td width="33%" align="center"><a href="gallery/surfing.md"><img src="gallery/img/su_cutback.webp" width="280" alt="Surfing"></a><br><a href="gallery/surfing.md">Surfing</a></td>
<td width="33%" align="center"><a href="gallery/ballet.md"><img src="gallery/img/ba_jete.webp" width="280" alt="Ballet"></a><br><a href="gallery/ballet.md">Ballet</a></td>
</tr>
</table>

## Please read this first

- **This is animation, not medicine.** No diagnosis, no rehab, no training advice.
- **It is about how a movement runs, not about a perfect body.** Most motions are built by hand. Joint angles are compared with studies for 65 motions only, all others are not compared.
- **Most muscle values are calculated, not measured.** Every motion shows its label.
- **The body was checked joint by joint.** [docs/BODY_CHECK.md](docs/BODY_CHECK.md) shows what was wrong, what was repaired and what is still open. No doctor or anatomist has reviewed it.
- **Want to help?** [FLAGGED.md](FLAGGED.md) lists the motions where plain math found something to look at. Pick one from a sport you know.
- **Make it better.** Refine any motion with your own AI (AllSports MCP below), or put your own character on the football skeleton in `export/`.

More in [How accurate is it?](#how-accurate-is-it) and [DISCLAIMER.md](DISCLAIMER.md).

## What is in it

- **1,928 motions in 414 sports**: from football duels and strength exercises to canoe, judo and wheelchair sports
- **Muscle activity** for 25 muscle groups on each side of the body, for every phase of a motion
- **1,264 more sports and variants** open the closest motion we have. The app marks them as the same or as a similar motion, and they are not counted as motions of their own
- **English and German**: one tap switches the whole app
- **Sort and filter**: from A to Z, by kind of sport, Olympic sports
- **Skin, muscles, skeleton**: switchable
- **180 separate bones**: an adult has 206. The 21 fused bones of the upper skull are one piece here, and the 6 tiny ear bones are missing. Every bone that moves in sport is there ([body check](docs/BODY_CHECK.md))
- **Joint angles**: arcs and degrees at knee, hip, elbow, shoulder and foot, live with the motion
- **A traffic light on every motion**, so you always see how solid the muscle values are: 90 Verified, 487 Partly backed, 1,351 Calculated
- **Sources**: more than 1,457 scientific papers and data sets and more than 800 coaching and federation pages, all listed in [SOURCES.md](SOURCES.md)
- **Professionals compared**: what the best do differently, measured. Their names are left out on purpose
- **Camera comparison**: film yourself and compare your movement with the figure. The video stays on your device
- **AllSports MCP**: refine any motion with your own AI, on your own computer, without a key from us
- **Football pack for game engines**: more than 200 clips as glTF, with ball path, contact times and paired duels

## See it

| Muscles, with names and strength | Real duels |
|---|---|
| ![Shot on goal, working muscles labelled](media/muscles.jpg) | ![Wrestling, frog splash from the ropes](media/duel.jpg) |
| **Man and woman** | **Skeleton** |
| ![Squat, the woman](media/woman.jpg) | ![Ballet, grand jeté as a skeleton](media/skeleton.jpg) |
| **Skin** | **Sources and limits of every motion** |
| ![Header, skin view](media/skin.jpg) | ![Sources of the shot on goal](media/sources.jpg) |

**Joint angles, live, with the comparison to studies where one exists**

![Shot on goal with arcs and degrees at the joints](media/angles.gif)

**Muscles, skin, skeleton, man and woman, in one motion**

![Snatch in four views](media/views.gif)

**A walk through the app**

![First page of the app from top to bottom](media/tour.gif)

**All sports**

![The names of all sports](media/sports-wheel.gif)

**Two players on one clock**

![Shoulder to shoulder in football](media/duel.gif)

## Who is behind it

Booca comes out of practice, not out of a lab demo. Behind it are more than 500 completed fitness projects and years of work side by side with personal trainers, physiotherapists and an Olympic training centre. What professionals take for granted should be available to every amateur club, school and developer.

That experience shaped this project. It does not mean that the people and institutions we worked with have reviewed or endorsed it.

## How the figure was made

1. **Picture.** We made a reference picture of a muscle figure with an AI image model (OpenAI's gpt-image, used through ElevenLabs).
2. **3D model.** Meshy AI turned the picture into a 3D model with a first skeleton. The woman was made the same way, with the picture of the man as reference.
3. **Our own work.** We traced 25 muscle groups per side on the body, so that every one of its 38,755 points knows which muscles it belongs to (for the woman we carried his joints and muscle map over to her body). We extended the skeleton to 66 joints, fixed how the skin bends, and built the motions and the equipment.
4. **Light.** Each muscle has a value from 0 to 100 in every phase of a motion. The app colours the points of that muscle, the higher the value, the brighter the red.

**Where the values come from** is a separate step and has nothing to do with the 3D model: studies that measured muscles, and where there are none, a calculation. For that calculation we moved a free scientific body model with 416 muscles ([MyoFullBody from myo_sim](https://github.com/MyoHub/myo_sim), running in [MuJoCo](https://mujoco.org)) like our figure and corrected the results with published measurements. That model is **not** in this repo and not the figure you see, only our results are. Its licence (Apache 2.0) allows this.

## How accurate is it?

We say it openly, because it matters more than a nice picture:

| Label | Meaning |
|---|---|
| **Verified** | Studies measured muscles in exactly this motion and in the same phases (a mean over the whole exercise is not enough), the values match, and the motion passed a separate check |
| **Partly backed** | Studies measured only some muscles, only a mean, a part of this motion or a closely related one. The rest is estimated or calculated |
| **Calculated** | No fitting study yet. The values come from a body model and anatomy |

Most motions are not Verified yet, and the app says so. In the German view the labels read Verified, *Teilweise belegt* and *Berechnet*. Calculated values come from a musculoskeletal model that is calibrated against published measurements. About 170 motions use real recordings, the others are rebuilt by hand: from published joint angles where we found them, otherwise from technique descriptions and anatomy. The traffic light speaks about muscles only. Joint angles are compared separately: for 65 motions the app shows single angles next to 86 published sources (button "Winkel"). 260 of 321 angles lie in the range measured in people, deviations are shown openly. 19 of these motions were adjusted to those studies, so this is a comparison, not an independent proof. The other motions are not compared; for many no study exists. Large parts of the research, modelling and checking were done with AI assistants under human direction. See [DISCLAIMER.md](DISCLAIMER.md).

## Get started

You need a browser and any small web server. No installation, no account.

```bash
git clone https://github.com/marcohildebrandmh-ops/booca-all-sports.git
```

```bash
cd booca-all-sports/app && python3 -m http.server 8080
```

Then open `http://localhost:8080`. The camera comparison needs `localhost` or `https`.

Without a command line: download the repository as a ZIP, upload the folder `app/` to any static web host, open the page.

### Refine motions with your own AI: AllSports MCP

Say "he should go deeper in the squat", and your AI measures, changes, checks and shows you pictures. This is the way we work on the app ourselves, packed as an MCP server with a skill for Claude.

- **No server to rent, no key from us, nothing is sent to us.** It runs on your computer and uses the AI access you already have.
- **You cannot break anything.** The original stays; every edit can be undone.
- **Verified stays strict.** An edited motion shows Calculated.

```bash
pip install -r studio/requirements.txt
```

Then open the folder with Claude Code; it finds the tools and the skill by itself. Pictures also need Node.js and Playwright. All steps, other programs and the way without MCP: [studio/README.md](studio/README.md).

**The motion gauntlet.** Want more than one motion, or want it really finished? The skill [motion-gauntlet](.claude/skills/motion-gauntlet/SKILL.md) is the loop all 577 motions of version 1.1 went through: build, measure, look, let an independent examiner take it apart, repair, again, until nothing is left. It brings the checks that found our own faults and what we learned on the way:

```bash
python3 tools/check.py all kniebeuge
```

Why both numbers and eyes: some forearms were twisted by 280 degrees and every number was green, until a person looked. Now there is a check for it. The math says where to look, it does not say that a motion is good.

It measures bent wrists, wrung forearms, joints beyond what people can do, hovering feet, wrong falls, missing balance, squeezed skin and bodies or equipment inside each other, for the man and partly for the woman. The examiner is an agent of its own: [motion-examiner](.claude/agents/motion-examiner.md).

### Change the look or the figure

Nothing is locked. The app is plain HTML, CSS and JavaScript without a build step: copy it (press **Fork**), change a file, reload the page. Your copy is yours, this repo stays as it is.

| You want to change | Where |
|---|---|
| Colours, fonts, layout | `app/stil.css`, `app/schrift.css` |
| Buttons, texts, pages | `app/index.html`, `app/js/app.js`, `app/js/start.js` |
| How muscles light up | `app/js/figur.js` |
| The skin of the figure (easy) | the pictures `app/a/muskel/muskel_c.webp` and `muskel_n.webp`, for the woman `app/a/frau/frau_c.webp` and `frau_n.webp` |
| The whole figure, your own 3D model (harder) | see [Put your own 3D model in](#put-your-own-3d-model-in) |

Easiest with an AI that writes code: open the folder and say what you want, for example "make the background dark and the buttons bigger". Please keep the credit to Booca, but use your own name and logo.

### Put your own 3D model in

You can swap the whole figure for your own character. **At your own risk:** our motions and checks were made for our figure, so look at the result yourself. It does not touch this repo, only your copy.

1. **Copy the project** (press **Fork**, then download it).
2. **Open our figure** `app/a/muskel/muskel.glb` in Blender or another 3D program. Keep its 66 bones, their names and the pose. Put your character onto them, about the same size (hands, feet and joints in the same places), and copy the bone weights from our body to yours.
3. **Export it as `.glb`**: one mesh, one material, with normals, a UV map and bone weights, without animations. Metres, y up.
4. **Put it in:**

```bash
python3 -m pip install numpy scipy
```

```bash
python3 tools/own_figure.py my_figure.glb
```

The tool checks the bones, sorts them and copies the muscle map from our body to yours, so the right muscles light up. For the woman add `woman` at the end.

5. **Your colours** go into `app/a/muskel/muskel_c.webp`, your normal map into `muskel_n.webp`. Reload the page.

Back to our figure at any time:

```bash
python3 tools/own_figure.py original
```

Good to know:

- Other body sizes work, but then hands can miss the bar and feet the floor.
- The views "Skin" and "Skeleton" still show our body, they are separate files. Clothes and helmets are cut for our body too.
- The muscle values stay those of our figure. They say nothing about your character.
- We tested it with changed versions of our own body, not with every 3D program.
- Only use models you have the rights to, and please no real people without their consent.

Want the motions in a game engine instead? The football clips in `export/` are made for that, see below.

### Use the football clips in your game

1. Take `export/fussball.glb` and `export/fussball.clips.json`.
2. The skeleton has 22 bones with plain names (`Hips`, `Spine`, `LeftArm`, `RightUpLeg` …), so most retargeting tools understand it.
3. Units are metres and seconds, y is up, z is forward, 60 frames per second.
4. Play both clips of a `paar` (two players) on one clock and in one coordinate frame.
5. Clips with `"geprueft": true` passed the check. Leave the others out until they do.

Every field is explained in `export/README.md`.

### Use the muscle data

`app/a/daten.json` holds all motions. For each phase you find 25 muscles as `[right, left]` in percent of maximum strength. `gemessen` lists what was measured, `teilweise` what is partly supported. Everything else is estimated or calculated.

### Improve or add a motion

Improved one with AllSports MCP? Let your AI write a `proposal` and send it as a pull request. Pull requests are welcome, corrections with a source even more. Please name the paper and the table or figure.

## Privacy

- **Nothing leaves your device.** The app has no account, no cookies for tracking, no analytics and loads nothing from other servers.
- **Camera:** pictures and videos are processed in your browser and are never uploaded.
- **No reports to Google:** the camera library (MediaPipe) normally sends usage statistics to Google every minute. We switched that off, see [THIRD_PARTY.md](THIRD_PARTY.md). Measured with the detection running: no connection to the outside.
- **AllSports MCP** runs on your computer. What you type goes to the AI you chose yourself.

## Licence in one minute

| Part | Licence | You may | You must |
|---|---|---|---|
| Code | [Apache 2.0](LICENSE) | use, change, sell | keep the licence and the [NOTICE](NOTICE) with the Booca credit |
| Motions, muscle values, figure, texts | [CC BY 4.0](LICENSE-DATA) | use, change, sell | credit Booca |
| Name "Booca", the logo and its animation | not licensed | name us as the source | ask before using them as your brand |
| The film `promo/booca-all-sports.mp4` with its music and voice | not licensed, all rights reserved | watch it and link to it | ask before you cut it or use the music |
| Parts by others, among them recordings used in about 170 motions | see [THIRD_PARTY.md](THIRD_PARTY.md) | as stated there | keep their credits |

**Credit line to copy:**

> Motions and muscle data: Booca All Sports, booca.org, CC BY 4.0

In a game the credits screen is enough, in a video the description, on a website the imprint or footer.

## Thanks

This project stands on the work of others: [three.js](https://threejs.org), [MediaPipe](https://github.com/google-ai-edge/mediapipe) by Google, the [CMU motion capture database](http://mocap.cs.cmu.edu), [Blender Studio](https://studio.blender.org) for its free base meshes, [DinoReplicas](https://sketchfab.com/3d-models/free-horse-3d-model-e4ebd72418bb4256b04d0adca6324cdd) for the horse, [MuJoCo](https://mujoco.org) and [myo_sim](https://github.com/MyoHub/myo_sim) for the scientific body model behind our calculated muscle values (used as a tool, not included here), the makers of the typefaces Barlow and Archivo, and all researchers listed in [SOURCES.md](SOURCES.md). Every part with its licence: [THIRD_PARTY.md](THIRD_PARTY.md).
