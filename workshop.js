'use strict';
function slotText(str){
  return esc(str).replace(/\[([^\]]+)\]/g,'<mark>[$1]</mark>');
}
function switcher(arr,index,path,title){
  return `<div class="panel side"><h3>${title}</h3><div class="menu">${arr.map((v,i)=>`<a href="#${path}/${i}" class="${i===index?'on':''}">${i+1}. ${esc(v.title)}</a>`).join('')}</div></div>`;
}
function draft(key,placeholder,n=6){
 return `<textarea id="draft" rows="${n}" maxlength="6000" lang="en" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}">${esc(state.drafts[key]||'')}</textarea>
 <div class="row between"><small id="words"></small><small id="saved">Bản nháp trên trình duyệt này</small></div>`;
}
function bindDraft(key,onchange=()=>{}){
 const field=$('#draft');
 const count=()=>$('#words').textContent=lengthOf(field.value)+' từ'+(key.startsWith('l')?' · Mục tiêu 80–100':'');
 field.oninput=()=>{state.drafts[key]=field.value;if(key.startsWith("l"))delete state.done[key];save();count();$('#saved').textContent=volatile?'Chỉ lưu trong tab':'Đã lưu bản nháp';onchange()};
 count();
}
function saveText(name,text){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
 a.href=url;a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function letter(i){
 const l=LETTERS[i],key='l'+i;
 remember('letter/'+i,'Thư · '+l.title);
 app.innerHTML=introTitle('Writing · Thư thân mật','Viết thư cho bạn','Viết khoảng 80–100 từ. Đếm cả lời chào và chữ ký để bạn dễ tự canh độ dài.',pdf('writing'))+
 `<div class="layout">${switcher(LETTERS,i,'letter','Đề và khung thư')}<div class="maincol">
  <article class="panel"><div class="over">${i?'Đề luyện thêm':'Đề thi mẫu B1'}</div><h2>${l.title}</h2>
   <blockquote lang="en">${l.prompt}</blockquote><h3>Ý cần trả lời</h3><ol>${l.points.map(x=>'<li>'+x+'</li>').join('')}</ol>
  </article>
  <section class="panel"><div class="row between"><h3>Thư của bạn</h3><button class="slim" id="insert">Dùng khung thư</button></div>
   ${draft(key,'Hi …',10)}<div class="row actions"><button id="feedback" class="primary">Kiểm tra thư</button><button id="export">Tải bài viết</button><button class="danger" id="erase">Xóa nháp</button></div>
   <div class="row letter-done"><button id="letterDone" class="slim" hidden>Đã luyện · Bỏ đánh dấu</button></div>
   <div id="evaluation" class="explain review" hidden></div>
  </section>
  <details class="panel"><summary>Khung thư có chỗ trống</summary><div class="prose" lang="en">${slotText(l.form)}</div></details>
  <details class="panel" id="example"><summary>Thư mẫu · ${lengthOf(l.example)} từ</summary><div class="prose" lang="en">${esc(l.example)}</div><div class="hint">${l.why}</div></details>
  <p class="sub">Web kiểm tra độ dài, bố cục và một số dấu hiệu trong bài. Bạn tự đối chiếu nội dung và ngữ pháp với bài mẫu.</p></div></div>`;
 const field=$('#draft'), box=$('#evaluation');
 const done=$('#letterDone');
 function refreshLetter(){done.hidden=!state.done[key]}
 refreshLetter();
 done.onclick=()=>{delete state.done[key];save();refreshLetter();box.hidden=true};
 bindDraft(key,()=>{box.hidden=true;refreshLetter()});
 function fill(value){field.value=value;field.oninput();field.focus()}
 $('#insert').onclick=()=>field.value.trim()?ask('Thay bản nháp?', 'Khung thư sẽ thay nội dung bạn đang viết. Bạn có thể tải bản nháp trước khi thay.', 'Dùng khung',()=>fill(l.form)):fill(l.form);
 $('#erase').onclick=()=>ask('Xóa thư đang viết?', 'Chỉ xóa bản nháp của chủ đề này.', 'Xóa nháp',()=>fill(''));
 $('#export').onclick=()=>field.value.trim()?saveText('Autumn-English-letter-'+(i+1),field.value):notify('Bạn chưa viết thư.');
 $('#feedback').onclick=()=>{
   const text=field.value.trim(),n=lengthOf(text),lines=text.split(/\n+/);
   if(!text){notify('Viết vài dòng hoặc chọn Dùng khung thư để bắt đầu.');field.focus();return}
   let close=lines.findIndex(t=>/^(best( wishes| regards)?|warm regards|kind regards|love|yours( truly| sincerely)?|regards|take care|cheers|all the best)[,!. ]*$/i.test(t.trim()));
   const hints=[
    [n>=80&&n<=100,n<80?'Cần thêm ít nhất '+(80-n)+' từ. Thử thêm một ví dụ cụ thể.':n>100?'Hãy rút gọn ít nhất '+(n-100)+' từ, ưu tiên bỏ ý lặp.':'Độ dài đạt yêu cầu ('+n+' từ).'],
    [/^(dear|hi|hello|hey)\s+\S+/i.test(text),'Bắt đầu bằng lời chào và tên bạn, ví dụ “Hi Alex,”.'],
    [!/[\[\]…]|_{2,}|\.{3}/.test(text),'Thay tất cả chỗ trống trong khung bằng ý của bạn.'],
    [close>0,'Dùng lời kết trên dòng riêng, ví dụ “Best regards,”.'],
    [close>0&&lines[close+1]?.trim()&&!/\[/.test(lines[close+1]),'Đặt chữ ký ở dòng ngay sau lời kết.'],
    [/[.!?]/.test(lines.slice(1,close>0?close:undefined).join(' ')),'Kết thúc câu trong thân thư bằng dấu câu.']
   ];
   box.innerHTML=`<h3>Kiểm tra hình thức · ${hints.filter(x=>x[0]).length}/6</h3>
     ${hints.map(([good,h])=>`<p class="${good?'pass':''}"><b>${good?'✓':'Cần xem lại'}</b> ${h}</p>`).join('')}
     <h3>Tự đối chiếu nội dung</h3><p>Tích vào các ý bạn đã trả lời đủ trong thư.</p>
     ${l.points.map(x=>`<label class="check"><input type="checkbox" ${state.done[key]?'checked':''}> ${x}</label>`).join('')}
     <p>${l.why}</p><div class="row"><button id="compare">Đối chiếu thư mẫu</button>
     <button id="markLetter" class="primary" ${state.done[key]?'hidden':''}>Đánh dấu đã luyện</button></div>`;
   $('#markLetter').onclick=()=>{
     if(!hints[2][0])return notify('Hãy thay các chỗ trống trong khung thư trước khi đánh dấu.');
     if($('#evaluation input:not(:checked)'))return notify('Hãy tự đối chiếu và tích đủ các ý đã trả lời.');
     state.done[key]=true;save();refreshLetter();$('#markLetter').hidden=true;notify('Đã ghi nhận một bài viết thư.');
   };
   box.hidden=false;$('#compare').onclick=()=>{$('#example').open=true;$('#example').scrollIntoView()};box.scrollIntoView({block:'nearest'});
 };
}
function speaking(){
 app.innerHTML=introTitle('Speaking','Luyện nói','Phần 1 giới thiệu bản thân. Phần 2 trình bày chủ đề. Phần 3 trao đổi với giám khảo.',pdf('speaking'))+
 `<a class="banner" href="#intro">${icon('person',36)}<div><h3>Giới thiệu bản thân</h3><p>Điền [name], [class], [major] để tạo bài nói của riêng bạn.</p></div><span class="btn primary">Tạo bài giới thiệu</span></a>
 <div class="heading"><h2>10 chủ đề luyện nói</h2></div><div class="catalog">${TOPICS.map((t,i)=>`<a class="entry" href="#topic/${i}"><div class="row between"><span class="over">Topic ${i+1}</span>${state.done['t'+i]?'<span class="tag green">Đã luyện</span>':''}</div><h3>${t.title}</h3><p lang="en">${esc(t.prompt)}</p><small>2 bài mẫu · ${t.discussion.length} câu trao đổi</small></a>`).join('')}</div>`;
}
let timer;
function clock(){
 return '<div class="clock row"><strong id="time" role="timer">00:00</strong><button id="prepare">Chuẩn bị 30 giây</button><button id="begin">Nói 3 phút</button><button id="more">Nói 4 phút</button><button id="stop" hidden>Dừng</button></div>';
}
function bindClock(){
 let end=0;
 function start(s){
  clearInterval(timer);end=Date.now()+s*1000;
  const tick=()=>{
    const left=Math.max(0,Math.ceil((end-Date.now())/1000));
    $('#time').textContent=[Math.floor(left/60),left%60].map(x=>String(x).padStart(2,'0')).join(':');
    if(!left){clearInterval(timer);$('#stop').hidden=true;notify('Hết thời gian '+(s===30?'chuẩn bị':'luyện nói')+'.');}
  };
  tick();$('#stop').hidden=false;timer=setInterval(tick,250);
 }
 $('#prepare').onclick=()=>start(30);$('#begin').onclick=()=>start(180);$('#more').onclick=()=>start(240);
 $('#stop').onclick=()=>{clearInterval(timer);$('#stop').hidden=true;$('#time').textContent='00:00'};
}
function speakText(text,button){
 if(!('speechSynthesis' in window)){notify('Trình duyệt không hỗ trợ đọc thành tiếng.');return}
 if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();button.textContent='Nghe mẫu';return}
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang='en-GB';utterance.rate=0.9;
 button.textContent='Dừng nghe';utterance.onend=()=>button.textContent='Nghe mẫu';
 utterance.onerror=e=>{button.textContent='Nghe mẫu';if(!['canceled','interrupted'].includes(e.error))notify('Chưa có giọng tiếng Anh khả dụng trên máy này.')};
 speechSynthesis.speak(utterance);
}
function topic(i){
 const t=TOPICS[i],key='t'+i;
 remember('topic/'+i,'Nói · '+t.title);
 app.innerHTML=introTitle('Speaking · Topic '+(i+1),t.title,'Chuẩn bị 30 giây, sau đó nói 3–4 phút và trả lời câu hỏi.',pdf('speaking'))+
 `<div class="layout">${switcher(TOPICS,i,'topic','Chọn chủ đề')}<div class="maincol">
 <div class="panel"><div class="over">Part 2 · Long turn</div><h2 lang="en">${esc(t.prompt)}</h2>
 <ul lang="en">${t.cues.map(c=>'<li>'+esc(c)+'</li>').join('')}</ul><p class="hint">${t.tip}</p>${clock()}${draft(key,'Ghi nhanh từ khóa cho từng ý…',4)}</div>
 <div class="panel"><h3>Hai cách triển khai</h3><div class="filters"><button data-model="0">Mẫu ngắn</button><button data-model="1">Mẫu mở rộng</button></div>
 <div id="model"></div><p class="sub">Đây là đoạn tham khảo. Để nói đủ 3–4 phút, hãy thêm một trải nghiệm thật, một khó khăn và điều bạn rút ra. Nút nghe dùng giọng đọc tiếng Anh của trình duyệt.</p></div>
 <div class="panel"><div class="over">Part 3 · Two-way discussion</div><h2>Câu hỏi trao đổi</h2>
 ${t.discussion.map(([q,a],j)=>`<details class="qa"><summary lang="en">${j+1}. ${esc(q)}</summary><p lang="en">${esc(a)}</p></details>`).join('')}
 <div class="hint">Trả lời trực tiếp rồi thêm một lý do hoặc ví dụ từ cuộc sống của bạn. Mỗi câu trên có một cách trả lời tham khảo.</div></div>
 <div class="panel"><h3>Tự đánh giá</h3>${['Mình đã nói đủ các ý trong đề.','Mình đã dùng ví dụ riêng và giải thích lý do.','Mình đã tập trả lời các câu hỏi trao đổi.'].map(x=>`<label class="check"><input type="checkbox"> ${x}</label>`).join('')}
 <div class="row actions"><button id="complete" class="primary"></button>${jump(i===9?'#speak':'#topic/'+(i+1),i===9?'Danh sách chủ đề':'Chủ đề tiếp theo')}</div></div>
 </div></div>`;
 bindClock();bindDraft(key);
 function choose(n){
   window.speechSynthesis?.cancel();
   const m=t.models[n];$$('[data-model]').forEach(b=>b.classList.toggle('on',+b.dataset.model===n));
   $('#model').innerHTML=`<div class="row between"><h3>${m.title}</h3><button id="talk">${icon('sound',17)}Nghe mẫu</button></div><div class="prose" lang="en">${esc(m.body)}</div>`;
   $('#talk').onclick=()=>speakText(m.body,$('#talk'));
 }
 $$('[data-model]').forEach(b=>b.onclick=()=>choose(+b.dataset.model));choose(0);
 const update=()=>$('#complete').textContent=state.done[key]?'Đã luyện · Bỏ đánh dấu':'Đánh dấu đã luyện';
 $('#complete').onclick=()=>{state.done[key]=!state.done[key];save();update()};update();
}
function personal(){
 remember('intro','Giới thiệu bản thân');
 app.innerHTML=introTitle('Speaking · Part 1','Giới thiệu bản thân','Điền thông tin bằng tiếng Anh. Có thể dùng biệt danh, không cần ghi địa chỉ cụ thể.',jump('#speak','10 chủ đề'))+
 `<div class="personal"><section class="panel">
   <div class="row between"><h3>Thông tin của bạn</h3>${guest()?'':'<button id="fillProfile" class="slim">Điền từ hồ sơ</button>'}</div><div class="fields">${Object.entries(INTRO.fields).map(([key,[label,h]])=>`<label><span>[${key}]</span> ${label}<input maxlength="120" data-field="${key}" value="${esc(state.fields[key]||'')}" placeholder="${esc(h)}" autocomplete="off"></label>`).join('')}</div>
   <button class="danger" id="clearIntro">Xóa nội dung điền</button>
  </section><section class="panel preview"><div class="row between"><h3>Bài nói của bạn</h3><span id="filled" class="tag"></span></div>
  <div id="bio" lang="en" class="prose"></div><p class="hint">Thay lời chào theo buổi thi. Có thể thêm một kỷ niệm ngắn về sở thích và một lý do chọn ngành để nói khoảng hai phút.</p>
  <button id="download" class="primary">Tải bài giới thiệu</button><p class="sub">Thông tin điền lưu trong hồ sơ trên trình duyệt này. Xóa nội dung sau khi luyện nếu dùng máy chung.</p>
 </section></div>`;
 let full;
 function preview(){
   full=INTRO.text.replace(/\[(\w+)\]/g,(s,k)=>state.fields[k]?.trim()||s);
   if(/^(eighth|eleventh|8th|11th)$/i.test(state.fields.year?.trim()))full=full.replace('I’m a ','I’m an ');
   $('#bio').innerHTML=slotText(full);$('#filled').textContent=Object.keys(INTRO.fields).filter(k=>state.fields[k]?.trim()).length+'/'+Object.keys(INTRO.fields).length+' ô';
 }
 $$('[data-field]').forEach(f=>f.oninput=()=>{state.fields[f.dataset.field]=f.value;preview();save()});preview();
 if($('#fillProfile'))$('#fillProfile').onclick=()=>{
   let n=0;
   $$('[data-field]').forEach(el=>{
     const key=el.dataset.field;
     if(!el.value.trim()&&['name','class','university','major','year'].includes(key)&&user[key]){
       state.fields[key]=el.value=user[key];n++;
     }
   });
   preview();save();notify(n?'Đã điền '+n+' ô trống. Hãy kiểm tra lại cách viết tiếng Anh.':'Không có ô trống phù hợp với hồ sơ.');
 };
 $('#download').onclick=()=>saveText('Autumn-English-intro',full);
 $('#clearIntro').onclick=()=>ask('Xóa nội dung điền?', 'Đưa riêng phần giới thiệu về khung trống.', 'Xóa',()=>{state.fields={};save();personal()});
}
