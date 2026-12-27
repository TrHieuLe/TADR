// Local profiles are for convenience on a shared computer, not authenticated accounts.
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const letters = 'ABCDEFGH';
const groups=[],lookup=Object.create(null);
function setupGroups(){
  groups.splice(0,groups.length,...QUIZZES,...WRITING);
  groups.forEach(g=>lookup[g.id]=g);
}
if(typeof QUIZZES!=='undefined'&&typeof WRITING!=='undefined')setupGroups();
const lengthOf = s => (s.match(/[A-Za-zÀ-ỹ0-9]+(?:['’-][A-Za-zÀ-ỹ0-9]+)*/gu)||[]).length;
const read=Access.read;
let volatile=false;
function write(key, data) {
  if(key!=='user'&&key!=='profiles'&&(!Access.owns(user.id)||![user.id,'ket:'+user.id].includes(key)))return false;
  try {localStorage.setItem('ae1:'+key,JSON.stringify(data));return true;}
  catch {if(!volatile) notify('Trình duyệt đang chặn lưu dữ liệu. Bài hiện tại chỉ được giữ trong tab này.');volatile=true;if($('#storage'))$('#storage').textContent='Chưa thể lưu lâu dài';return false;}
}
let profiles=Access.profiles();
let user=Access.active||profiles[0];
const schema=()=>({entries:{},drafts:{},done:{},fields:{},last:'',lastTitle:''});
let state=Access.active?{...schema(),...read(user.id,{})}:schema();
const save=()=>write(user.id,state);
const ket=()=>Access.owns(user.id)?read('ket:'+user.id,{}):{};
const entries=(id)=>state.entries[id]??={};
function remember(route,title){if(syncing||!Access.owns(user.id))return;if(state.last===route&&state.updated>=(ket().updated||0))return;state.last=route;state.lastTitle=title;state.updated=Date.now();save();}
function notify(message) {
  const n=$('#toast'); n.textContent=message; n.hidden=false;clearTimeout(notify.timer);
  notify.timer=setTimeout(()=>n.hidden=true,3600);
}
function popup(html) {
  const d=$('#dialog'); d.removeAttribute('aria-labelledby'); d.innerHTML=html;
  if(!d.open)d.showModal();
  d.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>d.close());
}
function ask(title,body,ok,fn) {
  popup(`<h2>${esc(title)}</h2><p>${esc(body)}</p><div class="row end"><button data-close autofocus>Hủy</button><button class="danger" id="approve">${esc(ok)}</button></div>`);
  $('#approve').onclick=()=>{$('#dialog').close();fn()};
}
function result(g){
  const all=Object.values(entries(g.id));
  return {done:all.filter(x=>x.graded&&x.value).length,ok:all.filter(x=>x.graded&&x.ok).length,filled:all.filter(x=>x.value).length,total:g.items.length};
}
function stats(){
  const sum=arr=>arr.reduce((a,g)=>a+result(g).ok,0);
  const k=Object.values(ket().results||{}).filter(Boolean).length;
  return [[k,180,'câu đúng'],[sum(QUIZZES.filter(g=>g.section!=='sample')),190,'câu đúng'],[sum(WRITING),90,'câu khớp mẫu'],[TOPICS.filter((_,i)=>state.done['t'+i]).length,10,'chủ đề đã luyện']];
}
