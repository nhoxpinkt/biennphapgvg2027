// ---------- Pathway ----------
let timerInt=null,timerLeft=0;
function viewPathway(){
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('route')}</span>Lộ trình tự rèn luyện của em</h2>
 <p class="sub">Chọn thông tin của em, web gợi ý kế hoạch tập 3 buổi/tuần. Kế hoạch chỉ hiển thị trong phiên này, web không lưu dữ liệu của em.</p>
 <div class="filters">
  <label class="fl">Khối lớp<select id="pg">${[6,7,8,9].map(g=>`<option value="${g}">Lớp ${g}</option>`).join('')}</select></label>
  <label class="fl">Mục tiêu<select id="pgoal">
   <option value="sức nhanh">Chạy nhanh hơn</option><option value="sức mạnh">Khỏe mạnh hơn</option>
   <option value="sức bền">Bền bỉ hơn</option><option value="mềm dẻo">Dẻo dai hơn</option>
   <option value="khéo léo">Khéo léo, thăng bằng tốt hơn</option></select></label>
  <label class="fl">Dụng cụ có sẵn<select id="peq">
   <option value="">Không dụng cụ / thảm</option><option>Dây nhảy</option><option>Dây kháng lực</option>
   <option>Ghế/bậc chắc chắn</option><option>Bóng mềm</option></select></label>
  <label class="fl">Thời gian mỗi buổi<select id="pmin"><option>10</option><option selected>15</option><option>20</option><option>30</option></select></label>
  <label class="fl">&nbsp;<button class="btn" id="pgen">Tạo lộ trình</button></label>
 </div><div id="plan"></div>
 <div class="panel"><h3>${icon('stopwatch')} Đồng hồ tập luyện</h3><div class="timer" id="tshow">00:00</div>
 <p style="text-align:center"><button class="btn light" data-t="30">30 giây</button><button class="btn light" data-t="60">1 phút</button>
 <button class="btn light" data-t="300">5 phút</button><button class="btn" id="tstart">Bắt đầu / Tạm dừng</button>
 <button class="btn alt" id="treset">Đặt lại</button></p></div>`;
 const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const show=()=>$('#tshow').textContent=fmt(timerLeft);
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{timerLeft=+b.dataset.t;show()});
 $('#treset').onclick=()=>{clearInterval(timerInt);timerInt=null;timerLeft=0;show()};
 $('#tstart').onclick=()=>{
   if(timerInt){clearInterval(timerInt);timerInt=null;return}
   if(timerLeft<=0)timerLeft=60;
   timerInt=setInterval(()=>{timerLeft--;show();
     if(timerLeft<=0){clearInterval(timerInt);timerInt=null;
       try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator();o.frequency.value=880;o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.6)}catch(e){}
       $('#tshow').innerHTML=icon('medal')+' Hết giờ!'}},1000)};
 show();
 $('#pgen').onclick=()=>{
  const g=+$('#pg').value,goal=$('#pgoal').value,eq=$('#peq').value,mins=+$('#pmin').value;
  const inGrade=e=>{const[a,b]=e.grades.split('–').map(Number);return g>=a&&g<=b};
  const eqOk=e=>!eq?['Không dụng cụ','Thảm'].includes(e.equip):[eq,'Không dụng cụ','Thảm'].includes(e.equip);
  const warm=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&(e.quality==='mềm dẻo'||['jumping-jacks','high-knees','heel-flicks','jump-rope'].includes(e.id)))).slice(0,2);
  const main=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&e.quality===goal));
  const cool=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&e.quality==='mềm dẻo')).slice(0,2);
  const perDay=mins<=10?3:mins<=15?4:5;
  const days=['Thứ 2','Thứ 4','Thứ 6'].map((d,di)=>{
    const picks=[];for(let i=0;i<perDay;i++)picks.push(main[(di*perDay+i)%Math.max(main.length,1)]);
    return `<div class="card"><h3>${d} — khoảng ${mins} phút</h3>
    <p><b>Khởi động:</b> ${warm.map(e=>esc(e.name)).join(', ')||'chạy nhẹ tại chỗ, xoay khớp'} (2–3 phút)</p>
    <ol class="tight">${picks.filter(Boolean).map(e=>`<li><a href="#exercise/${e.id}">${esc(e.name)}</a> — ${esc(g<=7?e.dosage67:e.dosage89)}</li>`).join('')}</ol>
    <p><b>Thả lỏng:</b> ${cool.map(e=>esc(e.name)).join(', ')}; hít thở sâu.</p></div>`}).join('');
  $('#plan').innerHTML=`<div class="notice">${icon('route')} <b>Lộ trình lớp ${g}, mục tiêu “${esc(goal)}”, ${mins} phút/buổi, 3 buổi/tuần.</b>
   Nghỉ ít nhất một ngày giữa hai buổi tập chính. Tăng dần số lần sau 1–2 tuần khi đã tập đúng kĩ thuật và không đau nhức bất thường.</div>
   <div class="grid">${days}</div>`;
 };
}

