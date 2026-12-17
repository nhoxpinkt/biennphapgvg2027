// Bản đồ cơ: ảnh giải phẫu AI mặt trước / mặt sau riêng + điểm bấm
// Bản đồ cơ: ảnh giải phẫu AI (mặt trước / mặt sau) + điểm bấm trong suốt
// Tọa độ điểm bấm (%) trên từng hình riêng — đã hiệu chỉnh theo ảnh muscle-front/back
const HOTSPOTS_FRONT={
 "vai":[[37,21],[63,21]],
 "ngực":[[50,25.5]],
 "tay trước":[[34.5,30],[65.5,30]],
 "cẳng tay":[[32,40],[68,40]],
 "bụng":[[50,36]],
 "gấp hông":[[45,45],[55,45]],
 "đùi trước":[[45,60],[55,60]],
 "đùi trong":[[50,57]],
 "bắp chân":[[45,79],[55,79]]
};
const HOTSPOTS_BACK={
 "vai":[[37,21],[63,21]],
 "tay sau":[[34.5,30],[65.5,30]],
 "cẳng tay":[[32,40],[68,40]],
 "lưng trên":[[50,27]],
 "lưng dưới":[[50,38]],
 "mông":[[50,48]],
 "đùi sau":[[45,60],[55,60]],
 "bắp chân":[[45,77],[55,77]]
};
let selMuscle='đùi trước';
function viewMuscles(){
 const m=DATA.muscles.find(x=>x[0]===selMuscle);
 const rel=DATA.exercises.filter(e=>e.primary.includes(selMuscle)||e.secondary.includes(selMuscle));
 const spotsFor=side=>Object.entries(side==='front'?HOTSPOTS_FRONT:HOTSPOTS_BACK)
   .flatMap(([name,pts])=>pts.map(p=>`<button class="hotspot ${name===selMuscle?'sel':''}" data-m="${name}" style="left:${p[0]}%;top:${p[1]}%" title="${name}" aria-label="Nhóm cơ ${name}"><span></span></button>`)).join('');
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('muscle')}</span>Bản đồ cơ tương tác</h2>
 <p class="sub">Bấm vào điểm sáng trên hình cơ thể hoặc chọn tên nhóm cơ để tìm hiểu cơ đó làm gì, liên quan bài học nào và tập bài gì cho khỏe.</p>
 <div class="musclelayout">
  <div class="musclefigs">
   <figure class="musclefig"><img src="assets/muscle-front.webp" alt="Giải phẫu cơ mặt trước" width="900" height="1400">${spotsFor('front')}<figcaption>MẶT TRƯỚC</figcaption></figure>
   <figure class="musclefig"><img src="assets/muscle-back.webp" alt="Giải phẫu cơ mặt sau" width="900" height="1400">${spotsFor('back')}<figcaption>MẶT SAU</figcaption></figure>
  </div>
  <aside class="muscleinfo">
   <div class="selbadge2">${icon('muscle')} ${esc(selMuscle)}</div>
   <div class="chipbox">${DATA.muscles.map(x=>`<button class="chip ${x[0]===selMuscle?'sel':''}" data-chip="${x[0]}">${x[0]}</button>`).join('')}</div>
   <div class="panel"><h3>${icon('muscle')} Nhóm cơ: ${esc(m[0])}</h3>
   <p><b>Chức năng:</b> ${esc(m[2])}</p><p><b>Liên quan bài học GDTC:</b> ${esc(m[3])}</p>
   <p><b>${rel.length} bài tập</b> trong thư viện tác động đến nhóm cơ này — xem danh sách bên dưới.</p></div>
  </aside>
 </div>
 <h2 class="sec"><span class="idisc">${icon('dumbbell')}</span>Bài tập cho nhóm cơ ${esc(selMuscle)}</h2>
 <div class="exgrid">${rel.map(e=>exCard(e,'#muscles','Bản đồ cơ')).join('')||'<p>Chưa có bài tập riêng, hãy xem thư viện bài tập.</p>'}</div>`;
 const pick=name=>{selMuscle=name;const y=window.scrollY;viewMuscles();window.scrollTo(0,y)};
 app.querySelectorAll('.hotspot').forEach(z=>z.onclick=()=>pick(z.dataset.m));
 app.querySelectorAll('[data-chip]').forEach(c=>c.onclick=()=>pick(c.dataset.chip));
}

