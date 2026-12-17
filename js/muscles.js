// ---------- Muscle map ----------
const ZONES={
 front:[["vai",52,92,20,16],["vai",148,92,20,16],["ngực",100,118,34,20],["tay trước",36,148,13,26],["tay trước",164,148,13,26],
 ["cẳng tay",28,205,11,26],["cẳng tay",172,205,11,26],["bụng",100,172,24,30],["gấp hông",80,212,16,12],["gấp hông",120,212,16,12],
 ["đùi trước",76,268,20,42],["đùi trước",124,268,20,42],["đùi trong",100,258,10,30],["bắp chân",76,352,15,34],["bắp chân",124,352,15,34]],
 back:[["lưng trên",100,118,34,26],["tay sau",36,148,13,26],["tay sau",164,148,13,26],
 ["cẳng tay",28,205,11,26],["cẳng tay",172,205,11,26],["lưng dưới",100,176,24,24],["mông",100,220,32,20],
 ["đùi sau",76,272,20,40],["đùi sau",124,272,20,40],["bắp chân",76,352,15,34],["bắp chân",124,352,15,34],
 ["vai",52,92,20,16],["vai",148,92,20,16]]
};
function bodySVG(view,sel){
 const zones=ZONES[view].map(z=>`<ellipse class="zone ${z[0]===sel?'sel':''}" data-m="${z[0]}" cx="${z[1]}" cy="${z[2]}" rx="${z[3]}" ry="${z[4]}"><title>${z[0]}</title></ellipse>`).join('');
 return `<svg viewBox="0 0 200 420" width="100%" style="max-width:300px" role="img" aria-label="Bản đồ cơ ${view==='front'?'mặt trước':'mặt sau'}">
 <circle cx="100" cy="38" r="26" fill="#bfe0ff"/>
 <path d="M62 78 Q100 62 138 78 L146 150 Q148 205 128 225 L124 320 L118 398 L96 398 L100 300 L104 398 L82 398 L76 320 L72 225 Q52 205 54 150 Z" fill="#dcefff" stroke="#0090ff" stroke-width="3"/>
 <path d="M62 84 L34 150 L24 215" stroke="#c9e6ff" stroke-width="24" stroke-linecap="round" fill="none"/>
 <path d="M138 84 L166 150 L176 215" stroke="#c9e6ff" stroke-width="24" stroke-linecap="round" fill="none"/>
 ${zones}</svg>`;
}
let selMuscle='đùi trước';
function viewMuscles(){
 const m=DATA.muscles.find(x=>x[0]===selMuscle);
 const rel=DATA.exercises.filter(e=>e.primary.includes(selMuscle)||e.secondary.includes(selMuscle));
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('muscle')}</span>Bản đồ cơ tương tác</h2>
 <p class="sub">Bấm vào vùng cơ màu xanh sáng trên hình (mặt trước / mặt sau) để tìm hiểu cơ đó và bài tập phù hợp.</p>
 <div class="musclewrap">
  <div class="bodybox"><h3>Mặt trước</h3><div id="bf">${bodySVG('front',selMuscle)}</div></div>
  <div class="bodybox"><h3>Mặt sau</h3><div id="bb">${bodySVG('back',selMuscle)}</div></div>
 </div>
 <div style="margin:14px 0">${DATA.muscles.map(x=>`<button class="chip ${x[0]===selMuscle?'sel':''}" data-chip="${x[0]}">${x[0]}</button>`).join('')}</div>
 <div class="panel"><h3>${icon('muscle')} Nhóm cơ: ${esc(m[0])}</h3>
 <p><b>Chức năng:</b> ${esc(m[2])}</p><p><b>Liên quan bài học GDTC:</b> ${esc(m[3])}</p>
 <p><b>${rel.length} bài tập</b> trong thư viện tác động đến nhóm cơ này:</p></div>
 <div class="exgrid">${rel.map(exCard).join('')||'<p>Chưa có bài tập riêng, hãy xem thư viện bài tập.</p>'}</div>`;
 const pick=name=>{selMuscle=name;viewMuscles();window.scrollTo({top:0,behavior:'smooth'})};
 app.querySelectorAll('.zone').forEach(z=>z.onclick=()=>pick(z.dataset.m));
 app.querySelectorAll('[data-chip]').forEach(c=>c.onclick=()=>pick(c.dataset.chip));
}

