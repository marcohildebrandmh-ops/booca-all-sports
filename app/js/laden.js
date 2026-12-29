// Loading with real progress; heights and sun data: deflate + difference to the plane of the neighbours (tools/k6_packen.py).
import * as T from 'three/webgpu'
import {KTX2Loader} from '../lib/addons/loaders/KTX2Loader.js'
export const stand={ist:0,soll:1,hoer:null}
const REST=new Set()
export function erwarte(bytes){stand.soll+=bytes}
export async function hole(url){
 const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status)
 if(!r.body?.getReader){const b=new Uint8Array(await r.arrayBuffer());stand.ist+=b.length;stand.hoer?.();return b}
 const rd=r.body.getReader(),T_=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;T_.push(value);n+=value.length;stand.ist+=value.length;stand.hoer?.()}
 const o=new Uint8Array(n);let k=0;for(const t of T_){o.set(t,k);k+=t.length}return o}
export const json=async u=>JSON.parse(new TextDecoder().decode(await hole(u)))
async function aufblasen(b){const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'));return new Uint8Array(await new Response(s).arrayBuffer())}
export async function raster(url,w,h){
 const b=await aufblasen(await hole(url)),n=w*h,q=new Uint16Array(n)
 for(let i=0;i<n;i++){const d=b[i]<<8|b[n+i];q[i]=(d>>>1)^-(d&1)}
 for(let i=1;i<w;i++)q[i]+=q[i-1]
 for(let j=1;j<h;j++){const o=j*w;q[o]+=q[o-w];for(let i=1;i<w;i++)q[o+i]+=q[o+i-1]+q[o+i-w]-q[o+i-w-1]}
 return q}
export async function bild(url,{srgb=false,wdh=false,w=0,h=0,mips=true,aniso=4}={}){
 const b=await createImageBitmap(new Blob([await hole(url)]),{colorSpaceConversion:'none',premultiplyAlpha:'none',...(w?{resizeWidth:w,resizeHeight:h,resizeQuality:'high'}:{})})
 const t=new T.Texture(b);t.flipY=false;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=wdh?T.RepeatWrapping:T.ClampToEdgeWrapping;t.generateMipmaps=mips;t.minFilter=mips?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=aniso;t.needsUpdate=true;return t}
export async function pixel(url,w=0,h=0){
 const b=await createImageBitmap(new Blob([await hole(url)]),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),W=w||b.width,H=h||b.height,c=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(W,H):Object.assign(document.createElement('canvas'),{width:W,height:H}),x=c.getContext('2d',{willReadFrequently:true})
 x.drawImage(b,0,0,W,H);b.close();return {d:x.getImageData(0,0,W,H).data,w:W,h:H}}
let K=null
export function ktxStart(renderer){K=new KTX2Loader().setTranscoderPath('./lib/addons/libs/basis/').setWorkerLimit(3);K.detectSupport(renderer);if(!renderer.backend?.isWebGPUBackend&&!renderer.backend?.extensions?.has?.('WEBGL_compressed_texture_s3tc_srgb'))K.workerConfig.dxtSupported=false}
// Pictures come in two parts: small ones to start with, the finest level later, one after the other while the game runs (tools/ktx_teilen.py).
// Once they lie in the graphics chip the copy in the memory of the page is thrown away: it was half a gigabyte.
const FEIN=[],parse=b=>new Promise((r,f)=>K.parse(b.buffer,r,f)),leeren=t=>{t.onUpdate=x=>{for(const m of x.mipmaps)m.data=NICHTS}},NICHTS=new Uint8Array(0)
let GETEILT=null;const geteilt=async()=>GETEILT??=fetch('./a/fein.json').then(r=>r.json()).then(l=>new Set(l)).catch(()=>new Set())
async function ganz(url){const [b,f]=await Promise.all([url,url.replace(/ktx2$/,'fein')].map(async u=>new Uint8Array(await (await fetch(u)).arrayBuffer()))),A=new DataView(b.buffer),lv=A.getUint32(40,true),o=new Uint8Array(b.length+24+f.length-4),O=new DataView(o.buffer)
 o.set(b.subarray(0,80));O.setUint32(20,A.getUint32(20,true)*2,true);O.setUint32(24,A.getUint32(24,true)*2,true);O.setUint32(40,lv+1,true);for(const p of [48,56]){const q=A.getUint32(p,true);if(q)O.setUint32(p,q+24,true)}const g=A.getUint32(64,true);if(g)O.setUint32(64,g+24,true)
 O.setUint32(80,b.length+24,true);O.setUint32(88,f.length-4,true);O.setUint32(96,new DataView(f.buffer).getUint32(0,true),true);for(let i=0;i<lv;i++){const p=80+i*24,q=p+24;O.setUint32(q,A.getUint32(p,true)+24,true);O.setUint32(q+8,A.getUint32(p+8,true),true);O.setUint32(q+16,A.getUint32(p+16,true),true)}
 o.set(b.subarray(80+lv*24),104+lv*24);o.set(f.subarray(4),b.length+24);return o}
// what: which pictures (address), in this order; ruhe(): waits until there is time
export async function schaerfen(was,ruhe){const l=FEIN.splice(0).map(e=>[was(e.url),e]).filter(([k])=>k>=0).sort((a,b)=>a[0]-b[0]);for(const [,e] of l){await ruhe();try{const q=await parse(await ganz(e.url));await ruhe();e.t.dispose();e.t.mipmaps=q.mipmaps;e.t.image=q.image;e.t.needsUpdate=true;q.mipmaps=[]}catch(x){console.warn('fein:',e.url,x)}}}
export async function ktx(url,{srgb=false,wdh=true,aniso=8,behalten=false}={}){
 const [b,G]=await Promise.all([hole(url),geteilt()]),t=await parse(b);if(!behalten){leeren(t);if(G.has(url.replace(/^\.\//,'')))FEIN.push({t,url})}t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=wdh?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=aniso;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
// binary of cliffs and boulders: header (json), then buffers
export async function netze(url){
 const b=await hole(url),n=new DataView(b.buffer).getUint32(0,true),k=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o=4+n
 const geo=l=>{const g=new T.BufferGeometry(),[a,c,d,e,wg]=l.off.map(x=>x+o),N=new Int8Array(l.nv*4),q=new Int8Array(b.buffer,c,l.nv*3);for(let i=0;i<l.nv;i++){N[i*4]=q[i*3];N[i*4+1]=q[i*3+1];N[i*4+2]=q[i*3+2];if(l.off.length>4)N[i*4+3]=b[wg+i]>>1}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(b.buffer.slice(a,a+l.nv*12)),3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(b.buffer.slice(d,d+l.nv*4)),2,true));g.setIndex(new T.BufferAttribute(l.i32?new Uint32Array(b.buffer.slice(e,e+l.ni*4)):new Uint16Array(b.buffer.slice(e,e+l.ni*2)),1));return g}
 return k.teile?k.teile.map(t=>({size:t.size,lods:t.lods.map(geo)})):{size:k.size,lods:k.lods.map(geo)}}
