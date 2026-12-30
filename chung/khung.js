/* Khung chung: trang chủ, chuyển trang, hộp thoại, đăng kí phòng thí nghiệm. */
(function () {
  'use strict';
  const { el, so, bao } = window.TI;
  const PHAN_HE = [
    { ten: 'Quang học', lop: 'quang', phong: [
      ['a1', 'Khúc xạ ánh sáng', 'Bài 5'], ['a2', 'Phản xạ toàn phần', 'Bài 6'], ['a3', 'Lăng kính và tán sắc', 'Bài 7'],
      ['a4', 'Thấu kính', 'Bài 8'], ['a5', 'Đo tiêu cự', 'Bài 9'], ['a6', 'Kính lúp', 'Bài 10']] },
    { ten: 'Cơ năng', lop: 'co', phong: [['b1', 'Động năng và thế năng', 'Bài 2'], ['b2', 'Cơ năng', 'Bài 3'], ['b3', 'Công và công suất', 'Bài 4']] },
    { ten: 'Điện và năng lượng', lop: 'dien', phong: [['c1', 'Bàn lắp mạch', 'Bài 11, 12'], ['c2', 'Định luật Ohm', 'Bài 11'], ['c3', 'Nối tiếp, song song', 'Bài 12'], ['c4', 'Điện cho quê mình', 'Bài 16, 17']] }
  ];
  const co = {}; let dongPhong = null;
  const goc = () => document.getElementById('ung-dung');

  function hopThoai(noiDung) {
    return new Promise(xong => {
      const d = el('dialog', {}); let kq = null;
      noiDung(d, v => { kq = v; d.close(); });
      d.addEventListener('close', () => { d.remove(); xong(kq); });
      document.body.append(d); d.showModal();
    });
  }
  const hoi = (tieuDe, chu, co_, khong) => hopThoai((d, dong) => d.append(el('h2', {}, tieuDe), el('p', {}, chu),
    el('div', { lop: 'hang' }, el('button', { lop: 'nut nut-chinh', type: 'button', onclick: () => dong(true) }, co_), el('button', { lop: 'nut', type: 'button', onclick: () => dong(false) }, khong))));
  const hoiNhom = () => hopThoai((d, dong) => {
    const n = KhoDuLieu.nhom || { lop: '', nhom: '' };
    const a = el('input', { type: 'text', maxlength: 20, required: true, value: n.lop, placeholder: '9A1', autocomplete: 'off' });
    const b = el('input', { type: 'text', maxlength: 40, required: true, value: n.nhom, placeholder: 'Nhóm 3', autocomplete: 'off' });
    d.append(el('h2', {}, 'Nhóm của bạn'), el('p', {}, 'Ghi để thầy cô biết phiếu này của nhóm nào. Không cần ghi họ tên.'),
      el('form', { lop: 'bieu-mau', onsubmit: e => { e.preventDefault(); KhoDuLieu.datNhom(a.value, b.value); dong(true); } },
        el('label', {}, 'Mã lớp', a), el('label', {}, 'Tên nhóm', b),
        el('div', { lop: 'hang' }, el('button', { lop: 'nut nut-chinh', type: 'submit' }, 'Lưu nhóm'), el('button', { lop: 'nut', type: 'button', onclick: () => dong(false) }, 'Để sau'))));
  }).then(k => { veNhom(); return k; });
  const chuNhom = () => { const n = KhoDuLieu.nhom; return n ? `${n.lop}, ${n.nhom}` : 'Tên nhóm'; };
  const veNhom = () => document.querySelectorAll('.nut-nhom').forEach(n => { n.textContent = chuNhom(); });
  function nutTieng() {
    const n = el('button', { type: 'button', lop: 'nut-tron', onclick: () => { AmThanh.doi(); ve(); AmThanh.phat('ghi'); } });
    const ve = () => { n.setAttribute('aria-label', AmThanh.dangTat ? 'Bật tiếng' : 'Tắt tiếng'); n.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${AmThanh.dangTat ? '<path d="m17 9 5 6m0-6-5 6"/>' : '<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'}</svg>`; };
    ve(); return n;
  }

  /* ---------- Trang chủ ---------- */
  function trangChu() {
    document.title = 'Phòng thí nghiệm Vật lý 9 ảo';
    const hinh = el('div', { lop: 'bien-hinh' });
    const tot = {}; KhoDuLieu.ketQua().forEach(k => { tot[k.phong] = Math.max(tot[k.phong] || 0, k.diem); });
    const ds = PHAN_HE.map(p => el('section', { lop: 'phan-he ' + p.lop }, el('h2', {}, p.ten),
      el('ul', {}, p.phong.map(([id, ten, bai]) => {
        const mo = !!co[id];
        const trong = [el('span', { lop: 'ph-bai' }, bai), el('span', { lop: 'ph-ten' }, ten),
          el('span', { lop: 'ph-tt' }, mo ? (id in tot ? `Điểm cao nhất ${so(tot[id], 1)}` : 'Vào thí nghiệm') : 'Chưa mở')];
        return el('li', {}, mo ? el('a', { href: '#' + id, lop: 'ph-mo' }, trong) : el('div', { lop: 'ph-khoa' }, trong));
      }))));
    goc().replaceChildren(
      el('header', { lop: 'dau-trang' }, hinh,
        el('div', { lop: 'dau-tren' }, el('button', { type: 'button', lop: 'nut-nhom', onclick: hoiNhom }, chuNhom()), nutTieng()),
        el('div', { lop: 'dau-chu' }, el('h1', {}, 'Phòng thí\u00a0nghiệm Vật\u00a0lý\u00a09'), el('p', {}, 'Kéo luồng sáng của ngọn hải đăng. Vì sao nó gãy ở mặt nước?'))),
      el('main', { lop: 'trang-chu' }, ds),
      el('footer', { lop: 'chan-trang' }, el('p', {}, 'Bám theo KHTN 9, Kết nối tri thức với cuộc sống.'), el('a', { href: 'giao-vien.html' }, 'Trang giáo viên')));
    return veBien(hinh);
  }
  /* Cảnh biển đêm: luồng sáng hải đăng khúc xạ đúng định luật (nước n = 4/3) */
  function veBien(cha) {
    let dich = 0.42, keo = false;
    const m = TI.canvas(cha, (g, W, H) => {
      const hep = W < 700, my = H * 0.66, den = { x: W - (hep ? 52 : Math.min(190, W * 0.13)), y: my - H * (hep ? 0.4 : 0.46) };
      let t = g.createLinearGradient(0, 0, 0, my);
      t.addColorStop(0, '#14224f'); t.addColorStop(0.6, '#4a3f94'); t.addColorStop(1, '#f08a6b');
      g.fillStyle = t; g.fillRect(0, 0, W, my);
      g.fillStyle = 'rgba(255,255,255,.75)';
      for (let k = 0; k < 40; k++) { const x = (k * 137.5) % W, y = (k * 61.8) % (my * 0.55); g.fillRect(x, y, k % 5 ? 1.4 : 2.2, k % 5 ? 1.4 : 2.2); }
      g.fillStyle = '#2b2a63'; g.beginPath(); g.moveTo(0, my); // mũi núi
      [[0, .1], [.08, .16], [.17, .08], [.26, .13], [.38, .04], [.5, 0]].forEach(([a, b]) => g.lineTo(W * a, my - H * b)); g.fill();
      t = g.createLinearGradient(0, my, 0, H); t.addColorStop(0, '#1f79ae'); t.addColorStop(1, '#0c3a63');
      g.fillStyle = t; g.fillRect(0, my, W, H - my);
      const xI = W * dich, i = VatLyQuang.deg(Math.atan2(den.x - xI, my - den.y)), r = VatLyQuang.rad(VatLyQuang.gocKhucXa(1, 4 / 3, i));
      const chum = rong => {
        g.beginPath(); g.moveTo(den.x, den.y); g.lineTo(xI - rong, my); g.lineTo(xI - rong - Math.tan(r) * (H - my), H); g.lineTo(xI + rong - Math.tan(r) * (H - my), H); g.lineTo(xI + rong, my); g.fill();
      };
      g.fillStyle = 'rgba(255,221,128,.2)'; chum(hep ? 24 : 42); g.fillStyle = 'rgba(255,233,160,.5)'; chum(hep ? 9 : 16);
      g.setLineDash([7, 7]); g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xI, my - H * .17); g.lineTo(xI, my + H * .22); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(xI, my); g.lineTo(xI - Math.tan(VatLyQuang.rad(i)) * (H - my), H); g.stroke(); g.setLineDash([]);
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, my); g.lineTo(W, my); g.stroke();
      // hải đăng trên mỏm đá
      const s = (my - den.y) / 100; g.save(); g.translate(den.x, my); g.scale(s, s);
      g.fillStyle = '#17204a'; g.beginPath(); g.moveTo(-46, 4); g.lineTo(-30, -12); g.lineTo(24, -16); g.lineTo(400, -10); g.lineTo(400, 4); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-11, -90); g.lineTo(11, -90); g.lineTo(17, -13); g.lineTo(-17, -13); g.fill();
      g.fillStyle = '#f2604a'; g.beginPath(); g.moveTo(-13.2, -62); g.lineTo(13.2, -62); g.lineTo(15, -39); g.lineTo(-15, -39); g.fill();
      g.fillStyle = '#ffe9a0'; g.fillRect(-9, -107, 18, 16); g.fillStyle = '#f2604a'; g.beginPath(); g.moveTo(-14, -107); g.lineTo(14, -107); g.lineTo(0, -120); g.fill();
      g.fillStyle = '#17204a'; g.fillRect(-14, -92, 28, 3.5); g.restore();
      // tay kéo
      g.fillStyle = '#f2604a'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(xI, my, 11, 0, 7); g.fill(); g.stroke();
    }, { tabindex: 0, role: 'slider', 'aria-label': 'Vị trí luồng sáng chạm mặt nước', 'aria-valuemin': 5, 'aria-valuemax': 80, 'aria-valuenow': 42 });
    const dat = v => { dich = Math.min(0.8, Math.max(0.05, v)); m.c.setAttribute('aria-valuenow', Math.round(dich * 100)); m.ve(); };
    m.c.addEventListener('pointerdown', e => { keo = true; m.c.setPointerCapture(e.pointerId); dat(m.viTri(e).x / m.c.clientWidth); });
    m.c.addEventListener('pointermove', e => { if (keo) dat(m.viTri(e).x / m.c.clientWidth); });
    ['pointerup', 'pointercancel'].forEach(t => m.c.addEventListener(t, () => { keo = false; }));
    m.c.addEventListener('keydown', e => { const d = { ArrowLeft: -.02, ArrowRight: .02 }[e.key]; if (d) { e.preventDefault(); dat(dich + d); } });
    return () => m.huy();
  }

  /* ---------- Trang phòng thí nghiệm ---------- */
  function trangPhong(p) {
    document.title = p.ten + ' | Phòng thí nghiệm Vật lý 9 ảo';
    const san = el('div', { lop: 'san-khau' });
    const muc = { thiNghiem: el('div', { lop: 'muc' }), kienThuc: el('div', { lop: 'muc', html: p.kienThuc, hidden: true }), phieu: el('div', { lop: 'muc', hidden: true }) };
    const TEN = { thiNghiem: 'Thí nghiệm', kienThuc: 'Kiến thức', phieu: 'Phiếu học tập' };
    const nut = {};
    const cuon = el('div', { lop: 'bang-cuon' }, Object.values(muc));
    const chon = k => { for (const j in muc) { muc[j].hidden = j !== k; nut[j].setAttribute('aria-selected', j === k); } cuon.scrollTop = 0; };
    const the = el('div', { lop: 'the', role: 'tablist' }, Object.keys(muc).map(k => nut[k] = el('button', { type: 'button', role: 'tab', onclick: () => chon(k) }, TEN[k])));
    goc().replaceChildren(el('div', { lop: 'phong ' + p.lop },
      el('header', { lop: 'dau-phong' }, el('a', { href: '#trang-chu', lop: 'nut-tron', 'aria-label': 'Về trang chủ' }, '‹'),
        el('h1', {}, p.ten, ' ', el('small', {}, p.bai)), el('button', { type: 'button', lop: 'nut-nhom', onclick: hoiNhom }, chuNhom()), nutTieng()),
      san, el('div', { lop: 'bang' }, the, cuon),
      el('button', { type: 'button', lop: 'nut-tro-li', 'aria-label': 'Mở trợ lí Hải Đăng', onclick: () => TroLi.mo(), html: TroLi.HINH })));
    chon('thiNghiem');
    const may = p.mo(san, muc.thiNghiem, chon);
    TroLi.datPhong(p, may.trangThai);
    taoPhieu(p, muc.phieu, { khiCoDe: may.datDe });
    return () => { may.huy(); TroLi.bo(); };
  }
  function chuyen() {
    if (dongPhong) dongPhong();
    const id = location.hash.replace(/^#\/?/, '');
    dongPhong = co[id] ? trangPhong(co[id]) : trangChu();
    scrollTo(0, 0);
  }
  window.Khung = { dangKi(p) { co[p.id] = p; }, hoi, hoiNhom,
    chay() {
      window.addEventListener('hashchange', chuyen); chuyen();
      if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
    } };
})();
