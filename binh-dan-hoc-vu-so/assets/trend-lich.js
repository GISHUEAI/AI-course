/* LỊCH TREND của tab Prompt AI – sửa tại đây khi cần thêm trend mới.
   - tu: ngày bắt đầu (0 giờ, giờ Việt Nam). Trend chạy đến khi trend kế tiếp bắt đầu.
   - id: trùng tên bộ nội dung trong prompt-ai/trend-noi-dung.js ("noel" là nội dung gốc trong index.html).
   - Xem trước một trend: thêm ?trend=nammoi hoặc ?trend=noel vào cuối địa chỉ trang. */
(function(){
  var LICH=[
    {id:'noel',  tu:'2026-12-01'},
    {id:'nammoi',tu:'2026-12-29'}   // tuyết Noel đến hết 28/12, từ 29/12 chào năm mới
  ];
  function now(){
    var t=Date.now(),id=LICH[0].id;
    LICH.forEach(function(x){if(t>=Date.parse(x.tu+'T00:00:00+07:00'))id=x.id});
    return id;
  }
  var m=/[?&]trend=([a-z0-9]+)/.exec(location.search),force=m&&LICH.some(function(x){return x.id===m[1]})?m[1]:null;
  var id=force||now();
  document.documentElement.setAttribute('data-trend',id);
  window.GISHUE_TREND=id;
  /* Trang đang mở qua thời điểm chuyển: tự làm mới khi người xem quay lại tab */
  if(!force)document.addEventListener('visibilitychange',function(){if(!document.hidden&&now()!==id)location.reload()});
})();
