// Phòng kiểm tra, giấy khen và trò chơi kiến thức
// ---------- Kiểm tra (phòng thi) & trò chơi ----------
let examInt=null,exam=null;
function viewQuiz(){
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('trophy')}</span>Kiểm tra kiến thức &amp; trò chơi</h2>
 <div class="examhero"><img src="assets/exam-entry.webp" alt="Học sinh vào phòng kiểm tra Sân Tập Số" width="1200" height="800">
  <div class="examhero-cap"><h3>${icon('medal')} Phòng kiểm tra Sân Tập Số</h3>
  <p>Làm bài kiểm tra 10 câu trong 10 phút, nhận kết quả ngay và giấy khen ghi tên của em. Tên và điểm chỉ hiện trong phiên này, web không lưu hay gửi đi đâu.</p></div></div>
 <div class="panel" id="exambox"></div>
 <h2 class="sec"><span class="idisc">${icon('puzzle')}</span>Trò chơi kiến thức</h2>
 <div class="grid">
  <div class="card"><img class="artimg cardscene" src="assets/game-muscle.webp" alt="Đoán nhóm cơ" loading="lazy" width="800" height="500"><span class="idisc">${icon('muscle')}</span><h3>Đoán nhóm cơ</h3><p>Xem hình bài tập, đoán nhóm cơ chính được tác động.</p><button class="btn" id="g-muscle">Chơi ngay</button></div>
  <div class="card"><img class="artimg cardscene" src="assets/game-truefalse.webp" alt="Đúng sai kĩ thuật" loading="lazy" width="800" height="500"><span class="idisc">${icon('shield')}</span><h3>Đúng – Sai kĩ thuật</h3><p>Nhận định đúng hay sai về kĩ thuật và an toàn tập luyện.</p><button class="btn" id="g-tf">Chơi ngay</button></div>
  <div class="card"><img class="artimg cardscene" src="assets/game-match.webp" alt="Ghép cặp thuật ngữ" loading="lazy" width="800" height="500"><span class="idisc">${icon('puzzle')}</span><h3>Ghép cặp thuật ngữ</h3><p>Ghép thuật ngữ GDTC với định nghĩa đúng của nó.</p><button class="btn" id="g-match">Chơi ngay</button></div>
  <div class="card"><img class="artimg cardscene" src="assets/game-wheel.webp" alt="Vòng quay thử thách" loading="lazy" width="800" height="500"><span class="idisc">${icon('wheel')}</span><h3>Vòng quay thử thách</h3><p>Quay để nhận một thử thách vận động an toàn, làm ngay tại chỗ.</p><button class="btn" id="g-wheel">Quay thử thách</button></div>
 </div><div class="panel" id="gamebox"><p>Chọn một trò chơi ở trên để bắt đầu nhé!</p></div>`;
 examEntry();
 const box=$('#gamebox');
 $('#g-muscle').onclick=()=>{
   const pool=shuffle(DATA.exercises.filter(e=>e.primary.length)).slice(0,8);
   const qs=pool.map(e=>{
     const wrong=shuffle(DATA.muscles.map(m=>m[0]).filter(m=>m!==e.primary[0])).slice(0,3);
     const opts=shuffle([e.primary[0],...wrong]);
     return {q:`Bài “${e.name}” tác động chính vào nhóm cơ nào?`,opts,a:opts.indexOf(e.primary[0]),
       why:`Cơ chính: ${e.primary.join(', ')}${e.secondary.length?'; cơ phụ: '+e.secondary.join(', '):''}.`,img:exThumb(e)};
   });
   let idx=0,score=0;
   (function draw(){
     if(idx>=qs.length){box.innerHTML=`<p class="score">${icon('medal','ic-lg')} Hoàn thành! Điểm của em: ${score}/${qs.length}</p>`;return}
     const q=qs[idx];
     box.innerHTML=`<h3>${icon('muscle')} Đoán nhóm cơ — câu ${idx+1}/${qs.length}</h3>
      <div class="eximg gameimg"><img src="${q.img}" alt="Bài tập"></div>
      <p><b>${esc(q.q)}</b></p>${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${'ABCD'[i]}. ${esc(o)}</button>`).join('')}<div id="fb"></div>`;
     box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
       const i=+b.dataset.i,ok=i===q.a;if(ok)score++;
       box.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
       $('#fb').innerHTML=`<div class="notice">${ok?icon('check')+' <b>Đúng rồi!</b>':icon('cross')+' <b>Chưa đúng.</b>'} ${esc(q.why)}</div><button class="btn" id="nx">Câu tiếp theo</button>`;
       $('#nx').onclick=()=>{idx++;draw()};
     });
   })();
   box.scrollIntoView({behavior:'smooth'});
 };
 $('#g-tf').onclick=()=>{
   const qs=shuffle(DATA.truefalse).slice(0,10).map(x=>({q:x[0],opts:['Đúng','Sai'],a:x[1]?0:1,why:x[2]}));
   box.innerHTML=`<h3>${icon('shield')} Đúng – Sai kĩ thuật — 10 câu</h3><div id="qb"></div>`;
   renderQuestions($('#qb'),qs,true);box.scrollIntoView({behavior:'smooth'});
 };
 $('#g-match').onclick=()=>{
   const pairs=shuffle(DATA.match).slice(0,6);
   let sel=null,done=0,tries=0;
   box.innerHTML=`<h3>${icon('puzzle')} Ghép cặp thuật ngữ</h3><p>Bấm một thuật ngữ, rồi bấm định nghĩa đúng của nó.</p>
    <div>${pairs.map((p,i)=>`<button class="chip term" data-i="${i}">${esc(p[0])}</button>`).join('')}</div>
    <div style="margin-top:12px">${shuffle(pairs.map((p,i)=>[p[1],i])).map(d=>`<button class="chip def" data-i="${d[1]}">${esc(d[0])}</button>`).join('')}</div>
    <p id="mfb" class="score"></p>`;
   box.querySelectorAll('.term').forEach(b=>b.onclick=()=>{
     box.querySelectorAll('.term').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.i});
   box.querySelectorAll('.def').forEach(b=>b.onclick=()=>{
     if(sel===null){$('#mfb').textContent='Em chọn thuật ngữ trước nhé!';return}
     tries++;
     if(+b.dataset.i===sel){
       b.classList.add('done');b.disabled=true;
       const t=box.querySelector(`.term[data-i="${sel}"]`);t.classList.add('done');t.disabled=true;sel=null;done++;
       $('#mfb').textContent=done>=pairs.length?`Hoàn thành ${pairs.length} cặp sau ${tries} lượt chọn!`:`Đúng rồi! Đã ghép ${done}/${pairs.length} cặp.`;
     }else $('#mfb').textContent='Chưa đúng, em thử lại nhé!';
   });
   box.scrollIntoView({behavior:'smooth'});
 };
 $('#g-wheel').onclick=()=>{
   box.innerHTML=`<h3>${icon('wheel')} Vòng quay thử thách vận động</h3><div class="wheelbox" id="wb">${icon('target')}<span>Sẵn sàng chưa?</span></div>
   <p style="text-align:center"><button class="btn" id="spin">${icon('wheel')} QUAY!</button></p>
   <p class="caption">Khởi động nhẹ trước khi thực hiện thử thách. Dừng lại nếu đau hoặc chóng mặt.</p>`;
   $('#spin').onclick=()=>{
     let n=0;const iv=setInterval(()=>{$('#wb').textContent=DATA.wheel[Math.floor(Math.random()*DATA.wheel.length)];
       if(++n>14){clearInterval(iv);$('#wb').innerHTML=icon('target')+'<span>Thử thách của em:<br>'+esc(DATA.wheel[Math.floor(Math.random()*DATA.wheel.length)])+'</span>'}},90);
   };
   box.scrollIntoView({behavior:'smooth'});
 };
}
function examEntry(){
 const box=$('#exambox');if(!box)return;
 let selGrade=6;
 box.innerHTML=`<h3>${icon('clipboard')} Vào phòng kiểm tra</h3>
 <div class="examform">
  <label class="fl">Họ và tên học sinh<input type="text" id="exname" placeholder="Ví dụ: Nguyễn Văn An" autocomplete="off"></label>
  <label class="fl">Lớp<input type="text" id="exclass" placeholder="Ví dụ: 6A1" autocomplete="off"></label>
 </div>
 <p class="picklabel">${icon('book')} Chọn bộ đề</p>
 <div class="examsets">${[6,7,8,9,0].map(g=>`<button class="goalcard ${g===6?'sel':''}" data-set="${g}">
   <span class="idisc soft">${icon(g?'book':'trophy')}</span><b>${g?'Đề lớp '+g:'Đề tổng hợp 6–9'}</b><small>10 câu · 10 phút</small></button>`).join('')}</div>
 <div class="notice">${icon('shield')} <b>Quy định:</b> mỗi câu chọn 1 đáp án, có thể quay lại sửa trước khi nộp. Hết 10 phút bài tự nộp. Làm xong em xem đáp án, giải thích và nhận giấy khen.</div>
 <p id="exerr" class="exerr"></p>
 <p style="text-align:center"><button class="btn big" id="exstart">${icon('bolt')} Bắt đầu kiểm tra</button></p>`;
 box.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{selGrade=+b.dataset.set;
   box.querySelectorAll('[data-set]').forEach(x=>x.classList.toggle('sel',x===b))});
 $('#exstart').onclick=()=>{
   const name=$('#exname').value.trim(),cls=$('#exclass').value.trim();
   if(!name){$('#exerr').textContent='Em nhập họ và tên trước nhé, để giấy khen ghi đúng tên của em.';$('#exname').focus();return}
   const pool=DATA.topics.filter(t=>!selGrade||t.grade===selGrade)
     .flatMap(t=>t.questions.map(q=>({q:q[0],opts:q[1],a:q[2],why:q[3],topic:`Lớp ${t.grade} · ${t.title}`})));
   exam={name,cls:cls||'—',label:selGrade?'Kiểm tra kiến thức GDTC lớp '+selGrade:'Kiểm tra kiến thức GDTC tổng hợp 6–9',
     qs:shuffle(pool).slice(0,10),idx:0,answers:Array(10).fill(-1),left:600};
   examDraw();
   clearInterval(examInt);
   examInt=setInterval(()=>{if(!exam){clearInterval(examInt);return}
     exam.left--;const t=$('#extime');if(t)t.textContent=fmtTime(exam.left);
     if(exam.left<=0){clearInterval(examInt);examSubmit()}},1000);
   box.scrollIntoView({behavior:'smooth'});
 };
}
const fmtTime=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function examDraw(){
 const box=$('#exambox'),q=exam.qs[exam.idx],done=exam.answers.filter(a=>a>=0).length;
 box.innerHTML=`<div class="examhead"><span>${icon('clipboard')} <b>${esc(exam.label)}</b> · ${esc(exam.name)} — ${esc(exam.cls)}</span>
  <span class="examclock">${icon('stopwatch')} <b id="extime">${fmtTime(exam.left)}</b></span></div>
 <div class="progress"><span style="width:${done*10}%"></span></div>
 <p class="sub">Câu ${exam.idx+1}/10 · Đã trả lời ${done}/10 · <i>${esc(q.topic)}</i></p>
 <p class="examq">${esc(q.q)}</p>
 ${q.opts.map((o,i)=>`<button class="opt ${exam.answers[exam.idx]===i?'chosen':''}" data-i="${i}">${'ABCD'[i]}. ${esc(o)}</button>`).join('')}
 <div class="examnav"><button class="btn light" id="exprev" ${exam.idx===0?'disabled':''}>${icon('back')} Câu trước</button>
  <span class="qdots">${exam.qs.map((_,i)=>`<button class="qdot ${i===exam.idx?'cur':''} ${exam.answers[i]>=0?'done':''}" data-q="${i}">${i+1}</button>`).join('')}</span>
  ${exam.idx<9?`<button class="btn" id="exnext">Câu tiếp ${icon('arrow')}</button>`:`<button class="btn" id="exsubmit">${icon('check')} Nộp bài</button>`}</div>
 ${exam.idx<9?'<p style="text-align:right"><button class="btn alt" id="exsubmit">Nộp bài sớm</button></p>':''}`;
 box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{exam.answers[exam.idx]=+b.dataset.i;examDraw()});
 box.querySelectorAll('.qdot').forEach(b=>b.onclick=()=>{exam.idx=+b.dataset.q;examDraw()});
 const pv=$('#exprev');if(pv)pv.onclick=()=>{exam.idx--;examDraw()};
 const nx=$('#exnext');if(nx)nx.onclick=()=>{exam.idx++;examDraw()};
 const sb=$('#exsubmit');if(sb)sb.onclick=()=>{
   const un=exam.answers.filter(a=>a<0).length;
   if(un&&!confirm(`Em còn ${un} câu chưa trả lời. Nộp bài luôn nhé?`))return;
   clearInterval(examInt);examSubmit()};
}
function examSubmit(){
 const box=$('#exambox');if(!box||!exam)return;
 const correct=exam.qs.filter((q,i)=>exam.answers[i]===q.a).length;
 const score=correct; // thang 10
 const rank=score>=9?'Xuất sắc':score>=8?'Giỏi':score>=6.5?'Khá':score>=5?'Đạt':'Cần cố gắng thêm';
 const date=new Date().toLocaleDateString('vi-VN');
 exam.result={correct,score,rank,date};
 const medal=score>=8?'gold':score>=6.5?'silver':'bronze';
 box.innerHTML=`<h3>${icon('medal')} Kết quả kiểm tra</h3>
 <div class="resultmedal"><img src="assets/medal-${medal}.webp" alt="Huy chương ${rank}" width="800" height="800">
 <div><b>${esc(exam.name)}</b><span>Lớp ${esc(exam.cls)} · ${esc(exam.label)}</span></div></div>
 <div class="kpi">
  <div class="card">${icon('target')}<b>${score}/10</b>Điểm của em</div>
  <div class="card">${icon('check')}<b>${correct}/10</b>Câu trả lời đúng</div>
  <div class="card">${icon('trophy')}<b>${rank}</b>Xếp loại</div>
  <div class="card">${icon('stopwatch')}<b>${fmtTime(600-Math.max(exam.left,0))}</b>Thời gian làm bài</div>
 </div>
 <div class="certwrap"><div class="cert" id="cert">
   <div class="cert-in">
    <div class="cert-title">GIẤY KHEN</div>
    <div class="cert-sub">Sân Tập Số — Học liệu số GDTC THCS</div>
    <p class="cert-line">Chứng nhận học sinh</p>
    <div class="cert-name">${esc(exam.name)}</div>
    <p class="cert-line">Lớp ${esc(exam.cls)} · ${esc(exam.label)}</p>
    <p class="cert-score">Đạt <b>${score}/10 điểm</b> (${correct}/10 câu đúng) — Xếp loại: <b>${rank}</b></p>
    <div class="cert-foot"><span>Ngày ${date}</span><span>Thầy Trần Hồng Quân<br>Trường THCS Sa Bình</span></div>
   </div></div></div>
 <p style="text-align:center"><button class="btn big" id="certdl">${icon('medal')} Tải giấy khen (PNG)</button>
 <button class="btn light" id="exagain">Làm bài kiểm tra khác</button></p>
 <h3 style="margin-top:26px">${icon('clipboard')} Xem lại đáp án và giải thích</h3>
 ${exam.qs.map((q,i)=>`<div class="review ${exam.answers[i]===q.a?'ok':'no'}">
   <p><b>Câu ${i+1}.</b> ${esc(q.q)}</p>
   <p>${exam.answers[i]===q.a?icon('check')+' <b>Em trả lời đúng:</b>':'<b>Đáp án đúng:</b>'} ${'ABCD'[q.a]}. ${esc(q.opts[q.a])}
   ${exam.answers[i]>=0&&exam.answers[i]!==q.a?`<br>Em đã chọn: ${'ABCD'[exam.answers[i]]}. ${esc(q.opts[exam.answers[i]])}`:exam.answers[i]<0?'<br>Em chưa trả lời câu này.':''}</p>
   <p class="why">${esc(q.why)}</p></div>`).join('')}`;
 $('#exagain').onclick=()=>{exam=null;examEntry();box.scrollIntoView({behavior:'smooth'})};
 $('#certdl').onclick=downloadCert;
 box.scrollIntoView({behavior:'smooth'});
}
function downloadCert(){
 const img=new Image();
 img.onload=()=>{
  const c=document.createElement('canvas');c.width=1920;c.height=1350;
  const x=c.getContext('2d');x.drawImage(img,0,0,1920,1350);
  x.textAlign='center';x.fillStyle='#062b52';
  const F=(w,s)=>`${w} ${s}px "Be Vietnam Pro",sans-serif`;
  x.font=F(900,110);x.fillStyle='#0066e6';x.fillText('GIẤY KHEN',960,438);
  x.font=F(700,41);x.fillStyle='#2c5a8c';x.fillText('Sân Tập Số — Học liệu số GDTC THCS',960,494);
  x.font=F(400,41);x.fillStyle='#062b52';x.fillText('Chứng nhận học sinh',960,562);
  x.font=F(900,86);x.fillStyle='#0090ff';
  let name=exam.name;while(x.measureText(name).width>1320&&name.length>4){name=name.slice(0,-2)}
  x.fillText(name,960,648);
  x.font=F(700,43);x.fillStyle='#062b52';
  x.fillText(`Lớp ${exam.cls} · ${exam.label}`,960,714);
  x.font=F(700,48);
  x.fillText(`Đạt ${exam.result.score}/10 điểm (${exam.result.correct}/10 câu đúng) — Xếp loại: ${exam.result.rank}`,960,782);
  x.font=F(400,38);x.textAlign='left';x.fillText('Ngày '+exam.result.date,330,962);
  x.textAlign='right';x.font=F(700,41);x.fillText('Thầy Trần Hồng Quân',1590,926);
  x.font=F(400,38);x.fillText('Trường THCS Sa Bình',1590,976);
  const a=document.createElement('a');
  a.download='giay-khen-san-tap-so.png';a.href=c.toDataURL('image/png');a.click();
 };
 img.src='assets/certificate.webp';
}
