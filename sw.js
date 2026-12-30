/* Giữ sẵn mọi tệp để mở lại khi không có mạng. Thêm tệp mới thì thêm vào TEP và tăng PHIEN_BAN. */
const PHIEN_BAN = 'ptn-1';
const TEP = ['./', 'index.html', 'giao-vien.html', 'manifest.webmanifest',
  'chung/giao-dien.css', 'chung/phong-chu.css', 'chung/bieu-tuong.svg', 'chung/cau-hinh.js', 'chung/tien-ich.js', 'chung/am-thanh.js', 'chung/luu-ket-qua.js', 'chung/phieu.js', 'chung/tro-li.js', 'chung/khung.js', 'chung/giao-vien.js',
  ...['latin', 'vietnamese'].flatMap(b => [400, 600, 700].map(d => `chung/phong-chu/bvp-${b}-${d}.woff2`).concat(`chung/phong-chu/bg-${b}.woff2`)),
  'quang/vat-ly-quang.js', 'quang/a1-khuc-xa.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(PHIEN_BAN).then(c => c.addAll(TEP.map(t => new Request(t, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ptn-') && x !== PHIEN_BAN).map(x => caches.delete(x)))).then(() => self.clients.claim())));
/* Có mạng thì lấy bản mới, chậm quá 3 giây hoặc mất mạng thì dùng bản đã lưu */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const kho = await caches.open(PHIEN_BAN), luu = await kho.match(e.request, { ignoreSearch: true });
    const mang = fetch(e.request).then(r => { if (r.ok) kho.put(e.request, r.clone()); return r; });
    if (!luu) return mang;
    mang.catch(() => {});
    return Promise.race([mang.catch(() => luu), new Promise(x => setTimeout(() => x(luu), 3000))]);
  })());
});
