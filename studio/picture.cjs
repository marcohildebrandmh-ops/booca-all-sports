// Pictures of a motion, taken from the app itself.   node picture.cjs out.png app-folder key width '[{"t":1.2,"az":-60,"el":8,"d":5}, ...]'
const http = require('http'), fs = require('fs'), path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch { console.error('NO_PLAYWRIGHT'); process.exit(3); }
const [, , out, root, key, width, shots] = process.argv, L = JSON.parse(shots), W = +width, H = Math.round(W * .72);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(root, path.normalize('/' + decodeURIComponent(q.url.split('?')[0]))); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, '127.0.0.1');
  // the browser of Playwright, else a Chrome, Edge or Chromium that is there anyway
  const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], tries = [process.env.BOOCA_CHROME && { executablePath: process.env.BOOCA_CHROME }, {}, { channel: 'chrome' }, { channel: 'msedge' }, { executablePath: '/opt/pw-browsers/chromium' }, { executablePath: '/usr/bin/chromium' }].filter(Boolean); let b, err;
  for (const o of tries) if (!b) b = await chromium.launch({ ...o, args: process.getuid?.() === 0 ? [...args, '--no-sandbox'] : args }).catch(e => { err ??= e; });
  if (!b) { console.error('NO_BROWSER ' + err.message.slice(0, 200)); process.exit(4); }
  const p = await b.newPage({ viewport: { width: W, height: H } }); await p.route(/fonts\.g/, r => r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?gl&still`); await p.waitForFunction('window.bereit', null, { timeout: 90000 });
  await p.addStyleTag({ content: 'nav,footer,#blick,#wer,header,#schilder,#linien,#ansicht,#kleid{display:none!important}#buehne{position:fixed!important;inset:0}' }); await p.waitForTimeout(150);
  const I = []; for (const s of L) { const o = { key, t: s.t, kleid: 0, ansicht: s.view || 'muskel' }; for (const k of ['az', 'el', 'd']) if (s[k] !== undefined && s[k] !== null) o[k] = s[k]; await p.evaluate(o => window.schau(o), o); I.push([s.t, (await p.screenshot()).toString('base64')]); }
  const cols = Math.min(3, I.length), g = await b.newPage({ viewport: { width: cols * W, height: Math.ceil(I.length / cols) * H } });
  await g.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${W}px);font:600 22px sans-serif">` + I.map(([t, i]) => `<div style="position:relative;height:${H}px"><img src="data:image/png;base64,${i}"><b style="position:absolute;left:12px;top:10px">${t.toFixed(2)} s</b></div>`).join('')); await g.screenshot({ path: out }); await b.close(); srv.close();
})().catch(e => { console.error(String(e).slice(0, 600)); process.exit(1); });
