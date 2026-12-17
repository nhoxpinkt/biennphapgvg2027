// Học theo lớp 6–9: danh sách khối, chủ đề, bài học (ảnh riêng từng bài trong assets/lessons/)
// Học theo lớp 6–9: danh sách khối, chủ đề, bài học
function viewGrades(){
 app.innerHTML=`<h2 class="sec"><span class="idisc">${icon('book')}</span>Học theo lớp — GDTC Kết nối tri thức</h2>
 <p class="sub">Chọn khối lớp của em. Mỗi khối có 8 chủ đề: kiến thức chung, vận động cơ bản và thể thao tự chọn.</p>
 <div class="grid gradegrid">${[6,7,8,9].map(g=>`<div class="card gradecard"><img class="artimg cardscene" src="${lessonImg(g,1)}" alt="Học sinh lớp ${g} tập luyện" loading="lazy" width="960" height="600"><h3>Lớp ${g}</h3>
 ${DATA.topics.filter(t=>t.grade===g).map(t=>`<div class="trow">${topicIcon(t)}<span>${esc(t.title)}</span></div>`).join('')}
 <p><a class="btn" href="#grade/${g}">Học lớp ${g}</a></p></div>`).join('')}</div>`;
}
function viewGrade(g){
 const ts=DATA.topics.filter(t=>t.grade===g);
 app.innerHTML=`<p><a class="backlink" href="#grades">${icon('back')} Tất cả khối lớp</a></p><h2 class="sec">Lớp ${g} — các chủ đề</h2>
 <div class="grid">${ts.map((t,i)=>`<div class="card topiccard">${lessonImgTag(g,i,'topicscene',t.title)}<span class="idisc soft">${topicIcon(t)}</span> <span class="tag solid">${esc(t.part)}</span>
 <h3>${esc(t.title)}</h3><p>${esc(t.goal)}</p>
 <a class="btn" href="#topic/${g}/${i}">Vào bài học</a></div>`).join('')}</div>`;
}
function viewTopic(g,i){
 const t=DATA.topics.filter(x=>x.grade===g)[i]; if(!t)return viewGrades();
 app.innerHTML=`<p><a class="backlink" href="#grade/${g}">${icon('back')} Lớp ${g}</a></p>
 <h2 class="sec"><span class="idisc">${topicIcon(t)}</span>${esc(t.title)}</h2><p class="sub"><span class="tag">Lớp ${g}</span><span class="tag solid">${esc(t.part)}</span></p>
 <div class="lessonhero">${lessonImgTag(g,i,'heroscene',t.title)}<div class="herocap">${icon('bolt')} ${esc(t.focus)}</div></div>
 <div class="panel"><h3>${icon('target')} Mục tiêu bài học</h3><p>${esc(t.goal)}</p><p><i>${esc(t.focus)}</i></p></div>
 <div class="panel"><h3>${icon('book')} Kiến thức cốt lõi</h3><ul class="tight">${t.knowledge.map(k=>`<li>${esc(k)}</li>`).join('')}</ul></div>
 <div class="panel"><h3>${icon('shoe')} Các bước thực hiện / giai đoạn kĩ thuật</h3><ol class="tight">${t.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
 <div class="panel"><h3>${icon('shield')} Lỗi thường gặp và cách sửa</h3>
 <table><tr><th>Lỗi thường gặp</th><th>Cách sửa</th></tr>
 ${t.errors.map(e=>`<tr><td>${esc(e[0])}</td><td>${esc(e[1])}</td></tr>`).join('')}</table>
 <div class="notice">${icon('shield')} <b>An toàn:</b> ${esc(t.safety)}</div></div>
 <div class="panel"><h3>${icon('question')} Câu hỏi nhanh</h3><div id="tq"></div></div>
 <h2 class="sec"><span class="idisc">${icon('dumbbell')}</span>Bài tập bổ trợ cho chủ đề này</h2>
 <div class="exgrid">${t.linked.map(id=>exCard(exById(id),`#topic/${g}/${i}`,`Bài học: ${t.title}`)).join('')}</div>`;
 renderQuestions($('#tq'),t.questions.map(q=>({q:q[0],opts:q[1],a:q[2],why:q[3]})),false);
}

