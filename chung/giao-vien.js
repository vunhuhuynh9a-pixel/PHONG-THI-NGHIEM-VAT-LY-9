/* Trang giáo viên: xem, lọc, tổng hợp và xuất CSV. Chỉ hiện số liệu thật đã nộp. */
(function () {
  'use strict';
  const { el, so, bao } = window.TI, $ = id => document.getElementById(id);
  const coMay = !!(window.CAU_HINH || {}).mayChu;
  let xa = [], nhomSS = KhoDuLieu.doc('nhomSoSanh', {});
  const NHOM = ['', 'Thực nghiệm', 'Đối chứng'];
  const gom = () => { const m = new Map(); xa.concat(KhoDuLieu.ketQua()).forEach(k => { if (!m.has(k.id)) m.set(k.id, k); }); return [...m.values()].sort((a, b) => b.luc.localeCompare(a.luc)); };
  const ngay = s => { const d = new Date(s); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const gio = s => { const d = new Date(s), h = x => String(x).padStart(2, '0'); return `${h(d.getDate())}/${h(d.getMonth() + 1)}/${d.getFullYear()} ${h(d.getHours())}:${h(d.getMinutes())}`; };
  const loc = () => gom().filter(k => (!$('loc-lop').value || k.lop === $('loc-lop').value) && (!$('loc-phong').value || k.phong === $('loc-phong').value) && (!$('tu').value || ngay(k.luc) >= $('tu').value) && (!$('den').value || ngay(k.luc) <= $('den').value));
  const bang = (dau, hang) => el('table', {}, el('thead', {}, el('tr', {}, dau.map(d => el('th', {}, d)))), el('tbody', {}, hang.map(h => el('tr', {}, h.map(o => el('td', {}, o))))));
  function dienLoc() {
    const g = gom(), giu = (s, ds, tatCa) => { const v = s.value; s.replaceChildren(el('option', { value: '' }, tatCa), ...ds.map(([a, b]) => el('option', { value: a }, b))); s.value = v; if (s.selectedIndex < 0) s.value = ''; };
    giu($('loc-lop'), [...new Set(g.map(k => k.lop))].filter(Boolean).sort().map(x => [x, x]), 'Tất cả lớp');
    giu($('loc-phong'), [...new Map(g.map(k => [k.phong, k.tenPhong]))].sort(), 'Tất cả phòng');
  }
  function ve() {
    const ds = loc(), trong = 'Chưa có phiếu nào. Kết quả sẽ hiện ở đây sau khi nhóm bấm "Nộp phiếu".';
    $('xuat').disabled = !ds.length;
    if (!ds.length) { $('tong').replaceChildren(el('p', { style: 'padding:14px' }, trong)); $('chi-tiet').replaceChildren(); return; }
    const lop = [...new Set(ds.map(k => k.lop))].sort();
    $('tong').replaceChildren(bang(['Lớp', 'Nhóm so sánh', 'Số phiếu', 'Điểm TB', 'Đúng ngay lần đầu', 'Gợi ý TB/phiếu'], lop.map(l => {
      const c = ds.filter(k => k.lop === l), tb = f => c.reduce((s, k) => s + f(k), 0) / c.length;
      const s = el('select', { 'aria-label': 'Nhóm so sánh của lớp ' + l, onchange: () => { nhomSS[l] = s.value; KhoDuLieu.ghi('nhomSoSanh', nhomSS); } }, NHOM.map(n => el('option', { value: n }, n || 'Chưa chọn'))); s.value = nhomSS[l] || '';
      return [l || '(không ghi)', s, c.length, so(tb(k => k.diem)), so(tb(k => k.dungLanDau / k.soCau * 100), 0) + '%', so(tb(k => k.soGoiY), 1)];
    })));
    $('chi-tiet').replaceChildren(bang(['Thời gian', 'Lớp', 'Nhóm', 'Phòng', 'Điểm', 'Đúng lần đầu', 'Gợi ý', 'Số lần đo', 'Đã gửi'], ds.map(k => [gio(k.luc), k.lop, k.nhom, k.tenPhong, so(k.diem), `${k.dungLanDau}/${k.soCau}`, k.soGoiY, k.soLanDo, k.daGui ? 'Rồi' : 'Chưa'])));
  }
  /** Ô bắt đầu bằng = + - @ được thêm dấu nháy để Excel không hiểu thành công thức. */
  const oCsv = v => { let s = String(v === undefined || v === null ? '' : v); if (typeof v !== 'number' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; else if (typeof v === 'number') s = s.replace('.', ','); return '"' + s.replace(/"/g, '""') + '"'; };
  window.taoCsv = ds => '\ufeff' + [['Thời gian', 'Lớp', 'Nhóm so sánh', 'Tên nhóm', 'Phòng thí nghiệm', 'Điểm', 'Thang điểm', 'Số câu đúng lần đầu', 'Số câu', 'Số lần dùng gợi ý', 'Số lần đo']]
    .concat(ds.map(k => [gio(k.luc), k.lop, nhomSS[k.lop] || '', k.nhom, k.tenPhong, k.diem, k.thangDiem, k.dungLanDau, k.soCau, k.soGoiY, k.soLanDo])).map(h => h.map(oCsv).join(';')).join('\r\n');
  $('xuat').onclick = () => { const a = el('a', { href: URL.createObjectURL(new Blob([window.taoCsv(loc())], { type: 'text/csv' })), download: 'ket-qua-vat-ly-9.csv' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  ['loc-lop', 'loc-phong', 'tu', 'den'].forEach(i => { $(i).onchange = ve; });
  $('tinh-trang').textContent = coMay ? 'Nhập mã giáo viên để tải kết quả của các nhóm. Bảng dưới đang hiện kết quả lưu trên máy này.' : 'Chưa cài máy chủ nên trang chỉ hiện kết quả lưu trên máy này. Cách cài nằm trong tệp HUONG-DAN.md.';
  $('tai').hidden = !coMay;
  $('tai').onsubmit = async e => {
    e.preventDefault();
    try { xa = (await KhoDuLieu.goi({ viec: 'xem', ma: $('ma').value }, 30000)).ds.map(k => Object.assign(k, { daGui: true })); $('tinh-trang').textContent = `Đã tải ${xa.length} phiếu từ Google Sheet.`; dienLoc(); ve(); }
    catch (l) { bao(l.message === 'sai-ma' ? 'Mã giáo viên chưa đúng.' : l.message === 'mat-mang' ? 'Máy đang mất mạng.' : 'Chưa tải được. Kiểm tra mạng và địa chỉ máy chủ rồi thử lại.'); }
  };
  dienLoc(); ve();
})();
