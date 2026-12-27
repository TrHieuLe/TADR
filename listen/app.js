const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])), letters='ABCDEFGH';
const profile=Access.active.id;
const STORAGE_KEY='ae1:ket:'+profile;
function freshState(resetId=0){
  return {answers:{},results:{},cardReview:{},last:DATA[0].id,part:1,resetId};
}
let st=freshState();
try{Object.assign(st,JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'))}catch(e){}
let id=st.last,part=st.part,mode='practice',flashList=[],flashIndex=0;
function save(){
  if(!Access.owns(profile)){Access.reload();return false}
  let saved=true;
  st.updated=Date.now();
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(st))}catch(e){saved=false}
  status();
  return saved;
}
const test=()=>DATA.find(d=>d.id===id)||DATA[0];
const key=(tid,p,i)=>tid+'-'+p+'-'+i;
function status(){if(routeReady)updateLink();updateDeckButtons();let count=Object.values(st.results).filter(x=>x===true).length;$('#prog').style.width=(count/180*100)+'%';$('#progressBar').setAttribute('aria-valuenow',count);$('#progressText').textContent=count+'/180 câu đã làm đúng';document.querySelectorAll('.testbutton').forEach(b=>{b.classList.toggle('selected',mode==='practice'&&b.dataset.id===id);let k=b.dataset.id;let n=Object.keys(st.results).filter(x=>x.startsWith(k+'-')&&st.results[x]).length;b.title=n+'/15 câu đúng';});}
function nav(){let h='';for(let k=5;k<=7;k++){h+='<h3>KET '+k+'</h3><div class="tests">';for(let t=1;t<=4;t++)h+='<button class="testbutton" data-id="'+k+t+'">Test '+t+'</button>';h+='</div>'}$('#nav').innerHTML=h;document.querySelectorAll('.testbutton').forEach(b=>b.onclick=()=>{id=b.dataset.id;part=1;render();window.scrollTo(0,0)});status()}
let ans=(d,p,i)=>st.answers[key(d.id,p,i)]||'';
function put(d,p,i,a){st.answers[key(d.id,p,i)]=a;delete st.results[key(d.id,p,i)];save();if($('#score')) $('#score').textContent='Chưa chấm điểm';let el=$('#q'+i);if(el){el.querySelectorAll('.good,.bad').forEach(x=>x.classList.remove('good','bad'));let f=el.querySelector('.feedback');if(f)f.classList.remove('visible')}}
function pick(d,p,i,a,label,img){let cur=ans(d,p,i);return '<label class="pick">'+(img?'<img alt="Hình '+a+'" src="'+img+'">':'')+'<input type="radio" name="q'+i+'" value="'+a+'" '+(cur===a?'checked':'')+'><span class="choiceletter">'+a+'</span>'+(label?'<span>'+esc(label)+'</span>':'')+'</label>'}
function render(persist=true){mode='practice';let d=test();id=d.id;st.last=id;st.part=part;if(persist)save();const names=['Chọn hình','Nối từ A–H','Trắc nghiệm'];let qs=d['p'+part],h='<div class="panel"><div class="title"><div><span class="pill">KET '+id[0]+' · Test '+id[1]+'</span><h2>Part '+part+' — '+names[part-1]+'</h2></div><div class="test-tools"><span class="muted">Câu '+(part*5-4)+'–'+(part*5)+'</span><button class="reset-test" id="resetTest" type="button"></button></div></div><div class="tabs">'+names.map((s,i)=>'<button data-p="'+(i+1)+'" class="'+(part===i+1?'selected':'')+'">Part '+(i+1)+' · '+s+'</button>').join('')+'</div><div class="audioBox"><strong>Audio '+id+part+'</strong><audio id="audio" controls preload="metadata" src="audio/'+id+part+'.mp3"></audio><div class="row"><label>Tốc độ <select id="rate"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label><button id="restart" class="smallbtn">Nghe lại từ đầu</button>'+(d.times[String(part)]?.length?'<button id="skip" class="smallbtn">Tới phần hội thoại</button>':'')+'</div></div><details class="docs"><summary>Xem đề gốc (PDF scan)</summary>'+Array.from({length:part===1?2:1},(_,i)=>'<img loading="lazy" alt="Đề gốc trang '+(i+1)+'" src="img/'+id+'p'+part+'-'+(i+1)+'.jpg">').join('')+'</details>';
if(part===1)h+='<p class="muted">Nghe 5 hội thoại ngắn và tích trực tiếp vào hình A, B hoặc C.</p>';
if(part===2)h+='<h3>'+esc(d.p2title)+'</h3><p>'+esc(d.p2prompt)+'</p><div class="matchopts">'+d.p2opts.map((o,i)=>'<div><b>'+letters[i]+'.</b> '+esc(o)+'</div>').join('')+'</div><p class="muted">Ví dụ: '+esc(d.p2example[0])+' = '+d.p2example[1]+' ('+esc(d.p2opts[letters.indexOf(d.p2example[1])])+'). Chọn đáp án hoặc nhập chữ A–H.</p>';
if(part===3)h+='<h3>'+esc(d.p3title)+'</h3><p>'+esc(d.p3prompt)+'</p>';
h+='</div>';qs.forEach((q,i)=>{const no=(part-1)*5+i+1;h+='<div class="question" id="q'+i+'"><h3><span class="num">'+no+'</span>'+esc(q.q)+'</h3>';if(part===2){let v=ans(d,part,i);h+='<div class="matchq"><select data-i="'+i+'" aria-label="Đáp án câu '+no+'"><option value="">Chọn đáp án</option>'+d.p2opts.map((o,j)=>'<option value="'+letters[j]+'" '+(v===letters[j]?'selected':'')+'>'+letters[j]+' — '+esc(o)+'</option>').join('')+'</select><label>Hoặc nhập: <input data-i="'+i+'" aria-label="Nhập chữ câu '+no+'" maxlength="1" value="'+esc(v)+'"></label></div>'}
else h+='<div class="choices">'+Array.from('ABC',(a,j)=>pick(d,part,i,a,part===3?q.options[j]:'',part===1?q.images[j]:null)).join('')+'</div>';
if(part===1&&d.times['1']?.[i])h+='<button class="smallbtn listen" data-i="'+i+'" style="margin-top:8px">Nghe câu '+no+'</button>';
h+='<div class="feedback" aria-live="polite"></div></div>'});
h+='<div class="actions"><span class="score" id="score">Chưa chấm điểm</span><button id="check" class="primary">Chấm 5 câu</button><button id="show">Xem đáp án</button><button id="reset">Làm lại 5 câu</button><button id="next">Phần tiếp</button></div><p class="source">Đối chiếu: <a target="_blank" rel="noopener" href="https://englishpracticetest.net/practice-listening-test-for-a2-with-answer-and-audioscript-test-'+d.source+'/">Transcript test '+d.source+'</a></p>';
$('#content').innerHTML=h;
bindTestReset(d.id);
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{part=+b.dataset.p;render();window.scrollTo(0,0)});
let au=$('#audio');$('#rate').onchange=e=>au.playbackRate=+e.target.value;$('#restart').onclick=()=>{au.currentTime=0;au.play()};let seek=t=>{au.currentTime=t;au.play()};if($('#skip'))$('#skip').onclick=()=>seek(Math.max(0,d.times[String(part)][0][0]));document.querySelectorAll('.listen').forEach(b=>b.onclick=()=>seek(d.times['1'][+b.dataset.i][0]));
document.querySelectorAll('input[type=radio]').forEach(el=>el.onchange=()=>put(d,part,+el.name.slice(1),el.value));
document.querySelectorAll('.matchq select').forEach(el=>el.onchange=()=>{put(d,part,+el.dataset.i,el.value);el.parentNode.querySelector('input').value=el.value});
document.querySelectorAll('.matchq input').forEach(el=>el.oninput=()=>{let v=el.value.toUpperCase().replace(/[^A-H]/g,'');el.value=v;el.closest('.matchq').querySelector('select').value=v;put(d,part,+el.dataset.i,v)});
$('#check').onclick=()=>grade(false);$('#show').onclick=()=>grade(true);$('#reset').onclick=()=>{qs.forEach((q,i)=>{delete st.answers[key(id,part,i)];delete st.results[key(id,part,i)]});save();render()};$('#next').onclick=()=>{if(part<3)part++;else{id=DATA[(DATA.findIndex(x=>x.id===id)+1)%DATA.length].id;part=1}render();window.scrollTo(0,0)};status();
}
function correctText(d,p,q){return q.a+(p===2?' — '+d.p2opts[letters.indexOf(q.a)]:p===3?' — '+q.options[letters.indexOf(q.a)]:'')}
function grade(show){let d=test(),qs=d['p'+part],points=0,unanswered=0;qs.forEach((q,i)=>{let a=ans(d,part,i),right=a===q.a;if(right)points++;if(!a)unanswered++;let el=$('#q'+i),f=el.querySelector('.feedback');if(!show){st.results[key(id,part,i)]=right;delete st.cardReview[key(id,part,i)]}f.className='feedback visible'+(!right&&!show?' wrong':'');f.innerHTML='<b>'+(show?'Đáp án':right?'✓ Chính xác':a?'✗ Chưa đúng':'Chưa chọn')+': '+esc(correctText(d,part,q))+'</b><br><strong>Giải thích</strong> · '+esc(q.note);el.querySelectorAll('.pick').forEach(l=>{let v=l.querySelector('input').value;l.classList.toggle('good',v===q.a);l.classList.toggle('bad',v===a&&!right)})});$('#score').textContent=show?'Đang xem đáp án':points+'/5 đúng'+(unanswered?' · '+unanswered+' chưa chọn':'');save()}
function overview(){mode='overview';status();let h='<div class="panel"><h2>Bảng đáp án 180 câu</h2><p>Đọc từng cụm 5 chữ, sau đó che bảng và tự nhắc lại. Bấm tên đề để mở bài.</p><div style="overflow:auto"><table class="keytable"><thead><tr><th>Đề</th><th>Part 1<br>1–5</th><th>Part 2<br>6–10</th><th>Part 3<br>11–15</th></tr></thead><tbody>'+DATA.map(d=>'<tr><td><button class="smallbtn" data-open="'+d.id+'">KET '+d.id[0]+' / T'+d.id[1]+'</button></td>'+d.keys.map(k=>'<td class="keys">'+k+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p><a href="dap-an.html" target="_blank">Mở tài liệu giải thích đầy đủ (in / lưu PDF)</a></p></div>';$('#content').innerHTML=h;document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{id=b.dataset.open;part=1;render()})}
function listAll(){return DATA.flatMap(d=>[1,2,3].flatMap(p=>d['p'+p].map((q,i)=>({d,p,q,i}))))}
const cardKey = x => key(x.d.id,x.p,x.i);
function needsReview(x){
  const k = cardKey(x);
  return (st.cardReview[k] ?? st.results[k]) === false;
}
function updateDeckButtons(){
  const number = listAll().filter(needsReview).length;
  $('#wrong').textContent = 'Ôn câu sai' + (number ? ' ('+number+')' : '');
  for (const name of ['wrong','flash']) {
    $('#'+name).classList.toggle('selected',mode===name);
  }
}
function testLabel(tid){
  return 'KET '+tid[0]+' · Test '+tid[1];
}
function testKeys(tid){
  return listAll().filter(x=>x.d.id===tid).map(cardKey);
}
function resetSummary(tid){
  const keys=testKeys(tid);
  const filled=keys.filter(k=>st.answers[k]).length;
  const correct=keys.filter(k=>st.results[k]===true).length;
  const total=Object.values(st.results).filter(v=>v===true).length;
  return {filled,correct,total};
}
function clearTest(tid){
  for(const k of testKeys(tid)){
    delete st.answers[k];
    delete st.results[k];
    delete st.cardReview[k];
  }
}
function showResetNotice(message){
  const note=$('#resetNotice');
  note.textContent=message;
  note.hidden=false;
  clearTimeout(showResetNotice.timer);
  showResetNotice.timer=setTimeout(()=>{note.hidden=true},4500);
}
function showResetDialog({title,details,progress,warning,confirmText,onConfirm}){
  const dialog=$('#resetDialog');
  $('#resetHeading').textContent=title;
  $('#resetDetails').textContent=details;
  $('#resetProgress').textContent=progress;
  $('#resetWarning').textContent=warning;
  $('#confirmReset').textContent=confirmText;
  $('#cancelReset').onclick=()=>dialog.close();
  $('#confirmReset').onclick=()=>{
    dialog.close();
    onConfirm();
  };
  dialog.showModal();
  $('#cancelReset').focus();
}
function bindTestReset(tid){
  const button=$('#resetTest');
  button.textContent='Đặt lại '+testLabel(tid);
  button.onclick=()=>{
    const {filled,correct,total}=resetSummary(tid);
    showResetDialog({
      title:'Đặt lại '+testLabel(tid)+'?',
      details:'Bạn đã điền '+filled+'/15 câu. Thao tác này sẽ xóa đáp án, kết quả chấm và các đánh dấu ôn lại của cả 3 Part trong đề này.',
      progress:correct?'Tiến độ từ '+total+'/180 xuống '+(total-correct)+'/180 câu đúng.':'Tiến độ giữ nguyên ở '+total+'/180 câu đúng.',
      warning:'11 đề còn lại vẫn giữ nguyên.',
      confirmText:'Đặt lại 15 câu',
      onConfirm:()=>{
        clearTest(tid);
        const saved=save();
        if(mode==='practice'){
          render(false);
        }else{
          if(mode==='wrong'){
            const next=flashList.slice(flashIndex).find(needsReview);
            flashList=flashList.filter(needsReview);
            flashIndex=next?flashList.indexOf(next):0;
          }
          renderFlash();
        }
        showResetNotice(saved?'Đã đặt lại '+testLabel(tid)+'. Còn '+(total-correct)+'/180 câu đúng.':'Đã đặt lại trong tab này. Trình duyệt không lưu được thay đổi.');
      }
    });
  };
}
function startOver(nextState){
  if($('#resetDialog').open) $('#resetDialog').close();
  st=nextState;
  id=st.last;
  part=st.part;
  flashList=[];
  flashIndex=0;
  deckPart=0;
  deckMixed=false;
  render(false);
  window.scrollTo(0,0);
}
function askResetAll(){
  const filled=Object.values(st.answers).filter(Boolean).length;
  const correct=Object.values(st.results).filter(v=>v===true).length;
  showResetDialog({
    title:'Đặt lại toàn bộ 12 đề?',
    details:'Cả 180 câu sẽ trở về trạng thái chưa làm. Web sẽ xóa các câu trả lời, kết quả chấm, danh sách câu sai và đánh dấu thẻ nhớ trên trình duyệt này.',
    progress:'Đã điền '+filled+'/180 câu. Tiến độ sẽ về 0/180 câu đúng (hiện có '+correct+').',
    warning:'Bạn sẽ bắt đầu lại từ KET 5 · Test 1 · Part 1. Không thể hoàn tác.',
    confirmText:'Đặt lại 180 câu',
    onConfirm:()=>{
      startOver(freshState(Date.now()));
      if(save()) showResetNotice('Đã đặt lại cả 12 đề. Tiến độ hiện là 0/180.');
      else showResetNotice('Đã đặt lại trong tab này. Trình duyệt không lưu được thay đổi.');
    }
  });
}
function updateLink(){
  const hash=mode==='flash'?'#the-nho'+(deckPart?'-'+deckPart:''):'';
  if(location.hash!==hash){
    try{history.replaceState(null,'',location.pathname+location.search+hash)}catch(e){}
  }
}
function openLocation(){
  const route=location.hash.match(/^#the-nho(?:-([123]))?$/);
  if(route) makeFlash(false,Number(route[1])||0);
  else render();
}
let deckPart=0, deckMixed=false;
const partTypes=['Tất cả','Chọn hình','Nối từ','Trắc nghiệm'];
function filteredCards(cards, scope, wrongOnly){
  return cards.filter(x=>(scope===0 || x.p===scope) && (!wrongOnly || needsReview(x)));
}
function shuffleDeck(deck, previous){
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  // Make a reshuffle immediately visible, even in a short review deck.
  if(deck.length>1 && previous && cardKey(deck[0])===cardKey(previous)){
    const j=1+Math.floor(Math.random()*(deck.length-1));
    [deck[0],deck[j]]=[deck[j],deck[0]];
  }
}
function makeFlash(wrongOnly,scope=0){
  mode=wrongOnly?'wrong':'flash';
  deckPart=[1,2,3].includes(scope)?scope:0;
  deckMixed=false;
  flashList=filteredCards(listAll(),deckPart,wrongOnly);
  flashIndex=0;
  renderFlash();
}
function deckHeader(){
  const wrongOnly=mode==='wrong';
  const list=filteredCards(listAll(),0,wrongOnly);
  const tabs=partTypes.map((type,n)=>{
    const count=filteredCards(list,n,false).length;
    return `<button type="button" data-scope="${n}" aria-pressed="${deckPart===n}">
      <strong>${n?'Part '+n:type}</strong>
      <span>${n?type+' · ':''}${count} câu</span></button>`;
  }).join('');
  const pos=flashList.length?flashIndex+1:0;
  return `<div class="title"><h2>${wrongOnly?'Ôn câu sai':'Ôn thẻ nhớ'}</h2>
        <span class="pill" aria-live="polite">${pos} / ${flashList.length}</span></div>
    <div class="deck-filter" role="group" aria-label="Chọn phần để ôn">${tabs}</div>
    <div class="deck-tools">
      <span class="deck-order">${deckMixed?'Đã trộn':'Theo thứ tự đề'}</span>
      ${deckMixed?'<button class="link-action" id="ordered" type="button">Khôi phục thứ tự</button>':''}
      <button class="smallbtn" type="button" id="shuffle" ${flashList.length<2?'disabled':''}>${deckMixed?'Trộn lại':'Trộn câu hỏi'}</button>
    </div>`;
}
function bindDeckHeader(){
  const wrongOnly=mode==='wrong';
  document.querySelectorAll('[data-scope]').forEach(button=>{
    button.onclick=()=>{
      const scope=Number(button.dataset.scope);
      if(scope!==deckPart) makeFlash(wrongOnly,scope);
    };
  });
  if($('#ordered')) $('#ordered').onclick=()=>makeFlash(wrongOnly,deckPart);
  $('#shuffle').onclick=()=>{
    const current=flashList[flashIndex];
    if(wrongOnly) flashList=flashList.filter(needsReview);
    shuffleDeck(flashList,current);
    flashIndex=0;
    deckMixed=flashList.length>1;
    renderFlash();
  };
  const pane=$('.flash');
  if(pane.getBoundingClientRect().top<0 || matchMedia('(max-width:800px)').matches)
    pane.scrollIntoView({block:'start'});
}
function renderFlash(){
  status();
  if (!flashList.length) {
    const empty=deckPart?'Part '+deckPart+' không còn câu cần ôn':'Không còn câu cần ôn';
    $('#content').innerHTML=`<section class="panel flash">${deckHeader()}<h3>${empty}</h3>
       <div class="row"><button class="primary" id="allcards">Ôn ${deckPart?'Part '+deckPart:'tất cả thẻ'}</button>
       <button id="back">Về luyện đề</button></div></section>`;
    bindDeckHeader();
    $('#allcards').onclick=()=>makeFlash(false,deckPart);
    $('#back').onclick=render;
    return;
  }
  const card = flashList[flashIndex], {d,p,q,i} = card, k = cardKey(card);
  const options = p===1 ? q.images : p===2 ? d.p2opts : q.options;
  const allowed = letters.slice(0,options.length);
  const hint = p===1 ? 'Chọn một hình để mở nút Lật thẻ.' : p===2 ? 'Chọn một từ hoặc nhập chữ A–H.' : 'Chọn một đáp án để mở nút Lật thẻ.';
  const context = p===1 ? '' : '<p class="fc-context">'+esc(d['p'+p+'prompt'])+'</p>';
  const choices = options.map((opt,j)=>{
    const a = letters[j];
    const body = p===1 ? '<img alt="Hình '+a+'" src="'+esc(opt)+'">' : '<span lang="en">'+esc(opt)+'</span>';
    return '<label class="fc-choice"><input type="radio" name="cardAnswer" value="'+a+'">'+
      (p===1?body:'')+'<span class="fc-letter">'+a+'</span>'+(p===1?'':body)+'</label>';
  }).join('');
  $('#content').innerHTML = `
    <section class="panel flash">
      ${deckHeader()}
      <div class="fc-info"><div class="fc-meta">KET ${d.id[0]} · Test ${d.id[1]} · Part ${p} · Câu ${(p-1)*5+i+1}</div><button id="resetTest" class="reset-test" type="button"></button></div>
      ${context}
      <form id="fcForm" autocomplete="off">
        <h3 id="fcQuestion" lang="en">${esc(q.q)}</h3>
        <div class="fc-options fc-p${p}" role="radiogroup" aria-labelledby="fcQuestion">${choices}</div>
        <div class="fc-controls" id="fcControls">
          ${p===2?'<label class="fc-entry">Nhập chữ <input id="fcLetter" autocapitalize="characters" spellcheck="false" autocomplete="off" maxlength="1" placeholder="A–H" aria-label="Nhập đáp án A đến H"></label>':''}
          <span id="fcHint" aria-live="polite">${hint}</span>
          <button id="reveal" class="primary" type="submit" disabled>Lật thẻ</button>
        </div>
        <div id="fcResult" role="status" aria-live="polite"></div>
        <div id="fcAfter" hidden>
          <button type="button" id="again">Thử lại</button>
          <button type="button" id="not">Chưa nhớ</button>
          <button type="button" id="yes" class="primary">Đã nhớ</button>
        </div>
      </form>
      <div class="fc-nav">
        <button class="smallbtn" id="prevf">Thẻ trước</button>
        <button class="smallbtn" id="nextf">Thẻ tiếp</button>
      </div>
    </section>`;
  bindDeckHeader();
  bindTestReset(d.id);
  const form = $('#fcForm'), inputs = [...form.querySelectorAll('[name=cardAnswer]')];
  const entry = $('#fcLetter'), flip = $('#reveal'), message = $('#fcHint');
  let choice = '', revealed = false;
  function select(value){
    if (revealed) return;
    choice = value && allowed.includes(value) ? value : '';
    for (const el of inputs) el.checked = el.value === choice;
    if (entry) entry.value = choice;
    flip.disabled = !choice;
    message.textContent = choice ? 'Bạn chọn '+choice+'. Có thể đổi trước khi lật.' : hint;
  }
  inputs.forEach(el=>el.onchange=()=>select(el.value));
  if (entry) {
    entry.onfocus = ()=>entry.select();
    entry.onclick = ()=>entry.select();
    entry.oninput = ()=>{
      select(entry.value.trim().toUpperCase());
      entry.select();
    };
  }
  form.onsubmit = e=>{
    e.preventDefault();
    if (revealed || !choice || !allowed.includes(choice)) return;
    revealed = true;
    const right = choice === q.a;
    for (const el of inputs) {
      el.disabled = true;
      const active = el.value===choice, correct = el.value===q.a;
      el.parentElement.classList.toggle('good',correct);
      el.parentElement.classList.toggle('bad',active && !right);
      if (correct || active) {
        el.parentElement.querySelector('.fc-letter').textContent = el.value+(correct?' ✓':' ✕');
      }
    }
    if (entry) entry.disabled = true;
    flip.disabled = true;
    $('#fcControls').hidden = true;
    const result = $('#fcResult');
    result.className = 'feedback visible'+(right?'':' wrong');
    const verdict = right?'Đúng rồi!':'Chưa đúng. Bạn chọn '+choice+'.';
    result.innerHTML = '<b>'+verdict+'</b> Đáp án đúng là <strong>'+esc(correctText(d,p,q))+'</strong>.<div>'+esc(q.note)+'</div>';
    $('#fcAfter').hidden = false;
    $('#not').hidden = !right;
    $('#yes').hidden = !right;
    if (!right) $('#nextf').classList.add('primary');
    st.cardReview[k] = right;
    save();
    const toFocus = right ? $('#yes') : $('#nextf');
    toFocus.focus({preventScroll:true});
    if (toFocus.getBoundingClientRect().bottom > innerHeight-10) toFocus.scrollIntoView({block:'nearest'});
  };
  function move(step){
    let next = flashIndex+step;
    if (mode==='wrong' && !needsReview(card)) {
      flashList.splice(flashIndex,1);
      if (step>0) next--;
    }
    flashIndex=flashList.length ? (next+flashList.length)%flashList.length : 0;
    renderFlash();
  }
  $('#prevf').onclick = ()=>move(-1);
  $('#nextf').onclick = ()=>move(1);
  $('#again').onclick = renderFlash;
  $('#not').onclick = ()=>{st.cardReview[k]=false;save();move(1)};
  $('#yes').onclick = ()=>move(1);
}
function plan(){mode='plan';status();$('#content').innerHTML='<div class="panel"><h2>Kế hoạch cấp tốc 180 phút</h2><p class="note">Không cố nghe hết 36 file ở tốc độ thường. Ưu tiên nhận diện đề, tự nhớ, sửa câu sai và nghe đoạn chưa chắc.</p><table class="keytable"><tr><th>Thời lượng</th><th>Việc cần làm</th></tr><tr><td>0–15 phút</td><td>Đọc bảng đáp án, phân biệt mỗi test theo chủ đề Part 2/3.</td></tr><tr><td>15–60 phút</td><td>12 đề Part 1: nhìn hình, tự chọn A/B/C rồi chấm. Nhớ vật, thời gian, giá tiền thật sự được chọn.</td></tr><tr><td>60–105 phút</td><td>Part 2: ghép tên với từ khóa có nghĩa; đọc thành từng cặp và che đáp án.</td></tr><tr><td>105–145 phút</td><td>Part 3: đọc câu hỏi, tự chọn đáp án; nghe lại câu sai. Chú ý phủ định và sự thay đổi kế hoạch.</td></tr><tr><td>145–160 phút</td><td>Ôn câu sai và trộn thẻ nhớ để tránh thuộc theo thứ tự.</td></tr><tr><td>160–180 phút</td><td>Ôn lại số, giờ, ngày và từ khóa; nghỉ ngắn, chuẩn bị đi thi.</td></tr></table><h3>Ba dạng câu</h3><p><b>Part 1:</b> nhìn 3 hình, đặt tên mỗi hình trước khi nghe; không chọn vội khi nghe thấy từ đầu tiên.</p><p><b>Part 2:</b> đọc tên theo thứ tự; phân biệt thông tin đã thay đổi bằng but, instead, actually; không dùng đáp án ví dụ.</p><p><b>Part 3:</b> gạch từ khóa khác nhau trong 3 đáp án; nghe cả câu hỏi, người nói và mốc thời gian; ưu tiên lựa chọn cuối.</p></div>'}
$('#resetAll').onclick=askResetAll;
$('#overview').onclick=overview;$('#flash').onclick=()=>makeFlash(false);$('#wrong').onclick=()=>makeFlash(true);$('#plan').onclick=plan;
let routeReady=false;
nav();
routeReady=true;
window.addEventListener('hashchange',openLocation);
// Keep scores from another open tab when returning to an older practice page.
window.addEventListener('storage',event=>{
  if(event.key!==STORAGE_KEY || !event.newValue) return;
  let incoming;
  try{incoming=JSON.parse(event.newValue)}catch(e){return}
  if(!incoming?.answers || !incoming.results) return;
  // Clear revealed cards and stale form fields in other tabs after a full reset.
  if((incoming.resetId||0)>(st.resetId||0)){
    startOver({...freshState(),...incoming});
    showResetNotice('Đã đặt lại toàn bộ từ một tab khác.');
    return;
  }
  if((incoming.resetId||0)<(st.resetId||0)) return;
  const changed=testKeys(id).some(k=>incoming.answers[k]!==st.answers[k] || incoming.results[k]!==st.results[k]);
  st.answers=incoming.answers;
  st.results=incoming.results;
  st.cardReview=incoming.cardReview||{};
  if(mode==='practice' && changed){
    render(false);
  }else if(mode==='wrong'){
    const current=flashList[flashIndex];
    flashList=filteredCards(listAll(),deckPart,true);
    if(deckMixed) shuffleDeck(flashList);
    flashIndex=current?Math.max(0,flashList.findIndex(x=>cardKey(x)===cardKey(current))):0;
    renderFlash();
  }else status();
});
openLocation();
