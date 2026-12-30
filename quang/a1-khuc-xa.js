/* A1. Khúc xạ ánh sáng (Bài 5, KHTN 9 Kết nối tri thức) */
(function () {
  'use strict';
  const { el, so, docSo, ps, bien, bao, canvas } = window.TI;
  const Q = window.VatLyQuang;
  const i_ = bien('i'), r_ = bien('r'), n_ = bien('n');
  const TI_SO = ps('sin ' + i_, 'sin ' + r_);
  const VI_TU = { khongKhi: 'không khí', nuoc: 'nước', thuyTinh: 'thuỷ tinh', chatX: 'chất X' };
  const MAU = {
    toi: { nen: '#0d1838', vong: '#9fb2e6', so: '#dfe7ff', mat: '#fff', phap: '#b9c6ee', tia: '#ff5a4d', loi: '#ffd9d2', phan: '#ff9c8f', cungI: '#ffd873', cungR: '#7de3f4', chu: '#fff', nhan: 'rgba(13,24,56,.82)',
      nuoc: 'rgba(64,160,220,.38)', thuyTinh: 'rgba(178,190,255,.36)', chatX: 'rgba(120,220,170,.32)' },
    sang: { nen: '#fbfdff', vong: '#4a5a86', so: '#17204a', mat: '#0e2a47', phap: '#44607d', tia: '#d3200f', loi: '#d3200f', phan: '#e06a5c', cungI: '#a86400', cungR: '#0b6f8a', chu: '#0e2a47', nhan: 'rgba(255,255,255,.88)',
      nuoc: 'rgba(64,160,220,.3)', thuyTinh: 'rgba(120,130,230,.24)', chatX: 'rgba(60,180,120,.24)' }
  };

  function mo(san, bang, chonMuc) {
    const t = Object.assign({ mt1: 'khongKhi', mt2: 'thuyTinh', i: 40, ten: true, phan: true, tuDoc: false, sang: false, canh: 'vong' }, KhoDuLieu.doc('a1.caiDat', {}));
    t.canh = 'vong';
    let nX = 1.6;
    let hang = KhoDuLieu.doc('bang.a1', []);
    const n = m => m === 'chatX' ? nX : Q.MOI_TRUONG[m].n;
    const tenMt = m => m === 'chatX' ? 'Chất X' : Q.MOI_TRUONG[m].ten;
    const gocR = () => Q.gocKhucXa(n(t.mt1), n(t.mt2), t.i);
    /* Số đọc trên thước chia độ: làm tròn đến 1° như khi đo thật */
    const docR = () => { const r = gocR(); return r === null ? null : Math.round(r); };
    const luu = () => KhoDuLieu.ghi('a1.caiDat', { mt1: t.mt1, mt2: t.mt2, i: t.i, ten: t.ten, phan: t.phan, tuDoc: t.tuDoc, sang: t.sang });

    /* ----- Sân khấu 1: vòng chia độ và bản bán trụ ----- */
    function nhan(g, chu, x, y, mau, co, M, W, H) {
      g.font = `600 ${co}px 'Be Vietnam Pro',sans-serif`;
      const w = g.measureText(chu).width + co * 0.7, h = co * 1.5;
      x = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x)); y = Math.max(h / 2 + 3, Math.min(H - h / 2 - 3, y));
      g.fillStyle = M.nhan; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 5); g.fill();
      g.fillStyle = mau; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(chu, x, y + 1);
    }
    function doan(g, x1, y1, x2, y2, mau, day, dam) {
      g.save(); g.globalAlpha = dam === undefined ? 1 : dam; g.strokeStyle = mau; g.lineWidth = day; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
    }
    function muiTen(g, x, y, gx, gy, c, mau) { // gx, gy: hướng truyền (vectơ đơn vị)
      g.fillStyle = mau; g.beginPath(); g.moveTo(x + gx * c, y + gy * c); g.lineTo(x - gx * c - gy * c * .8, y - gy * c + gx * c * .8); g.lineTo(x - gx * c + gy * c * .8, y - gy * c - gx * c * .8); g.fill();
    }
    let hh = { x: 0, y: 0 };
    function veVong(g, W, H) {
      const M = t.sang ? MAU.sang : MAU.toi, chua = W < 600 ? 46 : 0, x0 = W / 2, y0 = chua + (H - chua) / 2, R = Math.min(W / 2.32, (H - chua) / 2.3), co = Math.max(13, Math.min(22, R * 0.075));
      hh = { x: x0, y: y0 };
      g.fillStyle = M.nen; g.fillRect(0, 0, W, H);
      const rb = R * 0.74;
      [[t.mt1, -1], [t.mt2, 1]].forEach(([m, d]) => {
        if (m !== 'khongKhi') { g.fillStyle = M[m]; g.beginPath(); g.arc(x0, y0, rb, d < 0 ? Math.PI : 0, d < 0 ? 2 * Math.PI : Math.PI); g.closePath(); g.fill(); g.strokeStyle = M.vong; g.lineWidth = 1.5; g.stroke(); }
      });
      // vòng chia độ: 0° nằm trên pháp tuyến
      g.strokeStyle = M.vong; g.lineWidth = 1.5; g.beginPath(); g.arc(x0, y0, R, 0, 7); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = M.so; g.font = `400 ${Math.max(10.5, co * .74)}px 'Be Vietnam Pro',sans-serif`;
      for (let a = 0; a < 360; a++) {
        if (a % 2 && R < 230) continue;
        const s = Math.sin(Q.rad(a)), c = -Math.cos(Q.rad(a)), l = a % 10 === 0 ? .075 : a % 5 === 0 ? .055 : .03;
        g.lineWidth = a % 10 === 0 ? 1.7 : 1; g.beginPath(); g.moveTo(x0 + s * R, y0 + c * R); g.lineTo(x0 + s * R * (1 - l), y0 + c * R * (1 - l)); g.stroke();
        if (a % 10 === 0) { const q = a % 180, v = q > 90 ? 180 - q : q; if (R > 175 || v % 20 === 0 || v === 90) g.fillText(v + '°', x0 + s * R * .865, y0 + c * R * .865 - (v === 90 ? co * .75 : 0)); }
      }
      doan(g, x0 - R * 1.1, y0, x0 + R * 1.1, y0, M.mat, 2.5);
      g.setLineDash([8, 6]); doan(g, x0, y0 - R * 1.02, x0, y0 + R * 1.02, M.phap, 2); g.setLineDash([]);

      const i = Q.rad(t.i), r = gocR(), day = Math.max(3.5, R * .017), vm = Math.max(7, R * .03);
      const S = { x: x0 - Math.sin(i) * R, y: y0 - Math.cos(i) * R };
      const px = Q.phanXa(n(t.mt1), n(t.mt2), t.i);
      if (t.phan) { // tia phản xạ: độ đậm theo phần ánh sáng phản xạ thật
        const d = Math.max(.3, Math.sqrt(px));
        doan(g, x0, y0, x0 + Math.sin(i) * R, y0 - Math.cos(i) * R, M.phan, day * .8, d);
        g.globalAlpha = d; muiTen(g, x0 + Math.sin(i) * R * .6, y0 - Math.cos(i) * R * .6, Math.sin(i), -Math.cos(i), vm, M.phan); g.globalAlpha = 1;
      }
      doan(g, S.x, S.y, x0, y0, M.tia, day); doan(g, S.x, S.y, x0, y0, M.loi, day * .3);
      muiTen(g, x0 - Math.sin(i) * R * .6, y0 - Math.cos(i) * R * .6, Math.sin(i), Math.cos(i), vm, M.tia);
      if (r !== null) {
        const q = Q.rad(r), d = Math.max(.35, Math.sqrt(1 - px));
        doan(g, x0, y0, x0 + Math.sin(q) * R, y0 + Math.cos(q) * R, M.tia, day, d);
        g.globalAlpha = d; muiTen(g, x0 + Math.sin(q) * R * .6, y0 + Math.cos(q) * R * .6, Math.sin(q), Math.cos(q), vm, M.tia); g.globalAlpha = 1;
      }
      // cung góc
      g.lineWidth = 3;
      if (t.i > 0) { g.strokeStyle = M.cungI; g.beginPath(); g.arc(x0, y0, R * .25, -Math.PI / 2 - i, -Math.PI / 2); g.stroke(); }
      if (r) { g.strokeStyle = M.cungR; g.beginPath(); g.arc(x0, y0, R * .25, Math.PI / 2 - Q.rad(r), Math.PI / 2); g.stroke(); }
      // điểm tới và nguồn sáng
      g.fillStyle = M.chu; g.beginPath(); g.arc(x0, y0, 4.5, 0, 7); g.fill();
      g.save(); g.translate(x0 - Math.sin(i) * R * 1.03, y0 - Math.cos(i) * R * 1.03); g.rotate(-i);
      const k = Math.max(11, R * .05); g.fillStyle = '#f2604a'; g.strokeStyle = t.sang ? '#0e2a47' : '#fff'; g.lineWidth = 2;
      g.beginPath(); g.roundRect(-k, -k * 1.7, k * 2, k * 2.6, 5); g.fill(); g.stroke(); g.fillStyle = '#ffe9a0'; g.fillRect(-k * .5, k * .5, k, k * .4); g.restore();
      // chữ
      const goc = (a, d, tren) => ({ x: x0 + (tren ? -1 : 1) * Math.sin(Q.rad(a)) * R * d, y: y0 + (tren ? -1 : 1) * Math.cos(Q.rad(a)) * R * d });
      const nho = 40; // góc nhỏ quá thì đặt số ở ngoài tia cho khỏi đè
      let p = goc(t.i < nho ? t.i + 24 : t.i / 2, .37, true);
      nhan(g, `i = ${t.i}°`, p.x, p.y, M.cungI, co, M, W, H);
      if (r !== null) { p = goc(r < nho ? r + 24 : r / 2, .37, false); nhan(g, t.tuDoc ? 'r = ?' : `r = ${docR()}°`, p.x, p.y, M.cungR, co, M, W, H); }
      else nhan(g, 'Không còn tia khúc xạ', x0, y0 + R * .4, M.cungR, co, M, W, H);
      if (t.ten) {
        const c2 = co * .92;
        /* Tên tia: góc nhỏ thì đặt phía ngoài tia, góc lớn thì đặt giữa tia và pháp tuyến */
        const tenTia = (chu, a, sx, sy) => {
          g.font = `600 ${c2}px 'Be Vietnam Pro',sans-serif`;
          const nua = g.measureText(chu).width / 2 + c2 * .35, s = Math.sin(Q.rad(a)), c = Math.cos(Q.rad(a));
          const d = a > 50 ? .7 - nua / R : a < 26 ? .49 : R < 175 ? .4 : .45;
          const x = a <= 50 ? s * R * d + nua + R * .03 : s * R * d, y = a <= 50 ? c * R * d : c * R * d + nua * c / s + c2 * .95;
          nhan(g, chu, x0 + sx * x, y0 + sy * y, M.chu, c2, M, W, H);
        };
        tenTia('Tia tới', t.i, -1, -1);
        if (r !== null) tenTia('Tia khúc xạ', r, 1, 1);
        if (t.phan && t.i > 0) tenTia('Tia phản xạ', t.i, 1, -1);
        nhan(g, 'Pháp tuyến', x0 - R * .24, y0 + R * .56, M.chu, co * .92, M, W, H);
        nhan(g, 'I', x0 - R * .07, y0 + R * .07, M.chu, co * .92, M, W, H);
      }
      const chuMt = m => m === 'chatX' ? 'Chất X (n = ?)' : `${tenMt(m)} (n = ${m === 'nuoc' ? '1,33' : so(n(m), n(m) === 1 ? 0 : 1)})`;
      nhan(g, chuMt(t.mt1), W, W < 385 ? 62 : 22, M.chu, co, M, W, H);
      nhan(g, chuMt(t.mt2), 0, H - 20, M.chu, co, M, W, H);
    }

    /* ----- Sân khấu 2: ngư dân nhìn cá dưới nước ----- */
    const ca = { x: 5.2, h: 1.6, tia: true, anh: true }; // đơn vị mét; bề ngang cảnh 8 m
    let tl = 1, mn = 0;
    const MAT = { x: 2.15, H: 1.35 };
    function hinhCa(g, x, y, c, net) {
      g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, c, c * .48, 0, 0, 7); g.moveTo(c * .85, 0); g.lineTo(c * 1.55, -c * .45); g.lineTo(c * 1.55, c * .45); g.closePath();
      if (net) { g.setLineDash([6, 5]); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.fillStyle = 'rgba(255,255,255,.22)'; g.fill(); g.stroke(); }
      else { g.fillStyle = '#f2604a'; g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-c * .55, -c * .1, c * .14, 0, 7); g.fill(); g.fillStyle = '#0e2a47'; g.beginPath(); g.arc(-c * .57, -c * .1, c * .07, 0, 7); g.fill(); }
      g.restore();
    }
    function veCa(g, W, H) {
      tl = Math.min(W / 8, H / 5.1); mn = Math.min(H * .5, Math.max(tl * 2.35, tl * 1.9 + 50)); const lx = (W - tl * 8) / 2, X = x => lx + x * tl, Y = y => mn + y * tl;
      hh = { lx };
      let d = g.createLinearGradient(0, 0, 0, mn); d.addColorStop(0, '#8fd0ea'); d.addColorStop(1, '#fbe7c2'); g.fillStyle = d; g.fillRect(0, 0, W, mn);
      g.fillStyle = '#7fae9b'; g.beginPath(); g.moveTo(0, mn); [[.0, .12], [.1, .2], [.22, .1], [.34, .17], [.5, .03], [.6, 0]].forEach(([a, b]) => g.lineTo(W * (1 - a), mn - H * b)); g.lineTo(W, mn); g.fill();
      d = g.createLinearGradient(0, mn, 0, H); d.addColorStop(0, '#2f94bd'); d.addColorStop(1, '#0f4c75'); g.fillStyle = d; g.fillRect(0, mn, W, H - mn);
      g.fillStyle = '#e2c88f'; g.beginPath(); g.moveTo(0, H); for (let k = 0; k <= 20; k++) g.lineTo(W * k / 20, H - 14 - 6 * Math.sin(k * 1.3)); g.lineTo(W, H); g.fill();
      // thuyền và ngư dân
      g.save(); g.translate(X(1.5), mn); g.scale(tl, tl);
      g.fillStyle = '#1b6fa8'; g.beginPath(); g.moveTo(-1.25, -.42); g.quadraticCurveTo(0, -.18, 1.3, -.5); g.quadraticCurveTo(1, .22, .7, .22); g.lineTo(-.8, .22); g.fill();
      g.strokeStyle = '#f4e5c3'; g.lineWidth = .06; g.beginPath(); g.moveTo(-1.2, -.38); g.quadraticCurveTo(0, -.14, 1.24, -.46); g.stroke();
      g.fillStyle = '#6b4a2f'; g.beginPath(); g.roundRect(.2, -1.12, .42, .85, .12); g.fill(); // áo nâu
      g.strokeStyle = '#6b4a2f'; g.lineCap = 'round'; g.lineWidth = .13; g.beginPath(); g.moveTo(.5, -.95); g.lineTo(.86, -.68); g.stroke();
      g.fillStyle = '#e6ab7d'; g.beginPath(); g.arc(.48, -1.33, .21, 0, 7); g.fill();
      g.fillStyle = '#e7cf94'; g.strokeStyle = '#a98a4a'; g.lineWidth = .025; g.beginPath(); g.moveTo(.03, -1.42); g.lineTo(.44, -1.78); g.lineTo(.9, -1.46); g.closePath(); g.fill(); g.stroke();
      g.restore();
      const k = Q.nhinVatDuoiNuoc(ca.x, ca.h, MAT.x, MAT.H), co = Math.max(13, Math.min(20, tl * .19));
      const F = { x: X(ca.x), y: Y(ca.h) }, I = { x: X(k.x), y: mn }, E = { x: X(MAT.x), y: Y(-MAT.H) }, A = { x: F.x, y: Y(k.sauAnh) };
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, mn); g.lineTo(W, mn); g.stroke();
      if (ca.tia) {
        g.setLineDash([7, 6]); doan(g, I.x, mn - tl * .95, I.x, mn + tl * .95, '#fff', 1.8);
        if (ca.anh) doan(g, I.x, I.y, A.x, A.y, '#fff', 2.2); g.setLineDash([]);
        const day = Math.max(3.5, tl * .045), v = Math.max(7, tl * .085);
        [[F, I], [I, E]].forEach(([a, b]) => { const l = Math.hypot(b.x - a.x, b.y - a.y); doan(g, a.x, a.y, b.x, b.y, '#0e2a47', day + 2.5, .55); doan(g, a.x, a.y, b.x, b.y, '#ffd34d', day); muiTen(g, (a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) / l, (b.y - a.y) / l, v, '#ffd34d'); });
      }
      const c = tl * .27; hinhCa(g, F.x, F.y, c, false); if (ca.anh) hinhCa(g, A.x, A.y, c, true);
      g.fillStyle = '#0e2a47'; g.beginPath(); g.arc(E.x, E.y, Math.max(3, tl * .035), 0, 7); g.fill();
      const M = MAU.toi;
      nhan(g, 'Cá thật', F.x + c * 1.7 + co * 2.4, F.y + co * .5, '#fff', co, M, W, H);
      if (ca.anh) nhan(g, 'Mắt thấy cá ở đây', A.x + co * 5, A.y - c * .5 - co * 1.1, '#ffd873', co, M, W, H);
      nhan(g, 'Không khí', W, mn - co * 1.2, '#fff', co, M, W, H); nhan(g, 'Nước', 0, mn + co * 1.3 + tl * .25, '#fff', co, M, W, H);
    }

    const m = canvas(san, (g, W, H) => t.canh === 'vong' ? veVong(g, W, H) : veCa(g, W, H), { tabindex: 0, role: 'slider', 'aria-label': 'Góc tới', 'aria-valuemin': 0, 'aria-valuemax': 85 });
    let keo = false;
    function keoToi(e) {
      const p = m.viTri(e);
      if (t.canh === 'vong') {
        const dx = hh.x - p.x, dy = hh.y - p.y; if (Math.hypot(dx, dy) < 18) return;
        datI(dy <= 0 ? (dx > 0 ? 85 : t.i) : Math.round(Q.deg(Math.atan2(Math.max(0, dx), dy))));
      } else { ca.x = Math.max(3.2, Math.min(6.6, (p.x - hh.lx) / tl)); ca.h = Math.max(.6, Math.min(2.3, (p.y - mn) / tl)); capNhat(); }
    }
    m.c.addEventListener('pointerdown', e => { keo = true; m.c.setPointerCapture(e.pointerId); keoToi(e); });
    m.c.addEventListener('pointermove', e => { if (keo) keoToi(e); });
    ['pointerup', 'pointercancel'].forEach(k => m.c.addEventListener(k, () => { keo = false; }));
    m.c.addEventListener('keydown', e => {
      const d = { ArrowLeft: 1, ArrowUp: -1, ArrowRight: -1, ArrowDown: 1 }[e.key]; if (!d) return; e.preventDefault();
      if (t.canh === 'vong') datI(t.i + d);
      else { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') ca.x = Math.max(3.2, Math.min(6.6, ca.x - d * .1)); else ca.h = Math.max(.6, Math.min(2.3, ca.h + d * .1)); capNhat(); }
    });
    function datI(v) { v = Math.max(0, Math.min(85, v)); if (v !== t.i) { t.i = v; if (v % 5 === 0) AmThanh.phat('tich'); capNhat(); } }

    /* ----- Bảng điều khiển ----- */
    const nutCanh = {};
    san.append(el('div', { lop: 'canh' }, [['vong', 'Vòng chia độ'], ['ca', 'Ngư dân nhìn cá']].map(([k, c]) => nutCanh[k] = el('button', { type: 'button', onclick: () => { t.canh = k; chonMuc('thiNghiem'); capNhat(); } }, c))));
    const truot = el('input', { type: 'range', min: 0, max: 85, step: 1, 'aria-label': 'Góc tới i', oninput: () => datI(+truot.value) });
    const oI = el('b', {}), oR = el('b', {}), oNhap = el('input', { type: 'text', inputmode: 'decimal', 'aria-label': 'Góc r em đọc được', autocomplete: 'off' });
    const nutGhi = el('button', { type: 'button', lop: 'nut nut-chinh', onclick: ghiHang }, 'Ghi số liệu');
    const bao_ = el('div', { lop: 'thong-bao', hidden: true });
    const nutMt = { mt1: {}, mt2: {} };
    const chonMt = (k, v) => { const kia = k === 'mt1' ? 'mt2' : 'mt1'; if (t[kia] === v) t[kia] = t[k]; t[k] = v; capNhat(); };
    const doanMt = (k, ten) => el('div', { lop: 'nhom-dk' }, el('span', { lop: 'nhan' }, ten), el('div', { lop: 'doan', role: 'group', 'aria-label': ten },
      ['khongKhi', 'nuoc', 'thuyTinh', 'chatX'].map(v => nutMt[k][v] = el('button', { type: 'button', onclick: () => chonMt(k, v) }, tenMt(v)))));
    const khuBang = el('div', { lop: 'nhom-dk' });
    const cong = (k, chu, o) => { const c = el('input', { type: 'checkbox', onchange: () => { o[k] = c.checked; capNhat(); } }); c.checked = o[k]; return el('label', {}, c, chu); };
    const khoiVong = el('div', {},
      el('div', { lop: 'nhom-dk' }, el('span', { lop: 'nhan', html: `Góc tới ${i_} (kéo đèn hoặc thanh trượt)` }),
        el('div', { lop: 'goc-toi' }, el('button', { type: 'button', 'aria-label': 'Giảm 1 độ', onclick: () => datI(t.i - 1) }, '−'), truot, el('button', { type: 'button', 'aria-label': 'Tăng 1 độ', onclick: () => datI(t.i + 1) }, '+'))),
      el('div', { lop: 'so-doc' }, el('div', {}, 'Góc tới', oI), el('div', {}, 'Góc khúc xạ', oR, oNhap), nutGhi), bao_,
      doanMt('mt1', 'Môi trường 1, chứa tia tới (ở trên)'), doanMt('mt2', 'Môi trường 2, chứa tia khúc xạ (ở dưới)'),
      el('button', { type: 'button', lop: 'nut', style: 'margin-bottom:16px', onclick: () => { [t.mt1, t.mt2] = [t.mt2, t.mt1]; capNhat(); } }, 'Đổi chiều truyền sáng'),
      khuBang,
      el('div', { lop: 'bat' }, cong('ten', 'Hiện tên các tia', t), cong('phan', 'Hiện tia phản xạ', t), cong('tuDoc', 'Tự đọc góc r trên thước', t), cong('sang', 'Nền sáng (khi chiếu)', t)));
    const oSau = el('b', {}), oThay = el('b', {});
    const khoiCa = el('div', { hidden: true },
      el('p', {}, 'Ngư dân đứng trên thuyền nhìn con cá. Kéo cá sang trái, sang phải, lên, xuống rồi so sánh chỗ cá thật với chỗ mắt nhìn thấy.'),
      el('div', { lop: 'so-doc' }, el('div', {}, 'Cá thật ở độ sâu', oSau), el('div', {}, 'Mắt thấy cá ở khoảng', oThay)),
      el('div', { lop: 'bat' }, cong('tia', 'Hiện đường truyền', ca), cong('anh', 'Hiện vị trí mắt thấy', ca)),
      el('h2', {}, 'Vì sao có chuyện này?'),
      el('p', {}, 'Ánh sáng từ cá ra đến mặt nước thì bị khúc xạ, lệch xa pháp tuyến hơn. Mắt nhận tia sáng ấy và thấy cá nằm trên đường kéo dài của nó (nét đứt), nên cá trông nông hơn thật.'),
      el('p', {}, 'Rót nước vào cốc làm đồng xu bị che bỗng hiện ra cũng nhờ hiện tượng này.'));
    bang.append(khoiVong, khoiCa);

    function ghiHang() {
      let r = docR();
      if (r !== null && t.tuDoc) {
        r = docSo(oNhap.value);
        if (isNaN(r) || r < 0 || r > 90) { bao('Đọc góc khúc xạ trên vòng chia độ rồi nhập vào ô r nhé.'); oNhap.focus(); return; }
        if (Math.abs(r - gocR()) > 2) { bao('Bạn nhìn lại vòng chia độ: tính từ vạch 0° ở pháp tuyến đến tia khúc xạ.'); return; }
        oNhap.value = '';
      }
      if (hang.some(h => h.a === t.mt1 && h.b === t.mt2 && h.i === t.i)) { bao(`Đã có số liệu cho góc tới ${t.i}°. Chọn góc khác nhé.`); return; }
      hang.push({ a: t.mt1, b: t.mt2, i: t.i, r }); hang.sort((x, y) => (x.a + x.b).localeCompare(y.a + y.b) || x.i - y.i);
      KhoDuLieu.ghi('bang.a1', hang); AmThanh.phat('ghi'); veBang();
    }
    function veBang() {
      if (!hang.length) { khuBang.replaceChildren(el('span', { lop: 'nhan' }, 'Bảng số liệu'), el('p', { lop: 'ghi-chu' }, 'Chưa có số liệu. Đặt góc tới 20°, 40°, 60°, 80° và bấm "Ghi số liệu" ở mỗi góc.')); return; }
      const tb = el('tbody', {}), cap = [...new Set(hang.map(h => h.a + '|' + h.b))];
      cap.forEach(c => {
        const ds = hang.filter(h => h.a + '|' + h.b === c), [a, b] = c.split('|'), ts = ds.map(h => Q.tiSoSin(h.i, h.r)).filter(x => x !== null);
        tb.append(el('tr', { lop: 'tb' }, el('td', { colspan: 2 }, `Từ ${VI_TU[a]} vào ${VI_TU[b]}`), el('td', { colspan: 2 }, ts.length > 1 ? 'TB ' + so(ts.reduce((x, y) => x + y) / ts.length) : '')));
        ds.forEach(h => { const k = Q.tiSoSin(h.i, h.r); tb.append(el('tr', {}, el('td', {}, h.i + '°'), el('td', {}, h.r === null ? 'không có' : so(h.r, h.r % 1 ? 1 : 0) + '°'), el('td', {}, k === null ? '' : so(k)),
          el('td', {}, el('button', { type: 'button', 'aria-label': `Xoá dòng góc tới ${h.i} độ`, onclick: () => { hang.splice(hang.indexOf(h), 1); KhoDuLieu.ghi('bang.a1', hang); veBang(); } }, '✕')))); });
      });
      const nhieu = cap.some(c => hang.filter(h => h.a + '|' + h.b === c && h.r).length >= 3);
      khuBang.replaceChildren(el('span', { lop: 'nhan' }, 'Bảng số liệu'),
        el('table', {}, el('thead', {}, el('tr', {}, el('th', { html: i_ }), el('th', { html: r_ }), el('th', { html: TI_SO }), el('th', {}))), tb),
        el('p', { lop: 'ghi-chu', style: 'margin-top:.6em', html: nhieu ? `Nhìn dọc từng cột: ${i_} tăng thì ${r_} thế nào? Tỉ số ở cột cuối có gần bằng nhau không?` : 'Ghi ít nhất 3 góc cho cùng một cặp môi trường rồi nhận xét.' }),
        ...(hang.some(h => h.i < 20) ? [el('p', { lop: 'ghi-chu' }, 'Thước chỉ đọc đến 1° nên góc dưới 20° cho tỉ số kém chính xác.')] : []),
        el('button', { type: 'button', lop: 'nut-chu', onclick: async () => { if (await Khung.hoi('Xoá cả bảng số liệu?', 'Các dòng đã ghi sẽ mất.', 'Xoá bảng', 'Giữ lại')) { hang = []; KhoDuLieu.ghi('bang.a1', hang); veBang(); } } }, 'Xoá cả bảng'));
    }
    function capNhat() {
      const v = t.canh === 'vong'; khoiVong.hidden = !v; khoiCa.hidden = v;
      for (const k in nutCanh) nutCanh[k].setAttribute('aria-pressed', k === t.canh);
      if (v) {
        const r = docR(); truot.value = t.i; oI.textContent = t.i + '°'; oR.textContent = r === null ? 'không có' : r + '°';
        oR.hidden = t.tuDoc && r !== null; oNhap.hidden = !(t.tuDoc && r !== null);
        for (const k in nutMt) for (const j in nutMt[k]) nutMt[k][j].setAttribute('aria-pressed', t[k] === j);
        bao_.hidden = r !== null && t.i > 0;
        bao_.textContent = r === null ? 'Không còn tia khúc xạ, ánh sáng quay hết trở lại môi trường 1. Đây là hiện tượng sẽ học ở Bài 6.' : 'Góc tới bằng 0°: tia sáng truyền thẳng, không bị gãy.';
        m.c.setAttribute('aria-valuenow', t.i); m.c.setAttribute('aria-valuetext', `Góc tới ${t.i} độ`); m.c.setAttribute('aria-label', 'Góc tới');
      } else {
        const k = Q.nhinVatDuoiNuoc(ca.x, ca.h, MAT.x, MAT.H); oSau.textContent = so(ca.h, 1) + ' m'; oThay.textContent = so(k.sauAnh, 1) + ' m';
        m.c.setAttribute('aria-label', 'Vị trí con cá'); m.c.setAttribute('aria-valuenow', Math.round(ca.h * 10)); m.c.setAttribute('aria-valuetext', `Cá sâu ${so(ca.h, 1)} mét`);
      }
      luu(); m.ve();
    }
    veBang(); capNhat();
    if (document.fonts) document.fonts.ready.then(m.ve);
    return {
      huy: m.huy,
      datDe(phu, hat) { // đề mới thì chất X đổi, số liệu chất X cũ không còn dùng được
        nX = phu.nX || 1.6;
        if (KhoDuLieu.doc('a1.hatX', hat) !== hat) { hang = hang.filter(h => h.a !== 'chatX' && h.b !== 'chatX'); KhoDuLieu.ghi('bang.a1', hang); }
        KhoDuLieu.ghi('a1.hatX', hat); veBang(); capNhat();
      },
      trangThai: () => ({ canh: t.canh, mt1: t.mt1, mt2: t.mt2, i: t.i, r: docR(), soHang: hang.length, hang: hang.slice(),
        moTa: t.canh === 'ca' ? 'Học sinh đang xem cảnh ngư dân nhìn cá dưới nước.' : `Tia sáng truyền từ ${VI_TU[t.mt1]} vào ${VI_TU[t.mt2]}, góc tới ${t.i} độ, ${docR() === null ? 'không còn tia khúc xạ' : 'góc khúc xạ ' + docR() + ' độ'}. Bảng số liệu có ${hang.length} dòng.` })
    };
  }

  /* ---------- Phiếu học tập: 10 câu, số liệu riêng theo từng phiếu ---------- */
  function phieu(r) {
    const nX = r.chon([1.35, 1.4, 1.45, 1.55, 1.6, 1.65, 1.7]); r.phu = { nX };
    const iDo = r.chon([25, 35, 45, 50, 55, 65, 70]), rDo = Math.round(Q.gocKhucXa(1, 1.5, iDo));
    const tinh = r.chon([[45, 32], [50, 35], [60, 41], [40, 29], [55, 38]]), ts = Q.tiSoSin(tinh[0], tinh[1]);
    const v = r.chon([[2, '1,5', 1.5], [2.5, '1,2', 1.2], [2.4, '1,25', 1.25], [1.875, '1,6', 1.6], [1.25, '2,4', 2.4]]);
    const MU = '10<sup>8</sup> m/s';
    return [
      { loai: 'keo', de: 'Kéo mỗi nhãn vào đúng ô trên hình. (Có thể chạm nhãn rồi chạm ô.)',
        hinh: `<svg viewBox="0 0 400 300" role="img" aria-label="Tia sáng truyền từ không khí vào nước"><rect y="150" width="400" height="150" fill="#9fcfe4"/><path d="M0 150h400" stroke="#0e2a47" stroke-width="2.5"/><path d="M200 12v276" stroke="#44607d" stroke-width="2" stroke-dasharray="8 6"/><path d="M66 38 200 150l78 130" fill="none" stroke="#d3200f" stroke-width="4"/><path d="M200 108a42 42 0 0 0-32 15M200 196a46 46 0 0 0 23.7-6.6" fill="none" stroke="#0e2a47" stroke-width="3"/><circle cx="200" cy="150" r="5" fill="#0e2a47"/><path d="M72 108l38-32M264 27h-62M264 99l-78 16M112 240l100-46M320 262l-52-2" fill="none" stroke="#4b45b8" stroke-width="2"/><g font-family="Be Vietnam Pro,sans-serif" font-size="15" font-weight="600" fill="#0e2a47"><text x="318" y="138">Không khí</text><text x="345" y="174">Nước</text></g></svg>`,
        o: [{ id: 'toi', so: 1, nhan: 'Tia tới', x: 15, y: 39 }, { id: 'phap', so: 2, nhan: 'Pháp tuyến', x: 68, y: 9 }, { id: 'gi', so: 3, nhan: 'Góc tới', x: 68, y: 33 }, { id: 'gr', so: 4, nhan: 'Góc khúc xạ', x: 25, y: 81 }, { id: 'kx', so: 5, nhan: 'Tia khúc xạ', x: 83, y: 87 }],
        thuTuNhan: r.tron(['toi', 'phap', 'gi', 'gr', 'kx']),
        goiY: ['Tia tới đi đến mặt nước, tia khúc xạ đi tiếp sau khi qua mặt nước.', 'Pháp tuyến là đường nét đứt vuông góc với mặt nước tại điểm tới.', 'Cả hai góc đều tính từ pháp tuyến: góc tới nằm trong không khí, góc khúc xạ nằm trong nước.'],
        loiGiai: 'Góc tới và góc khúc xạ là góc hợp bởi tia sáng với <b>pháp tuyến</b>, không phải với mặt nước.' },
      { loai: 'chon', de: 'Hiện tượng khúc xạ ánh sáng là hiện tượng tia sáng truyền từ môi trường trong suốt này sang môi trường trong suốt khác thì', dung: 0,
        luaChon: ['có thể bị gãy khúc tại mặt phân cách.', 'luôn quay trở lại môi trường cũ.', 'luôn truyền thẳng theo hướng cũ.', 'bị giữ lại hết ở mặt phân cách.'],
        goiY: ['Nhìn điểm I trên vòng chia độ khi góc tới là 40°.', 'Tia sáng đi qua mặt phân cách nhưng có còn giữ hướng cũ không?', '"Khúc xạ" nghĩa là gãy khúc.'], loiGiai: 'Tia sáng bị gãy khúc (lệch khỏi phương truyền ban đầu) tại mặt phân cách.' },
      { loai: 'so', de: `Làm thí nghiệm: chiếu tia sáng từ <b>không khí vào thuỷ tinh</b> với góc tới ${i_} = ${iDo}°. Đọc góc khúc xạ ${r_}.`, truoc: r_ + ' =', donVi: 'độ', dap: rDo, saiSo: 1,
        goiY: ['Mở mục Thí nghiệm, chọn môi trường 1 là không khí, môi trường 2 là thuỷ tinh.', `Kéo đèn đến vạch ${iDo}°, rồi đọc vạch mà tia khúc xạ chỉ vào ở nửa dưới.`, `Góc cần tìm nhỏ hơn ${iDo}° và tính từ pháp tuyến.`], loiGiai: `${r_} ≈ ${rDo}° (chấp nhận lệch 1° do đọc thước).` },
      { loai: 'chon', de: `Vẫn chiếu từ không khí vào thuỷ tinh. Khi tăng góc tới ${i_} thì góc khúc xạ ${r_}`, dung: 0,
        luaChon: [`tăng, nhưng luôn nhỏ hơn ${i_}.`, `tăng và luôn lớn hơn ${i_}.`, 'giảm dần.', 'không thay đổi.'],
        goiY: ['Kéo đèn từ 20° lên 80° và theo dõi số đo r.', 'So sánh i với r ở từng dòng trong bảng số liệu.', 'Ví dụ i = 40° thì r khoảng 25°, i = 60° thì r khoảng 35°.'], loiGiai: `${i_} tăng thì ${r_} tăng theo. Thuỷ tinh có chiết suất lớn hơn không khí nên ${r_} &lt; ${i_}.` },
      { loai: 'chon', de: 'Tia sáng truyền từ thuỷ tinh ra không khí (có tia khúc xạ, góc tới khác 0°). So với tia tới, tia khúc xạ', dung: 0,
        luaChon: ['lệch ra xa pháp tuyến hơn.', 'lệch lại gần pháp tuyến hơn.', 'trùng với pháp tuyến.', 'vẫn theo đúng hướng cũ.'],
        goiY: ['Bấm "Đổi chiều truyền sáng" và đặt góc tới khoảng 30°.', 'Lúc này i và r, góc nào lớn hơn?', 'Môi trường 2 có chiết suất nhỏ hơn thì r lớn hơn i.'], loiGiai: `Không khí có chiết suất nhỏ hơn thuỷ tinh nên ${r_} &gt; ${i_}: tia khúc xạ lệch xa pháp tuyến hơn.` },
      { loai: 'chon', de: 'Với hai môi trường trong suốt nhất định, đại lượng nào không đổi khi góc tới thay đổi?', dung: 0,
        luaChon: [`Tỉ số ${TI_SO}`, `Tỉ số ${ps(i_, r_)}`, `Hiệu ${i_} − ${r_}`, `Tổng ${i_} + ${r_}`],
        goiY: ['Xem cột cuối của bảng số liệu.', 'Thử với hai dòng: i = 20°, r = 13° và i = 80°, r = 41°.', '20 : 13 ≈ 1,54 còn 80 : 41 ≈ 1,95, vậy tỉ số hai góc không giữ nguyên.'], loiGiai: `Định luật khúc xạ ánh sáng: ${TI_SO} = hằng số với hai môi trường nhất định.` },
      { loai: 'so', de: `Chiếu tia sáng từ không khí vào một chất lỏng trong suốt: ${i_} = ${tinh[0]}°, ${r_} = ${tinh[1]}°. Tính chiết suất tỉ đối ${n_}<sub>21</sub> của chất lỏng đối với không khí (làm tròn 2 chữ số thập phân).`, truoc: n_ + '<sub>21</sub> =', dap: ts, saiSo: 0.015,
        goiY: [`Dùng công thức ${n_}<sub>21</sub> = ${TI_SO}.`, 'Để máy tính ở chế độ độ (Deg hoặc D), không phải radian.', `Bấm sin ${tinh[0]}° : sin ${tinh[1]}°.`], loiGiai: `${n_}<sub>21</sub> = ${ps(`sin ${tinh[0]}°`, `sin ${tinh[1]}°`)} ≈ ${so(ts)}.` },
      { loai: 'so', de: `Tốc độ ánh sáng trong một chất trong suốt là ${so(v[0], v[0] % 1 ? (v[0] * 10 % 1 ? 3 : 1) : 0)}.${MU}. Tính chiết suất của chất đó, biết ${bien('c')} = 3.${MU}.`, truoc: n_ + ' =', dap: v[2], saiSo: 0.01,
        goiY: ['Chiết suất cho biết tốc độ ánh sáng trong chân không lớn gấp mấy lần tốc độ trong chất đó.', `Dùng công thức ${n_} = ${ps(bien('c'), bien('v'))}.`, 'Phần 10<sup>8</sup> ở tử và mẫu rút gọn được.'], loiGiai: `${n_} = ${ps(bien('c'), bien('v'))} = ${ps('3.10<sup>8</sup>', so(v[0], v[0] % 1 ? (v[0] * 10 % 1 ? 3 : 1) : 0) + '.10<sup>8</sup>')} = ${v[1]}.` },
      { loai: 'chon', de: 'Ngư dân đứng trên thuyền nhìn xiên xuống nước và thấy một con cá. So với chỗ mắt nhìn thấy, con cá thật nằm', dung: 0,
        luaChon: ['sâu hơn.', 'nông hơn.', 'đúng chỗ đó.', 'ở phía trên mặt nước.'],
        goiY: ['Mở cảnh "Ngư dân nhìn cá" rồi kéo con cá.', 'Mắt thấy cá trên đường kéo dài của tia sáng đi vào mắt.', 'So sánh hai độ sâu ghi trong bảng bên cạnh cảnh.'], loiGiai: 'Tia sáng từ cá ra không khí lệch xa pháp tuyến, nên mắt thấy cá nông hơn thật. Cá thật ở sâu hơn.' },
      { loai: 'so', de: `Thử thách: trong phòng thí nghiệm có <b>chất X</b> chưa biết chiết suất. Hãy đo ít nhất 3 góc (từ 40° trở lên) khi tia sáng truyền từ không khí vào chất X, rồi tính chiết suất của chất X.`, truoc: n_ + ' ≈', dap: nX, saiSo: 0.04,
        goiY: ['Chọn môi trường 1 là không khí, môi trường 2 là chất X.', 'Ghi số liệu ở 40°, 60°, 80°. Không khí có chiết suất bằng 1 nên tỉ số trong bảng chính là chiết suất của X.', 'Lấy giá trị trung bình (dòng TB trong bảng).'], loiGiai: `Chất X trong phiếu này có ${n_} = ${so(nX)}. Kết quả đo lệch không quá 0,04 là đạt.` }
    ];
  }

  const kienThuc = `
    <h2>Hiện tượng khúc xạ ánh sáng</h2>
    <p>Tia sáng truyền từ môi trường trong suốt này sang môi trường trong suốt khác có thể bị gãy khúc tại mặt phân cách.</p>
    <ul><li><b>Điểm tới I</b>: nơi tia sáng gặp mặt phân cách.</li><li><b>Pháp tuyến</b>: đường vuông góc với mặt phân cách tại I.</li><li><b>Góc tới ${i_}</b>: góc giữa tia tới và pháp tuyến.</li><li><b>Góc khúc xạ ${r_}</b>: góc giữa tia khúc xạ và pháp tuyến.</li></ul>
    <h2>Định luật khúc xạ ánh sáng</h2>
    <p>Tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới. Với hai môi trường trong suốt nhất định:</p>
    <div class="cong-thuc">${TI_SO} = hằng số</div>
    <h2>Chiết suất</h2>
    <p>Chiết suất tỉ đối của môi trường 2 (chứa tia khúc xạ) đối với môi trường 1 (chứa tia tới):</p>
    <div class="cong-thuc">${n_}<sub>21</sub> = ${ps(n_ + '<sub>2</sub>', n_ + '<sub>1</sub>')} = ${TI_SO}</div>
    <ul><li>${n_}<sub>21</sub> &gt; 1: ${r_} &lt; ${i_}, tia khúc xạ lệch gần pháp tuyến hơn.</li><li>${n_}<sub>21</sub> &lt; 1: ${r_} &gt; ${i_}, tia khúc xạ lệch xa pháp tuyến hơn.</li></ul>
    <p>Chiết suất tuyệt đối của một môi trường:</p>
    <div class="cong-thuc">${n_} = ${ps(bien('c'), bien('v'))}</div>
    <p>${bien('c')} = 3.10<sup>8</sup> m/s là tốc độ ánh sáng trong chân không, ${bien('v')} là tốc độ ánh sáng trong môi trường. Chiết suất của không khí gần bằng 1.</p>
    <p>Phòng thí nghiệm này dùng: không khí 1; nước 1,33; thuỷ tinh 1,5.</p>`;

  function goiY(s) {
    if (s.canh === 'ca') return 'Bạn kéo con cá xuống sâu hơn xem khoảng cách giữa cá thật và chỗ mắt thấy thay đổi thế nào. Tia sáng từ cá ra không khí lệch gần hay lệch xa pháp tuyến?';
    if (s.r === null) return 'Tia khúc xạ biến mất rồi! Bạn giảm góc tới từng độ một để tìm xem nó hiện lại ở góc nào. Hiện tượng này sẽ học kĩ ở Bài 6.';
    const cung = s.hang.filter(h => h.a === s.mt1 && h.b === s.mt2);
    if (!cung.length) return 'Bắt đầu nhé: đặt góc tới 20° rồi bấm "Ghi số liệu". Trước khi đo, bạn thử đoán góc khúc xạ sẽ lớn hơn hay nhỏ hơn góc tới?';
    if (cung.length < 3) return `Bạn đã có ${cung.length} dòng cho cặp môi trường này. Đổi góc tới (ví dụ 40°, 60°, 80°) và ghi thêm để so sánh được.`;
    if (!s.hang.some(h => h.a !== s.mt1 || h.b !== s.mt2)) return 'Đủ số liệu rồi. Nhìn cột cuối của bảng: các tỉ số có gần bằng nhau không? Sau đó bấm "Đổi chiều truyền sáng" và đo lại xem r so với i thế nào.';
    return 'Bạn đã đo nhiều cặp môi trường. Thử nêu bằng lời: khi nào r nhỏ hơn i, khi nào r lớn hơn i? Rồi mở Phiếu học tập, có cả thử thách tìm chiết suất chất X.';
  }
  const hoiDap = [
    { nut: 'Pháp tuyến là gì?', tu: ['phap tuyen', 'vuong goc', 'duong net dut'], dap: 'Pháp tuyến là đường vuông góc với mặt phân cách tại điểm tới I. Trên hình nó là đường nét đứt. Bạn thử xem góc tới và góc khúc xạ được đo từ đường nào?' },
    { nut: 'Vì sao tia sáng bị gãy?', tu: ['vi sao', 'tai sao', 'bi gay', 'gay khuc', 'khuc xa la gi', 'hien tuong'], dap: 'Tốc độ ánh sáng trong hai môi trường khác nhau, nên khi đi xiên qua mặt phân cách tia sáng đổi hướng. Bạn đặt góc tới bằng 0° xem tia sáng có còn gãy không?' },
    { nut: 'Chiết suất cho biết gì?', tu: ['chiet suat', 'n21', 'c/v', 'toc do', 'van toc'], dap: 'Chiết suất n = c/v cho biết ánh sáng trong chân không nhanh gấp mấy lần trong môi trường đó. Theo bạn, thuỷ tinh hay nước làm ánh sáng đi chậm hơn?' },
    { nut: 'Khi nào r nhỏ hơn i?', tu: ['nho hon', 'lon hon', 'gan phap tuyen', 'xa phap tuyen', 'lech', 'so sanh'], dap: 'Bạn so sánh chiết suất hai môi trường trước. Đo thử không khí vào nước, rồi bấm "Đổi chiều truyền sáng". Lần nào tia khúc xạ nằm gần pháp tuyến hơn?' },
    { tu: ['dinh luat', 'ti so', 'hang so', 'sin', 'cong thuc'], dap: 'Bạn ghi 3 đến 4 góc tới khác nhau cho cùng một cặp môi trường rồi nhìn cột sin i : sin r. Các giá trị ấy có đặc điểm gì chung? Đó chính là nội dung định luật.' },
    { tu: ['bien mat', 'khong con', 'mat tia', 'phan xa', 'toan phan'], dap: 'Khi ánh sáng đi từ nước hoặc thuỷ tinh ra không khí với góc tới đủ lớn thì không còn tia khúc xạ. Bạn tìm xem hiện tượng bắt đầu ở khoảng bao nhiêu độ, Bài 6 sẽ giải thích.' },
    { tu: ['ca', 'con ca', 'ngu dan', 'dong xu', 'coc nuoc', 'cai dua', 'nong hon', 'sau hon'], dap: 'Mắt luôn thấy vật nằm trên đường kéo dài của tia sáng đi vào mắt. Bạn mở cảnh "Ngư dân nhìn cá" và nhìn đường nét đứt: nó cắt chỗ sâu hơn hay nông hơn con cá thật?' },
    { tu: ['chat x', 'thu thach', 'do chiet suat'], dap: 'Cho tia sáng đi từ không khí (n = 1) vào chất X và ghi ít nhất 3 góc lớn, từ 40° trở lên. Khi đó tỉ số sin i : sin r cho bạn biết điều gì về chất X?' },
    { tu: ['ghi so lieu', 'cach do', 'doc goc', 'doc thuoc', 'thuoc', 'vong chia do', 'lam the nao', 'cach lam'], dap: 'Vạch 0° nằm trên pháp tuyến. Bạn kéo đèn đến góc tới cần đo, nhìn tia khúc xạ chỉ vào vạch nào ở nửa dưới, rồi bấm "Ghi số liệu".' },
    { tu: ['dap an', 'ket qua', 'giai ho', 'lam ho'], dap: 'Mình không đưa đáp án ngay, nhưng mình gợi ý được. Bạn đang vướng ở bước nào: đo góc, đọc bảng hay tính tỉ số?' }
  ];
  Khung.dangKi({ id: 'a1', lop: 'quang', ten: 'Khúc xạ ánh sáng', bai: 'Bài 5', mo, phieu, kienThuc, goiY, hoiDap,
    loiChao: 'Chào bạn, mình là Hải Đăng. Bạn thử kéo chiếc đèn quanh vòng chia độ và để ý xem tia sáng gãy ở đâu. Vướng chỗ nào cứ hỏi mình, nhưng đừng ghi tên thật vào đây nhé.' });
  if (typeof window.__phieuA1 === 'undefined') window.__phieuA1 = phieu; // cho kiểm thử
})();
