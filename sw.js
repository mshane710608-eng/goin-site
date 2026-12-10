const CACHE='site-toolbox-267f6237702c';
const ASSETS=["./", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg", "manifest.webmanifest", "manual/f_check.jpg", "manual/f_checkpv.jpg", "manual/f_cloud.jpg", "manual/f_daily.jpg", "manual/f_defect.jpg", "manual/f_forms.jpg", "manual/f_home.jpg", "vendor/html2canvas.min.js", "vendor/jspdf.umd.min.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "vendor/xlsx.full.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
const OCR='site-toolbox-ocr-v1';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('./',c));return res}).catch(()=>caches.match('./')));return}
  if(new URL(r.url).pathname.includes('/vendor/ocr/')){e.respondWith(caches.open(OCR).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
