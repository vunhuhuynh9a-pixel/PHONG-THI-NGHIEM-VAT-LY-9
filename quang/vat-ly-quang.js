/* Hàm tính quang học. Không đụng tới giao diện để kiểm thử được bằng Node.
   Góc tính bằng độ. Môi trường 1 chứa tia tới, môi trường 2 chứa tia khúc xạ. */
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.VatLyQuang = tao();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const C = 3e8; // m/s, giá trị SGK dùng
  const MOI_TRUONG = {
    khongKhi: { ten: 'Không khí', n: 1 },
    nuoc: { ten: 'Nước', n: 4 / 3 },
    thuyTinh: { ten: 'Thuỷ tinh', n: 1.5 }
  };
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;

  /** Góc khúc xạ r (độ); null khi không còn tia khúc xạ. */
  function gocKhucXa(n1, n2, i) {
    const s = n1 * Math.sin(rad(i)) / n2;
    if (s >= 1 - 1e-12) return n1 > n2 ? null : 90;
    return deg(Math.asin(s));
  }
  /** Góc tới hạn i_th (độ); null khi n1 <= n2. */
  function gocToiHan(n1, n2) {
    return n1 > n2 ? deg(Math.asin(n2 / n1)) : null;
  }
  /** Phần năng lượng phản xạ (Fresnel, ánh sáng không phân cực); chỉ để vẽ độ đậm nhạt. */
  function phanXa(n1, n2, i) {
    const r = gocKhucXa(n1, n2, i);
    if (r === null) return 1;
    const ci = Math.cos(rad(i)), cr = Math.cos(rad(r));
    const s = (n1 * ci - n2 * cr) / (n1 * ci + n2 * cr);
    const p = (n1 * cr - n2 * ci) / (n1 * cr + n2 * ci);
    return (s * s + p * p) / 2;
  }
  /** Tỉ số sin i / sin r; null khi không tính được. */
  function tiSoSin(i, r) {
    if (r === null || !(i > 0) || !(r > 0)) return null;
    return Math.sin(rad(i)) / Math.sin(rad(r));
  }
  const chietSuat = v => C / v;

  /** Tia sáng từ vật dưới nước (xVat, sâu h) tới mắt (xMat, cao H) qua mặt nước y = 0.
      Trả về điểm tới x, góc tới i (trong nước), góc khúc xạ r (ngoài không khí),
      và độ sâu của ảnh trên đường thẳng đứng qua vật. */
  function nhinVatDuoiNuoc(xVat, h, xMat, H, nNuoc) {
    const n = nNuoc || MOI_TRUONG.nuoc.n;
    const L = xMat - xVat, D = Math.abs(L);
    let a = 0, b = D;
    for (let k = 0; k < 80; k++) {
      const m = (a + b) / 2;
      const f = n * m / Math.hypot(m, h) - (D - m) / Math.hypot(D - m, H);
      if (f > 0) b = m; else a = m;
    }
    const d = (a + b) / 2;
    const i = deg(Math.atan2(d, h)), r = deg(Math.atan2(D - d, H));
    const sauAnh = d < 1e-6 ? h / n : d / Math.tan(rad(r));
    return { x: xVat + Math.sign(L) * d, i, r, sauAnh };
  }
  return { C, MOI_TRUONG, rad, deg, gocKhucXa, gocToiHan, phanXa, tiSoSin, chietSuat, nhinVatDuoiNuoc };
});
