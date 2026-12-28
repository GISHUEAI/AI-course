/* Bộ đếm lượt truy cập – cụm Bình dân học vụ số
 * Ghi và đọc số liệu qua Google Apps Script Web App (xem apps-script/dem-luot-truy-cap.gs).
 * Mỗi trang đặt một phần tử <div data-visit hidden></div>; khung này tự hiện khi có số liệu.
 */
(function () {
  'use strict';
  // >>> DÁN URL WEB APP (kết thúc bằng /exec) VÀO ĐÂY <<<
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxsfdVxGSwdz1oLgNEg018lJxEFrrAH-hsDZmYWbV0HLk2_50Vt3hBkrEa6Y9vQucPF8g/exec';

  window.BDHVS_DEM = ENDPOINT;   // dùng chung cho bộ đếm thiệp (prompt-ai/thiep-2027.js)

  var boxes = document.querySelectorAll('[data-visit]');
  if (!ENDPOINT || !boxes.length || !window.fetch) return;

  var page = location.pathname.toLowerCase()
    .replace(/^\/ai-course(?=\/)/, '').replace(/index\.html?$/, '');
  if (page.slice(-1) !== '/') page += '/';

  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return '1'; } }
  function set(store, k) { try { window[store].setItem(k, '1'); } catch (e) {} }

  var local = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
  var kSess = 'bdhvs-vc-s:' + page, kPage = 'bdhvs-vc-p:' + page, kSite = 'bdhvs-vc-site';
  // Một lượt xem cho mỗi phiên trình duyệt trên mỗi trang (tải lại trang không cộng thêm).
  var hit = !local && !get('sessionStorage', kSess);
  var newPage = hit && !get('localStorage', kPage);
  var newSite = hit && !get('localStorage', kSite);

  var q = '?page=' + encodeURIComponent(page) + '&action=' + (hit ? 'hit' : 'get') +
    (newPage ? '&newPage=1' : '') + (newSite ? '&newSite=1' : '');

  var nf = function (n) { return (+n || 0).toLocaleString('vi-VN'); };
  var eye = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">' +
    '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

  fetch(ENDPOINT + q, { method: 'GET', redirect: 'follow' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (!d || !d.ok) return;
      if (hit) { set('sessionStorage', kSess); set('localStorage', kPage); set('localStorage', kSite); }
      var html = '<span class="vc-a" style="display:inline-flex;align-items:center;gap:6px">' + eye + '<span>Trang này: <b>' + nf(d.page.views) + '</b> lượt xem</span></span>' +
        '<span class="vc-sep" aria-hidden="true">·</span>' +
        '<span>Toàn cụm: <b>' + nf(d.total.views) + '</b> lượt xem, <b>' + nf(d.total.visitors) + '</b> người truy cập</span>';
      boxes.forEach(function (b) {
        b.innerHTML = html;
        b.setAttribute('aria-label', 'Thống kê truy cập: trang này ' + nf(d.page.views) +
          ' lượt xem; toàn cụm ' + nf(d.total.views) + ' lượt xem, ' + nf(d.total.visitors) + ' người truy cập');
        b.hidden = false;
      });
    })
    .catch(function () { /* lỗi mạng: giữ khung ẩn */ });
})();
