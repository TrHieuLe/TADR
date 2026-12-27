'use strict';
const paths={
  lock:'M6 10h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',
  listen:'M3 15v-3a9 9 0 0 1 18 0v3M7 12H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2zM17 12h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2z',
  read:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  write:'m4 16 13-13a2 2 0 0 1 3 3L7 19l-4 1zM15 5l4 4M12 21h9',
  speak:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
  sample:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8M8 16h6',
  time:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2',
  progress:'M4 20V11M12 20V4M20 20V8',
  play:'M7 4l12 8-12 8z',person:'M12 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8M4 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2',
  tick:'m4 12 5 5 11-11', paper:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h4', sound:'M3 9h4l5-5v16l-5-5H3zM15 8q4 4 0 8M18 5q7 7 0 14', cards:'M9 7h12v14H9zM5 17H3V3h12v1'
};
const icon=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${paths[k]}"/></svg>`;
const skills=[
 ['listen','Nghe','Listening','12 đề KET 5–7 với hình ảnh, nối từ và thẻ nhớ.'],
 ['read','Đọc','Reading','Thông báo, ngữ pháp, từ vựng và đọc hiểu.'],
 ['write','Viết','Writing','Viết lại câu và luyện thư thân mật 80–100 từ.'],
 ['speak','Nói','Speaking','Giới thiệu bản thân và thảo luận theo chủ đề.']
];
const app=$('#app');
const listenLink='listen/index.html';
const linkFor=k=>k==='listen'&&!guest()?listenLink:'#'+k;
const jump=(href,label,kind='',glyph='')=>`<a class="btn ${kind}" href="${href}">${glyph?icon(glyph):''}${esc(label)}</a>`;
const pdf=(name,label='Xem PDF gốc')=>`<a class="file" target="_blank" rel="noopener" href="originals/${name}.pdf">${icon('paper',18)}${label}</a>`;
const meter=(v,n)=>`<progress value="${v}" max="${n}" aria-label="${v} trên ${n}"></progress>`;
const introTitle=(label,title,lead='',tools='')=>`<div class="pagehead between"><div><div class="over">${esc(label)}</div><h1>${esc(title)}</h1>${lead?`<p class="sub">${esc(lead)}</p>`:''}</div><div class="row">${tools}</div></div>`;
const links=[['home','Trang chủ'],...skills.map(s=>s.slice(0,2)),['sample','Đề mẫu'],['documents','Tài liệu']];
function header(view){
  $('#header').innerHTML=`<div class="wrap top">${Autumn.identity}
    <nav aria-label="Điều hướng chính">${links.map(([k,t])=>`<a href="${linkFor(k)}" ${view===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
    <div class="ae-account">${Autumn.themeButton()}${loginTools()}</div></div>`;
  if($('#profiles'))$('#profiles').onclick=showProfiles;
  $$('#header [data-account]').forEach(btn=>btn.onclick=()=>account(btn.dataset.account));
}
function tiles(){
 const summary=stats();
 return `<div class="skills">${skills.map(([k,vi,en,desc],i)=>{
   const [v,n,label]=summary[i];
   return `<a href="${linkFor(k)}" class="skill tile-${k}">
   <span class="skillIcon">${icon(k,30)}</span><div><div class="kicker">${en}</div><h3>Luyện ${vi.toLowerCase()}</h3></div>
   <p>${desc}</p><div class="tileFoot"><span>${v}/${n} ${label}</span><strong>${percentLabel(v/n*100)}</strong>${meter(v,n)}</div></a>`
 }).join('')}</div>`
}
function home(){
 const past=state.last, hasKet=ket().updated>(state.updated||0);
 const href=hasKet?listenLink:past?'#'+esc(past):listenLink;
 app.innerHTML=`<section class="hero">
     <div class="heroBody"><div class="over"><span class="level">B1</span> Luyện thi tiếng Anh</div>
     <h1>Autumn <em>English</em></h1>
     <p>Ôn trọn bốn kỹ năng với đề gốc, bài mẫu<br class="wide"> và lời giải chi tiết bằng tiếng Việt.</p>
     <div class="row">${jump(href,hasKet||past?'Học tiếp':'Bắt đầu luyện nghe','primary','play')}${jump('#sample','Làm đề mẫu','ghost','sample')}</div>
     ${hasKet||past?`<small>Đang học · ${hasKet?'Luyện nghe KET':esc(state.lastTitle)}</small>`:''}</div>
   </section>
   ${journey()}
   <div class="heading"><h2>Chọn kỹ năng</h2></div>
   ${tiles()}
   <div class="heading"><h2>Ôn tập nhanh</h2></div>
   <div class="quick">${[[listenLink+'#the-nho','cards','Thẻ nhớ KET','Chọn Part và trộn câu'],['#read/notices','read','Đọc thông báo','10 bộ · 50 câu'],['#letter/0','write','Luyện viết thư','7 khung thư và bài mẫu'],['#intro','speak','Giới thiệu bản thân','Điền thông tin của bạn']].map(([href,i,t,p])=>`<a href="${href}">${icon(i,24)}<div><b>${t}</b><small>${p}</small></div></a>`).join('')}</div>${downloadPanel(true)}`;
}
function list(groups){
 return `<div class="catalog">${groups.map(g=>{
   const r=result(g);let info=g.section==='grammar'||g.section==='reading'||g.section==='sample'?'Câu '+g.items[0].n+'–'+g.items.at(-1).n:g.items.length+' câu';
   return `<a class="entry" href="#quiz/${g.id}"><div class="row between"><span class="muted">${info}</span><span class="tag ${r.done===r.total?'green':''}">${r.done===r.total?'Đã chấm':r.filled?'Đang làm':'Chưa làm'}</span></div>
     <h3>${esc(g.title)}</h3>${meter(r.ok,r.total)}<small>${r.ok}/${r.total} ${g.section==='writing'?'khớp mẫu':'đúng'}</small></a>`
 }).join('')}</div>`;
}
const filters=(arr,key)=>`<div class="filters">${arr.map(([k,t])=>`<a class="btn ${key===k?'on':''}" href="#${k}">${esc(t)}</a>`).join('')}</div>`;
function reading(sec='grammar'){
 const a=QUIZZES.filter(g=>g.section===sec);
 app.innerHTML=introTitle('Reading','Luyện đọc','190 câu trắc nghiệm · Chấm theo bài và xem giải thích từng câu.',pdf(sec))+
 filters([['read/grammar','Ngữ pháp và từ vựng · 110'],['read/notices','Thông báo · 50'],['read/reading','Đề đọc mẫu · 30']],'read/'+sec)+
 (sec==='grammar'?'<p class="sub">Đề gốc chuyển từ câu 100 sang 111. Các câu giữ nguyên số để bạn tra PDF.</p>':'')+list(a);
}
function writing(){
 app.innerHTML=introTitle('Writing','Luyện viết','90 câu chuyển đổi · 7 khung thư kèm bài mẫu.',pdf('transforms'))+
 `<a href="#letter/0" class="banner">${icon('write',32)}<div><h3>Viết thư cho bạn</h3><p>Mở đề, viết 80–100 từ và tự kiểm tra từng ý.</p></div><span class="btn primary">Luyện viết thư</span></a>`+
 '<div class="heading"><h2>Viết lại câu</h2></div>'+list(WRITING);
}
function sample(){
 app.innerHTML=introTitle('B1 · Đề thi mẫu','Làm đề mẫu','Làm từng Part theo thứ tự của đề thi. Mở PDF để đối chiếu với bản in.')+
 [['sample','Nghe · 15 phút','listening'],['reading','Đọc · 35 phút','reading'],['writing','Viết · 30–35 phút','writing']].map(([s,t,doc])=>
 `<div class="heading between"><h2>${t}</h2>${pdf(doc)}</div>`+list(s==='writing'?[WRITING.at(-1)]:QUIZZES.filter(g=>g.section===s))).join('')+
 `<div class="row">${jump('#letter/0','Part 2 · Viết thư về nơi ăn yêu thích','primary','write')}${jump('#speak','Luyện thêm 10 đề nói','','speak')}</div>`;
}
function progress(){
 const more=Object.values(ket().results||{}).filter(v=>v===false).length;
 app.innerHTML=introTitle('Hồ sơ · '+user.name,'Tiến độ của tôi','Điểm được tính theo lần chấm gần nhất. Mỗi bài có thể làm lại.', '<button id="manage">Hồ sơ học viên</button>')+progressInfo()+tiles()+
 '<div class="heading"><h2>Bài làm và bản nháp</h2></div>'+
 `<div class="panel summary"><a href="${listenLink}">12 đề KET · ${more} câu sai hoặc bỏ trống sau khi chấm</a>${groups.filter(g=>result(g).filled).map(g=>{let r=result(g);return `<a href="#quiz/${g.id}"><b>${esc(g.title)}</b><span>${r.filled}/${r.total} đã điền · ${r.ok} ${g.section==='writing'?'khớp mẫu':'đúng'}</span></a>`}).join('')}${LETTERS.map((l,i)=>state.drafts['l'+i]?`<a href="#letter/${i}">Thư · ${l.title}<span>${lengthOf(state.drafts['l'+i])} từ</span></a>`:'').join('')}${TOPICS.map((t,i)=>state.done['t'+i]||state.drafts['t'+i]?`<a href="#topic/${i}">${t.title}<span>${state.done['t'+i]?'Đã luyện':'Có ghi chú'}</span></a>`:'').join('')}</div>
 <p class="sub">Nghe KET và đề nghe mẫu B1 được chấm riêng. Số câu viết khớp mẫu chỉ tính bài viết lại câu. Ghi chú và bài viết tự do được lưu trên trình duyệt này.</p>`;
 $('#manage').onclick=showProfiles;
}
function welcome(){
 app.innerHTML=`<section class="hero">
    <div class="heroBody"><div class="over"><span class="level">B1</span> Luyện thi tiếng Anh</div>
    <h1>Autumn <em>English</em></h1>
    <p>Xem và tải đề gốc miễn phí.<br>Đăng nhập để làm bài và lưu tiến độ.</p>
    <div class="row">${jump('#documents','Xem đề gốc','primary','paper')}<button data-account="login" class="btn ghost">${icon('person',19)}Đăng nhập</button></div>
    </div></section>
   <div class="heading between"><h2>Luyện tập theo kỹ năng</h2>
   <button class="file join-class" data-account="register">Đăng ký học viên ${Autumn.glyph('arrow',17)}</button></div>
   <div class="skills">${skills.map(([k,vi,en,desc])=>`<a class="skill tile-${k}" href="${linkFor(k)}">
     <span class="skillIcon">${icon(k,30)}</span><div><div class="kicker">${en}</div><h3>Luyện ${vi.toLowerCase()}</h3></div>
     <p>${desc}</p><span class="locked-label">${icon('lock',16)}Đăng nhập để luyện</span>
     </a>`).join('')}</div>${downloadPanel(true)}`;
 $$('#app [data-account]').forEach(b=>b.onclick=()=>account(b.dataset.account));
}
const originals=[
 ['Đề thi mẫu B1','sample',[
   ['listening','Đề nghe mẫu',2],['reading','Đề đọc mẫu',3],['writing','Đề viết mẫu',2]
 ]],
 ['Luyện nghe KET','listen',[
   ['ket-part1','Part 1 · Chọn hình',26],['ket-part2','Part 2 · Nối từ',12],['ket-part3','Part 3 · Trắc nghiệm',12]
 ]],
 ['Luyện đọc','read',[
   ['grammar','Ngữ pháp và từ vựng',5],['notices','Đọc thông báo',10]
 ]],
 ['Luyện viết và nói','write',[
   ['transforms','Viết lại câu',4],['speaking','10 chủ đề nói',10]
 ]]
];
function docs(){
 app.innerHTML=introTitle('Autumn English','Tài liệu gốc',
   guest()?'Không cần đăng nhập để xem hoặc tải đề. Chọn một PDF bên dưới hoặc tải cả bộ tài liệu.':'Mở từng đề dưới dạng PDF hoặc tải trọn bộ kèm âm thanh.')+
   downloadPanel()+`<div class="heading"><h2>Xem và tải từng đề</h2></div>
   <div class="doc-grid">${originals.map(([title,ic,files])=>`<section class="panel doc-group">
     <h3>${icon(ic,22)}${title}</h3>
     ${files.map(([key,label,pages])=>`<div class="doc-row"><div><b>${label}</b><small>PDF · ${pages} trang</small></div>
      <a href="originals/${key}.pdf" class="file" target="_blank" rel="noopener" aria-label="Xem ${label}">Xem ${Autumn.glyph('arrow',16)}</a>
      <a class="btn" download="Autumn-English-${key}.pdf" href="originals/${key}.pdf" aria-label="Tải ${label}" title="Tải ${label}">${Autumn.glyph('download',18)}</a></div>`).join('')}
    </section>`).join('')}</div>`;
 bindDownload();
}
