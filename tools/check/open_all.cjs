// Opens every motion once in the real app, as man and as woman, and says which ones stop with an error.
//   node tools/check/open_all.cjs [part of parts] [KEY ...]        needs Node.js and Playwright with Chromium
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../../app'), z = process.argv.slice(2), part = /^\d+$/.test(z[0]) ? +z.shift() : 0, parts = /^\d+$/.test(z[0]) ? +z.shift() : 1;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' };
(async () => {
  const D = JSON.parse(fs.readFileSync(ROOT + '/a/daten.json')).map(x => x.key).filter(k => !z.length || z.includes(k)), L = D.filter((_, i) => i % parts === part), bad = [];
  const srv = http.createServer((q, r) => { const f = path.normalize(path.join(ROOT, decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(ROOT)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, '127.0.0.1');
  await new Promise(q => srv.on('listening', q)); let b = null, p = null, n = 0;
  const fresh = async () => { if (b) await b.close().catch(() => 0); b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); p = await b.newPage({ viewport: { width: 200, height: 200 } }); await p.route(/fonts\.g/, r => r.abort()); await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?gl&still`); await p.waitForFunction('window.bereit', null, { timeout: 90000 }); };
  const one = k => p.evaluate(async k => { await schau({ key: k, t: .5, figur: 'mann' }); await schau({ key: k, t: .9, figur: 'frau' }); }, k);
  for (const k of L) {
    if (n++ % 60 === 0) await fresh(); // one page keeps every motion it has shown, after a few hundred the memory is full
    try { await one(k); } catch (e) { await fresh(); try { await one(k); } catch (e2) { bad.push(k); console.log('ERROR', k, e2.message.split('\n')[0]); await fresh(); } }
  }
  console.log(`part ${part + 1} of ${parts}: ${L.length - bad.length} of ${L.length} motions open, man and woman`); await b?.close(); srv.close(); process.exit(bad.length ? 1 : 0);
})();
