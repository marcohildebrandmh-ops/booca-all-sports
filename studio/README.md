# AllSports MCP

Refine the motions of Booca All Sports with your own AI. You say what you want ("he should go deeper in the squat"), your AI measures, changes, checks and shows you pictures. It works with any AI that knows MCP; it was built and tested with Claude.

**No key, no account of ours, no costs from us.** The server runs on your computer and sends nothing anywhere. Your AI uses your own access.

## Set up

You need Python 3.10 or newer, and Node.js for the pictures.

```bash
pip install -r studio/requirements.txt
```

```bash
npm install -g playwright
```

If you have Chrome or Edge, that is all. Otherwise once more:

```bash
npx playwright install chromium
```

**Claude Code:** open this folder. The file `.mcp.json` brings the tools, `.claude/skills/refine-motion` the way of working. Claude asks once whether you trust the server.

**Other programs:** add a server with the command `python3` and the argument `studio/server.py`, started in this folder.

**Without MCP:** `python3 studio/call.py` offers the same tools as commands.

## Try it

- "Show me the squat from the side and tell me how deep the knees go."
- "Let him go 5 cm deeper and check whether anything breaks."
- "The left knee snaps when he starts to run. Repair it."

To see the result in the app, start any web server in the folder `app`, for example:

```bash
python3 -m http.server 8000 --directory app
```

## Your changes

Every change is a line in `studio/my/<motion>/edits.json`. The original stays next to it, and "undo everything" brings it back exactly. If you like your version, let your AI write a `proposal` and offer it as a pull request.

A changed motion shows **Calculated**, never **Verified**. Verified needs a muscle study of exactly this motion and an independent check, and only the maintainers give it.

## Tools

`list_motions` `describe_motion` `picture` `measure` `check` `bend` `calm_joint` `move` `turn` `smooth` `plant_foot` `change_tempo` `lift_off_floor` `separate_players` `set_muscles` `undo` `proposal`

## Limits

It refines what is there. New motions, new equipment and calculated muscle values are not part of it yet.
