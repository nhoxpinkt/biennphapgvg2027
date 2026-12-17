// ---------- Quiz & games ----------
function viewQuiz(){
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('trophy')}</span>Kiểm tra kiến thức &amp; trò chơi</h2>
 <p class="sub">Điểm chỉ tính trong phiên chơi này, web không lưu kết quả của em.</p>
 <div class="grid">
  <div class="card"><span class="idisc">${icon('clipboard')}</span><h3>Bộ đề theo lớp</h3><p>10 câu hỏi soạn sẵn từ các chủ đề trong sách, có giải thích đáp án.</p>
  <p>${[6,7,8,9].map(g=>`<button class="btn" data-quiz="${g}">Đề lớp ${g}</button>`).join('')}
  <button class="btn alt" data-quiz="0">Đề tổng hợp 6–9</button></p></div>
  <div class="card"><span class="idisc">${icon('muscle')}</span><h3>Đoán nhóm cơ</h3><p>Xem hình bài tập, đoán nhóm cơ chính được tác động.</p><button class="btn" id="g-muscle">Chơi ngay</button></div>
  <div class="card"><span class="idisc">${icon('shield')}</span><h3>Đúng – Sai kĩ thuật</h3><p>Nhận định đúng hay sai về kĩ thuật và an toàn tập luyện.</p><button class="btn" id="g-tf">Chơi ngay</button></div>
  <div class="card"><span class="idisc">${icon('puzzle')}</span><h3>Ghép cặp thuật ngữ</h3><p>Ghép thuật ngữ GDTC với định nghĩa đúng của nó.</p><button class="btn" id="g-match">Chơi ngay</button></div>
  <div class="card"><span class="idisc">${icon('wheel')}</span><h3>Vòng quay thử thách</h3><p>Quay để nhận một thử thách vận động an toàn, làm ngay tại chỗ.</p><button class="btn" id="g-wheel">Quay thử thách</button></div>
 </div><div class="panel" id="gamebox"><p>Chọn một hoạt động ở trên để bắt đầu nhé!</p></div>`;
 const box=$('#gamebox');
 app.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>{
   const g=+b.dataset.quiz;
   const pool=DATA.topics.filter(t=>!g||t.grade===g).flatMap(t=>t.questions.map(q=>({q:`(Lớp ${t.grade} · ${t.title}) ${q[0]}`,opts:q[1],a:q[2],why:q[3]})));
   box.innerHTML=`<h3>${icon('clipboard')} ${g?'Bộ đề lớp '+g:'Bộ đề tổng hợp lớp 6–9'} — 10 câu</h3><div id="qb"></div>`;
   renderQuestions($('#qb'),shuffle(pool).slice(0,10),true);
   box.scrollIntoView({behavior:'smooth'});
 });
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
      <div class="eximg" style="max-width:320px;margin:auto"><img src="${q.img}" alt="Bài tập"></div>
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

