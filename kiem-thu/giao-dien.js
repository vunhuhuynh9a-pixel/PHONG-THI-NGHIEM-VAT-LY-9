/* Kiểm thử giao diện bằng trình duyệt thật. Cần: npm i playwright && npx playwright install chromium
   Chạy: node kiem-thu/giao-dien.js [thư mục lưu ảnh] */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const goc = path.join(__dirname, '..'), anh = process.argv[2];
const KIEU = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let dat = 0, hong = 0; const dung = (t, d, x) => { if (d) dat++; else { hong++; console.log('  HỎNG:', t, x === undefined ? '' : x); } };
let nhan = [], mayChuSong = true, cauAI = [];
const sv = http.createServer((q, r) => {
  if (q.method === 'POST') { let b = ''; q.on('data', c => b += c).on('end', () => { if (!mayChuSong) { r.writeHead(500); return r.end(); } const d = JSON.parse(b); let k = { ok: true }; if (d.viec === 'ketqua') nhan.push(d.banGhi); if (d.viec === 'hoi') { cauAI.push(d); k.traLoi = '<b>Thử</b> đo ở 40° nhé?'; } if (d.viec === 'xem') k = d.ma === 'ma-thu-123' ? { ok: true, ds: nhan } : { ok: false, loi: 'sai-ma' }; r.writeHead(200, { 'Content-Type': 'application/json' }); r.end(JSON.stringify(k)); }); return; }
  let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; f = path.join(goc, f);
  if (!f.startsWith(goc) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': KIEU[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r);
});
const datGoc = (p, v) => p.$eval('input[type=range]', (e, v) => { e.value = v; e.dispatchEvent(new Event('input')); }, v);
/* Làm phiếu: đọc lại đề từ hạt giống đã lưu để biết đáp án */
async function lamPhieu(p, saiCau) {
  await p.getByRole('tab', { name: 'Phiếu học tập' }).click();
  const de = await p.evaluate(() => { const h = KhoDuLieu.doc('phieu.a1').hat, r = TI.ngauNhien(h); return __phieuA1(r).map(c => ({ loai: c.loai, dap: c.dap, dung: c.luaChon && c.luaChon[c.dung], o: c.o })); });
  for (let k = 0; k < de.length; k++) {
    const c = de[k], hop = p.locator('.cau').nth(k);
    if (c.loai === 'keo') {
      for (let j = 0; j < c.o.length; j++) {
        const nh = hop.locator('.keo-kho .nhan-keo', { hasText: c.o[j].nhan }), o = hop.locator(`.o-tha[data-o=${c.o[j].id}] .o-trong`);
        if (j < 2) { await hop.locator('.keo-hinh').scrollIntoViewIfNeeded(); await nh.scrollIntoViewIfNeeded(); const a = await nh.boundingBox(), b = await o.boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 22, b.y + 22, { steps: 6 }); await p.mouse.up(); dung('kéo nhãn ' + c.o[j].nhan, await hop.locator(`.o-tha[data-o=${c.o[j].id}].co`).count() === 1); if (!await hop.locator(`.o-tha[data-o=${c.o[j].id}].co`).count()) { await nh.click(); await o.click(); } }
        else { await nh.click(); await o.click(); }
      }
      await hop.getByRole('button', { name: 'Kiểm tra' }).click();
    } else if (c.loai === 'so') {
      if (k === saiCau) { await hop.locator('input').fill('99'); await hop.getByRole('button', { name: 'Kiểm tra' }).click(); dung('sai thì hiện gợi ý 1', await hop.locator('.goi-y').count() === 1); }
      await hop.locator('input').fill(String(c.dap.toFixed(3)).replace('.', ',')); await hop.getByRole('button', { name: 'Kiểm tra' }).click();
    } else { const i = await hop.locator('.lua-chon button > span').evaluateAll((e, d) => { const x = document.createElement('span'); x.innerHTML = d; return e.findIndex(s => s.innerHTML === x.innerHTML); }, c.dung); await hop.locator('.lua-chon button').nth(i).click(); }
    dung(`câu ${k + 1} chấm đúng`, await hop.evaluate(e => e.classList.contains('cau-dung')));
  }
}
(async () => {
  await new Promise(x => sv.listen(0, x)); const url = `http://localhost:${sv.address().port}/`;
  const b = await chromium.launch();
  for (const [ten, w, h] of [['dien-thoai', 390, 844], ['may-tinh-bang', 820, 1180], ['may-chieu', 1366, 768], ['dien-thoai-nho', 360, 640]]) {
    console.log(ten, w + '×' + h);
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: ten.startsWith('dien') ? 2 : 1, hasTouch: ten !== 'may-chieu' }), p = await c.newPage(), loi = [];
    p.on('pageerror', e => loi.push(e.message)); p.on('console', m => m.type() === 'error' && loi.push(m.text()));
    const chup = async t => { if (anh) await p.screenshot({ path: path.join(anh, `${ten}-${t}.png`) }); };
    const tran = async t => { dung(`không có chữ null/undefined/NaN: ${t}`, await p.evaluate(() => !/null|undefined|NaN/.test(document.body.innerText))); dung(`không tràn ngang: ${t}`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.bang-cuon')].every(e => e.scrollWidth <= e.clientWidth + 1))); };
    await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); await tran('trang chủ'); await chup('trang-chu');
    await p.locator('.ph-mo').click(); await p.waitForTimeout(200);
    // kéo đèn bằng con trỏ đến đúng 50°
    const s = await p.locator('.san-khau canvas').boundingBox(), ch = w < 600 ? 46 : 0, x0 = s.x + s.width / 2, y0 = s.y + ch + (s.height - ch) / 2, R = 120;
    await p.mouse.move(x0 - R * Math.sin(.7), y0 - R * Math.cos(.7)); await p.mouse.down(); await p.mouse.move(x0 - R * Math.sin(50 * Math.PI / 180), y0 - R * Math.cos(50 * Math.PI / 180), { steps: 5 }); await p.mouse.up();
    dung('kéo đèn tới 50°', (await p.locator('.so-doc b').first().textContent()) === '50°', await p.locator('.so-doc b').first().textContent());
    for (const i of [20, 40, 60, 80]) { await datGoc(p, i); await p.getByText('Ghi số liệu', { exact: true }).click(); }
    const o = await p.locator('tbody tr:not(.tb)').evaluateAll(e => e.map(x => [...x.cells].slice(0, 3).map(y => y.textContent).join(' ')));
    dung('bảng khớp Bảng 5.1', JSON.stringify(o) === JSON.stringify(['20° 13° 1,52', '40° 25° 1,52', '60° 35° 1,51', '80° 41° 1,50']), o);
    await tran('thí nghiệm'); await datGoc(p, 60); await p.waitForTimeout(100); await chup('thi-nghiem');
    if (ten === 'dien-thoai' || ten === 'may-chieu') for (const i of [0, 10, 30, 45, 55, 85]) { await datGoc(p, i); await p.waitForTimeout(60); await chup('goc-' + i); }
    await p.getByRole('button', { name: 'Đổi chiều truyền sáng' }).click(); await datGoc(p, 30); await p.waitForTimeout(60); dung('thuỷ tinh ra không khí 30° được 49°', (await p.locator('.so-doc b').nth(1).textContent()) === '49°'); await chup('dao-chieu');
    await datGoc(p, 60); await p.waitForTimeout(60); dung('60° thì không còn tia khúc xạ', await p.locator('.thong-bao').isVisible()); await chup('mat-tia');
    await p.getByRole('button', { name: 'Đổi chiều truyền sáng' }).click(); await p.getByText('Tự đọc góc r trên thước').click(); await datGoc(p, 45); await p.getByLabel('Góc r em đọc được').fill('60'); await p.getByText('Ghi số liệu', { exact: true }).click(); dung('đọc sai thước thì nhắc', await p.locator('tbody tr:not(.tb)').count() === 4);
    await p.getByLabel('Góc r em đọc được').fill('28'); await p.getByText('Ghi số liệu', { exact: true }).click(); dung('đọc đúng thì ghi', await p.locator('tbody tr:not(.tb)').count() === 5);
    await p.getByText('Nền sáng (khi chiếu)').click(); await p.waitForTimeout(80); await chup('nen-sang'); await p.getByText('Nền sáng (khi chiếu)').click();
    await p.getByRole('button', { name: 'Ngư dân nhìn cá' }).click(); await p.waitForTimeout(80); await chup('nhin-ca'); await p.getByRole('button', { name: 'Vòng chia độ' }).click();
    await p.getByRole('tab', { name: 'Kiến thức' }).click(); await tran('kiến thức'); await chup('kien-thuc');
    // chưa cấu hình máy chủ: trợ lí dùng gợi ý soạn sẵn
    await p.getByLabel('Mở trợ lí Hải Đăng').click(); await p.getByRole('button', { name: 'Gợi ý bước tiếp theo' }).click(); await p.getByLabel('Câu hỏi cho trợ lí').fill('Vì sao tia sáng bị gãy?'); await p.getByText('Gửi', { exact: true }).click(); await p.waitForTimeout(100);
    dung('trợ lí có câu trả lời soạn sẵn', (await p.locator('.tl-minh').last().textContent()).startsWith('Tốc độ ánh sáng')); await chup('tro-li'); await p.getByLabel('Đóng trợ lí').click();
    await lamPhieu(p, 6); await tran('phiếu'); await p.locator('.cau').first().scrollIntoViewIfNeeded(); await p.locator('.bang-cuon').evaluate(e => e.scrollTop = 60); await chup('phieu');
    await p.getByRole('button', { name: 'Nộp phiếu' }).click(); await p.getByLabel('Mã lớp').fill('9a1'); await p.getByLabel('Tên nhóm').fill('Nhóm 3'); await p.getByText('Lưu nhóm').click(); await p.waitForTimeout(500);
    dung('điểm 9,5 (một câu sai lần đầu)', (await p.locator('.diem-to b').textContent()) === '9,5', await p.locator('.diem-to b').textContent()); await chup('nop-phieu');
    const kq = await p.evaluate(() => KhoDuLieu.ketQua()); dung('đã lưu trên máy', kq.length === 1 && kq[0].lop === '9A1' && kq[0].diem === 9.5 && kq[0].dungLanDau === 9 && kq[0].soGoiY === 1, kq);
    await p.goto(url + 'giao-vien.html'); dung('trang giáo viên thấy phiếu', (await p.locator('#chi-tiet tbody tr').count()) === 1); await tran('giáo viên'); await chup('giao-vien');
    const csv = await p.evaluate(() => taoCsv(KhoDuLieu.ketQua())); dung('CSV có BOM và đủ dòng', csv.charCodeAt(0) === 0xfeff && csv.split('\r\n').length === 2);
    if (ten === 'dien-thoai') {
      console.log('  mất mạng: mở lại trang');
      await p.goto(url); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(600); await c.setOffline(true); await p.goto(url + '#/a1'); await p.reload(); await p.waitForTimeout(400);
      dung('mở được phòng A1 khi mất mạng', await p.locator('.san-khau canvas').isVisible()); dung('phông chữ còn đủ khi mất mạng', await p.evaluate(async () => { await document.fonts.ready; return document.fonts.check("600 16px 'Be Vietnam Pro'", 'ấ') && [...document.fonts].some(f => f.status === 'loaded'); })); await c.setOffline(false);
      loi.splice(0, loi.length, ...loi.filter(l => !/ERR_INTERNET_DISCONNECTED/.test(l)));
    }
    dung('không có lỗi trong trình duyệt', !loi.length, loi); await c.close();
  }
  console.log('có máy chủ (giả lập)');
  const c = await b.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }), p = await c.newPage();
  await p.route('**/cau-hinh.js', r => r.fulfill({ contentType: 'text/javascript', body: `window.CAU_HINH={mayChu:'${url}exec'}` }));
  await p.goto(url + '#/a1'); await p.evaluate(() => KhoDuLieu.datNhom('9A2', 'Nhóm Lan')); await p.reload();
  await p.getByLabel('Mở trợ lí Hải Đăng').click(); await p.getByLabel('Câu hỏi cho trợ lí').fill('Vì sao?'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  dung('hiện câu trả lời AI dạng chữ thuần', (await p.locator('.tl-minh').last().textContent()) === '<b>Thử</b> đo ở 40° nhé?'); dung('không gửi lớp, nhóm cho AI', !/9A2|Nhóm Lan/.test(JSON.stringify(cauAI)));
  mayChuSong = false; await p.getByLabel('Câu hỏi cho trợ lí').fill('pháp tuyến là gì'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); dung('AI hỏng thì dùng gợi ý soạn sẵn', (await p.locator('.tl-minh').last().textContent()).startsWith('Pháp tuyến là')); await p.getByLabel('Đóng trợ lí').click();
  await lamPhieu(p, -1); await p.getByRole('button', { name: 'Nộp phiếu' }).click(); await p.waitForTimeout(400); dung('máy chủ hỏng thì giữ lại', await p.getByText('Chưa gửi được').isVisible() && nhan.length === 0);
  mayChuSong = true; await p.reload(); await p.waitForTimeout(2200); dung('tự gửi lại sau', nhan.length === 1 && nhan[0].diem === 10, nhan);
  await p.goto(url + 'giao-vien.html'); await p.getByLabel('Mã giáo viên').fill('ma-thu-123'); await p.getByText('Tải kết quả từ Google Sheet').click(); await p.waitForTimeout(300); dung('giáo viên tải được, không trùng dòng', (await p.locator('#chi-tiet tbody tr').count()) === 1);
  await b.close(); sv.close(); console.log(`Đạt ${dat}, hỏng ${hong}`); process.exit(hong ? 1 : 0);
})().catch(e => { console.error(String(e).slice(0, 700)); process.exit(1); });
