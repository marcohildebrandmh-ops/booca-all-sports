// Gemeinsamer Kern für Worker und Hauptthread: lädt MediaPipe Pose Landmarker
// ausschliesslich aus eigenen Dateien. Wasm und Modell werden als Bytes übergeben,
// der vom Server gemeldete MIME-Typ spielt deshalb keine Rolle.

export const DEFAULT_FILES = {
  bundle: 'vision_bundle.js',
  loader: 'pose_wasm.js',
  wasm: 'pose_wasm.bin',
  full: 'pose_full.bin',
  holistic: 'holistic.bin',
};

const APPROX = { wasm: 3818219, full: 9398198, holistic: 13683609 };

async function bytes(url, onBytes) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Datei fehlt (${r.status}): ${url}`);
  if (!r.body || !r.body.getReader) {
    const b = new Uint8Array(await r.arrayBuffer());
    onBytes(b.length);
    return b;
  }
  const rd = r.body.getReader(), parts = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    parts.push(value); n += value.length; onBytes(value.length);
  }
  const out = new Uint8Array(n);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

// das Wasm liegt gepackt (gzip) in der .bin
async function entpackt(b) {
  if (b[0] !== 0x1f || b[1] !== 0x8b) return b;
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

export async function loadAssets(base, files, model, onProgress = () => {}) {
  const f = { ...DEFAULT_FILES, ...files };
  const total = APPROX.wasm + APPROX[model];
  let got = 0;
  const add = (n) => { got += n; onProgress(Math.min(1, got / total)); };
  const url = (n) => new URL(n, base).href;
  const [vision, loader, wasm, data] = await Promise.all([
    import(url(f.bundle)), import(url(f.loader)),
    bytes(url(f.wasm), add).then(entpackt), bytes(url(f[model]), add),
  ]);
  return { vision, factory: loader.default, wasm: await WebAssembly.compile(wasm), models: { [model]: data }, more: (m) => bytes(url(f[m]), () => {}) };
}

// Zu zweit sind beide kleiner im Bild: Suche empfindlicher stellen
export const poseOptions = (numPoses) => ({ numPoses, minPoseDetectionConfidence: numPoses > 1 ? 0.3 : 0.5 });

export async function createLandmarker(assets, { delegate, numPoses, model }) {
  const data = (assets.models[model] ||= await assets.more(model));
  // Das Bundle verbraucht self.ModuleFactory bei jedem Aufbau; ein leerer Loader-Pfad
  // verhindert, dass es selbst ein Skript nachlädt.
  self.ModuleFactory = assets.factory;
  let broken;
  const wasmFail = new Promise((_, no) => { broken = no; });
  self.Module = {
    instantiateWasm(imports, done) {
      WebAssembly.instantiate(assets.wasm, imports).then((inst) => done(inst, assets.wasm), broken);
      return {};
    },
  };
  const canvas = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(1, 1) : document.createElement('canvas');
  // body, fingers and face in one model, loaded only when asked for
  if (model === 'holistic') return Promise.race([wasmFail, assets.vision.HolisticLandmarker.createFromOptions({ wasmLoaderPath: '', wasmBinaryPath: 'eigene.wasm' }, { baseOptions: { modelAssetBuffer: data.slice(), delegate }, canvas, runningMode: 'VIDEO', outputFaceBlendshapes: true, outputPoseSegmentationMasks: false })]);
  return Promise.race([wasmFail, assets.vision.PoseLandmarker.createFromOptions(
    { wasmLoaderPath: '', wasmBinaryPath: 'eigene.wasm' },
    {
      baseOptions: { modelAssetBuffer: data.slice(), delegate },
      canvas,
      runningMode: 'VIDEO',
      ...poseOptions(numPoses),
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
      outputSegmentationMasks: false,
    })]);
}

// Ergebnis flach packen: je Person 33 x [x, y, sichtbar, wx, wy, wz]
export function pack(res) {
  const n = res.landmarks.length, a = new Float32Array(n * 33 * 6);
  for (let p = 0, o = 0; p < n; p++) {
    const l = res.landmarks[p], w = res.worldLandmarks[p];
    for (let i = 0; i < 33; i++) {
      a[o++] = l[i].x; a[o++] = l[i].y; a[o++] = l[i].visibility ?? 1;
      a[o++] = w[i].x; a[o++] = w[i].y; a[o++] = w[i].z;
    }
  }
  return a;
}

// Holistic: pose like above, h: per hand (left, right) [seen, 21 x (wx, wy, wz), 21 x (x, y)], g: 52 face values and four points of the head (forehead, chin, right and left edge)
export const GESICHT = [10, 152, 234, 454];
export function packHolistic(r) {
  const P = r.poseLandmarks || [], W = r.poseWorldLandmarks || [], a = P.length ? pack({ landmarks: P.slice(0, 1), worldLandmarks: W.slice(0, 1) }) : new Float32Array(0), h = new Float32Array(212), g = new Float32Array(64);
  [['leftHandLandmarks', 'leftHandWorldLandmarks'], ['rightHandLandmarks', 'rightHandWorldLandmarks']].forEach(([b, w], i) => { const B = r[b]?.[0], D = r[w]?.[0], o = i * 106; if (!B?.length || !D?.length) return; h[o] = 1; for (let k = 0; k < 21; k++) { h[o + 1 + k * 3] = D[k].x; h[o + 2 + k * 3] = D[k].y; h[o + 3 + k * 3] = D[k].z; h[o + 64 + k * 2] = B[k].x; h[o + 65 + k * 2] = B[k].y; } });
  const S = r.faceBlendshapes?.[0]?.categories, F = r.faceLandmarks?.[0]; let da = false; if (F?.length) { da = true; S?.forEach((c, i) => { if (i < 52) g[i] = c.score; }); GESICHT.forEach((k, i) => { g[52 + i * 3] = F[k].x; g[53 + i * 3] = F[k].y; g[54 + i * 3] = F[k].z; }); }
  return { a, h, g: da ? g : null };
}
