// Sân Tập Số — khung ứng dụng: tiện ích, trang chủ, điều hướng
const DATA=window.STS_DATA; Object.assign(DATA, DATA.games||{});
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const exById=id=>DATA.exercises.find(e=>e.id===id);
let exFrom=null,restoreScroll=null;
document.addEventListener('click',ev=>{const a=ev.target.closest('a.exlink');if(a)exFrom={hash:a.dataset.from||location.hash,scroll:window.scrollY,label:a.dataset.fromlabel||''}});
function exCard(e,from,label){return `<div class="card"><a class="exlink" data-from="${from||location.hash}" data-fromlabel="${label||''}" href="#exercise/${e.id}"><div class="eximg">${exPoster(e)}</div>
<h3>${esc(e.name)}</h3></a><div><span class="tag">${esc(e.primary.join(', '))}</span><span class="tag solid">${esc(e.quality)}</span></div>
<p class="exmeta">${icon('dumbbell')} ${esc(e.equip)} · Lớp ${esc(e.grades)}</p></div>`}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}


// Hình bài tập: GIF chuyển động (repo) hoặc 2 tư thế tự chuyển đổi (RepDB)
function exMedia(e){
 if(e.media.type==='gif')return `<img class="gif" src="${e.media.src}" alt="${esc(e.name)}" loading="lazy" width="180" height="180">`;
 return `<img src="${e.media.start}" alt="${esc(e.name)} tư thế bắt đầu" loading="lazy"><img class="b" src="${e.media.peak}" alt="" loading="lazy">`;
}
function exThumb(e){return e.media.type==='gif'?`assets/exercises/posters/${e.id}.webp`:e.media.start}
function exPoster(e){
 if(e.media.type==='gif')return `<img src="assets/exercises/posters/${e.id}.webp" alt="${esc(e.name)}" loading="lazy" width="360" height="360"><span class="gifbadge">${icon('play')} GIF</span>`;
 return exMedia(e);
}
// Ảnh minh họa AI riêng cho từng bài học: assets/lessons/g<lớp>-<số bài>.webp
function lessonImg(g,i){return `assets/lessons/g${g}-${i+1}.webp`}
function lessonImgTag(g,i,cls,label){return `<img class="artimg ${cls||''}" src="${lessonImg(g,i)}" alt="${esc(label||'Hình minh họa bài học')}" loading="lazy" width="960" height="600">`}
function viewHome(){
 const nq=DATA.topics.reduce((s,t)=>s+t.questions.length,0);
 const cards=[
  ['book','Học theo lớp','Bài học đầy đủ theo chương trình: mục tiêu, kiến thức, kĩ thuật, lỗi thường gặp và câu hỏi nhanh.','#grades','Vào học','assets/section-lessons.webp'],
  ['muscle','Bản đồ cơ','Bấm vào từng nhóm cơ để biết cơ làm gì, liên quan bài học nào và tập bài gì cho khỏe.','#muscles','Khám phá','assets/section-muscles.webp'],
  ['dumbbell','Thư viện bài tập','Bài tập an toàn cho học sinh, lọc theo nhóm cơ, dụng cụ, khối lớp và tố chất thể lực.','#exercises','Xem bài tập','assets/section-exercises.webp'],
  ['route','Lộ trình của em','Chọn mục tiêu và thời gian, web gợi ý kế hoạch tập trong tuần kèm đồng hồ bấm giờ.','#pathway','Tạo lộ trình','assets/section-pathway.webp'],
  ['trophy','Kiểm tra & trò chơi','Bộ đề soạn sẵn theo lớp, đoán nhóm cơ, đúng–sai kĩ thuật, ghép cặp thuật ngữ, vòng quay thử thách.','#quiz','Chơi và học','assets/section-games.webp'],
  ['play','Video giải thích','Video dọc 9:16 của thầy giải thích kĩ thuật, luật thi đấu và kiến thức GDTC trong vài phút.','#videos','Xem video','assets/section-videos.webp']
 ];
 app.innerHTML=`
 <section class="hero">
  <img class="hero-bg" src="assets/hero-home.webp" alt="" width="1920" height="1080">
  <div class="hero-shade"></div>
  <div>
   <span class="eyebrow">${icon('bolt')} Học liệu số GDTC THCS · Kết nối tri thức 6–9</span>
   <h1>Học đúng – Tập đúng<br><span class="hl">Khỏe mỗi ngày</span></h1>
   <p>Nơi học sinh THCS học mọi điều về Giáo dục thể chất: kiến thức theo sách Kết nối tri thức lớp 6–9, bản đồ cơ tương tác, thư viện bài tập bổ trợ an toàn, lộ trình tự rèn luyện, trò chơi kiểm tra kiến thức và video giải thích ngắn 9:16 của thầy.</p>
   <a class="btn alt" href="#grades">${icon('run')} Bắt đầu học theo lớp</a><a class="btn" href="#muscles" style="background:rgba(255,255,255,.18);border:1.5px solid rgba(255,255,255,.55);box-shadow:none">${icon('muscle')} Khám phá bản đồ cơ</a>
   <div class="hero-stats">
    <span><b>4</b> khối lớp 6–9</span><span><b>${DATA.topics.length}</b> chủ đề bài học</span>
    <span><b>${DATA.exercises.length}</b> bài tập bổ trợ</span><span><b>${nq}</b> câu hỏi kiểm tra</span>
   </div>
   <div><span class="credit">${icon('medal')} Sản phẩm của thầy Trần Hồng Quân — Trường THCS Sa Bình</span></div>
  </div>
  <div class="hero-logo"><div class="disc"><img src="assets/logo.png" alt="Logo Sân Tập Số — vận động viên bật nhảy với bóng"></div></div>
 </section>
 <h2 class="sec"><span class="idisc">${icon('bolt')}</span>Em muốn học gì hôm nay?</h2>
 <div class="bento">
  ${cards.map(c=>`<div class="card homecard"><img class="artimg cardscene" src="${c[5]}" alt="${c[1]}" loading="lazy" width="800" height="500"><span class="idisc">${icon(c[0])}</span><h3>${c[1]}</h3><p>${c[2]}</p><a class="btn" href="${c[3]}">${c[4]} ${icon('arrow')}</a></div>`).join('')}
 </div>
 <div class="notice">${icon('shield')} <b>Nguyên tắc tập luyện an toàn:</b> khởi động kĩ, tập vừa sức, đúng kĩ thuật quan trọng hơn tập nhiều. Dừng tập và báo thầy cô khi đau nhói, chóng mặt, đau ngực hoặc khó thở bất thường.</div>`;
}

function renderQuestions(box,qs,scored){
 let idx=0,score=0;
 function draw(){
  if(idx>=qs.length){box.innerHTML=`<p class="score">${icon('medal','ic-lg')} Hoàn thành! ${scored?`Điểm của em: ${score}/${qs.length}`:'Em đã trả lời hết câu hỏi.'}</p>
   <button class="btn" id="again">Làm lại</button>`;$('#again').onclick=()=>{idx=0;score=0;draw()};return}
  const q=qs[idx];
  box.innerHTML=`<p><b>Câu ${idx+1}/${qs.length}:</b> ${esc(q.q)}</p>
  ${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${'ABCD'[i]}. ${esc(o)}</button>`).join('')}
  <div id="fb"></div>`;
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i,ok=i===q.a; if(ok)score++;
   box.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
   $('#fb').innerHTML=`<div class="notice">${ok?icon('check')+' <b>Đúng rồi!</b>':icon('cross')+' <b>Chưa đúng.</b>'} ${esc(q.why)}</div>
   <button class="btn" id="next">${idx+1<qs.length?'Câu tiếp theo':'Xem kết quả'}</button>`;
   $('#next').onclick=()=>{idx++;draw()};
  });
 }
 draw();
}
let firstRoute=true;
function movePill(){
 const a=document.querySelector('#nav a.on'),pill=document.querySelector('.nav-pill');
 if(!a||!pill)return;
 pill.style.width=a.offsetWidth+'px';
 pill.style.transform=`translateX(${a.offsetLeft-4}px)`;
}
window.addEventListener('resize',movePill);
function afterRender(){
 movePill();requestAnimationFrame(movePill);
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const els=app.querySelectorAll('.hero,.card,.panel,.vcard,.notice,.bodybox');
 const io=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
 }),{threshold:.05});
 els.forEach((el,i)=>{el.classList.add('rv');
   el.style.transitionDelay=(Math.min(i%6,5)*55)+'ms';io.observe(el)});
}
function route(){
 const h=(location.hash||'#home').slice(1);
 const parts=h.split('/');
 let navKey={grade:'grades',topic:'grades',exercise:'exercises',teacher:'videos'}[parts[0]]||parts[0];
 if(parts[0]==='exercise'&&exFrom){const fk=exFrom.hash.replace('#','').split('/')[0];navKey={topic:'grades',grade:'grades',muscles:'muscles',pathway:'pathway'}[fk]||navKey}
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===navKey));
 const doRender=()=>{
  clearInterval(timerInt);timerInt=null;clearInterval(examInt);examInt=null;
  window.scrollTo(0,0);
  if(parts[0]==='grades')viewGrades();
  else if(parts[0]==='grade')viewGrade(+parts[1]||6);
  else if(parts[0]==='topic')viewTopic(+parts[1]||6,+parts[2]||0);
  else if(parts[0]==='muscles')viewMuscles();
  else if(parts[0]==='exercises')viewExercises();
  else if(parts[0]==='exercise')viewExercise(parts[1]);
  else if(parts[0]==='pathway')viewPathway();
  else if(parts[0]==='quiz')viewQuiz();
  else if(parts[0]==='videos'||parts[0]==='teacher')viewVideos();
  else viewHome();
  afterRender();
  if(restoreScroll!==null){const y=restoreScroll;restoreScroll=null;requestAnimationFrame(()=>window.scrollTo(0,y))}
 };
 if(!firstRoute&&document.startViewTransition&&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const vt=document.startViewTransition(doRender);if(vt&&vt.finished)vt.finished.catch(()=>{});if(vt&&vt.ready)vt.ready.catch(()=>{});
 }else doRender();
 firstRoute=false;
}
window.addEventListener('hashchange',route);
route();
