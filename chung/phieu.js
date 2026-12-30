/* Phiếu học tập tự chấm: chọn đáp án ('chon'), điền số ('so'), kéo nhãn vào hình ('keo').
   Điểm mỗi câu: đúng lần 1 được 1; lần 2 được 0,5; lần 3 được 0,25; đã xem lời giải thì 0. */
(function () {
  'use strict';
  const { el, so, docSo, ngauNhien, bao } = window.TI;
  const DIEM = [1, 0.5, 0.25];

  window.taoPhieu = function (phong, cha, tuyChon) {
    let hat, cau, tt, daNop;
    const khoa = 'phieu.' + phong.id;

    function moi(giuCu) {
      const cu = giuCu && KhoDuLieu.doc(khoa, null);
      hat = cu ? cu.hat : KhoDuLieu.ma();
      const r = ngauNhien(hat);
      cau = phong.phieu(r).map(c => c.loai === 'chon' ? Object.assign({}, c, { thuTu: r.tron(c.luaChon.map((_, k) => k)) }) : c);
      tt = cu && cu.tt.length === cau.length ? cu.tt : cau.map(() => ({ sai: 0, goiY: 0, xong: false, diem: 0, loai: [] }));
      daNop = !!(cu && cu.daNop);
      luuTam();
      if (tuyChon && tuyChon.khiCoDe) tuyChon.khiCoDe(r.phu || {}, hat);
      veHet();
    }
    const luuTam = () => KhoDuLieu.ghi(khoa, { hat, tt, daNop });
    const tongDiem = () => tt.reduce((s, x) => s + x.diem, 0) * 10 / cau.length;

    function veHet() {
      cha.replaceChildren();
      const xong = tt.filter(x => x.xong).length;
      cha.append(el('p', { lop: 'ghi-chu' }, 'Trả lời đúng ngay lần đầu được trọn điểm. Mỗi lần sai, điểm câu đó giảm một nửa. Dùng gợi ý không bị trừ điểm.'));
      cau.forEach((c, k) => cha.append(veCau(c, k)));
      const cuoi = el('div', { lop: 'phieu-cuoi' });
      if (daNop) {
        cuoi.append(el('p', { lop: 'diem-to' }, 'Điểm phiếu: ', el('b', {}, so(tongDiem(), 1))), 
          el('p', { lop: 'ghi-chu' }, daNop && trangThaiGui()),
          el('button', { lop: 'nut', type: 'button', onclick: () => { moi(false); cha.scrollIntoView({ block: 'start' }); } }, 'Làm phiếu mới với số liệu khác'));
      } else {
        cuoi.append(el('p', { lop: 'ghi-chu' }, `Đã xong ${xong}/${cau.length} câu.`),
          el('button', { lop: 'nut nut-chinh', type: 'button', onclick: nop }, 'Nộp phiếu'));
      }
      cha.append(cuoi);
    }
    function trangThaiGui() {
      if (!(window.CAU_HINH || {}).mayChu) return 'Kết quả đã lưu trên máy này.';
      const c = KhoDuLieu.ketQua().filter(x => x.phieu === hat).pop();
      return c && c.daGui ? 'Kết quả đã gửi về cho thầy cô.' : 'Chưa gửi được. Máy sẽ tự gửi khi có mạng.';
    }
    async function nop() {
      const thieu = tt.filter(x => !x.xong).length;
      if (thieu && !(await Khung.hoi(`Còn ${thieu} câu chưa xong`, 'Nộp bây giờ thì các câu đó được 0 điểm.', 'Nộp phiếu', 'Làm tiếp'))) return;
      if (!KhoDuLieu.nhom) await Khung.hoiNhom();
      daNop = true;
      const kq = {
        phieu: hat, phong: phong.id, tenPhong: phong.ten, diem: Math.round(tongDiem() * 100) / 100, thangDiem: 10,
        dungLanDau: tt.filter(x => x.diem === 1).length, soCau: cau.length,
        soGoiY: tt.reduce((s, x) => s + x.goiY, 0), soLanDo: (KhoDuLieu.doc('bang.' + phong.id, []) || []).length
      };
      const cho = KhoDuLieu.luu(kq); // đã ghi vào máy ngay, phần gửi chạy nền
      luuTam(); AmThanh.phat('xong'); veHet(); cho.then(() => { if (daNop) veHet(); });
      cha.lastChild.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    function veCau(c, k) {
      const t = tt[k];
      const hop = el('section', { lop: 'cau' + (t.xong ? (t.diem ? ' cau-dung' : ' cau-het') : ''), 'aria-label': 'Câu ' + (k + 1) });
      const veLai = () => { luuTam(); hop.replaceWith(veCau(c, k)); const g = cha.querySelector('.phieu-cuoi .ghi-chu'); if (g && !daNop) g.textContent = `Đã xong ${tt.filter(x => x.xong).length}/${cau.length} câu.`; };
      hop.append(el('h3', {}, 'Câu ' + (k + 1)), el('div', { lop: 'de', html: c.de }));
      const khoaLai = t.xong || daNop;

      function cham(dung, loai) {
        if (dung) { t.xong = true; t.diem = DIEM[t.sai] || 0; AmThanh.phat('dung'); }
        else {
          t.sai++; AmThanh.phat('sai');
          if (loai !== undefined) t.loai.push(loai);
          t.goiY = Math.max(t.goiY, Math.min(t.sai, c.goiY.length));
          if (t.sai >= 3 || (c.loai === 'chon' && t.loai.length >= c.luaChon.length - 1)) { t.xong = true; t.diem = 0; t.hien = true; }
        }
        veLai();
      }

      if (c.loai === 'chon') {
        const ds = el('div', { lop: 'lua-chon' });
        c.thuTu.forEach((j, v) => {
          const saiRoi = t.loai.includes(j), laDung = khoaLai && t.xong && j === c.dung;
          ds.append(el('button', { type: 'button', lop: (saiRoi ? 'da-sai' : '') + (laDung ? ' la-dung' : ''), disabled: khoaLai || saiRoi, onclick: () => cham(j === c.dung, j) },
            el('b', {}, 'ABCD'[v]), el('span', { html: c.luaChon[j] })));
        });
        hop.append(ds);
      } else if (c.loai === 'so') {
        const o = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Kết quả câu ' + (k + 1), disabled: khoaLai, value: t.nhap || '' });
        hop.append(el('form', { lop: 'dien-so', onsubmit: e => {
          e.preventDefault(); const x = docSo(o.value);
          if (isNaN(x)) { bao('Hãy nhập một số, ví dụ 1,52'); return; }
          t.nhap = o.value; cham(Math.abs(x - c.dap) <= c.saiSo + 1e-9);
        } }, c.truoc ? el('span', { html: c.truoc }) : null, o, c.donVi ? el('span', {}, c.donVi) : null,
        khoaLai ? null : el('button', { lop: 'nut nut-chinh', type: 'submit' }, 'Kiểm tra')));
      } else hop.append(veKeo(c, t, khoaLai, cham));

      if (t.sai && !t.xong) hop.append(el('p', { lop: 'bao-sai', role: 'status' }, 'Chưa đúng, xem gợi ý rồi thử lại nhé.'));
      for (let g = 0; g < t.goiY && !(t.xong && t.diem === 1 && !t.sai); g++) hop.append(el('p', { lop: 'goi-y', html: `<b>Gợi ý ${g + 1}.</b> ${c.goiY[g]}` }));
      if (!khoaLai && t.goiY < c.goiY.length) hop.append(el('button', { lop: 'nut-chu', type: 'button', onclick: () => { t.goiY++; veLai(); } }, t.goiY ? 'Xem gợi ý tiếp' : 'Xem gợi ý'));
      if (t.xong) hop.append(el('div', { lop: 'loi-giai', html: `<b>${t.diem ? 'Đúng rồi, được ' + so(t.diem, t.diem === 1 ? 0 : t.diem === 0.5 ? 1 : 2) + ' điểm.' : 'Lời giải.'}</b> ${c.loiGiai}` }));
      return hop;
    }

    /* Kéo thả: kéo bằng ngón tay/chuột, hoặc chạm nhãn rồi chạm ô. */
    function veKeo(c, t, khoaLai, cham) {
      t.dat = t.dat || {};
      let chon = null;
      const khung = el('div', { lop: 'keo-tha' });
      const hinh = el('div', { lop: 'keo-hinh', html: c.hinh });
      const kho = el('div', { lop: 'keo-kho' });
      const nut = el('button', { lop: 'nut nut-chinh', type: 'button', onclick: () => {
        const sai = c.o.filter(o => t.dat[o.id] !== o.id);
        const dung = !sai.length;
        if (!dung) sai.forEach(o => delete t.dat[o.id]);
        else t.dat = Object.fromEntries(c.o.map(o => [o.id, o.id]));
        cham(dung);
      } }, 'Kiểm tra');
      const dat = (nhan, o) => { for (const k in t.dat) if (t.dat[k] === nhan) delete t.dat[k]; if (o) t.dat[o] = nhan; chon = null; AmThanh.phat('tich'); ve(); };
      function the(id) {
        const n = el('button', { type: 'button', lop: 'nhan-keo' + (chon === id ? ' dang-chon' : ''), disabled: khoaLai }, c.o.find(o => o.id === id).nhan);
        if (khoaLai) return n;
        n.addEventListener('pointerdown', e => {
          e.preventDefault(); n.setPointerCapture(e.pointerId);
          const x0 = e.clientX, y0 = e.clientY; let di = false;
          n.onpointermove = m => { const dx = m.clientX - x0, dy = m.clientY - y0; if (di || Math.hypot(dx, dy) > 6) { di = true; n.style.transform = `translate(${dx}px,${dy}px)`; n.classList.add('dang-keo'); } };
          n.onpointercancel = () => ve();
          n.onpointerup = m => {
            n.onpointermove = null;
            if (!di) { chon = chon === id ? null : id; ve(); return; }
            let gan = null, kc = 46;
            hinh.querySelectorAll('.o-tha').forEach(o => { const b = o.getBoundingClientRect(); const d = Math.hypot(Math.max(b.left - m.clientX, 0, m.clientX - b.right), Math.max(b.top - m.clientY, 0, m.clientY - b.bottom)); if (d < kc) { kc = d; gan = o.dataset.o; } });
            dat(id, gan);
          };
        });
        n.addEventListener('click', e => { if (e.detail === 0) { chon = chon === id ? null : id; ve(); } }); // bàn phím
        return n;
      }
      function ve() {
        hinh.querySelectorAll('.o-tha').forEach(o => o.remove());
        c.o.forEach(o => {
          const id = t.xong ? o.id : t.dat[o.id];
          const h = el('div', { lop: 'o-tha' + (id ? ' co' : ''), 'data-o': o.id, style: `left:${o.x}%;top:${o.y}%` });
          if (id) h.append(the(id));
          else h.append(el('button', { type: 'button', lop: 'o-trong', disabled: khoaLai, 'aria-label': 'Ô trống ' + o.so, onclick: () => { if (chon) dat(chon, o.id); else bao('Chạm một nhãn ở dưới trước, rồi chạm ô này.'); } }, String(o.so)));
          hinh.append(h);
        });
        const con = (c.thuTuNhan || c.o.map(o => o.id)).filter(id => !Object.values(t.dat).includes(id));
        kho.replaceChildren(...(khoaLai ? [] : con.map(the)));
        nut.disabled = con.length > 0;
      }
      ve();
      khung.append(hinh, kho); if (!khoaLai) khung.append(nut);
      return khung;
    }
    moi(true);
    return { lamMoi: () => moi(false) };
  };
})();
