'use strict';
// Recognise common variants, but preserve negatives and other meaning-bearing words.
function normal(s){
  let text=s.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'")
    .replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'can not').replace(/\bcannot\b/g,'can not')
    .replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/'re\b/g,' are')
    .replace(/\b(i|you|he|she|it|we|they)'d (?=have |get |take |understand |be |look )/g,'$1 would ')
    .replace(/\b(he|she|it|janet|mary|uncle|sister)'s (?=been |played |worked |taken |gone |bought )/g,'$1 has ')
    .replace(/\bthere's /g,'there is ').replace(/\b(he|she|it|bill|liverpool|city|venice|antarctica|house)'s /g,'$1 is ')
    .replace(/neighbour/g,'neighbor').replace(/travelling/g,'traveling').replace(/apologise/g,'apologize')
    .replace(/\b(said|told me|told her father|said to me|said to her father) that /g,'$1 ')
    .replace(/\b(five|six|nine|fifteen)\b/g,n=>({five:'5',six:'6',nine:'9',fifteen:'15'}[n]))
    .replace(/[.,!?“”":()–—-]/g,' ').replace(/\s+/g,' ').trim();
  return text;
}
function checkWriting(q,answer){
  const val=normal(answer);
  if(!val) return false;
  return q.answers.some(m=>normal(m)===val || normal(q.prefix+' '+answer)===normal(m));
}
// Find the nearest reference by comparing word sequences, then point to the first mismatch.
function difference(q,value) {
  const raw=normal(value);
  const variants=[raw,normal(q.prefix+' '+value)];
  let best={distance:Infinity};
  for(const model of q.answers){
    const m=normal(model).split(' ');
    for(const v of variants){
      const a=v.split(' ').slice(0,100);
      let row=Array.from({length:m.length+1},(_,i)=>i);
      a.forEach((w,i)=>{
        const next=[i+1];
        m.forEach((x,j)=>next.push(Math.min(row[j]+Number(w!==x),next[j]+1,row[j+1]+1)));
        row=next;
      });
      const distance=row.at(-1);
      if(distance<best.distance)best={a,m,distance,model};
    }
  }
  let i=0;while(i<best.m.length&&best.m[i]===best.a[i])i++;
  return {model:best.model,detail:'Đối chiếu từ vị trí '+(i+1)+' trong câu đầy đủ. Bạn viết “'+(best.a.slice(i,i+3).join(' ')||'hết câu')+'”, mẫu dùng “'+(best.m.slice(i,i+3).join(' ')||'hết câu')+'”.'};
}
function quiz(g){
 const w=g.section==='writing', id=g.id, set=entries(id), audio=g.section==='sample';
 const back=w?'write':audio?'sample':'read/'+g.section;
 const label=w?'Viết lại câu':audio?'Đề nghe mẫu':g.section==='notices'?'Đọc thông báo':g.section==='reading'?'Đề đọc mẫu':'Ngữ pháp và từ vựng';
 const sibling=groups.filter(x=>x.section===g.section), next=sibling[sibling.indexOf(g)+1];
 remember('quiz/'+id,g.title);
 function questionHTML(q,i){
   const e=set[i]||{};
   const opts=q.options?.map((v,j)=>{
     let l=letters[j];
     return `<label class="choice"><input type="radio" name="q${i}" data-i="${i}" value="${l}" ${l===e.value?'checked':''}><span class="letter">${l}</span>${q.images?`<img src="${q.images[j]}" alt="Hình ${l}">`:`<span>${esc(v)}</span>`}</label>`;
   }).join('');
   return `<article class="panel question" id="item${i}"><div class="row between"><b class="tag">Câu ${q.n}</b>${w?`<span class="muted">Gợi ý mở đầu · ${esc(q.prefix)}…</span>`:''}</div><div class="passageLink">
    ${q.text?`<blockquote lang="en">${esc(q.text)}</blockquote>`:''}
    ${g.passage&&!audio?'<button class="slim" data-passage>Đọc lại đoạn văn</button>':''}</div>
    <h3 id="prompt${i}" lang="en">${esc(q.q)}</h3>
    ${w?`<textarea data-i="${i}" maxlength="600" rows="2" aria-labelledby="prompt${i}" placeholder="Viết cả câu hoặc phần sau “${esc(q.prefix)}”" autocomplete="off" spellcheck="false">${esc(e.value)}</textarea>`:
     `<div class="answers ${q.images?'pictures':''} ${id==='b2'?'jobs':''}" role="radiogroup" aria-labelledby="prompt${i}" lang="en">${opts}</div>`}
    <div id="fb${i}" class="explain" hidden></div>
    ${w?`<button class="slim" data-grade="${i}">Kiểm tra câu</button>`:''}
    </article>`;
 }
 app.innerHTML=`<div class="crumb"><a href="#${back}">${label}</a> / ${esc(g.title)}</div><div class="layout">
  <aside class="panel side"><div class="row between"><h3>${g.items.length} câu</h3>${pdf(g.pdf,'Đề gốc')}</div>
   <div id="count"></div><div class="numbers">${g.items.map((q,i)=>`<button type="button" data-jump="${i}" title="Câu ${q.n}">${g.section==='notices'?i+1:q.n}</button>`).join('')}</div>
   <button class="primary" data-mark>Chấm bài</button>
   <button id="retry">Làm lại bài này</button>
   <a href="#${back}" class="file">Chọn bài khác</a>
  </aside><div class="maincol"><div class="panel exercisehead"><div class="over">${label}</div><h1>${esc(g.title)}</h1>
   <p class="sub">${esc(g.pattern|| (audio?'Nghe đoạn ghi âm rồi chọn một đáp án cho mỗi câu.':'Chọn phương án phù hợp nhất cho mỗi câu.'))}</p>
   ${w?'<p class="hint">Viết cả câu hoặc phần sau gợi ý. Hệ thống đối chiếu với các mẫu đã biên soạn. Cách diễn đạt khác vẫn có thể đúng.</p>':''}
   ${audio?`<audio controls preload="metadata" src="${g.audio}"></audio><div class="row"><button id="skip">Tới hội thoại</button><select aria-label="Tốc độ nghe" id="speed">${[0.75,1,1.25,1.5].map(n=>`<option value="${n}" ${n===1?'selected':''}>${n}×</option>`).join('')}</select></div>`:''}
   </div>${g.passage?`<details open class="panel passage"><summary>${audio?'Yêu cầu của đề':'Bài đọc'}</summary><div lang="en">${esc(g.passage)}</div></details>`:''}
   <div id="report" class="panel" hidden aria-live="polite"></div>
   ${g.items.map(questionHTML).join('')}
   <div class="panel row between"><button class="primary" data-mark>Chấm và xem giải thích</button>${next?jump('#quiz/'+next.id,'Bài kế tiếp'):id==='w9'?jump('#letter/0','Viết thư'):jump('#'+back,'Danh sách bài')}</div>
   </div></div>`;
 const jumpTo=i=>$('#item'+i).scrollIntoView({block:'start'});
 function update(){
   const r=result(g);
   $('#count').innerHTML=`${meter(r.filled,r.total)}<small>${r.filled}/${r.total} đã điền · ${r.ok} ${w?'khớp mẫu':'đúng'}</small>`;
   $$('[data-jump]').forEach(b=>{
     const e=set[b.dataset.jump]||{};
     b.className=e.graded?(e.ok?'ok':e.value?'no':''):e.value?'chosen':'';
   });
 }
 function feedback(i){
   const q=g.items[i],e=set[i]||{},el=$('#fb'+i);
   el.hidden=!e.graded;
   $$('#item'+i+' .choice').forEach(ch=>{
     const val=ch.querySelector('input').value;
     ch.classList.toggle('ok',!!e.graded&&q.a.includes(val));
     ch.classList.toggle('no',!!e.graded&&!e.ok&&e.value===val);
   });
   if(!e.graded)return;
   el.className='explain '+(e.ok?'correct':!e.value||w?'review':'incorrect');
   const verdict=!e.value?'Chưa trả lời':e.ok?w?'Đúng theo mẫu':'Chính xác':w?'Chưa khớp mẫu':'Chưa đúng · Bạn chọn '+e.value;
   let content='';
   if(w){
     const diff=e.value&&!e.ok?difference(q,e.value):null;
     const model=diff?.model||q.answers[0];
     content=`<p lang="en"><b>${esc(model)}</b></p>${diff?`<p>${esc(diff.detail)}</p>`:''}${q.answers.length>1?`<details><summary>Cách viết khác</summary>${q.answers.filter(a=>a!==model).map(a=>`<p lang="en">${esc(a)}</p>`).join('')}</details>`:''}`;
   }else{
     content=`<p>Đáp án <b>${[...q.a].map(a=>a+' · '+esc(q.options[letters.indexOf(a)])).join(' hoặc ')}</b></p>`;
   }
   el.innerHTML=`<strong>${esc(verdict)}</strong>${content}<p>${esc(q.why)}</p>`;
 }
 function mark(i){
    const e=set[i]??={value:''},q=g.items[i];
    e.graded=true;e.ok=!!e.value&&(w?checkWriting(q,e.value):q.a.includes(e.value));feedback(i);
 }
 function report(scroll=true){
   const r=result(g),p=$('#report');p.hidden=false;
   const needs=g.items.findIndex((q,i)=>!set[i]?.ok);
   p.innerHTML=`<h2>${r.ok}/${r.total} ${w?'câu khớp mẫu':'câu đúng'}</h2><p>${r.filled-r.ok} ${w?'câu cần đối chiếu':'câu sai'} · ${r.total-r.filled} chưa trả lời</p><div class="row"><button id="first">${needs<0?'Xem lời giải':'Xem câu cần ôn'}</button>${next?jump('#quiz/'+next.id,'Bài kế tiếp','primary'):''}</div>`;
   $('#first').onclick=()=>jumpTo(needs<0?0:needs);
   if(scroll)p.scrollIntoView({block:'start'});
 }
 $$('[data-passage]').forEach((b,i)=>b.onclick=()=>{
   popup(`<div class="row between"><h3>${esc(g.title)}</h3><button data-close autofocus>Về câu ${g.items[i].n}</button></div><div class="prose" lang="en">${esc(g.passage)}</div>`);
 });
 $$('[data-i]').forEach(v=>v.oninput=()=>{
    const i=Number(v.dataset.i);set[i]={value:v.value.trim()}; $('#report').hidden=true;
    state.updated=Date.now();save();feedback(i);update();
 });
 $$('[data-grade]').forEach(b=>b.onclick=()=>{mark(+b.dataset.grade);update();save()});
 $$('[data-jump]').forEach(b=>b.onclick=()=>jumpTo(b.dataset.jump));
 $$('[data-mark]').forEach(b=>b.onclick=()=>{g.items.forEach((_,i)=>mark(i));save();update();report()});
 $('#retry').onclick=()=>ask('Làm lại bài này?',g.title+' sẽ trở về trạng thái chưa làm. Những bài khác vẫn được giữ nguyên.','Làm lại',()=>{delete state.entries[id];save();render()});
 if(audio){
   const audio=$('audio');$('#skip').onclick=()=>{audio.currentTime=g.start;audio.play().catch(()=>notify('Hãy nhấn phát trên thanh nghe.'))};
   $('#speed').onchange=e=>audio.playbackRate=+e.target.value;
 }
 update();g.items.forEach((_,i)=>feedback(i));if(g.items.every((_,i)=>set[i]?.graded))report(false);
}
