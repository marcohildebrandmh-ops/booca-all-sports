// Pose recognition beside the page, so that the picture keeps running. Everything stays on the device.
import { loadAssets, createLandmarker, pack, packHolistic } from './pose_engine.js';
let lm = null, last = -1, ganz = false;
self.onmessage = async ({ data: m }) => {
  try {
    if (m.type === 'init') { const model = m.modell || 'full'; ganz = model === 'holistic'; const a = await loadAssets(m.base, {}, model, p => postMessage({ type: 'progress', p })); for (const d of m.cpu ? ['CPU'] : ['GPU', 'CPU']) { try { lm = await createLandmarker(a, { delegate: d, numPoses: 1, model }); postMessage({ type: 'ready', delegate: d }); return; } catch (e) { if (d === 'CPU') throw e; } } }
    else if (m.type === 'frame') { last = Math.max(last + 1, m.t); let o; try { const r = lm.detectForVideo(m.img, last); o = ganz ? packHolistic(r) : { a: pack(r) }; } finally { m.img.close?.(); } postMessage({ type: 'pose', id: m.id, ...o }, [o.a.buffer]); }
  } catch (e) { m.img?.close?.(); postMessage({ type: 'error', id: m.id, message: String(e?.message || e) }); }
};
