/* HIỆU ỨNG THEO MÙA – cụm Bình dân học vụ số (trang chủ, NLS GDNN)
 * Đi theo lịch chung trong assets/trend-lich.js (nạp trước file này):
 *   - "noel"   : tuyết rơi                       (đến hết 28/12/2026)
 *   - "nammoi" : pháo hoa + lời chúc năm mới     (từ 29/12/2026 đến hết HET_NAM_MOI)
 *   - sau đó   : tắt hiệu ứng
 * Xem trước: thêm ?trend=noel hoặc ?trend=nammoi vào cuối địa chỉ trang.
 * Người xem bấm nút ở góc dưới bên trái để bật/tắt (trang nhớ lựa chọn).
 */
(function () {
  'use strict';
  var HET_NAM_MOI = '2027-01-10';   // ngày cuối cùng còn pháo hoa (giờ Việt Nam)
  var NAM = '2027';

  var trend = window.GISHUE_TREND || 'noel';
  var forced = /[?&]trend=/.test(location.search);
  if (trend === 'nammoi' && !forced && Date.now() >= Date.parse(HET_NAM_MOI + 'T24:00:00+07:00')) return;
  var MODE = trend === 'nammoi' ? 'fw' : 'snow';

  var KEY = 'bdhvs-fx-' + MODE;
  var on = true;
  try {
    var v = localStorage.getItem(KEY);
    if (v === 'off') on = false;
    else if (!v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) on = false;
  } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '#fx-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}' +
    '#fxTg,#fx-hny{position:fixed;left:max(16px,env(safe-area-inset-left));z-index:61;font:700 13px/1.2 "Be Vietnam Pro",system-ui,sans-serif;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.12)}' +
    '#fxTg{bottom:max(16px,env(safe-area-inset-bottom));min-height:40px;padding:0 14px;border:1px solid #e3d6d8;background:rgba(255,255,255,.94);color:#8f252c;cursor:pointer}' +
    '#fxTg:hover{background:#fff}' +
    '#fx-hny{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 50px);display:flex;align-items:center;gap:8px;padding:9px 8px 9px 16px;background:linear-gradient(90deg,#b5121f,#d7101f);color:#fff;max-width:calc(100vw - 32px);animation:fxin .6s ease-out}' +
    '#fx-hny b{color:#ffd76a}#fx-hny button{border:0;background:rgba(255,255,255,.18);color:#fff;width:26px;height:26px;min-height:0;padding:0;border-radius:50%;cursor:pointer;font-size:15px;line-height:1}' +
    '@media (max-width:600px){#fxTg{width:44px;height:44px;min-height:0;padding:0;font-size:18px}#fxTg .t{display:none}}' +
    '@keyframes fxin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#fx-hny{animation:none}}';
  document.head.appendChild(css);

  function init() {
    var cv = document.createElement('canvas'); cv.id = 'fx-cv'; cv.setAttribute('aria-hidden', 'true');
    var bt = document.createElement('button'); bt.type = 'button'; bt.id = 'fxTg';
    document.body.appendChild(cv); document.body.appendChild(bt);
    if (!cv.getContext) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, raf = 0, last = 0, F = [], P = [], wait = 15;

    /* Lời chúc năm mới (ẩn được, nhớ trong ngày) */
    if (MODE === 'fw') {
      var today = new Date().toISOString().slice(0, 10), shown = true;
      try { shown = localStorage.getItem('bdhvs-hny') !== today; } catch (e) {}
      if (shown) {
        var h = document.createElement('div'); h.id = 'fx-hny'; h.setAttribute('role', 'status');
        h.innerHTML = '<span>🎉 Chúc mừng năm mới <b>' + NAM + '</b> – An khang, thành công!</span><button type="button" aria-label="Ẩn lời chúc">×</button>';
        h.querySelector('button').onclick = function () { h.remove(); try { localStorage.setItem('bdhvs-hny', today); } catch (e) {} };
        document.body.appendChild(h);
      }
    }

    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      if (MODE === 'snow') { var n = Math.round(Math.min(110, W * H / 11000)); while (F.length < n) F.push(flake(true)); F.length = n; }
    }
    function flake(any) {
      var r = Math.random() * 2.6 + 1.2;
      return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: r, vy: r * .35 + .35, vx: Math.random() * .4 - .2, p: Math.random() * 6.28, a: Math.random() * .35 + .55 };
    }
    /* Màu pháo hoa đậm để thấy rõ trên cả nền trắng và nền tối */
    var COL = ['215,16,31', '217,164,0', '47,111,224', '22,150,90', '200,60,170', '240,110,20'];
    function boom() {
      var x = W * (.1 + Math.random() * .8), y = H * (.12 + Math.random() * .38), c = COL[Math.random() * COL.length | 0],
          n = W < 600 ? 30 : 46, v = W < 600 ? 1.8 : 2.6;
      for (var i = 0; i < n; i++) { var a = i / n * 6.283, k = v * (.55 + Math.random() * .5); P.push({ x: x, y: y, vx: Math.cos(a) * k, vy: Math.sin(a) * k, l: 1, c: c }); }
    }
    function draw(t) {
      var dt = Math.min(50, t - (last || t)) / 16.7 || 1; last = t; ctx.clearRect(0, 0, W, H);
      if (MODE === 'snow') {
        for (var i = 0; i < F.length; i++) {
          var f = F[i]; f.p += .01 * dt; f.y += f.vy * dt; f.x += (f.vx + Math.sin(f.p) * .35) * dt;
          if (f.y > H + 10) { F[i] = flake(false); continue; }
          if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = 'rgba(150,182,218,' + f.a + ')'; ctx.fill();
          ctx.beginPath(); ctx.arc(f.x - f.r * .3, f.y - f.r * .3, f.r * .45, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
        }
      } else {
        if ((wait -= dt) <= 0) { boom(); if (Math.random() < .35) boom(); wait = 55 + Math.random() * 70; }
        ctx.lineWidth = 2; ctx.lineCap = 'round';
        P = P.filter(function (p) {
          p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(.985, dt); p.vy = p.vy * Math.pow(.985, dt) + .016 * dt; p.l -= .011 * dt;
          if (p.l <= 0) return false;
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (p.l * .85).toFixed(2) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5); ctx.stroke(); return true;
        });
      }
      raf = requestAnimationFrame(draw);
    }
    function start() { cv.hidden = false; size(); if (!raf) { last = 0; raf = requestAnimationFrame(draw); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); cv.hidden = true; }
    function label() {
      bt.setAttribute('aria-pressed', String(on));
      var ic = MODE === 'snow' ? '❄' : '🎆', tx = (on ? 'Tắt ' : 'Bật ') + (MODE === 'snow' ? 'tuyết' : 'pháo hoa');
      bt.innerHTML = '<span aria-hidden="true">' + ic + '</span><span class="t"> ' + tx + '</span>';
      bt.setAttribute('aria-label', tx); bt.title = tx;
    }
    addEventListener('resize', function () { if (on) size(); });
    document.addEventListener('visibilitychange', function () {
      if (!on) return;
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else start();
    });
    bt.addEventListener('click', function () { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} on ? start() : stop(); label(); });
    label(); if (on) start(); else cv.hidden = true;
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
