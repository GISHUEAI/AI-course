/**
 * BỘ ĐẾM LƯỢT TRUY CẬP – CỤM TRANG "BÌNH DÂN HỌC VỤ SỐ"
 * Google Apps Script Web App ghi số liệu vào Google Sheets.
 *
 * Cách dùng (chi tiết trong hướng dẫn kèm theo):
 *   1. Tạo một Google Sheet mới → Tiện ích mở rộng → Apps Script.
 *   2. Dán toàn bộ mã này vào Code.gs → Lưu.
 *   3. Chọn hàm khoiTao → Chạy (cấp quyền lần đầu).
 *   4. Triển khai → Tùy chọn triển khai mới → Ứng dụng web
 *        Thực thi với tư cách: Tôi
 *        Người có quyền truy cập: Bất kỳ ai
 *   5. Sao chép URL Web App (kết thúc bằng /exec) gửi cho người quản trị trang.
 *
 * Trang tính được tạo:
 *   - "Thong ke":  tổng lượt xem và số người truy cập của từng trang và toàn cụm.
 *   - "Theo ngay": số liệu theo từng ngày, từng trang (dùng để vẽ biểu đồ, báo cáo).
 */

// ======================= CẤU HÌNH (có thể sửa) =======================
const CFG = {
  SHEET_TONG: 'Thong ke',
  SHEET_NGAY: 'Theo ngay',
  TZ: 'Asia/Ho_Chi_Minh',
  // Đường dẫn (đã chuẩn hóa) → tên hiển thị. Chỉ các trang trong danh sách này mới được đếm.
  PAGES: {
    '/binh-dan-hoc-vu-so/': 'Trang chủ',
    '/binh-dan-hoc-vu-so/nlsgdnn2026/': 'Khảo sát',
    '/binh-dan-hoc-vu-so/prompt-ai/': 'Prompt AI'
  },
  KEY_TONG: 'TOAN_CUM',
  TEN_TONG: 'Toàn cụm Bình dân học vụ số',
  // Số thiệp chúc mừng đã tạo ở tab Prompt AI (không tính vào lượt xem của cụm)
  KEY_THIEP: 'THIEP_2027',
  TEN_THIEP: 'Thiệp chúc mừng 2027 đã tạo'
};
const HEAD_TONG = ['Mã trang', 'Tên trang', 'Lượt xem', 'Người truy cập', 'Cập nhật lần cuối'];
const HEAD_NGAY = ['Ngày', 'Mã trang', 'Tên trang', 'Lượt xem', 'Người truy cập mới'];
// =====================================================================

/** Điểm vào của Web App. Tham số: page, action=hit|get|card, newPage=1, newSite=1 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try {
    const page = chuanHoa_(p.page);
    if (!page) {
      out = { ok: false, error: 'Trang không nằm trong danh sách được đếm.' };
    } else if (p.action === 'hit') {
      out = ghiLuot_(page, p.newPage === '1', p.newSite === '1');
    } else if (p.action === 'card') {
      out = ghiThiep_();
    } else {
      out = docSoLieu_(page);
    }
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Chạy một lần để tạo hai trang tính và các dòng ban đầu. Chạy lại không làm mất số liệu. */
function khoiTao() {
  const ss = SpreadsheetApp.getActive();
  const sh = layTrangTinh_(ss, CFG.SHEET_TONG, HEAD_TONG);
  layTrangTinh_(ss, CFG.SHEET_NGAY, HEAD_NGAY);
  const keys = [CFG.KEY_TONG].concat(Object.keys(CFG.PAGES));
  const data = sh.getDataRange().getValues();
  keys.forEach(function (k) {
    if (!data.some(function (r) { return r[0] === k; })) {
      sh.appendRow([k, k === CFG.KEY_TONG ? CFG.TEN_TONG : CFG.PAGES[k], 0, 0, '']);
    }
  });
  sh.getRange('C:D').setNumberFormat('#,##0');
  sh.autoResizeColumns(1, HEAD_TONG.length);
  Logger.log('Đã khởi tạo xong. Bây giờ hãy Triển khai → Ứng dụng web.');
}

// ---------------------------------------------------------------------

function ghiLuot_(page, newPage, newSite) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActive();
    const sh = layTrangTinh_(ss, CFG.SHEET_TONG, HEAD_TONG);
    const now = new Date();
    const rTong = timHoacTaoDong_(sh, CFG.KEY_TONG, CFG.TEN_TONG);
    const rTrang = timHoacTaoDong_(sh, page, CFG.PAGES[page]);

    const vTrang = sh.getRange(rTrang, 3, 1, 2).getValues()[0];
    vTrang[0] = (+vTrang[0] || 0) + 1;
    if (newPage) vTrang[1] = (+vTrang[1] || 0) + 1;
    sh.getRange(rTrang, 3, 1, 3).setValues([[vTrang[0], vTrang[1], now]]);

    const vTong = sh.getRange(rTong, 3, 1, 2).getValues()[0];
    vTong[0] = (+vTong[0] || 0) + 1;
    if (newSite) vTong[1] = (+vTong[1] || 0) + 1;
    sh.getRange(rTong, 3, 1, 3).setValues([[vTong[0], vTong[1], now]]);

    ghiTheoNgay_(ss, page, now, newPage);
    SpreadsheetApp.flush();

    return {
      ok: true,
      page: { views: vTrang[0], visitors: vTrang[1] },
      total: { views: vTong[0], visitors: vTong[1] }
    };
  } finally {
    lock.releaseLock();
  }
}

/** Cộng 1 thiệp đã tạo, trả về tổng số thiệp. */
function ghiThiep_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActive();
    const sh = layTrangTinh_(ss, CFG.SHEET_TONG, HEAD_TONG);
    const now = new Date();
    const r = timHoacTaoDong_(sh, CFG.KEY_THIEP, CFG.TEN_THIEP);
    const n = (+sh.getRange(r, 3, 1, 1).getValues()[0][0] || 0) + 1;
    sh.getRange(r, 3, 1, 3).setValues([[n, 0, now]]);
    ghiTheoNgay_(ss, CFG.KEY_THIEP, now, false);
    SpreadsheetApp.flush();
    return { ok: true, cards: n };
  } finally {
    lock.releaseLock();
  }
}

function docSoLieu_(page) {
  const sh = SpreadsheetApp.getActive().getSheetByName(CFG.SHEET_TONG);
  const res = { ok: true, page: { views: 0, visitors: 0 }, total: { views: 0, visitors: 0 }, cards: 0 };
  if (!sh) return res;
  sh.getDataRange().getValues().forEach(function (r) {
    if (r[0] === page) res.page = { views: +r[2] || 0, visitors: +r[3] || 0 };
    if (r[0] === CFG.KEY_THIEP) res.cards = +r[2] || 0;
    if (r[0] === CFG.KEY_TONG) res.total = { views: +r[2] || 0, visitors: +r[3] || 0 };
  });
  return res;
}

function ghiTheoNgay_(ss, page, now, newPage) {
  const sh = layTrangTinh_(ss, CFG.SHEET_NGAY, HEAD_NGAY);
  const ngay = Utilities.formatDate(now, CFG.TZ, 'yyyy-MM-dd');
  const last = sh.getLastRow();
  // Chỉ cần dò các dòng gần cuối: số liệu của hôm nay luôn nằm ở cuối bảng.
  const n = Math.min(60, Math.max(last - 1, 0));
  if (n > 0) {
    const rows = sh.getRange(last - n + 1, 1, n, 5).getDisplayValues();
    for (let i = rows.length - 1; i >= 0; i--) {
      if (rows[i][0] === ngay && rows[i][1] === page) {
        const r = last - n + 1 + i;
        const v = sh.getRange(r, 4, 1, 2).getValues()[0];
        sh.getRange(r, 4, 1, 2).setValues([[(+v[0] || 0) + 1, (+v[1] || 0) + (newPage ? 1 : 0)]]);
        return;
      }
    }
  }
  sh.appendRow([ngay, page, CFG.PAGES[page] || CFG.TEN_THIEP, 1, newPage ? 1 : 0]);
}

/** Đưa mọi dạng đường dẫn (GitHub Pages, Vercel, có index.html…) về một mã trang thống nhất. */
function chuanHoa_(raw) {
  if (!raw) return '';
  let p = String(raw);
  try { p = decodeURIComponent(p); } catch (e) {}
  p = p.split('#')[0].split('?')[0].trim().toLowerCase();
  p = p.replace(/^\/ai-course(?=\/)/, '');      // tiền tố của GitHub Pages
  p = p.replace(/index\.html?$/, '');
  if (!p.endsWith('/')) p += '/';
  p = p.replace(/\/{2,}/g, '/');
  return CFG.PAGES[p] ? p : '';
}

function layTrangTinh_(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head])
      .setFontWeight('bold').setBackground('#d7101f').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    if (name === CFG.SHEET_NGAY) sh.getRange('A:A').setNumberFormat('@');
  }
  return sh;
}

function timHoacTaoDong_(sh, key, ten) {
  const col = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
  for (let i = 1; i < col.length; i++) if (col[i][0] === key) return i + 1;
  sh.appendRow([key, ten, 0, 0, '']);
  return sh.getLastRow();
}
