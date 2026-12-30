/* Trợ lí Vật lý "Hải Đăng": hỏi máy chủ AI khi có, còn không thì dùng gợi ý soạn sẵn của từng phòng. */
(function () {
  'use strict';
  const { el, boDau } = window.TI;
  /* Nhân vật tự vẽ: ngọn hải đăng nhỏ */
  const HINH = `<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M32 14 4 4v20z" fill="#ffd873" opacity=".75"/><path d="M32 14 60 4v20z" fill="#ffd873" opacity=".75"/><path d="M22 24h20l5 40H17z" fill="#fff" stroke="#0e2a47" stroke-width="2.5" stroke-linejoin="round"/><path d="M20.2 40h23.6l1.2 9H19z" fill="#f2604a"/><rect x="23" y="10" width="18" height="14" rx="3" fill="#fff3c4" stroke="#0e2a47" stroke-width="2.5"/><path d="M20 10h24L32 2z" fill="#f2604a" stroke="#0e2a47" stroke-width="2.5" stroke-linejoin="round"/><circle cx="28" cy="32" r="2.2" fill="#0e2a47"/><circle cx="36" cy="32" r="2.2" fill="#0e2a47"/><path d="M28 36.2q4 3.4 8 0" fill="none" stroke="#0e2a47" stroke-width="2" stroke-linecap="round"/><path d="M8 66q6-5 12 0t12 0 12 0 12 0" fill="none" stroke="#1b6fa8" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  let phong = null, layTrangThai = () => ({}), lichSu = [], luotHoi = [];
  const tin = el('div', { lop: 'tl-tin', role: 'log', 'aria-live': 'polite' });
  const nhanh = el('div', { lop: 'tl-nhanh' });
  const o = el('input', { type: 'text', maxlength: 300, placeholder: 'Hỏi về thí nghiệm này', 'aria-label': 'Câu hỏi cho trợ lí', autocomplete: 'off' });
  const ngan = el('aside', { lop: 'tro-li', 'aria-label': 'Trợ lí Vật lý', hidden: true },
    el('header', {}, el('span', { lop: 'tl-hinh', html: HINH }), el('div', {}, el('b', {}, 'Hải Đăng'), el('small', {}, 'Trợ lí Vật lý, chỉ gợi mở theo SGK')),
      el('button', { type: 'button', lop: 'nut-tron', 'aria-label': 'Đóng trợ lí', onclick: () => dong() }, '✕')),
    tin, nhanh,
    el('form', { onsubmit: e => { e.preventDefault(); const c = o.value.trim(); if (c) { o.value = ''; hoi(c); } } }, o, el('button', { lop: 'nut nut-chinh', type: 'submit' }, 'Gửi')));

  function noi(ai, chu) {
    const d = el('div', { lop: 'tl-' + ai }, chu); // luôn là văn bản thuần
    tin.append(d); tin.scrollTop = tin.scrollHeight; return d;
  }
  function traLoiSan(cau) {
    const c = ' ' + boDau(cau).replace(/[^a-z0-9/]+/g, ' ') + ' ';
    let tot = null, diem = 0;
    (phong.hoiDap || []).forEach(h => {
      const d = h.tu.reduce((s, t) => s + (c.includes(' ' + t + ' ') ? t.split(' ').length : 0), 0);
      if (d > diem) { diem = d; tot = h; }
    });
    return tot ? tot.dap : `Câu này mình chưa có gợi ý sẵn. Bạn thử hỏi về nội dung ${phong.bai} (${phong.ten.toLowerCase()}), hoặc bấm "Gợi ý bước tiếp theo" nhé.`;
  }
  async function hoi(cau) {
    noi('ban', cau);
    const nay = Date.now();
    luotHoi = luotHoi.filter(t => nay - t < 60000);
    if (luotHoi.length >= 6) { noi('minh', 'Bạn hỏi nhanh quá. Làm tiếp thí nghiệm rồi một phút nữa hỏi mình nhé.'); return; }
    luotHoi.push(nay);
    const p = phong;
    if ((window.CAU_HINH || {}).mayChu && navigator.onLine !== false) {
      const cho = noi('minh', 'Để mình xem…');
      try {
        // Không gửi mã lớp, tên nhóm lên AI
        const kq = await KhoDuLieu.goi({ viec: 'hoi', phien: KhoDuLieu.phien, phong: p.id, thongSo: layTrangThai().moTa || '', cauHoi: cau, lichSu: lichSu.slice(-4) }, 25000);
        cho.textContent = kq.traLoi;
        lichSu.push({ vai: 'ban', chu: cau }, { vai: 'minh', chu: kq.traLoi });
      } catch (e) { cho.textContent = traLoiSan(cau); }
      tin.scrollTop = tin.scrollHeight;
    } else noi('minh', traLoiSan(cau));
  }
  function mo() { ngan.hidden = false; document.body.classList.add('co-tro-li'); if (matchMedia('(pointer:fine)').matches) o.focus(); }
  function dong() { ngan.hidden = true; document.body.classList.remove('co-tro-li'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ngan.hidden) dong(); });
  window.TroLi = {
    HINH, mo, dong,
    datPhong(p, lay) {
      phong = p; layTrangThai = lay; lichSu = []; tin.replaceChildren();
      noi('minh', p.loiChao);
      nhanh.replaceChildren(el('button', { type: 'button', onclick: () => noi('minh', p.goiY(lay())) }, 'Gợi ý bước tiếp theo'),
        ...p.hoiDap.filter(h => h.nut).map(h => el('button', { type: 'button', onclick: () => { noi('ban', h.nut); noi('minh', h.dap); } }, h.nut)));
      if (!ngan.isConnected) document.body.append(ngan);
      dong();
    },
    bo() { dong(); ngan.remove(); }
  };
})();
