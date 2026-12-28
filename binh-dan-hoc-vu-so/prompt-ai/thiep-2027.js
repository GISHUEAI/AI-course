/* TẠO THIỆP CHÚC MỪNG 2027 – phong cách phong thủy năm Đinh Mùi (dê, bát quái, mây, sóng nước).
   Vẽ hoàn toàn trên máy người dùng: ảnh và lời chúc không gửi đi đâu.
   Chỉ hiện khi trend là "nammoi". Mở thẳng: thêm #tao-thiep vào cuối địa chỉ trang. */
(function(){
'use strict';
if(window.GISHUE_TREND!=='nammoi')return;
var RATIO={'16:9':[1920,1080,'Màn hình, slide'],'9:16':[1080,1920,'Story, Zalo, Reels'],'4:5':[1080,1350,'Facebook, Instagram']};
var THEME={
  thuy:{n:'Xanh nước, xanh đêm',h:'Thủy',bg:['#1D3A86','#0B1740','#060C26'],gold:['#FFF1C4','#E3C27A','#B88A35'],tx:'#F7F3E6',sub:'#D5DDF3',in:'#0B1740',wave:['#16306F','#1F428F','#2B57AE']},
  kim:{n:'Trắng, ánh kim',h:'Kim',bg:['#FFFFFF','#EEF2F8','#D5DDEA'],gold:['#C89B3F','#A9781F','#7F5712'],tx:'#14285F',sub:'#3F4F7D',in:'#F7F9FC',wave:['#B9C7DE','#9DB1D2','#7F98C3']},
  moc:{n:'Xanh lá, ngọc bích',h:'Mộc',bg:['#1E7A55','#0C4A33','#05281B'],gold:['#FFF1C4','#E8CB7C','#B98F38'],tx:'#F7F6E4',sub:'#CFE8D8',in:'#0A3F2B',wave:['#0A3B28','#12573C','#1B7350']},
  tho:{n:'Vàng đất, nâu',h:'Thổ',bg:['#B87A2A','#7C4A14','#42240A'],gold:['#FFF4CF','#F4D27E','#CF9A38'],tx:'#FFF8E6',sub:'#FBE0B4',in:'#5E360D',wave:['#55300B','#754614','#965E1F']},
  hoa:{n:'Đỏ, vàng ánh kim',h:'Hỏa',bg:['#D3252B','#9C1019','#63070E'],gold:['#FFF1C4','#F2CB6B','#C8922F'],tx:'#FFF7E2',sub:'#FFDDBF',in:'#8D0E17',wave:['#7D0B13','#A4141C','#C3262A']}
};
/* Can chi, nạp âm (30 cặp từ Giáp Tý), hành tương sinh ra bản mệnh */
var CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'],CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
var NAP=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
var KEY={Kim:'kim','Mộc':'moc','Thủy':'thuy','Hỏa':'hoa','Thổ':'tho'},SINH={kim:'tho',moc:'thuy',thuy:'kim',hoa:'moc',tho:'hoa'};
function tuoi(y){var i=((y-4)%60+60)%60,n=NAP[i>>1],h=n.split(' ').pop();return{cc:CAN[i%10]+' '+CHI[i%12],nap:n,hanh:h,k:KEY[h]}}
var LOI=[
  ['Chúc chung','Tam dương khai thái, vạn sự hanh thông. Chúc năm mới 2027 an khang, thịnh vượng và nhiều niềm vui!'],
  ['Gia đình','Chúc cả nhà năm mới 2027 bình an, sum vầy, sức khỏe dồi dào, phúc lộc đầy nhà!'],
  ['Đồng nghiệp, đối tác','Chúc năm mới 2027 hợp tác bền chặt, công việc hanh thông, gặt hái nhiều thành công mới!'],
  ['Thầy cô, học viên','Chúc năm mới 2027 mạnh khỏe, hạnh phúc, luôn giữ ngọn lửa học hỏi và làm chủ công nghệ!']
];
var st={r:'9:16',t:'thuy',me:null,img:null,logo:false},SF='"Playfair Display",Georgia,serif',SS='"Be Vietnam Pro",system-ui,sans-serif';

/* ---------- Vẽ ---------- */
function gold(c,T,y0,y1){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,T.gold[0]);g.addColorStop(.5,T.gold[1]);g.addColorStop(1,T.gold[2]);return g}
function goat(c,x,y,s,T){
  c.save();c.translate(x,y);c.scale(s/100,s/100);c.lineJoin=c.lineCap='round';
  var G=gold(c,T,-85,90);
  [-1,1].forEach(function(m){
    c.save();c.scale(m,1);
    /* tai */
    c.fillStyle=G;c.beginPath();c.moveTo(20,-12);c.bezierCurveTo(42,-14,66,0,76,24);c.bezierCurveTo(54,28,32,18,20,4);c.closePath();c.fill();
    c.strokeStyle=T.in;c.lineWidth=2.5;c.beginPath();c.moveTo(32,-1);c.quadraticCurveTo(50,5,62,17);c.stroke();
    /* sừng xoắn */
    var L=[],R=[],N=90,cx=49,cy=-36,i,a,r,w;
    for(i=0;i<=N;i++){var u=i/N;a=Math.PI*1.08+u*Math.PI*2.75;r=39-27*u;w=(12.5*(1-u)+1.5);var ca=Math.cos(a),sa=Math.sin(a);L.push([cx+ca*(r+w),cy+sa*(r+w)]);R.push([cx+ca*(r-w*.55),cy+sa*(r-w*.55)])}
    c.beginPath();L.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});R.reverse().forEach(function(p){c.lineTo(p[0],p[1])});c.closePath();
    c.strokeStyle=T.in;c.lineWidth=5;c.stroke();c.fillStyle=G;c.fill();R.reverse();
    c.lineWidth=2;for(i=8;i<66;i+=6){c.beginPath();c.moveTo(L[i][0],L[i][1]);c.lineTo(R[i][0],R[i][1]);c.stroke()}
    c.restore();
  });
  /* râu, mặt */
  c.fillStyle=G;c.beginPath();c.moveTo(-11,52);c.quadraticCurveTo(-9,76,0,94);c.quadraticCurveTo(9,76,11,52);c.closePath();c.fill();
  c.beginPath();c.moveTo(0,-54);c.bezierCurveTo(20,-54,29,-40,28,-18);c.bezierCurveTo(27,8,20,24,17,44);c.bezierCurveTo(15,60,6,64,0,64);c.bezierCurveTo(-6,64,-15,60,-17,44);c.bezierCurveTo(-20,24,-27,8,-28,-18);c.bezierCurveTo(-29,-40,-20,-54,0,-54);c.closePath();
  c.strokeStyle=T.in;c.lineWidth=5;c.stroke();c.fill();
  c.fillStyle=T.in;c.strokeStyle=T.in;
  [-1,1].forEach(function(m){c.save();c.scale(m,1);
    c.beginPath();c.moveTo(8,-7);c.quadraticCurveTo(16,-18,24,-10);c.quadraticCurveTo(17,-2,8,-7);c.fill();
    c.beginPath();c.ellipse(6.5,44,3.4,2.2,.5,0,7);c.fill();
    c.lineWidth=2.4;c.beginPath();c.moveTo(0,51);c.quadraticCurveTo(5,57,10,53);c.stroke();
    c.beginPath();c.moveTo(5,4);c.quadraticCurveTo(9,20,7,34);c.stroke();c.restore()});
  c.beginPath();c.moveTo(0,-46);c.quadraticCurveTo(9,-34,0,-20);c.quadraticCurveTo(-9,-34,0,-46);c.fill();
  c.restore();
}
/* Hậu thiên bát quái, Nam (Ly) ở trên, theo chiều kim đồng hồ; hào từ trong ra ngoài */
var QUAI=['101','000','110','111','010','001','100','011'];
function medal(c,x,y,R,T){
  c.save();c.translate(x,y);var G=gold(c,T,-R,R);
  var h=c.createRadialGradient(0,0,R*.4,0,0,R*1.7);h.addColorStop(0,T.gold[1]+'55');h.addColorStop(1,T.gold[1]+'00');c.fillStyle=h;c.beginPath();c.arc(0,0,R*1.7,0,7);c.fill();
  c.fillStyle=T.in;c.strokeStyle=G;c.lineWidth=R*.028;c.beginPath();
  for(var i=0;i<8;i++){var a=(i+.5)*Math.PI/4;c.lineTo(Math.cos(a)*R*1.06,Math.sin(a)*R*1.06)}c.closePath();c.fill();c.stroke();
  c.lineWidth=R*.014;c.beginPath();c.arc(0,0,R*.94,0,7);c.stroke();
  c.fillStyle=G;
  QUAI.forEach(function(q,i){c.save();c.rotate(i*Math.PI/4);for(var k=0;k<3;k++){var yy=-R*(.755+k*.06),w=R*.27,hh=R*.032;if(q[k]==='1')c.fillRect(-w/2,yy-hh,w,hh);else{c.fillRect(-w/2,yy-hh,w*.42,hh);c.fillRect(w*.08,yy-hh,w*.42,hh)}}c.restore()});
  c.lineWidth=R*.022;c.beginPath();c.arc(0,0,R*.7,0,7);c.stroke();
  if(st.img){
    var im=st.img,q=R*.67;c.save();c.beginPath();c.arc(0,0,q,0,7);c.clip();
    if(st.logo){c.fillStyle='#fff';c.fillRect(-q,-q,2*q,2*q);var k=q*1.36/Math.hypot(im.width,im.height)*1.36;c.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k)}
    else{var s=2*q/Math.min(im.width,im.height);c.drawImage(im,-im.width*s/2,-q-(im.height*s-2*q)*.28,im.width*s,im.height*s)}
    c.restore();
  }else goat(c,0,-R*.02,R*.58,T);
  c.restore();
}
function cloud(c,x,y,s,T,m,al){
  c.save();c.translate(x,y);c.scale(s*m,s);c.globalAlpha=al;c.strokeStyle=T.gold[1];c.lineWidth=2.6;c.lineCap='round';
  [[0,0,26],[44,-16,34],[92,2,24]].forEach(function(p){for(var k=0;k<3;k++){c.beginPath();c.arc(p[0],p[1],p[2]-k*8,Math.PI*.95,Math.PI*(2.05+k*.18));c.stroke()}});
  c.beginPath();c.moveTo(-60,14);c.lineTo(150,14);c.moveTo(-20,26);c.lineTo(186,26);c.stroke();c.restore();
}
function waves(c,W,H,h,T){
  var r=h*.42,row=0;
  for(var y=H-h+r;y<H+r*1.2;y+=r*.55,row++)for(var x=(row%2?0:-r);x<W+r;x+=r*2){
    c.fillStyle=T.wave[Math.min(row,2)];c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=T.gold[1];
    for(var k=0;k<4;k++){c.globalAlpha=.85-k*.17;c.lineWidth=r*.035;c.beginPath();c.arc(x,y,r*(1-k*.24),Math.PI,2*Math.PI);c.stroke()}c.globalAlpha=1}
}
function burst(c,x,y,r,T,al){c.save();c.translate(x,y);c.globalAlpha=al;c.strokeStyle=c.fillStyle=T.gold[1];c.lineCap='round';c.lineWidth=r*.022;
  for(var i=0;i<28;i++){var a=i/28*6.2832,k=i%2?1:.72;c.beginPath();c.moveTo(Math.cos(a)*r*.25,Math.sin(a)*r*.25);c.lineTo(Math.cos(a)*r*k*.88,Math.sin(a)*r*k*.88);c.stroke();c.beginPath();c.arc(Math.cos(a)*r*k,Math.sin(a)*r*k,r*.022,0,7);c.fill()}c.restore()}
function wrap(c,t,w){var o=[];t.split('\n').forEach(function(p){var l='';p.split(/\s+/).forEach(function(x){while(c.measureText(x).width>w&&x.length>1){var n=x.length;while(n>1&&c.measureText(x.slice(0,n)).width>w)n--;if(l){o.push(l);l=''}o.push(x.slice(0,n));x=x.slice(n)}var q=l?l+' '+x:x;if(c.measureText(q).width>w&&l){o.push(l);l=x}else l=q});o.push(l)});return o}
/* cân độ dài các dòng, tránh dòng cuối chỉ còn một hai chữ */
function can(c,t,w){var a=wrap(c,t,w),n=a.length,b;if(n<2)return a;for(var k=.97;k>.6;k-=.03){b=wrap(c,t,w*k);if(b.length>n)break;a=b}return a}
function render(cv){
  var W=RATIO[st.r][0],H=RATIO[st.r][1],T=THEME[st.t],c=cv.getContext('2d'),land=W>H,M=Math.min(W,H);cv.width=W;cv.height=H;
  var g=c.createRadialGradient(W*(land?.28:.5),H*(land?.42:.27),0,W*(land?.28:.5),H*(land?.42:.27),Math.max(W,H)*.85);T.bg.forEach(function(x,i){g.addColorStop(i/2,x)});c.fillStyle=g;c.fillRect(0,0,W,H);
  var wh=H*(land?.15:.1);
  burst(c,W*(land?.955:.1),H*(land?.09:.07),M*(land?.1:.12),T,.45);burst(c,W*(land?.465:.92),H*(land?.09:.1),M*(land?.065:.09),T,.4);burst(c,W*.05,H*(land?.12:.27),M*.06,T,land?.35:0);
  waves(c,W,H,wh,T);
  var p=M*.026;c.strokeStyle=gold(c,T,0,H);c.lineWidth=M*.004;c.strokeRect(p,p,W-2*p,H-2*p);
  var q=M*.055;c.lineWidth=M*.007;[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(function(z){c.save();c.translate(z[0],z[1]);c.scale(z[2],z[3]);c.beginPath();c.moveTo(p*1.6,p*1.6+q*1.6);c.lineTo(p*1.6,p*1.6);c.lineTo(p*1.6+q*1.6,p*1.6);c.moveTo(p*1.6+q*.45,p*1.6+q*1.1);c.lineTo(p*1.6+q*.45,p*1.6+q*.45);c.lineTo(p*1.6+q*1.1,p*1.6+q*.45);c.stroke();c.restore()});
  /* bố cục */
  var R=land?H*.315:(st.r==='4:5'?W*.205:W*.29),mx=land?W*.27:W/2,my=land?H*.455:(st.r==='4:5'?H*.235:H*.245);
  if(land)cloud(c,W*.06+60,H*.78,M/760,T,1,.5);else{cloud(c,W*.05+50,my+R*.86,M/1180,T,1,.55);cloud(c,W*.95-50,my+R*.86,M/1180,T,-1,.55)}
  medal(c,mx,my,R,T);
  var x=land?W*.695:W/2,w=land?W*.47:W*.8,top=land?H*.09:my+R*1.12+M*.012,bot=H-wh-M*.03;
  var to=$('tcTo').value.trim(),msg=$('tcMsg').value.trim(),fr=$('tcFrom').value.trim(),k=1,B,h;
  for(;k>.4;k-=.03){
    var u=M/1080*k*(st.r==='9:16'?1.12:1);B=[];
    var add=function(t,f,sz,lh,col,gap,ls){c.font=f.replace('$',Math.round(sz*u));c.letterSpacing=(ls||0)*u+'px';(ls?[t]:can(c,t,w)).forEach(function(l,i){B.push({t:l,f:c.font,h:sz*lh*u,col:col,gap:i?0:gap*u,ls:(ls||0)*u,w:c.measureText(l).width})})};
    add('CHÚC MỪNG NĂM MỚI','800 $px '+SF,land?66:70,1.25,'g',0,3);
    add('2027','800 $px '+SS,land?200:210,1.02,'g',0,4);
    add('XUÂN ĐINH MÙI · TAM DƯƠNG KHAI THÁI','600 $px '+SS,28,1.5,'sub',4,3);
    if(to)add('Kính gửi: '+to,'700 $px '+SS,42,1.35,'tx',26);
    if(msg)add(msg,'500 $px '+SS,38,1.5,'tx',to?10:26);
    if(fr)add(fr,'italic 600 $px '+SF,42,1.4,'g',24);
    if(st.me&&$('tcAge').checked)add('Tuổi '+st.me.cc+' · Mệnh '+st.me.nap,'600 $px '+SS,30,1.5,'sub',fr?2:18);
    h=B.reduce(function(s,b){return s+b.h+b.gap},0);
    if(h<=bot-top&&B.every(function(b){return b.w<=w*1.04}))break;
  }
  var y=top+Math.max(0,(bot-top-h)/2);c.textAlign='center';c.textBaseline='middle';
  B.forEach(function(b){y+=b.gap;c.font=b.f;c.letterSpacing=b.ls+'px';c.fillStyle=b.col==='g'?gold(c,T,y,y+b.h):T[b.col];c.fillText(b.t,x+b.ls/2,y+b.h/2);y+=b.h});c.letterSpacing='0px';
}

/* ---------- Giao diện ---------- */
function $(i){return document.getElementById(i)}
var css=document.createElement('style');css.textContent=
'#tcDlg{width:min(1080px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);padding:0;border:1px solid var(--gold);border-radius:18px;background:var(--bg2);color:var(--text);overflow:auto}#tcDlg::backdrop{background:rgba(4,8,24,.8)}'+
'#tcDlg .h{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 20px;background:var(--bg2);border-bottom:1px solid var(--line)}#tcDlg .h h2{margin:0;font-size:clamp(20px,3vw,28px)}'+
'#tcX{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line2);background:var(--card);color:var(--text);font-size:22px;cursor:pointer}'+
'#tcDlg .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;padding:20px}#tcDlg .f{display:flex;flex-direction:column;gap:16px}'+
'#tcDlg .pv{position:sticky;top:92px;align-self:start;display:flex;justify-content:center}#tcCv{max-width:100%;max-height:min(68dvh,640px);border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.45)}'+
'#tcDlg .lb{display:block;font-weight:700;font-size:15px;margin-bottom:6px}#tcDlg input[type=text],#tcDlg textarea{width:100%;font:inherit;font-size:16px;color:var(--text);background:var(--card);border:1px solid var(--line2);border-radius:10px;padding:10px 12px}#tcDlg textarea{min-height:104px;resize:vertical}'+
'#tcDlg .opt{font-family:inherit;text-align:left}#tcDlg .opt small{font-size:12px}#tcDlg .sm{min-height:44px;padding:6px 12px;font-size:14px;font-weight:600}#tcDlg .act{display:flex;flex-wrap:wrap;gap:10px}#tcG{display:flex;flex-direction:column;gap:16px;align-items:flex-start;max-width:520px;margin:0 auto;padding:32px 20px}#tcG #tcY{width:220px;font-size:24px;font-weight:700;letter-spacing:.08em}#tcE{margin:0;color:#FF9C92;font-weight:600}#tcDlg .ck{display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer}#tcDlg .ck input{flex:none;width:20px;height:20px;margin:2px 0 0;accent-color:var(--gold)}#tcDlg .me27{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:var(--card);border:1px solid var(--gold);border-radius:12px;padding:12px 14px}#tcDlg [hidden]{display:none!important}'+
'@media (max-width:760px){#tcDlg .g{grid-template-columns:minmax(0,1fr);padding:16px}#tcDlg .pv{position:static;order:-1}#tcCv{max-height:46dvh}}';
css.textContent+='.tc-bx{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 10px}#tcSo{color:var(--gold2);font-weight:600;font-size:15px}#tcSo[hidden]{display:none}';document.head.appendChild(css);
var d=document.createElement('dialog');d.id='tcDlg';d.setAttribute('aria-labelledby','tcT');
d.innerHTML='<div class="h"><h2 id="tcT">Tạo thiệp chúc mừng <span>2027</span></h2><button type="button" id="tcX" aria-label="Đóng">×</button></div>'+
'<form id="tcG"><p class="intro" style="margin:0">Nhập năm sinh để chọn màu thiệp theo tuổi và mệnh của bạn.</p><div><label class="lb" for="tcY">Năm sinh dương lịch</label><input type="text" id="tcY" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Ví dụ: 1985" aria-describedby="tcE"></div>'+
'<label class="ck"><input type="checkbox" id="tcB"> Tôi sinh vào tháng 1 hoặc tháng 2, trước Tết Nguyên đán năm đó</label><p id="tcE" role="alert" hidden></p><button type="submit" class="btn btn-p">Tiếp tục tạo thiệp</button><p class="hint">Năm sinh chỉ dùng trên máy của bạn, không lưu và không gửi đi. Tuổi, mệnh và màu sắc theo quan niệm dân gian, mang tính tham khảo.</p></form>'+
'<div class="g" id="tcMain" hidden><div class="f">'+
'<div class="me27"><span id="tcI"></span><button type="button" class="opt sm" id="tcCh">Đổi năm sinh</button></div>'+
'<div><span class="lb">Tỷ lệ thiệp</span><div class="opts" id="tcR" role="group" aria-label="Tỷ lệ thiệp"></div></div>'+
'<div><span class="lb">Màu thiệp hợp mệnh</span><div class="opts" id="tcTh" role="group" aria-label="Màu phong thủy"></div></div>'+
'<div><label class="lb" for="tcTo">Người nhận (không bắt buộc)</label><input type="text" id="tcTo" maxlength="60" placeholder="Ví dụ: Quý thầy cô và gia đình"></div>'+
'<div><label class="lb" for="tcMsg">Lời chúc</label><div class="opts" id="tcL" role="group" aria-label="Lời chúc gợi ý" style="margin-bottom:8px"></div><textarea id="tcMsg" maxlength="260"></textarea></div>'+
'<div><label class="lb" for="tcFrom">Người gửi (không bắt buộc)</label><input type="text" id="tcFrom" maxlength="70" placeholder="Tên của bạn hoặc đơn vị"></div>'+
'<label class="ck"><input type="checkbox" id="tcAge" checked> Ghi tuổi và mệnh lên thiệp</label>'+
'<div><span class="lb">Ảnh chân dung hoặc logo (không bắt buộc)</span><div class="opts"><button type="button" class="opt sm" id="tcP">Thêm ảnh chân dung</button><button type="button" class="opt sm" id="tcLg">Thêm logo</button><button type="button" class="opt sm" id="tcD" hidden>Bỏ ảnh, dùng hình dê</button></div><input type="file" id="tcF" accept="image/*" hidden><p class="hint" style="margin-top:6px">Ảnh chỉ được xử lý trên máy của bạn, không tải lên máy chủ.</p></div>'+
'<div class="act"><button type="button" class="btn btn-p" id="tcDl">Tải thiệp (PNG)</button><button type="button" class="btn btn-o" id="tcSh" hidden>Chia sẻ</button></div><p class="hint" id="tcS" role="status">Nếu mở trong Zalo hoặc Facebook mà không tải được, hãy mở trang bằng Chrome hoặc Safari.</p>'+
'</div><div class="pv"><canvas id="tcCv" role="img" aria-label="Xem trước thiệp chúc mừng năm mới 2027"></canvas></div></div>';
document.body.appendChild(d);
function draw(){if(st.me)render($('tcCv'))}
function btns(id,list,cur,fn){var w=$(id);w.innerHTML='';list.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='opt'+(x[2]?'':' sm');b.textContent=x[1];if(x[2]){var s=document.createElement('small');s.textContent=x[2];b.appendChild(s)}if(cur)b.setAttribute('aria-pressed',String(cur()===x[0]));b.onclick=function(){fn(x[0]);if(cur)[].forEach.call(w.children,function(e){e.setAttribute('aria-pressed',String(e===b))});draw()};w.appendChild(b)})}
btns('tcR',Object.keys(RATIO).map(function(k){return[k,k,RATIO[k][2]]}),function(){return st.r},function(v){st.r=v});
function mau(){var k=st.me.k,q=SINH[k],l=[[k,THEME[k].n,'Bản mệnh '+THEME[k].h],[q,THEME[q].n,THEME[q].h+' sinh '+THEME[k].h]];if(k!=='hoa'&&q!=='hoa')l.push(['hoa',THEME.hoa.n,'Màu Tết truyền thống']);st.t=k;btns('tcTh',l,function(){return st.t},function(v){st.t=v})}
$('tcG').onsubmit=function(e){e.preventDefault();var v=$('tcY').value.trim(),y=+v,er=$('tcE');
  if(!/^\d{4}$/.test(v)||y<1920||y>2026){er.textContent='Hãy nhập năm sinh gồm 4 chữ số, từ 1920 đến 2026.';er.hidden=false;$('tcY').focus();return}
  er.hidden=true;st.me=tuoi($('tcB').checked?y-1:y);$('tcI').innerHTML='Tuổi <b>'+st.me.cc+'</b> · Mệnh <b>'+st.me.nap+'</b>';mau();$('tcG').hidden=true;$('tcMain').hidden=false;d.scrollTop=0;draw()};
$('tcCh').onclick=function(){$('tcMain').hidden=true;$('tcG').hidden=false;$('tcY').focus()};
$('tcAge').onchange=draw;
btns('tcL',LOI.map(function(l){return[l[1],l[0]]}),null,function(v){$('tcMsg').value=v});
$('tcMsg').value=LOI[0][1];
['tcTo','tcMsg','tcFrom'].forEach(function(i){$(i).addEventListener('input',draw)});
$('tcP').onclick=function(){st.want=false;$('tcF').click()};$('tcLg').onclick=function(){st.want=true;$('tcF').click()};
$('tcD').onclick=function(){st.img=null;this.hidden=true;draw()};
$('tcF').onchange=function(){var f=this.files[0];this.value='';if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){st.img=im;st.logo=st.want;$('tcD').hidden=false;draw();URL.revokeObjectURL(u)};im.onerror=function(){$('tcS').textContent='Không đọc được ảnh này. Hãy chọn ảnh JPG hoặc PNG.';URL.revokeObjectURL(u)};im.src=u};
function name(){return'thiep-chuc-mung-2027-'+st.r.replace(':','x')+'.png'}
$('tcDl').onclick=function(){draw();$('tcCv').toBlob(function(b){demThiep();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name();document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},20000);$('tcS').textContent='Đã tạo tệp '+name()+'. Nếu mở trong Zalo hoặc Facebook mà không thấy tệp, hãy mở trang bằng Chrome hoặc Safari.'},'image/png')};
try{if(navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.png',{type:'image/png'})]}))$('tcSh').hidden=false}catch(e){}
$('tcSh').onclick=function(){draw();$('tcCv').toBlob(function(b){navigator.share({files:[new File([b],name(),{type:'image/png'})]}).then(demThiep).catch(function(){})},'image/png')};
function open(){if(d.open)return;d.showModal();if(!st.me)$('tcY').focus();draw();
  if(document.fonts&&document.fonts.load){var s='CHÚC MỪNG NĂM MỚI ĐINH MÙI 2027 ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ';Promise.all(['800 40px '+SF,'italic 600 40px '+SF,'500 40px '+SS,'600 40px '+SS,'700 40px '+SS,'800 40px '+SS].map(function(f){return document.fonts.load(f,s)})).then(draw,draw)}}
$('tcX').onclick=function(){d.close()};d.addEventListener('click',function(e){if(e.target===d)d.close()});
var b=document.createElement('button');b.type='button';b.id='tcOpen';b.className='btn btn-p';b.textContent='🐐 Tạo thiệp chúc mừng 2027';b.onclick=open;
var cta=document.querySelector('.cta'),bx=document.createElement('span'),so=document.createElement('span');bx.className='tc-bx';so.id='tcSo';so.hidden=true;bx.appendChild(b);bx.appendChild(so);document.querySelector('.hero h1').insertAdjacentElement('afterend',bx);
/* Số thiệp đã tạo: đếm khi tải hoặc chia sẻ; cùng một thiệp tải lại không đếm thêm */
var dem={};
function hien(n){if(typeof n==='number'){so.textContent='('+(+n).toLocaleString('vi-VN')+' thiệp đã tạo)';so.hidden=false}}
function goi(act){var u=window.BDHVS_DEM;if(!u||!window.fetch)return Promise.reject();return fetch(u+'?page='+encodeURIComponent('/binh-dan-hoc-vu-so/prompt-ai/')+'&action='+act,{redirect:'follow',keepalive:true}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)hien(j.cards)})}
function demThiep(){if(/^(localhost|127\.)/.test(location.hostname))return;var k=[st.r,st.t,$('tcTo').value,$('tcMsg').value,$('tcFrom').value,st.me.cc,$('tcAge').checked,st.img?st.img.src:''].join('|');if(dem[k])return;dem[k]=1;goi('card').catch(function(){delete dem[k]})}
if(document.readyState==='complete')goi('get').catch(function(){});else window.addEventListener('load',function(){goi('get').catch(function(){})});
var o=cta.querySelector('a.btn-p');if(o)o.className='btn btn-o';
if(location.hash==='#tao-thiep')open();window.addEventListener('hashchange',function(){if(location.hash==='#tao-thiep')open()});
})();
