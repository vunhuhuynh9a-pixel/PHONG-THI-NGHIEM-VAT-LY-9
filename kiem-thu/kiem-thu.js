/* Chạy: node kiem-thu/kiem-thu.js   (không cần cài gì thêm)
   Giá trị "tính tay" được ghi sẵn thành số, không gọi lại hàm đang kiểm. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const Q = require('../quang/vat-ly-quang.js');
let dat = 0, hong = 0;
const dung = (ten, dk, them) => { if (dk) dat++; else { hong++; console.log('  HỎNG:', ten, them === undefined ? '' : them); } };
const gan = (ten, a, b, s) => dung(ten, Math.abs(a - b) <= s, `ra ${a}, cần ${b}`);

console.log('A1. Khúc xạ ánh sáng');
// sin r = n1 sin i / n2, bấm máy tính cầm tay
[['không khí > thuỷ tinh', 1, 1.5, 20, 13.18], ['không khí > thuỷ tinh', 1, 1.5, 40, 25.37], ['không khí > thuỷ tinh', 1, 1.5, 60, 35.26], ['không khí > thuỷ tinh', 1, 1.5, 80, 41.04],
 ['không khí > nước', 1, 4 / 3, 30, 22.02], ['không khí > nước', 1, 4 / 3, 60, 40.51], ['nước > không khí', 4 / 3, 1, 30, 41.81], ['thuỷ tinh > không khí', 1.5, 1, 30, 48.59], ['nước > thuỷ tinh', 4 / 3, 1.5, 45, 38.94]
].forEach(([t, a, b, i, r]) => gan(`${t}, i = ${i}°`, Q.gocKhucXa(a, b, i), r, 0.01));
// Bảng 5.1: số đọc làm tròn đến 1°
[[20, 13, 1.52], [40, 25, 1.52], [60, 35, 1.51], [80, 41, 1.50]].forEach(([i, r, k]) => { dung(`Bảng 5.1 i = ${i}°`, Math.round(Q.gocKhucXa(1, 1.5, i)) === r); gan('tỉ số sin', Q.tiSoSin(i, r), k, 0.005); });
gan('góc tới hạn thuỷ tinh', Q.gocToiHan(1.5, 1), 41.81, 0.01); gan('góc tới hạn nước', Q.gocToiHan(4 / 3, 1), 48.59, 0.01);
dung('quá góc tới hạn thì không có r', Q.gocKhucXa(1.5, 1, 42) === null && Q.gocKhucXa(1.5, 1, 41) !== null); dung('vào môi trường chiết suất lớn hơn không có góc tới hạn', Q.gocToiHan(1, 1.5) === null);
dung('i = 0 thì r = 0', Q.gocKhucXa(1, 1.5, 0) === 0);
for (let i = 1; i <= 85; i++) { const r = Q.gocKhucXa(1, 1.5, i); dung('chiều đảo lại đúng góc cũ', Math.abs(Q.gocKhucXa(1.5, 1, r) - i) < 1e-6); }
gan('n = c/v', Q.chietSuat(2e8), 1.5, 1e-12);
gan('phản xạ khi chiếu vuông góc vào thuỷ tinh 4%', Q.phanXa(1, 1.5, 0), 0.04, 1e-9);
{ const k = Q.nhinVatDuoiNuoc(5.2, 1.6, 2.15, 1.35); gan('cảnh cá: tia tuân theo định luật', Math.sin(Q.rad(k.r)) / Math.sin(Q.rad(k.i)), 4 / 3, 1e-6); dung('ảnh nông hơn cá thật', k.sauAnh < 1.6);
  const t = Q.nhinVatDuoiNuoc(2, 1.6, 2, 1.35); gan('nhìn thẳng xuống: sâu 1,6 m thấy 1,2 m', t.sauAnh, 1.2, 1e-9); }

console.log('Phiếu A1: 500 đề ngẫu nhiên');
{
  const w = { VatLyQuang: Q, Khung: { dangKi() {} } }; w.window = w; w.document = {};
  const ct = vm.createContext(w);
  ['chung/tien-ich.js', 'quang/a1-khuc-xa.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ct));
  for (let k = 0; k < 500; k++) {
    const r = w.TI.ngauNhien('de' + k), c = w.__phieuA1(r);
    dung('đủ 10 câu', c.length === 10);
    c.forEach((x, j) => { dung(`câu ${j + 1} có 3 gợi ý và lời giải`, x.goiY.length === 3 && !!x.loiGiai); if (x.loai === 'chon') dung('4 lựa chọn khác nhau', new Set(x.luaChon).size === 4); if (x.loai === 'so') dung('đáp án là số', isFinite(x.dap) && x.saiSo > 0); });
    // Chất X: đo 40°, 60°, 80° đọc tròn 1° phải ra trong sai số cho phép
    const nX = c[9].dap, tb = [40, 60, 80].reduce((s, i) => s + Q.tiSoSin(i, Math.round(Q.gocKhucXa(1, nX, i))), 0) / 3; gan('chất X đo được trong sai số', tb, nX, c[9].saiSo);
    const so8 = c[7].de.match(/là ([\d,]+)\./); gan('câu 8 khớp đề', 3 / parseFloat(so8[1].replace(',', '.')), c[7].dap, 1e-9);
  }
  dung('đọc số kiểu Việt', w.TI.docSo('1,52') === 1.52 && w.TI.docSo('1.52') === 1.52 && isNaN(w.TI.docSo('1,5a')));
}

console.log('Máy chủ (giả lập Google)');
{
  const bang = [], tt = { MA_GIAO_VIEN: 'mat-ma-thu', GEMINI_API_KEY: 'khoa-thu' }, cache = {}; let goiAI = null;
  const t = { getLastRow: () => bang.length, setFrozenRows() {}, getRange(a, b, c, d) { return { setNumberFormat() {}, setValues(v) { v.forEach((h, k) => { bang[a - 1 + k] = h; }); }, getValues: () => bang.slice(a - 1, a - 1 + c), createTextFinder: s => ({ matchEntireCell: () => ({ findNext: () => bang.slice(1).find(h => h[0] === s) || null }) }) }; } };
  let co = false;
  const g = { console: { error() {} }, SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => co ? t : null, insertSheet: () => { co = true; return t; } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: k => tt[k] || null, setProperty: (k, v) => { tt[k] = v; } }) },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] || null, put: (k, v) => { cache[k] = v; } }) }, LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }, Utilities: { formatDate: () => '20261230' },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: s => ({ setMimeType: () => s }) }, UrlFetchApp: { fetch: (u, o) => { goiAI = { u, o }; return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Bạn thử đo ở 40° nhé?' }] } }] }) }; } } };
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../may-chu/may-chu.gs'), 'utf8'), vm.createContext(g));
  const goi = d => JSON.parse(g.doPost({ postData: { contents: JSON.stringify(d) } }));
  const b = { id: 'abc-12345678', luc: '2026-12-30T01:00:00Z', lop: '9A1', nhom: '=1+1', phong: 'a1', tenPhong: 'Khúc xạ ánh sáng', diem: 8.5, thangDiem: 10, dungLanDau: 7, soCau: 10, soGoiY: 2, soLanDo: 4 };
  dung('nhận kết quả', goi({ viec: 'ketqua', banGhi: b }).ok); goi({ viec: 'ketqua', banGhi: b }); dung('gửi trùng không ghi thêm', bang.length === 2); dung('chặn công thức trong tên nhóm', bang[1][3] === ' =1+1');
  dung('từ chối dữ liệu hỏng', !goi({ viec: 'ketqua', banGhi: { id: 'x' } }).ok); dung('sai mã giáo viên', goi({ viec: 'xem', ma: 'sai' }).loi === 'sai-ma');
  const x = goi({ viec: 'xem', ma: 'mat-ma-thu' }); dung('xem kết quả', x.ok && x.ds.length === 1 && x.ds[0].diem === 8.5);
  const h = () => goi({ viec: 'hoi', phien: 'p1', phong: 'a1', cauHoi: 'Vì sao gãy?', lop: '9A1', nhom: 'Nhóm Lan' }); dung('hỏi AI', h().traLoi === 'Bạn thử đo ở 40° nhé?');
  dung('không gửi lớp, nhóm lên AI', !/9A1|Nhóm Lan/.test(goiAI.o.payload)); dung('khoá API không nằm trong địa chỉ', !goiAI.u.includes('khoa-thu'));
  for (let k = 0; k < 5; k++) h(); dung('giới hạn 6 câu mỗi phút', h().loi === 'qua-nhanh');
  for (let k = 0; k < 12; k++) goi({ viec: 'xem', ma: 'do' }); dung('dò mã nhiều lần thì khoá tạm', goi({ viec: 'xem', ma: 'mat-ma-thu' }).loi === 'thu-lai-sau');
}
{ // mọi tệp trong sw.js phải có thật, và index.html không thiếu trong danh sách
  const goc = path.join(__dirname, '..'), s = fs.readFileSync(path.join(goc, 'sw.js'), 'utf8'), ct = vm.createContext({ self: { addEventListener() {} } });
  const tep = vm.runInContext(s + ';TEP', ct); tep.filter(f => f !== './').forEach(f => dung('sw: có tệp ' + f, fs.existsSync(path.join(goc, f))));
  [...fs.readFileSync(path.join(goc, 'index.html'), 'utf8').matchAll(/(?:src|href)="([^"]+)"/g)].forEach(m => dung('sw: thiếu ' + m[1], tep.includes(m[1])));
}
console.log(`Đạt ${dat}, hỏng ${hong}`); process.exit(hong ? 1 : 0);
