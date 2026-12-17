// Thư viện bài tập + trang chi tiết bài tập
// ---------- Exercise library ----------
let exFilter={q:'',muscle:'',equip:'',grade:'',quality:''};
function viewExercises(){
 const muscles=[...new Set(DATA.exercises.flatMap(e=>e.primary))].sort();
 const equips=[...new Set(DATA.exercises.map(e=>e.equip))].sort();
 const quals=[...new Set(DATA.exercises.map(e=>e.quality))];
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('dumbbell')}</span>Thư viện bài tập bổ trợ</h2>
 <p class="sub">${DATA.exercises.length} bài tập đã chọn lọc an toàn cho học sinh THCS. Hình GIF chuyển động minh họa từng bài. Bấm vào bài để xem hướng dẫn chi tiết và liều lượng theo khối lớp.</p>
 <div class="filters">
  <label class="fl">Tìm kiếm<input type="search" id="fq" placeholder="Tên bài tập…" value="${esc(exFilter.q)}"></label>
  <label class="fl">Nhóm cơ<select id="fm"><option value="">Tất cả</option>${muscles.map(m=>`<option ${m===exFilter.muscle?'selected':''}>${m}</option>`).join('')}</select></label>
  <label class="fl">Dụng cụ<select id="fe"><option value="">Tất cả</option>${equips.map(m=>`<option ${m===exFilter.equip?'selected':''}>${m}</option>`).join('')}</select></label>
  <label class="fl">Khối lớp<select id="fg"><option value="">Tất cả</option>${[6,7,8,9].map(g=>`<option value="${g}" ${String(g)===exFilter.grade?'selected':''}>Lớp ${g}</option>`).join('')}</select></label>
  <label class="fl">Tố chất<select id="fql"><option value="">Tất cả</option>${quals.map(m=>`<option ${m===exFilter.quality?'selected':''}>${m}</option>`).join('')}</select></label>
 </div><p id="cnt" class="score"></p><div class="exgrid" id="exgrid"></div>`;
 function apply(){
  exFilter={q:$('#fq').value,muscle:$('#fm').value,equip:$('#fe').value,grade:$('#fg').value,quality:$('#fql').value};
  const list=DATA.exercises.filter(e=>{
   const gOk=!exFilter.grade||(()=>{const[a,b]=e.grades.split('–').map(Number);return +exFilter.grade>=a&&+exFilter.grade<=b})();
   return (!exFilter.q||(e.name+' '+e.en).toLowerCase().includes(exFilter.q.toLowerCase()))
    &&(!exFilter.muscle||e.primary.includes(exFilter.muscle)||e.secondary.includes(exFilter.muscle))
    &&(!exFilter.equip||e.equip===exFilter.equip)&&(!exFilter.quality||e.quality===exFilter.quality)&&gOk});
  $('#cnt').textContent=`Tìm thấy ${list.length} bài tập`;
  $('#exgrid').innerHTML=list.map(e=>exCard(e)).join('')||`<div class="panel emptystate"><span class="idisc">${icon('search')}</span><h3>Chưa tìm thấy bài tập phù hợp</h3><p>Em thử bỏ bớt một điều kiện lọc hoặc tìm bằng tên ngắn hơn nhé.</p><button class="btn light" id="exclear">Xóa hết bộ lọc</button></div>`;
  const clr=$('#exclear');if(clr)clr.onclick=()=>{exFilter={q:'',muscle:'',equip:'',grade:'',quality:''};viewExercises()};
 }
 ['fq','fm','fe','fg','fql'].forEach(id=>{$('#'+id).oninput=apply;$('#'+id).onchange=apply});
 apply();
}
function viewExercise(id){
 const e=exById(id); if(!e)return viewExercises();
 const backHash=exFrom?exFrom.hash:'#exercises';
 const backLabel=exFrom&&exFrom.label?exFrom.label:(backHash.startsWith('#topic')?'Quay lại bài học':backHash==='#muscles'?'Bản đồ cơ':backHash==='#pathway'?'Lộ trình của em':'Thư viện bài tập');
 app.innerHTML=`<p><a class="backlink" id="exback" href="${backHash}">${icon('back')} ${esc(backLabel)}</a></p>
 <h2 class="sec">${esc(e.name)}</h2><p class="sub">${esc(e.en)} · Lớp ${esc(e.grades)} · ${esc(e.equip)}</p>
 <div class="detail">
  <div><div class="eximg detailimg ${e.media.type}">${exMedia(e)}</div>
  <p class="caption">${e.media.type==='gif'?'GIF minh họa chuyển động (© Gym visual)':'Hình tự chuyển đổi: tư thế bắt đầu ↔ tư thế đỉnh (RepDB)'}</p>
  ${e.media.type==='gif'?`<img class="detailposter" src="assets/exercises/posters/${e.id}.webp" alt="Tư thế mẫu: ${esc(e.name)}" loading="lazy" width="360" height="360">`:''}</div>
  <div>
   <p><span class="tag">Cơ chính: ${esc(e.primary.join(', ')||'toàn thân')}</span>
   ${e.secondary.length?`<span class="tag">Cơ phụ: ${esc(e.secondary.join(', '))}</span>`:''}
   <span class="tag solid">Tố chất: ${esc(e.quality)}</span></p>
   <div class="panel"><h3>${icon('clipboard')} Cách thực hiện</h3><ol class="tight">${e.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
   <div class="panel"><h3>${icon('stopwatch')} Liều lượng gợi ý</h3>
   <table><tr><th>Lớp 6–7</th><td>${esc(e.dosage67)}</td></tr><tr><th>Lớp 8–9</th><td>${esc(e.dosage89)}</td></tr></table>
   <p><b>Dễ hơn:</b> ${esc(e.easier)}<br><b>Khó hơn:</b> ${esc(e.harder)}</p></div>
   <div class="notice">${icon('shield')} <b>Lỗi thường gặp:</b> ${esc(e.error)}<br><b>An toàn:</b> ${esc(e.safety)}</div>
  </div></div>`;
 const bk=$('#exback');if(bk)bk.onclick=()=>{if(exFrom)restoreScroll=exFrom.scroll};
}


