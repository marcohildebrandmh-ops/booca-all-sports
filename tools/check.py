"""The checks that found our own faults, in one command.

  python3 tools/check.py wrists   KEY ...    hands bent too far up, down or sideways            (a second per motion)
  python3 tools/check.py twist    KEY ...    wrung forearms, squeezed or torn skin, man and woman  (about 5 seconds)
  python3 tools/check.py overlap  KEY ...    limbs or equipment inside the body or the partner  (15 to 60 seconds, needs Node.js and Playwright)
  python3 tools/check.py joints   KEY ...    elbow, knee, hip, ankle, toes, trunk and neck beyond what people can do  (a second per motion)
  python3 tools/check.py physics  KEY ...    hovering feet, wrong free fall, balance                       (a second per motion)
  python3 tools/check.py sides    KEY ...    do left and right really do the same thing half a loop apart?
  python3 tools/check.py all      KEY ...    everything, one motion after the other
  python3 tools/check.py closeup  out.png man|woman "KEY|time|azimuth|elevation|distance|Bone" ...    close pictures, for example "kniebeuge|1.2|-40|6|1.4|LeftHand"

The numbers only say where to look. "nothing unusual" is not "good": look at the pictures as well.
The gauntlet itself, step by step: .claude/skills/motion-gauntlet/SKILL.md"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = {'wrists': 'check/wrists.py', 'twist': 'check/twist.py', 'overlap': 'check/overlap.py', 'joints': 'check/joints.py', 'physics': 'check/physics.py', 'sides': 'sides.py'}


def main(a):
    if len(a) < 2 or a[0] not in (*SCRIPTS, 'all', 'closeup'):
        print(__doc__)
        return 1
    env = {**os.environ, 'ROOT': os.path.dirname(HERE), 'APP': os.path.join(os.path.dirname(HERE), 'app')}
    if a[0] == 'closeup':
        return subprocess.run(['node', os.path.join(HERE, 'check/closeup.cjs'), os.path.abspath(a[1]), {'woman': 'frau'}.get(a[2], 'mann'), *a[3:]], env=env).returncode
    bad = 0
    for name in SCRIPTS if a[0] == 'all' else [a[0]]:
        if a[0] == 'all':
            print(f'--- {name}', flush=True)
        bad |= subprocess.run([sys.executable, os.path.join(HERE, SCRIPTS[name]), *a[1:]], env=env).returncode
    return bad


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
