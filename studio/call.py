"""The same tools without MCP, for scripts and for any AI that can run commands.
python3 studio/call.py                                                    lists the tools
python3 studio/call.py measure '{"key": "kniebeuge", "times": [1.6]}'     calls one; pictures are saved in studio/my/pictures"""
import asyncio
import inspect
import json
import os
import sys

args = sys.argv[1:]
import server as S  # noqa: E402


async def main():
    if not args:
        for t in await S.app.list_tools():
            f = getattr(S, t.name)
            print(f'{t.name}{inspect.signature(f)}'.replace('typing.', '').replace('Optional', 'optional ') + f'\n    {t.description}\n')
        return
    f = getattr(S, args[0], None)
    names = [t.name for t in await S.app.list_tools()]
    if args[0] not in names:
        sys.exit(f'There is no tool "{args[0]}". Tools: {", ".join(names)}')
    try:
        a = json.loads(args[1]) if len(args) > 1 else {}
        inspect.signature(f).bind(**a)
    except (ValueError, TypeError) as e:
        sys.exit(f'Wrong arguments: {e}\n{args[0]}{inspect.signature(f)}')
    r = f(**a)
    if isinstance(r, str):
        print(r)
    else:
        d = os.path.join(S.M.MINE, 'pictures')
        os.makedirs(d, exist_ok=True)
        f = os.path.join(d, f'{a["key"]}-{len(os.listdir(d)) + 1:03d}.png')
        with open(f, 'wb') as h:
            h.write(r.data)
        print('Picture:', f)


asyncio.run(main())
