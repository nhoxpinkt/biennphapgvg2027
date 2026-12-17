// Lộ trình tự rèn luyện + đồng hồ tập luyện
// Lộ trình tự rèn luyện: chọn bằng thẻ bấm, kế hoạch 3 buổi/tuần + đồng hồ
let timerInt=null,timerLeft=0,timerTotal=0;
let pathSel={grade:6,goal:'sức nhanh',equip:'',mins:15};
function viewPathway(){
 const goals=[['sức nhanh','run','Chạy nhanh hơn'],['sức mạnh','muscle','Khỏe mạnh hơn'],
  ['sức bền','heart','Bền bỉ hơn'],['mềm dẻo','leaf','Dẻo dai hơn'],['khéo léo','target','Khéo léo, thăng bằng']];
 const equips=[['','Không dụng cụ / thảm'],['Dây nhảy','Dây nhảy'],['Dây kháng lực','Dây kháng lực'],
  ['Ghế/bậc chắc chắn','Ghế / bậc'],['Bóng mềm','Bóng mềm']];
 const pill=(group,val,label)=>`<button class="pick ${String(pathSel[group])===String(val)?'sel':''}" data-g="${group}" data-v="${val}">${label}</button>`;
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('route')}</span>Lộ trình tự rèn luyện của em</h2>
 <div class="pathhero"><img class="artimg heroscene" src="assets/pathway-hero.webp" alt="Học sinh chạy theo lộ trình tập luyện" width="1600" height="700">
  <div class="herocap">${icon('route')} Chọn mục tiêu của em, web gợi ý kế hoạch tập 3 buổi/tuần. Kế hoạch chỉ hiện trong phiên này, web không lưu dữ liệu của em.</div></div>
 <div class="panel pathform">
  <div class="pickrow"><span class="picklabel">${icon('book')} Khối lớp</span><div>${[6,7,8,9].map(g=>pill('grade',g,'Lớp '+g)).join('')}</div></div>
  <div class="pickrow"><span class="picklabel">${icon('target')} Mục tiêu</span><div class="goalgrid">
   ${goals.map(x=>`<button class="goalcard focuscard ${pathSel.goal===x[0]?'sel':''}" data-g="goal" data-v="${x[0]}"><img src="assets/focus-${{ 'sức nhanh':'speed','sức mạnh':'strength','sức bền':'endurance','mềm dẻo':'flexibility','khéo léo':'agility'}[x[0]]}.webp" alt="${x[2]}" loading="lazy" width="800" height="500"><b>${icon(x[1])} ${x[2]}</b></button>`).join('')}</div></div>
  <div class="pickrow"><span class="picklabel">${icon('dumbbell')} Dụng cụ có sẵn</span><div>${equips.map(x=>pill('equip',x[0],x[1])).join('')}</div></div>
  <div class="pickrow"><span class="picklabel">${icon('stopwatch')} Thời gian mỗi buổi</span><div>${[10,15,20,30].map(m=>pill('mins',m,m+' phút')).join('')}</div></div>
  <p style="text-align:center;margin:18px 0 4px"><button class="btn big" id="pgen">${icon('bolt')} Tạo lộ trình của em</button></p>
 </div><div id="plan"></div>
 <div class="panel timerpanel"><div class="timerring"><svg viewBox="0 0 200 200"><circle class="ringbg" cx="100" cy="100" r="88"/><circle class="ringfg" id="tring" cx="100" cy="100" r="88"/></svg><div class="timer" id="tshow">00:00</div></div>
  <div><h3>${icon('stopwatch')} Đồng hồ tập luyện</h3><p class="sub">Chọn mốc thời gian rồi bấm bắt đầu. Hết giờ đồng hồ sẽ kêu chuông.</p>
  <p style="text-align:center"><button class="btn light" data-t="30">30 giây</button><button class="btn light" data-t="60">1 phút</button>
  <button class="btn light" data-t="300">5 phút</button><button class="btn" id="tstart">Bắt đầu / Tạm dừng</button>
  <button class="btn alt" id="treset">Đặt lại</button></p></div></div>`;
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{
   const g=b.dataset.g;pathSel[g]=(g==='grade'||g==='mins')?+b.dataset.v:b.dataset.v;
   app.querySelectorAll(`[data-g="${g}"]`).forEach(x=>x.classList.toggle('sel',x===b));});
 const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const show=()=>{$('#tshow').textContent=fmt(Math.max(timerLeft,0));
   const r=$('#tring');if(r){const C=2*Math.PI*88;
     r.style.strokeDasharray=C;
     r.style.strokeDashoffset=timerTotal?C*(1-Math.max(timerLeft,0)/timerTotal):0}};
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{timerLeft=timerTotal=+b.dataset.t;show()});
 $('#treset').onclick=()=>{clearInterval(timerInt);timerInt=null;timerLeft=timerTotal=0;show()};
 $('#tstart').onclick=()=>{
   if(timerInt){clearInterval(timerInt);timerInt=null;return}
   if(timerLeft<=0)timerLeft=timerTotal=60;
   timerInt=setInterval(()=>{timerLeft--;show();
     if(timerLeft<=0){clearInterval(timerInt);timerInt=null;
       try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator();o.frequency.value=880;o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.6)}catch(e){}
       $('#tshow').innerHTML=icon('medal')+' Hết giờ!'}},1000)};
 show();
 $('#pgen').onclick=()=>{
  const g=pathSel.grade,goal=pathSel.goal,eq=pathSel.equip,mins=pathSel.mins;
  const inGrade=e=>{const[a,b]=e.grades.split('–').map(Number);return g>=a&&g<=b};
  const eqOk=e=>!eq?['Không dụng cụ','Thảm'].includes(e.equip):[eq,'Không dụng cụ','Thảm'].includes(e.equip);
  const warm=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&(e.quality==='mềm dẻo'||['jumping-jacks','high-knees','heel-flicks','jump-rope'].includes(e.id)))).slice(0,2);
  const main=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&e.quality===goal));
  const cool=shuffle(DATA.exercises.filter(e=>inGrade(e)&&eqOk(e)&&e.quality==='mềm dẻo')).slice(0,2);
  const perDay=mins<=10?3:mins<=15?4:5;
  const focusImg='assets/focus-'+({'sức nhanh':'speed','sức mạnh':'strength','sức bền':'endurance','mềm dẻo':'flexibility','khéo léo':'agility'}[goal]||'speed')+'.webp';
  const days=['Thứ 2','Thứ 4','Thứ 6'].map((d,di)=>{
    const picks=[];for(let i=0;i<perDay;i++)picks.push(main[(di*perDay+i)%Math.max(main.length,1)]);
    return `<div class="card daycard"><img class="artimg dayscene" src="${focusImg}" alt="Buổi tập ${d}" loading="lazy" width="800" height="500"><h3>${d} — khoảng ${mins} phút</h3>
    <p><b>Khởi động:</b> ${warm.map(e=>esc(e.name)).join(', ')||'chạy nhẹ tại chỗ, xoay khớp'} (2–3 phút)</p>
    <ol class="tight">${picks.filter(Boolean).map(e=>`<li><a class="exlink" data-from="#pathway" data-fromlabel="Lộ trình của em" href="#exercise/${e.id}">${esc(e.name)}</a> — ${esc(g<=7?e.dosage67:e.dosage89)}</li>`).join('')}</ol>
    <p><b>Thả lỏng:</b> ${cool.map(e=>esc(e.name)).join(', ')}; hít thở sâu.</p></div>`}).join('');
  $('#plan').innerHTML=`<div class="notice">${icon('route')} <b>Lộ trình lớp ${g}, mục tiêu “${esc(goal)}”, ${mins} phút/buổi, 3 buổi/tuần.</b>
   Nghỉ ít nhất một ngày giữa hai buổi tập chính. Tăng dần số lần sau 1–2 tuần khi đã tập đúng kĩ thuật và không đau nhức bất thường.</div>
   <div class="grid">${days}</div>`;
  $('#plan').scrollIntoView({behavior:'smooth'});
 };
}
