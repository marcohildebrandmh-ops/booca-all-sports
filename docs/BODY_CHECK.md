# Body check

> **Please read first.** This is an animation figure. It is **not a medical device, not an anatomical atlas and not a scan of a person**. The check below compares it with published measurements and finds mistakes; it does not turn the figure into teaching material for medicine. No doctor, physiotherapist or anatomist has reviewed it. Do not use it for a diagnosis, a treatment, a surgical or orthopaedic decision, an expert report or an exam. With pain or an injury, ask a doctor. See [DISCLAIMER.md](../DISCLAIMER.md).

We took the figure out of the sports and moved it joint by joint, like on a test bench: arm, elbow, forearm, wrist, fingers, spine, neck, hip, knee, ankle, toes. Each pose was looked at as muscles, skin and skeleton, for the man and the woman, and measured against published numbers. Then the same limits were run over all 2,145 motion files.

It found real mistakes. Here is what was wrong, what was done, and what is still open.

## What was wrong and what was changed

### 1. Elbow

The elbow has to bend towards the side on which the biceps lies. In 629 files, nearly all of the newer motions, it bent about **45 degrees beside it**, because one correction step had never been run on them.

| | before | after |
|---|---|---|
| Error of the bending direction (median, 629 files) | 45° | 2° |
| Largest shift of a hand | | 6 mm |

A second fault sat in that correction step itself: it allowed the upper arm too little turning, inwards with a hand on the hip and outwards with a raised arm. That was corrected as well and helped older motions too.

![Elbow before and after](body/elbow.webp)

### 2. Shoulder

The body was modelled with its arms stretched out. With hanging arms the deltoid stood out like a pad: 58.3 cm across both shoulders. It is now 56.2 cm. Of 4,082 measured soldiers, the average is 51.0 cm and one in twenty is wider than 56.7 cm [1]. So he is broad, like a strong athlete, but no longer an outlier. No joint moved; muscles, skin and clothes follow.

![Shoulder before and after](body/shoulder.webp)

### 3. Shoulder blade

When an arm goes up, the shoulder blade turns with it. In people it was measured at 39 degrees on average up to the end of the movement [2]. Ours lagged behind, most of all half way up.

| Arm raised to | before | after |
|---|---|---|
| 90° | 12° | 15° |
| 120° | 18° | 22° |
| 150° | 25° | 31° |
| 170° | 30° | 35° |

![Shoulder blade before and after](body/shoulder_blade.webp)

### 4. Bones of the hand

The metacarpals were too long, the one of the little finger by half. The wrist bones now sit 10 mm further out and the metacarpals are shorter. The finger joints of the figure itself were in the right place.

| Bone | before | after | X-ray, mean ± SD [3] |
|---|---|---|---|
| Index | 78 mm | 69 mm | 68 ± 6 mm |
| Middle | 79 mm | 69 mm | 65 ± 5 mm |
| Ring | 77 mm | 64 mm | 58 ± 5 mm |
| Little | 81 mm | 63 mm | 54 ± 4 mm |
| Thumb: metacarpal | 45 mm | 49 mm | 46 ± 4 mm |
| Thumb: first phalanx | 42 mm | 38 mm | 32 ± 3 mm |
| Thumb: end phalanx | 27 mm | 23 mm | 22 ± 2 mm |

The hand of the figure is 5 % longer than the average, so slightly longer bones fit.

![Hand before and after](body/hand.webp)

### 5. Foot and sole

In 138 files a foot was turned, tilted or lifted further than an ankle can go. It is now held inside wide limits; on the ground the ball of the foot stays where it was. Where a foot holds on to something, such as a board, a strap, a blade or a climbing hold, it was left alone: the corrected foot no longer fitted the equipment. That is 60 files. The bare skin of the man also had a hole in the sole. It is closed.

![Foot before and after](body/foot.webp)

## All motions against the limits

| Files with a joint outside the limits | before | after |
|---|---|---|
| Elbow | 773 | 92 |
| Foot, toes, head | 156 | 65 |
| Hip | 79 | 79 |
| Knee | 12 | 12 |
| **All files** | **923 of 2,145** | **231 of 2,145** |

A hit is a question, not a verdict: some of these are intended, such as contortion or a bridge.

### The limits

They are wider than an average person, because athletes and dancers go further than the average.

| Movement | limit used | average man, 20 to 44 [4] | average woman, 20 to 44 [4] |
|---|---|---|---|
| Elbow, bending | 160° | 145° | 150° |
| Knee, bending | 160° | 138° | 142° |
| Hip, bending | 150° | 130° | 134° |
| Hip, backwards | 45° | 17° | 18° |
| Ankle, up | 45° | 13° | 14° |
| Ankle, down | 75° | 55° | 62° |

### The check itself

`python3 tools/check.py joints KEY` measures one motion, `python3 tools/check/joints.py all` all of them. It is part of `tools/check/scan.py`, so [FLAGGED.md](../FLAGGED.md) lists the hits. The idea to check joint limits in one run for everybody came from a comment by a user.

### Did the muscle values change?

They were worked out again for the changed motions, because the arm stands differently. Compared with published measurements of 83 changed motions the average error went from 17.5 to 17.4 points: 7 closer, 73 the same, 3 further away. The repair makes the figure move better; the muscle values are practically as precise as before.

## What was fine

- All bones are there and in their place. An adult has 206. The skeleton has 180 separate ones: the 21 firmly joined bones of the upper skull are one piece here, and the 6 tiny bones of the ears are missing. Spine 24 vertebrae, sacrum and coccyx, 24 ribs, breastbone, 27 bones in each hand, 26 in each foot. In addition there are 23 discs and 28 teeth, without wisdom teeth.
- Left and right are the same.
- Spine, neck, knee and elbow bend in the right places. The head of the upper arm stays in its socket.
- The lengths of the long bones fit the height. Put into the formulas of forensic anthropology [5], the bones of the man (skeleton 181 cm) give 172 to 187 cm. The upper arm is a little short. The distance between the outer ends of the shoulder blades is 41.6 cm, the average of the measured soldiers [1].
- The woman has her own pelvis with a wider outlet.
- The 25 coloured muscle groups lie in the right regions.

## What is still open

- **231 files** still have a joint outside the limits. Most are elbows in throws and grappling, hips in deep positions, and feet that hold on to equipment.
- The shoulder blade still turns 4 degrees less than measured.
- The collar bone is long: 179 mm, against 150 ± 10 mm in men, measured in CT pictures along the bone [6]. The first phalanx of the thumb is still 6 mm longer than average.
- The bones come from a free 3D model (CC0) and were fitted into the figure. Their number, length and position were checked, not every ridge, hole and joint surface against an anatomical atlas.
- The coloured map has no small muscles of the hand and foot. The peroneal muscles share a colour with the shin muscle.
- The groin folds hard when the hip is bent beyond 90 degrees, and there is a sharp crease at the Achilles tendon when the foot is pointed.
- The woman is as tall as the man. Her forearms are a little long.
- Nobody with a medical degree has checked any of this. If you are one: please [open an issue](https://github.com/marcohildebrandmh-ops/booca-all-sports/issues).

## Sources

1. Gordon CC et al. (2014): 2012 Anthropometric Survey of U.S. Army Personnel (ANSUR II), public data set, 4,082 men. Bideltoid breadth 510 ± 33 mm, 95th percentile 567 mm; hand length 193 ± 10 mm (own evaluation of the data file).
2. Ludewig PM et al. (2009): Motion of the shoulder complex during multiplanar humeral elevation. J Bone Joint Surg Am 91:378-389. https://pmc.ncbi.nlm.nih.gov/articles/PMC2657311/
3. Buryanov A, Kotiuk V (2010): Proportions of Hand Segments. Int J Morphol 28(3):755-758.
4. Soucie JM et al. (2011): Range of motion measurements: reference values and a database for comparison studies. Haemophilia 17:500-507. Table: https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index.html
5. Trotter M, Gleser GC (1952, 1977), formulas as printed in the open textbook Introduction to Human Osteology, chapter "Stature Estimation", Grand Valley State University. https://pressbooks.gvsu.edu/introhumanosteology/?p=298
6. Collar bone in men 149.67 ± 9.6 mm (CT, 64 collar bones of both sexes): https://pmc.ncbi.nlm.nih.gov/articles/PMC7609512/
