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
  ['Khách hàng','Cảm ơn Quý khách đã tin tưởng đồng hành. Chúc năm mới 2027 phát tài, phát lộc, như ý cát tường!'],
  ['Bạn bè','Năm mới 2027 chúc bạn tiền vào như nước, sức khỏe như sơn, cười nhiều hơn và gặp nhau thường xuyên hơn!'],
  ['Câu đối','Xuân sang vạn nẻo hoa đua nở\nTết đến muôn nhà phúc ngập tràn'],
  ['Thầy cô, học viên','Chúc năm mới 2027 mạnh khỏe, hạnh phúc, luôn giữ ngọn lửa học hỏi và làm chủ công nghệ!']
];
var st={s:'batquai',r:'9:16',t:'thuy',me:null,img:null,logo:false},SF='"Playfair Display",Georgia,serif',SS='"Be Vietnam Pro",system-ui,sans-serif',SC='"Dancing Script","Playfair Display",cursive';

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
/* Ảnh/logo trong hình tròn bán kính q; không có ảnh thì vẽ dê cỡ g */
function mat(c,q,T,g){
  if(!st.img){if(g)goat(c,0,-g*.035,g,T);return}
  var im=st.img;c.save();c.beginPath();c.arc(0,0,q,0,7);c.clip();
  if(st.logo){c.fillStyle='#fff';c.fillRect(-q,-q,2*q,2*q);var k=q*1.85/Math.hypot(im.width,im.height);c.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k)}
  else{var s=2*q/Math.min(im.width,im.height);c.drawImage(im,-im.width*s/2,-q-(im.height*s-2*q)*.28,im.width*s,im.height*s)}
  c.restore()}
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
  mat(c,R*.67,T,R*.58);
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
function rnd(a){return function(){a=(a*16807)%2147483647;return a/2147483647}}
function disc(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function glow(c,x,y,r,col,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+a);g.addColorStop(1,col+'00');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function khung(c,W,H,M,T){var p=M*.026;c.strokeStyle=gold(c,T,0,H);c.lineWidth=M*.004;c.strokeRect(p,p,W-2*p,H-2*p)}
/* cành hoa mai, đào */
function hoa(c,x,y,r,a,col){c.save();c.translate(x,y);c.rotate(a);for(var i=0;i<5;i++){c.rotate(Math.PI*.4);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-r*.75,-r*.45,-r*.5,-r*1.12,0,-r);c.bezierCurveTo(r*.5,-r*1.12,r*.75,-r*.45,0,0);c.fill();c.strokeStyle='rgba(90,30,10,.22)';c.lineWidth=r*.05;c.stroke()}
  c.strokeStyle='#B5341F';c.lineWidth=r*.055;for(i=0;i<10;i++){var t=i*.628;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t)*r*.42,Math.sin(t)*r*.42);c.stroke();disc(c,Math.cos(t)*r*.44,Math.sin(t)*r*.44,r*.055,'#8E2414')}disc(c,0,0,r*.13,'#E8A21C');c.restore()}
function canh(c,x,y,a,len,M,T,seed,col,wood){var R=rnd(seed),F=[];
  (function go(x,y,a,len,w,d){var n=5,i;c.strokeStyle=wood;c.lineCap='round';for(i=0;i<n;i++){var a2=a+(R()-.5)*.5,x2=x+Math.cos(a2)*len/n,y2=y+Math.sin(a2)*len/n;c.lineWidth=w*(1-i/n*.55);c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();x=x2;y=y2;if(d&&i>0)go(x,y,a+(i%2?1:-1)*(.55+R()*.35),len*(.36+R()*.14),w*.5,d-1);if((!d||i>1)&&R()<.62)F.push([x+(R()-.5)*M*.02,y+(R()-.5)*M*.02,M*(.015+R()*.013),R()*6])}F.push([x,y,M*.02,R()*6])})(x,y,a,len,M*.012,2);
  F.forEach(function(f){hoa(c,f[0],f[1],f[2],f[3],col)})}
function longden(c,x,y,r,T,day){c.strokeStyle=T.gold[1];c.lineWidth=r*.05;c.beginPath();c.moveTo(x,y-day);c.lineTo(x,y-r);c.stroke();glow(c,x,y,r*2.2,'#FFB347','55');
  var g=c.createRadialGradient(x,y,0,x,y,r*1.15);g.addColorStop(0,'#FF7A4A');g.addColorStop(1,'#BF1420');c.fillStyle=g;c.beginPath();c.ellipse(x,y,r*1.12,r*.9,0,0,7);c.fill();c.lineWidth=r*.045;[.38,.78].forEach(function(k){c.beginPath();c.ellipse(x,y,r*1.12*k,r*.9,0,0,7);c.stroke()});
  c.fillStyle=T.gold[1];c.fillRect(x-r*.42,y-r*1.02,r*.84,r*.18);c.fillRect(x-r*.42,y+r*.84,r*.84,r*.18);for(var i=-2;i<3;i++){c.beginPath();c.moveTo(x+i*r*.13,y+r*1.02);c.lineTo(x+i*r*.13,y+r*(1.6-Math.abs(i)*.08));c.stroke()}}
function cau(c,W,y,h,T){var n=6,a=W*1.06/n,x0=-W*.03,g=T.gold[1],i,k;c.strokeStyle=g;c.lineCap='round';
  for(i=0;i<n;i++){var x=x0+i*a,l=Math.max(3,h*.05);c.lineWidth=l;c.beginPath();for(k=0;k<=20;k++){var t=k/20,yy=y-4*h*t*(1-t);k?c.lineTo(x+a*t,yy):c.moveTo(x,yy)}c.stroke();c.lineWidth=l*.4;for(k=1;k<8;k++){t=k/8;yy=y-4*h*t*(1-t);c.beginPath();c.moveTo(x+a*t,yy);c.lineTo(x+a*t,y);var t2=(k+1)/8;if(k<7){c.moveTo(x+a*t,y);c.lineTo(x+a*t2,y-4*h*t2*(1-t2))}c.stroke()}
    if(i){c.fillStyle=T.sub;c.globalAlpha=.75;c.fillRect(x-h*.07,y,h*.14,h*.42);c.globalAlpha=1}}
  c.lineWidth=h*.09;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
var SAO=[[0,-50],[14,-62],[34,-80],[62,-82],[84,-62],[84,-34],[66,-16],[46,-22],[42,-40],[56,-50]],MAT=[[0,-50],[24,-36],[28,-8],[76,18],[28,6],[18,44],[0,62],[0,92]];
function chomsao(c,R,T){c.save();c.scale(R/100,R/100);c.translate(0,-2);[-1,1].forEach(function(m){[SAO,MAT].forEach(function(P){c.strokeStyle=T.gold[1];c.globalAlpha=.6;c.lineWidth=1.3;c.beginPath();P.forEach(function(q,i){i?c.lineTo(q[0]*m,q[1]):c.moveTo(q[0]*m,q[1])});c.stroke();c.globalAlpha=1;P.forEach(function(q,i){glow(c,q[0]*m,q[1],i%3?7:12,T.gold[1],'99');disc(c,q[0]*m,q[1],i%3?1.9:3,T.gold[0])})})});[-13,13].forEach(function(x){disc(c,x,-10,2.6,T.gold[0])});c.restore()}
/* Mỗi kiểu: n tên, f phông tiêu đề, sub dòng phụ, wh phần chân trang, ve(nền), hinh(linh vật tại 0,0) */
var STYLE={
batquai:{n:'Bát quái',f:SF,wh:[.15,.1],
  ve:function(c,W,H,M,T,land,L){
    burst(c,W*(land?.955:.1),H*(land?.09:.07),M*(land?.1:.12),T,.45);burst(c,W*(land?.465:.92),H*(land?.09:.1),M*(land?.065:.09),T,.4);if(land)burst(c,W*.05,H*.12,M*.06,T,.35);
    waves(c,W,H,L.wh,T);khung(c,W,H,M,T);
    var p=M*.026,q=M*.055;c.lineCap='butt';c.lineWidth=M*.007;[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(function(z){c.save();c.translate(z[0],z[1]);c.scale(z[2],z[3]);c.beginPath();c.moveTo(p*1.6,p*1.6+q*1.6);c.lineTo(p*1.6,p*1.6);c.lineTo(p*1.6+q*1.6,p*1.6);c.moveTo(p*1.6+q*.45,p*1.6+q*1.1);c.lineTo(p*1.6+q*.45,p*1.6+q*.45);c.lineTo(p*1.6+q*1.1,p*1.6+q*.45);c.stroke();c.restore()});
    if(land)cloud(c,W*.06+60,H*.78,M/760,T,1,.5);else{cloud(c,W*.05+50,L.my+L.R*.86,M/1180,T,1,.55);cloud(c,W*.95-50,L.my+L.R*.86,M/1180,T,-1,.55)}},
  hinh:function(c,R,T){medal(c,0,0,R,T)}},
hoaxuan:{n:'Hoa xuân',f:SC,t:'Chúc mừng năm mới',ts:1.42,wh:[.13,.125],
  ve:function(c,W,H,M,T,land,L){var col=st.t==='hoa'||st.t==='moc'||st.t==='tho'?'#FFD23F':'#FF9FB8',wood=st.t==='kim'?'#6B4327':'#3A1D10';
    glow(c,L.mx,L.my,L.R*1.9,T.gold[0],'4d');khung(c,W,H,M,T);
    if(land)canh(c,W+M*.01,H*.015,Math.PI*.97,M*.13,M,T,77,col,wood);else canh(c,W+M*.01,H*.045,Math.PI*.93,M*.3,M,T,77,col,wood);canh(c,-M*.01,H*.965,-.04,M*(land?.36:.27),M,T,1234,col,wood);canh(c,W+M*.01,H*.965,Math.PI+.04,M*(land?.2:.27),M,T,4242,col,wood);
    var R=rnd(9);for(var i=0;i<26;i++){var px=R()*W,py=R()*H;if(land?px>W*.44&&px<W*.95&&py<H*.9:py>L.my+L.R*1.05&&px>W*.09&&px<W*.91)continue;c.save();c.translate(px,py);c.rotate(R()*6);c.globalAlpha=.55;c.fillStyle=col;c.beginPath();c.ellipse(0,0,M*.009,M*.0055,0,0,7);c.fill();c.restore()}
    longden(c,W*(land?.055:.105),H*(land?.17:.1),M*.048,T,H);longden(c,W*(land?.11:.2),H*(land?.09:.055),M*.034,T,H)},
  hinh:function(c,R,T){disc(c,0,0,R*.93,T.in);c.strokeStyle=gold(c,T,-R,R);c.lineWidth=R*.05;c.beginPath();c.arc(0,0,R*.93,0,7);c.stroke();c.lineWidth=R*.014;c.beginPath();c.arc(0,0,R*.85,0,7);c.stroke();mat(c,R*.81,T,R*.7)}},
songhuong:{n:'Sông Hương pháo hoa',f:SF,wh:[.2,.17],
  ve:function(c,W,H,M,T,land,L){var y=H-L.wh*.56,h=L.wh*.36,i,R=rnd(31),C=[T.gold[1],T.gold[0],'#FF8A65','#8FB8FF'];
    [[.08,.13,.13],[.9,.1,.14],[.5,.06,.08],[.06,.42,.07],[.95,.36,.07]].forEach(function(b,i){if(land&&i>2)return;var X=land?[.05,.95,.47][i]:b[0],Y=b[1],r=M*b[2]*(land?.8:1),A=Object.assign({},T,{gold:[0,C[i%4]]});glow(c,W*X,H*Y,r*1.3,C[i%4],'33');burst(c,W*X,H*Y,r,A,.8)});
    var g=c.createLinearGradient(0,y+h*.3,0,H);g.addColorStop(0,T.wave[1]);g.addColorStop(1,T.wave[0]);c.fillStyle=g;c.fillRect(0,y+h*.36,W,H);
    c.save();c.globalAlpha=.24;c.translate(0,2*y+h*.8);c.scale(1,-1);cau(c,W,y,h,T);c.restore();cau(c,W,y,h,T);
    c.strokeStyle=T.gold[1];for(i=0;i<60;i++){var yy=y+h*.5+R()*(H-y),x=R()*W,l=M*(.02+R()*.05);c.globalAlpha=.15+R()*.3;c.lineWidth=M*.0025;c.beginPath();c.moveTo(x,yy);c.lineTo(x+l,yy);c.stroke()}c.globalAlpha=1;
    for(i=0;i<9;i++){var lx=W*(.05+i*.113),ly=y+h*(.95+R()*.95),s=M*.011;glow(c,lx,ly,s*4,'#FFB347','88');c.fillStyle='#FF9BB0';c.beginPath();c.moveTo(lx-s*1.5,ly);c.quadraticCurveTo(lx,ly+s*1.7,lx+s*1.5,ly);c.fill();disc(c,lx,ly-s*.3,s*.5,'#FFE9A8')}khung(c,W,H,M,T)},
  hinh:function(c,R,T){burst(c,0,0,R*1.08,T,.95);disc(c,0,0,R*.7,T.in);c.strokeStyle=gold(c,T,-R,R);c.lineWidth=R*.03;c.beginPath();c.arc(0,0,R*.7,0,7);c.stroke();mat(c,R*.67,T,R*.55)}},
nganha:{n:'Dải ngân hà',f:SF,sub:'XUÂN ĐINH MÙI · THIÊN HÀ THỦY',wh:[.07,.06],
  ve:function(c,W,H,M,T,land,L){var R=rnd(2027),i,D=Math.hypot(W,H);c.save();c.translate(W/2,H/2);c.rotate(land?-.42:-1.02);for(i=0;i<46;i++){var x=(R()-.5)*D,y=(R()+R()+R()-1.5)*M*.3;glow(c,x,y,M*(.08+R()*.16),i%3?T.wave[2]:T.gold[1],i%3?'55':'1f')}
    for(i=0;i<620;i++){c.globalAlpha=.25+R()*.6;disc(c,(R()-.5)*D,(R()+R()+R()-1.5)*M*.34,M*(.0006+R()*.0016),T.gold[0])}c.restore();
    for(i=0;i<220;i++){c.globalAlpha=.2+R()*.7;disc(c,R()*W,R()*H,M*(.0008+R()*.002),i%4?T.tx:T.gold[1])}c.globalAlpha=1;
    c.strokeStyle=T.gold[0];for(i=0;i<9;i++){var a=R()*W*(land?.42:1),b=R()*H*(land?1:.4),s=M*(.01+R()*.012);c.lineWidth=M*.0016;c.beginPath();c.moveTo(a-s,b);c.lineTo(a+s,b);c.moveTo(a,b-s);c.lineTo(a,b+s);c.stroke();glow(c,a,b,s,T.gold[0],'88')}khung(c,W,H,M,T)},
  hinh:function(c,R,T){glow(c,0,0,R*1.5,T.wave[2],'aa');c.strokeStyle=T.gold[1];[1.02,1.1].forEach(function(k,i){c.globalAlpha=i?.35:.7;c.lineWidth=R*.01;c.setLineDash(i?[R*.02,R*.06]:[]);c.beginPath();c.arc(0,0,R*k,0,7);c.stroke()});c.setLineDash([]);c.globalAlpha=1;for(var i=0;i<12;i++){var a=i*Math.PI/6;disc(c,Math.cos(a)*R*1.02,Math.sin(a)*R*1.02,R*(i%3?.014:.028),T.gold[0])}if(st.img)mat(c,R*.92,T);else chomsao(c,R*.86,T)}},
congnghe:{n:'Công nghệ số',f:SS,sub:'XUÂN ĐINH MÙI · KỶ NGUYÊN SỐ',wh:[.07,.06],
  ve:function(c,W,H,M,T,land,L){var g=M*.045,R=rnd(88),i,k;c.strokeStyle=T.gold[1];c.globalAlpha=.07;c.lineWidth=1.5;for(i=0;i<W;i+=g){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.stroke()}for(i=0;i<H;i+=g){c.beginPath();c.moveTo(0,i);c.lineTo(W,i);c.stroke()}
    c.lineWidth=M*.003;c.lineJoin='round';for(k=0;k<4;k++)for(i=0;i<9;i++){var sx=k%2?-1:1,sy=k>1?-1:1,x=k%2?W:0,y=(k>1?H:0)+sy*M*(.03+i*.026),z=land?(k%2?.55:1):(k>1?.42:1),a=M*(.03+R()*.09)*z,b=M*(.02+R()*.05)*z;if(!land&&k<2&&i>6)continue;c.globalAlpha=.3+R()*.35;c.beginPath();c.moveTo(x,y);c.lineTo(x+sx*a,y);c.lineTo(x+sx*(a+b*.5),y+sy*b*.5);c.lineTo(x+sx*(a+b),y+sy*b*.5);c.stroke();disc(c,x+sx*(a+b),y+sy*b*.5,M*.0055,T.gold[1])}c.globalAlpha=1},
  hinh:function(c,R,T){glow(c,0,0,R*1.6,T.gold[1],'44');function hex(r){c.beginPath();for(var i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()}c.strokeStyle=gold(c,T,-R,R);c.fillStyle=T.in;hex(R*1.04);c.fill();c.lineWidth=R*.03;c.stroke();c.lineWidth=R*.01;hex(R*.94);c.stroke();
    for(var i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2;disc(c,Math.cos(a)*R*1.04,Math.sin(a)*R*1.04,R*.045,T.gold[0])}c.setLineDash([R*.05,R*.035]);c.lineWidth=R*.022;c.beginPath();c.arc(0,0,R*.76,0,7);c.stroke();c.setLineDash([]);mat(c,R*.71,T,R*.6)}},
toigian:{n:'Tối giản',f:SS,wh:[.09,.07],trai:true,
  ve:function(c,W,H,M,T,land,L){c.fillStyle=T.bg[1];c.fillRect(0,0,W,H);c.save();c.globalAlpha=.16;c.strokeStyle=T.gold[1];c.lineWidth=M*.05;for(var k=0;k<4;k++){c.beginPath();c.arc(W*(land?.12:.95),H*(land?.95:.02),M*(.26+k*.13),0,7);c.stroke()}c.restore();c.fillStyle=gold(c,T,0,H);c.fillRect(0,0,M*.018,H)},
  hinh:function(c,R,T){if(st.img){mat(c,R*.86,T);c.strokeStyle=T.gold[1];c.lineWidth=R*.03;c.beginPath();c.arc(0,0,R*.93,0,7);c.stroke()}else goat(c,0,0,R*.92,Object.assign({},T,{in:T.bg[1]}))}}
};
function render(cv){
  var W=RATIO[st.r][0],H=RATIO[st.r][1],T=THEME[st.t],S=STYLE[st.s],c=cv.getContext('2d'),land=W>H,M=Math.min(W,H);cv.width=W;cv.height=H;
  var L={wh:H*S.wh[land?0:1],R:land?H*.315:(st.r==='4:5'?W*.205:W*.29)};L.mx=land?W*.27:(S.trai?W*.09+L.R*.92:W/2);L.my=land?H*(S.wh[0]>.17?.4:.455):(st.r==='4:5'?H*.235:H*.245);
  if(st.r==='4:5'&&S.wh[1]>.15){L.R*=.88;L.my=H*.2}if(land&&S.wh[0]>.17)L.R*=.88;
  var g=c.createRadialGradient(L.mx,L.my,0,L.mx,L.my,Math.max(W,H)*.85);T.bg.forEach(function(x,i){g.addColorStop(i/2,x)});c.fillStyle=g;c.fillRect(0,0,W,H);
  S.ve(c,W,H,M,T,land,L);c.globalAlpha=1;c.save();c.translate(L.mx,L.my);S.hinh(c,L.R,T);c.restore();
  var w=land?W*.47:W*.8,x=land?W*.695:W/2,top=land?H*.09:L.my+L.R*1.12+M*.012,bot=H-L.wh-M*.03;
  if(S.trai)x=land?W*.47:W*.1;
  var to=$('tcTo').value.trim(),msg=$('tcMsg').value.trim(),fr=$('tcFrom').value.trim(),k=1,B,h;
  for(;k>.4;k-=.03){
    var u=M/1080*k*(st.r==='9:16'?1.12:1);B=[];
    var add=function(t,f,sz,lh,col,gap,ls){c.font=f.replace('$',Math.round(sz*u));c.letterSpacing=(ls||0)*u+'px';(ls?[t]:can(c,t,w)).forEach(function(l,i){B.push({t:l,f:c.font,h:sz*lh*u,col:col,gap:i?0:gap*u,ls:(ls||0)*u,w:c.measureText(l).width})})};
    add(S.t||'CHÚC MỪNG NĂM MỚI',(S.f===SC?'700':'800')+' $px '+S.f,(land?66:70)*(S.ts||(S.f===SS?.9:1)),1.25,'g',0,S.f===SC?.01:3);
    add('2027','800 $px '+SS,(land?200:210)*(S.trai?1.12:1),1.02,'g',0,S.trai?.01:4);
    add(S.sub||'XUÂN ĐINH MÙI · TAM DƯƠNG KHAI THÁI','600 $px '+SS,28,1.5,'sub',4,3);
    if(to)add('Kính gửi: '+to,'700 $px '+SS,42,1.35,'tx',26);
    if(msg)add(msg,'500 $px '+SS,38,1.5,'tx',to?10:26);
    if(fr){var ff=S.f===SC?'700 $px '+SC:S.f===SS?'700 $px '+SS:'italic 600 $px '+SF,fz=S.f===SC?48:S.f===SS?36:42;c.letterSpacing='0px';c.font=ff.replace('$',Math.round(fz*u));add(fr,ff,fz*Math.max(.72,Math.min(1,w*.98/c.measureText(fr).width)),1.4,'g',24)}
    if(st.me&&$('tcAge').checked)add('Tuổi '+st.me.cc+' · Mệnh '+st.me.nap,'600 $px '+SS,30,1.5,'sub',fr?2:18);
    h=B.reduce(function(s,b){return s+b.h+b.gap},0);
    if(h<=bot-top&&B.every(function(b){return b.w<=w*1.04}))break;
  }
  var y=top+Math.max(0,(bot-top-h)/2);c.textAlign=S.trai?'left':'center';c.textBaseline='middle';
  B.forEach(function(b){y+=b.gap;c.font=b.f;c.letterSpacing=b.ls+'px';c.fillStyle=b.col==='g'?gold(c,T,y,y+b.h):T[b.col];c.fillText(b.t,x+(S.trai?0:b.ls/2),y+b.h/2);y+=b.h});c.letterSpacing='0px';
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
'#tcDlg .opt{font-family:inherit;text-align:left}#tcDlg .opt small{font-size:12px}#tcDlg .sm{min-height:44px;padding:6px 12px;font-size:14px;font-weight:600}#tcDlg .sth{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}#tcDlg .sth .lb{margin:0}#tcDlg .tcS{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#tcDlg .tcS button{padding:6px;border:2px solid var(--line2);border-radius:12px;background:var(--card);color:var(--text);font:600 13px/1.3 inherit;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;gap:6px;align-items:center}#tcDlg .tcS button[aria-pressed=true]{border-color:var(--gold);color:var(--gold2)}#tcDlg .tcS canvas{width:100%;height:auto;border-radius:7px;display:block}#tcDlg .act{display:flex;flex-wrap:wrap;gap:10px}#tcG{display:flex;flex-direction:column;gap:16px;align-items:flex-start;max-width:520px;margin:0 auto;padding:32px 20px}#tcG #tcY{width:220px;font-size:24px;font-weight:700;letter-spacing:.08em}#tcE{margin:0;color:#FF9C92;font-weight:600}#tcDlg .ck{display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer}#tcDlg .ck input{flex:none;width:20px;height:20px;margin:2px 0 0;accent-color:var(--gold)}#tcDlg .me27{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:var(--card);border:1px solid var(--gold);border-radius:12px;padding:12px 14px}#tcDlg [hidden]{display:none!important}'+
'@media (max-width:760px){#tcDlg .g{grid-template-columns:minmax(0,1fr);padding:16px}#tcDlg .pv{position:static;order:-1}#tcCv{max-height:46dvh}}';
css.textContent+='.tc-bx{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 10px}#tcSo{color:var(--gold2);font-weight:600;font-size:15px}#tcSo[hidden]{display:none}';document.head.appendChild(css);
var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap';document.head.appendChild(fl);
var d=document.createElement('dialog');d.id='tcDlg';d.setAttribute('aria-labelledby','tcT');
d.innerHTML='<div class="h"><h2 id="tcT">Tạo thiệp chúc mừng <span>2027</span></h2><button type="button" id="tcX" aria-label="Đóng">×</button></div>'+
'<form id="tcG"><p class="intro" style="margin:0">Nhập năm sinh để chọn màu thiệp theo tuổi và mệnh của bạn.</p><div><label class="lb" for="tcY">Năm sinh dương lịch</label><input type="text" id="tcY" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Ví dụ: 1985" aria-describedby="tcE"></div>'+
'<label class="ck"><input type="checkbox" id="tcB"> Tôi sinh vào tháng 1 hoặc tháng 2, trước Tết Nguyên đán năm đó</label><p id="tcE" role="alert" hidden></p><button type="submit" class="btn btn-p">Tiếp tục tạo thiệp</button><p class="hint">Năm sinh chỉ dùng trên máy của bạn, không lưu và không gửi đi. Tuổi, mệnh và màu sắc theo quan niệm dân gian, mang tính tham khảo.</p></form>'+
'<div class="g" id="tcMain" hidden><div class="f">'+
'<div class="me27"><span id="tcI"></span><button type="button" class="opt sm" id="tcCh">Đổi năm sinh</button></div>'+
'<div><div class="sth"><span class="lb">Kiểu thiệp</span><button type="button" class="opt sm" id="tcRd">🎲 Gợi ý mẫu khác</button></div><div class="tcS" id="tcSt" role="group" aria-label="Kiểu thiệp"></div></div>'+
'<div><span class="lb">Tỷ lệ thiệp</span><div class="opts" id="tcR" role="group" aria-label="Tỷ lệ thiệp"></div></div>'+
'<div><span class="lb">Màu thiệp</span><div class="opts" id="tcTh" role="group" aria-label="Màu phong thủy"></div></div>'+
'<div><label class="lb" for="tcTo">Người nhận (không bắt buộc)</label><input type="text" id="tcTo" maxlength="60" placeholder="Ví dụ: Quý thầy cô và gia đình"></div>'+
'<div><label class="lb" for="tcMsg">Lời chúc</label><div class="opts" id="tcL" role="group" aria-label="Lời chúc gợi ý" style="margin-bottom:8px"></div><textarea id="tcMsg" maxlength="260"></textarea></div>'+
'<div><label class="lb" for="tcFrom">Người gửi (không bắt buộc)</label><input type="text" id="tcFrom" maxlength="70" placeholder="Tên của bạn hoặc đơn vị"></div>'+
'<label class="ck"><input type="checkbox" id="tcAge" checked> Ghi tuổi và mệnh lên thiệp</label>'+
'<div><span class="lb">Ảnh chân dung hoặc logo (không bắt buộc)</span><div class="opts"><button type="button" class="opt sm" id="tcP">Thêm ảnh chân dung</button><button type="button" class="opt sm" id="tcLg">Thêm logo</button><button type="button" class="opt sm" id="tcD" hidden>Bỏ ảnh, dùng hình dê</button></div><input type="file" id="tcF" accept="image/*" hidden><p class="hint" style="margin-top:6px">Ảnh chỉ được xử lý trên máy của bạn, không tải lên máy chủ.</p></div>'+
'<div class="act"><button type="button" class="btn btn-p" id="tcDl">Tải thiệp (PNG)</button><button type="button" class="btn btn-o" id="tcSh" hidden>Chia sẻ</button></div><p class="hint" id="tcS" role="status">Nếu mở trong Zalo hoặc Facebook mà không tải được, hãy mở trang bằng Chrome hoặc Safari.</p>'+
'</div><div class="pv"><canvas id="tcCv" role="img" aria-label="Xem trước thiệp chúc mừng năm mới 2027"></canvas></div></div>';
document.body.appendChild(d);
function draw(){if(st.me)render($('tcCv'))}
/* Ảnh thu nhỏ của từng kiểu, theo màu đang chọn */
function nho(){if(!st.me)return;var big=document.createElement('canvas'),k=st.s,o=st.r;st.r='4:5';Object.keys(STYLE).forEach(function(id){st.s=id;render(big);var cv=$('tcTn-'+id);cv.getContext('2d').drawImage(big,0,0,cv.width,cv.height)});st.s=k;st.r=o}
function chonKieu(id){st.s=id;[].forEach.call($('tcSt').children,function(e){e.setAttribute('aria-pressed',String(e.dataset.k===id))})}
function btns(id,list,cur,fn){var w=$(id);w.innerHTML='';list.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='opt'+(x[2]?'':' sm');b.textContent=x[1];if(x[2]){var s=document.createElement('small');s.textContent=x[2];b.appendChild(s)}if(cur)b.setAttribute('aria-pressed',String(cur()===x[0]));b.onclick=function(){fn(x[0]);if(cur)[].forEach.call(w.children,function(e){e.setAttribute('aria-pressed',String(e===b))});draw()};w.appendChild(b)})}
btns('tcR',Object.keys(RATIO).map(function(k){return[k,k,RATIO[k][2]]}),function(){return st.r},function(v){st.r=v});
Object.keys(STYLE).forEach(function(id){var b=document.createElement('button');b.type='button';b.dataset.k=id;b.setAttribute('aria-pressed',String(id===st.s));b.innerHTML='<canvas id="tcTn-'+id+'" width="192" height="240" aria-hidden="true"></canvas><span>'+STYLE[id].n+'</span>';b.onclick=function(){chonKieu(id);draw()};$('tcSt').appendChild(b)});
$('tcRd').onclick=function(){var S=Object.keys(STYLE).filter(function(k){return k!==st.s}),L=LOI.map(function(l){return l[1]}),m=$('tcMsg').value;chonKieu(S[Math.random()*S.length|0]);var B=$('tcTh').children;B[Math.random()*3|0].click();if(L.indexOf(m)>=0||!m){$('tcMsg').value=L[Math.random()*L.length|0];draw()}};
function mau(){var k=st.me.k,q=SINH[k],l=[[k,THEME[k].n,'Bản mệnh '+THEME[k].h],[q,THEME[q].n,THEME[q].h+' sinh '+THEME[k].h]];if(k!=='hoa'&&q!=='hoa')l.push(['hoa',THEME.hoa.n,'Màu Tết truyền thống']);Object.keys(THEME).forEach(function(x){if(!l.some(function(y){return y[0]===x}))l.push([x,THEME[x].n,'Màu khác'])});st.t=k;btns('tcTh',l,function(){return st.t},function(v){st.t=v;nho()});nho()}
$('tcG').onsubmit=function(e){e.preventDefault();var v=$('tcY').value.trim(),y=+v,er=$('tcE');
  if(!/^\d{4}$/.test(v)||y<1920||y>2026){er.textContent='Hãy nhập năm sinh gồm 4 chữ số, từ 1920 đến 2026.';er.hidden=false;$('tcY').focus();return}
  er.hidden=true;st.me=tuoi($('tcB').checked?y-1:y);$('tcI').innerHTML='Tuổi <b>'+st.me.cc+'</b> · Mệnh <b>'+st.me.nap+'</b>';mau();$('tcG').hidden=true;$('tcMain').hidden=false;d.scrollTop=0;draw()};
$('tcCh').onclick=function(){$('tcMain').hidden=true;$('tcG').hidden=false;$('tcY').focus()};
$('tcAge').onchange=draw;
btns('tcL',LOI.map(function(l){return[l[1],l[0]]}),null,function(v){$('tcMsg').value=v});
$('tcMsg').value=LOI[0][1];
['tcTo','tcMsg','tcFrom'].forEach(function(i){$(i).addEventListener('input',draw)});
$('tcP').onclick=function(){st.want=false;$('tcF').click()};$('tcLg').onclick=function(){st.want=true;$('tcF').click()};
$('tcD').onclick=function(){st.img=null;this.hidden=true;draw();nho()};
$('tcF').onchange=function(){var f=this.files[0];this.value='';if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){st.img=im;st.logo=st.want;$('tcD').hidden=false;draw();nho();URL.revokeObjectURL(u)};im.onerror=function(){$('tcS').textContent='Không đọc được ảnh này. Hãy chọn ảnh JPG hoặc PNG.';URL.revokeObjectURL(u)};im.src=u};
function name(){return'thiep-chuc-mung-2027-'+st.r.replace(':','x')+'.png'}
$('tcDl').onclick=function(){draw();$('tcCv').toBlob(function(b){demThiep();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name();document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},20000);$('tcS').textContent='Đã tạo tệp '+name()+'. Nếu mở trong Zalo hoặc Facebook mà không thấy tệp, hãy mở trang bằng Chrome hoặc Safari.'},'image/png')};
try{if(navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.png',{type:'image/png'})]}))$('tcSh').hidden=false}catch(e){}
$('tcSh').onclick=function(){draw();$('tcCv').toBlob(function(b){navigator.share({files:[new File([b],name(),{type:'image/png'})]}).then(demThiep).catch(function(){})},'image/png')};
function open(){if(d.open)return;d.showModal();if(!st.me)$('tcY').focus();draw();
  if(document.fonts&&document.fonts.load){var s='CHÚC MỪNG NĂM MỚI ĐINH MÙI 2027 ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ';Promise.all(['800 40px '+SF,'italic 600 40px '+SF,'500 40px '+SS,'600 40px '+SS,'700 40px '+SS,'800 40px '+SS,'700 40px '+SC].map(function(f){return document.fonts.load(f,s+' Chúc mừng năm mới')})).then(function(){draw();nho()},draw)}}
$('tcX').onclick=function(){d.close()};d.addEventListener('click',function(e){if(e.target===d)d.close()});
var b=document.createElement('button');b.type='button';b.id='tcOpen';b.className='btn btn-p';b.textContent='🐐 Tạo thiệp chúc mừng 2027';b.onclick=open;
var cta=document.querySelector('.cta'),bx=document.createElement('span'),so=document.createElement('span');bx.className='tc-bx';so.id='tcSo';so.hidden=true;bx.appendChild(b);bx.appendChild(so);document.querySelector('.hero h1').insertAdjacentElement('afterend',bx);
/* Số thiệp đã tạo: đếm khi tải hoặc chia sẻ; cùng một thiệp tải lại không đếm thêm */
var dem={};
function hien(n){if(typeof n==='number'){so.textContent='('+(+n).toLocaleString('vi-VN')+' thiệp đã tạo)';so.hidden=false}}
function goi(act){var u=window.BDHVS_DEM;if(!u||!window.fetch)return Promise.reject();return fetch(u+'?page='+encodeURIComponent('/binh-dan-hoc-vu-so/prompt-ai/')+'&action='+act,{redirect:'follow',keepalive:true}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)hien(j.cards)})}
function demThiep(){if(/^(localhost|127\.)/.test(location.hostname))return;var k=[st.s,st.r,st.t,$('tcTo').value,$('tcMsg').value,$('tcFrom').value,st.me.cc,$('tcAge').checked,st.img?st.img.src:''].join('|');if(dem[k])return;dem[k]=1;goi('card').catch(function(){delete dem[k]})}
if(document.readyState==='complete')goi('get').catch(function(){});else window.addEventListener('load',function(){goi('get').catch(function(){})});
var o=cta.querySelector('a.btn-p');if(o)o.className='btn btn-o';
if(location.hash==='#tao-thiep')open();window.addEventListener('hashchange',function(){if(location.hash==='#tao-thiep')open()});
})();
