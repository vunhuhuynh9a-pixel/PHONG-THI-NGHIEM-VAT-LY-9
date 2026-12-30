/* Âm thanh tạo bằng Web Audio, có nút tắt tiếng. */
(function () {
  'use strict';
  let ctx = null, tat = false, lanCuoi = 0;
  try { tat = localStorage.getItem('ptn.tatTieng') === '1'; } catch (e) {}
  function not(tanSo, luc, dai, to, kieu) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + luc;
    o.type = kieu || 'sine'; o.frequency.value = tanSo;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(to, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dai + 0.03);
  }
  const BAI = {
    tich: () => not(1500, 0, 0.03, 0.025, 'triangle'),
    ghi: () => { not(620, 0, 0.09, 0.1); not(930, 0.07, 0.12, 0.09); },
    dung: () => { not(660, 0, 0.14, 0.12); not(880, 0.1, 0.16, 0.12); not(1320, 0.2, 0.24, 0.09); },
    sai: () => { not(260, 0, 0.16, 0.11, 'triangle'); not(205, 0.12, 0.22, 0.1, 'triangle'); },
    xong: () => [523, 659, 784, 1047].forEach((f, k) => not(f, k * 0.11, 0.3, 0.1))
  };
  window.AmThanh = {
    phat(ten) {
      if (tat) return;
      const nay = Date.now();
      if (ten === 'tich' && nay - lanCuoi < 45) return;
      lanCuoi = nay;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        BAI[ten]();
      } catch (e) {}
    },
    get dangTat() { return tat; },
    doi() { tat = !tat; try { localStorage.setItem('ptn.tatTieng', tat ? '1' : '0'); } catch (e) {} return tat; }
  };
})();
