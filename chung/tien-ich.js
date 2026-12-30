/* Hàm nhỏ dùng chung. */
(function () {
  'use strict';
  function el(the, tt, ...con) {
    const e = document.createElement(the);
    for (const k in tt || {}) {
      const v = tt[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === 'lop') e.className = v;
      else if (k === 'html') e.innerHTML = v; // chỉ dùng với nội dung do mình soạn
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    con.flat(9).forEach(c => { if (c !== null && c !== undefined && c !== false) e.append(c); });
    return e;
  }
  const so = (x, le) => Number(x).toFixed(le === undefined ? 2 : le).replace('-', '−').replace('.', ',');
  const docSo = s => { s = String(s).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : NaN; };
  const ps = (tu, mau) => `<span class="ps"><span>${tu}</span><span>${mau}</span></span>`;
  const bien = s => `<i class="bien">${s}</i>`;
  /** Bộ sinh số ngẫu nhiên có hạt giống: cùng hạt giống ra cùng đề. */
  function ngauNhien(hat) {
    let a = 2166136261;
    for (const c of String(hat)) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.chon = m => m[Math.floor(r() * m.length)];
    r.tron = m => { m = m.slice(); for (let k = m.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [m[k], m[j]] = [m[j], m[k]]; } return m; };
    return r;
  }
  const boDau = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  let hen;
  function bao(chu) {
    let t = document.querySelector('.bao');
    if (!t) { t = el('div', { lop: 'bao', role: 'status' }); document.body.append(t); }
    t.textContent = chu; t.classList.add('hien');
    clearTimeout(hen); hen = setTimeout(() => t.classList.remove('hien'), 3200);
  }
  /** Canvas nét trên mọi màn hình; ve(g, W, H) gọi lại khi đổi cỡ. */
  function canvas(cha, ve, tt) {
    const c = el('canvas', tt || {}), g = c.getContext('2d');
    cha.append(c);
    let W = 0, H = 0, cho = 0;
    const veLai = () => { cho = 0; if (W && H) { g.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); g.clearRect(0, 0, W, H); ve(g, W, H); } };
    const hen = () => { if (!cho) cho = requestAnimationFrame(veLai); };
    const rs = new ResizeObserver(() => {
      W = cha.clientWidth; H = cha.clientHeight;
      const d = Math.min(window.devicePixelRatio || 1, 2.5);
      c.width = Math.round(W * d); c.height = Math.round(H * d); veLai();
    });
    rs.observe(cha);
    return { c, ve: hen, huy() { rs.disconnect(); cancelAnimationFrame(cho); }, viTri(e) { const b = c.getBoundingClientRect(); return { x: (e.clientX - b.left) * W / b.width, y: (e.clientY - b.top) * H / b.height }; } };
  }
  window.TI = { el, so, docSo, ps, bien, ngauNhien, boDau, bao, canvas };
})();
