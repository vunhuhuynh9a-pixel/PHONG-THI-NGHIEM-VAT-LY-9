/* Lưu kết quả trên máy; có máy chủ thì gửi về Google Sheet, mất mạng thì để dành gửi sau. */
(function () {
  'use strict';
  const tam = {}; // dự phòng khi trình duyệt chặn localStorage
  const doc = (k, macDinh) => {
    try { const s = localStorage.getItem('ptn.' + k); return s === null ? (k in tam ? tam[k] : macDinh) : JSON.parse(s); }
    catch (e) { return k in tam ? tam[k] : macDinh; }
  };
  const ghi = (k, v) => { tam[k] = v; try { localStorage.setItem('ptn.' + k, JSON.stringify(v)); } catch (e) {} };
  const ma = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  let phien = doc('phien', null);
  if (!phien) { phien = ma(); ghi('phien', phien); }

  async function goi(duLieu, hanMs) {
    const url = (window.CAU_HINH || {}).mayChu;
    if (!url) throw new Error('chua-cau-hinh');
    if (navigator.onLine === false) throw new Error('mat-mang');
    const cat = new AbortController(), hen = setTimeout(() => cat.abort(), hanMs || 20000);
    try {
      // text/plain để Apps Script nhận được mà không cần bước hỏi trước (preflight)
      const tl = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(duLieu), signal: cat.signal });
      const kq = await tl.json();
      if (!kq.ok) throw new Error(kq.loi || 'may-chu');
      return kq;
    } finally { clearTimeout(hen); }
  }

  let dangGui = false;
  async function guiHangCho() {
    if (dangGui || !(window.CAU_HINH || {}).mayChu) return;
    dangGui = true;
    try {
      for (const k of doc('ketQua', []).filter(x => !x.daGui)) {
        await goi({ viec: 'ketqua', banGhi: k });
        ghi('ketQua', doc('ketQua', []).map(x => x.id === k.id ? Object.assign({}, x, { daGui: true }) : x));
      }
    } catch (e) { /* giữ lại, lần sau gửi tiếp */ } finally { dangGui = false; }
  }
  window.addEventListener('online', guiHangCho);

  window.KhoDuLieu = {
    doc, ghi, ma, goi, guiHangCho, phien,
    get nhom() { return doc('nhom', null); },
    datNhom(lop, nhom) { ghi('nhom', { lop: lop.trim().toUpperCase().slice(0, 20), nhom: nhom.trim().slice(0, 40) }); },
    ketQua: () => doc('ketQua', []),
    async luu(kq) {
      const n = doc('nhom', null) || { lop: '', nhom: '' };
      const b = Object.assign({ id: ma(), luc: new Date().toISOString(), lop: n.lop, nhom: n.nhom, daGui: false }, kq);
      ghi('ketQua', doc('ketQua', []).concat(b));
      await guiHangCho();
      return doc('ketQua', []).find(x => x.id === b.id);
    }
  };
  setTimeout(guiHangCho, 1500);
})();
