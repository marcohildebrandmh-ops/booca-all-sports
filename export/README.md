# Football animations for games

- `fussball.glb`: skeleton with 22 bones and plain names (`Hips`, `Spine`, `LeftArm` …), no skin, all football clips at 60 fps, hips carry the real path (metres, y up, z forward).
- `fussball.clips.json`: one entry per clip.
  - `name` (clip name in the GLB), `key`, `titel`, `text`, `gruppe`, `duration`, `loop`, `phasen` [name, start, end]
  - `geprueft`: true = the motion passed the independent check
  - `paar`: two players, `[A, B]`; play both clips on one clock and in one common coordinate frame
  - `start` [x, z]: hips at frame 0; `weg`: way of the hips
  - `kontakt`: time of the main contact in seconds
  - `ball` [x, y, z] and `ball_dreh` [x, y, z, w] per frame at `ball_fps`; `ball_vor` / `ball_nach`: ball speed before and after the contact in m/s
  - `physik`: outer forces in words (contact, newtons, seconds); estimates unless a study is named
- `physik` at the top: masses, ball radius, gravity.

Rebuild after new motions: `cd tools && python3 spielexport.py`
