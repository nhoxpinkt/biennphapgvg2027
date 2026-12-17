// Video giải thích 9:16 — chỉ hiển thị, danh sách ở data/videos.json
// ---------- Video giải thích 9:16 (chỉ hiển thị) ----------
// Danh sách video nằm ở data/videos.json — thầy sửa file đó, web tự đọc.
// thumbnail để trống "" thì web tự lấy ảnh từ YouTube theo link.
let vidCache=null, vidFilter={grade:'',q:''};
function vidExtractId(raw){
 if(!raw)return null;
 const s=String(raw).trim();
 let m=s.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
 if(m)return m[1];
 if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
 return null;
}
function vidGradeLabel(g){return (g==='Chung'||g===''||g==null)?'Chung':'Lớp '+g}
async function vidLoad(){
 if(vidCache)return vidCache;
 const res=await fetch('data/videos.json',{cache:'no-cache'});
 if(!res.ok)throw new Error('load');
 const data=await res.json();
 const list=Array.isArray(data)?data:(data.videos||[]);
 vidCache=list.map(v=>({...v,_id:vidExtractId(v.youtube)})).filter(v=>v._id);
 return vidCache;
}
async function viewVideos(){
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('play')}</span>Video giải thích GDTC</h2>
 <p class="sub">Video dọc 9:16 của thầy giải thích kĩ thuật, luật thi đấu và kiến thức Giáo dục thể chất. Bấm vào video để xem ngay tại đây (cần kết nối internet).</p>
 <div class="filters">
  <label class="fl">Khối lớp<select id="vg"><option value="">Tất cả</option>
  ${[6,7,8,9].map(g=>`<option value="${g}" ${String(g)===vidFilter.grade?'selected':''}>Lớp ${g}</option>`).join('')}
  <option value="Chung" ${vidFilter.grade==='Chung'?'selected':''}>Chung</option></select></label>
  <label class="fl">Tìm video<input type="search" id="vq" placeholder="Tên video…" value="${esc(vidFilter.q)}"></label>
 </div><div id="vbox"><p class="loading">Đang tải…</p></div>`;
 let videos;
 try{ videos=await vidLoad(); }
 catch(e){
   $('#vbox').innerHTML=`<div class="notice">${icon('shield')} Chưa tải được danh sách video. Em kiểm tra kết nối internet rồi tải lại trang nhé. Các phần học khác vẫn dùng bình thường.</div>`;
   return;
 }
 function draw(){
  vidFilter={grade:$('#vg').value,q:$('#vq').value};
  const list=videos.filter(v=>
    (!vidFilter.grade||String(v.grade??'Chung')===vidFilter.grade)
    &&(!vidFilter.q||(v.title||'').toLowerCase().includes(vidFilter.q.toLowerCase())));
  if(!videos.length){
    $('#vbox').innerHTML=`<div class="panel vempty">
     <img class="vemptyimg" src="assets/video-empty.webp" alt="Học sinh xem video thể dục trên điện thoại" width="1000" height="1000">
     <h3 style="justify-content:center">Video đầu tiên sắp lên sóng!</h3>
     <p>Thầy đang sản xuất các video giải thích GDTC dạng dọc 9:16.<br>Trong lúc chờ, em ghé phần <a href="#grades">Học theo lớp</a> và <a href="#quiz">Kiểm tra &amp; trò chơi</a> nhé.</p></div>`;
    return;
  }
  $('#vbox').innerHTML=list.length?`<div class="vgrid">${list.map(v=>{
    const thumb=(v.thumbnail&&String(v.thumbnail).trim())||`https://i.ytimg.com/vi/${v._id}/hqdefault.jpg`;
    return `<div class="vcard"><div class="vframe" data-vid="${v._id}" role="button" aria-label="Phát video ${esc(v.title||'')}">
     <img src="${esc(thumb)}" alt="" loading="lazy" onerror="this.remove()">
     <div class="vplay"><div class="tri">${icon('tri')}</div></div></div>
     <h3>${esc(v.title||'Video GDTC')}</h3>
     <span class="tag">${esc(vidGradeLabel(v.grade))}</span>
     ${v.description?`<p>${esc(v.description)}</p>`:''}</div>`}).join('')}</div>`
   :'<p>Chưa có video nào khớp lựa chọn của em.</p>';
  $('#vbox').querySelectorAll('.vframe').forEach(f=>f.onclick=()=>{
    f.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${f.dataset.vid}?autoplay=1&rel=0" title="Video GDTC" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  });
 }
 $('#vg').onchange=draw; $('#vq').oninput=draw;
 draw();
}
