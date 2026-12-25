/**
 * CỔNG TRUY CẬP – TRANG "NĂNG LỰC SỐ & AI TRONG GDNN" (/binh-dan-hoc-vu-so/nlsgdnn2026/)
 * Người dùng nhập EMAIL hoặc SỐ ĐIỆN THOẠI. Chỉ cho vào trang khi giá trị đó:
 *   (1) trùng với email / số điện thoại trong phiếu khảo sát ĐẦU VÀO (trang tính phản hồi Google Form), hoặc
 *   (2) có trong trang tính "Email duoc phep" (giảng viên, trợ giảng, BTC… do quản trị tự thêm).
 * Số điện thoại so khớp theo 9 chữ số cuối (0905…, +84 905…, 905… đều như nhau).
 * Web App chỉ trả lời ĐÚNG/SAI, không bao giờ trả danh sách hay thông tin cá nhân.
 *
 * Cách cài đặt (một lần):
 *   1. Mở https://script.google.com → Dự án mới → dán toàn bộ mã này vào Code.gs.
 *   2. Dán ID Google Sheet phản hồi khảo sát vào CFG.SHEET_ID
 *      (đoạn giữa /d/ và /edit trong đường dẫn của Sheet) → Lưu.
 *   3. Chọn hàm khoiTao → Chạy (cấp quyền lần đầu). Hàm tạo trang tính "Email duoc phep".
 *   4. Triển khai → Tùy chọn triển khai mới → Ứng dụng web
 *        Thực thi với tư cách: Tôi
 *        Người có quyền truy cập: Bất kỳ ai
 *   5. Sao chép URL Web App (kết thúc bằng /exec) gửi cho người quản trị trang.
 *
 * Thêm người được phép: mở trang tính "Email duoc phep", ghi email ở cột A và/hoặc số điện thoại ở cột B
 * (mỗi dòng một người).
 * Có hiệu lực ngay, không cần triển khai lại.
 */

// ======================= CẤU HÌNH (có thể sửa) =======================
const CFG = {
  SHEET_ID: 'DAN_ID_GOOGLE_SHEET_PHAN_HOI_VAO_DAY',
  SHEET_PHAN_HOI: '',            // để trống = trang tính đầu tiên (nơi Google Form ghi phản hồi)
  SHEET_NGOAI_LE: 'Email duoc phep',
  CHI_DAU_VAO: true,             // true: chỉ tính email ở phiếu "Đầu vào"; false: phiếu nào cũng được
  CACHE_GIAY: 300                // lưu tạm danh sách 5 phút cho nhanh
};
// =====================================================================

function doPost(e) {
  let out;
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body.action !== 'check') throw new Error('Yêu cầu không hợp lệ.');
    out = { ok: true, allowed: kiemTra_(body.email) };
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, service: 'cong-email-nlsgdnn' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Chạy một lần để tạo trang tính "Email duoc phep". Chạy lại không làm mất dữ liệu. */
function khoiTao() {
  const ss = SpreadsheetApp.openById(CFG.SHEET_ID);
  let sh = ss.getSheetByName(CFG.SHEET_NGOAI_LE);
  if (!sh) {
    sh = ss.insertSheet(CFG.SHEET_NGOAI_LE);
    sh.getRange(1, 1, 1, 4).setValues([['Email', 'Số điện thoại', 'Họ tên', 'Ghi chú']]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 260);
    sh.getRange('B:B').setNumberFormat('@'); // giữ số 0 đầu
  }
  const ph = layPhanHoi_(ss);
  Logger.log('Trang tính phản hồi: "' + ph.getName() + '". Cột email: ' +
    (timCot_(ph, /e-?mail/i) || 'chưa có (chỉ đối chiếu số điện thoại)') +
    '. Cột số điện thoại: ' + (timCot_(ph, /^số điện thoại/i) || 'KHÔNG THẤY') +
    '. Cột đợt khảo sát: ' + (timCot_(ph, /^đợt/i) || 'không thấy'));
  Logger.log('Xong. Bây giờ hãy Triển khai → Ứng dụng web.');
}

/** Thử nhanh trong trình soạn thảo: sửa email rồi chạy hàm này, xem Nhật ký thực thi. */
function thu() {
  Logger.log(kiemTra_('ten@vidu.com'));
  Logger.log(kiemTra_('0905 123 456'));
}

// ---------------------------------------------------------------------

function chuan_(s) {
  return String(s || '').trim().toLowerCase();
}

/** Email → chữ thường; số điện thoại → 'tel:' + 9 chữ số cuối. Không hợp lệ → ''. */
function khoa_(v) {
  const s = chuan_(v);
  if (s.indexOf('@') >= 0) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : '';
  const d = s.replace(/\D/g, '');
  return d.length >= 9 ? 'tel:' + d.slice(-9) : '';
}

function kiemTra_(giaTri) {
  const k = khoa_(giaTri);
  return !!k && danhSach_().indexOf(k) >= 0;
}

/** Gộp email ngoại lệ + email ở phiếu đầu vào, lưu tạm vài phút. */
function danhSach_() {
  const cache = CacheService.getScriptCache();
  const c = cache.get('ds');
  if (c) return JSON.parse(c);
  const ss = SpreadsheetApp.openById(CFG.SHEET_ID);
  const ds = {};

  const nl = ss.getSheetByName(CFG.SHEET_NGOAI_LE);
  if (nl && nl.getLastRow() > 1) {
    nl.getRange(2, 1, nl.getLastRow() - 1, 2).getValues().forEach(function (r) {
      [r[0], r[1]].forEach(function (v) { const k = khoa_(v); if (k) ds[k] = 1; });
    });
  }

  const ph = layPhanHoi_(ss);
  const data = ph.getDataRange().getValues();
  const head = data[0] || [];
  const cEmail = head.findIndex(function (h) { return /e-?mail/i.test(String(h)); });
  const cTel = head.findIndex(function (h) { return /^số điện thoại/i.test(String(h).trim()); });
  const cDot = head.findIndex(function (h) { return /^đợt/i.test(String(h).trim()); });
  for (let i = 1; i < data.length; i++) {
    if (CFG.CHI_DAU_VAO && cDot >= 0 && !/đầu vào|pre/i.test(String(data[i][cDot]))) continue;
    [cEmail, cTel].forEach(function (c) {
      if (c < 0) return;
      const k = khoa_(data[i][c]);
      if (k) ds[k] = 1;
    });
  }

  const arr = Object.keys(ds);
  try { cache.put('ds', JSON.stringify(arr), CFG.CACHE_GIAY); } catch (x) { /* danh sách quá lớn: bỏ qua cache */ }
  return arr;
}

function layPhanHoi_(ss) {
  return CFG.SHEET_PHAN_HOI ? ss.getSheetByName(CFG.SHEET_PHAN_HOI) : ss.getSheets()[0];
}

function timCot_(sh, re) {
  const head = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0];
  const i = head.findIndex(function (h) { return re.test(String(h).trim()); });
  return i >= 0 ? '"' + head[i] + '"' : '';
}
