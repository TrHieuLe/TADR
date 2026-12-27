'use strict';
let syncing=false;
function go(route){if(location.hash==='#'+route)render();else location.hash=route}
function render(){
  stopDownload();
  window.speechSynthesis?.cancel();
  if(!guest()){
    if(!Access.owns(user.id)){Access.reload();return}
    clearInterval(timer);
  }
  const requested=location.hash.slice(1);
  const locked=guest()&&!Access.allowed(requested);
  const openAuth=guest()&&(locked||requested==='login'||requested==='register');
  const route=openAuth?'home':requested;
  if(openAuth)history.replaceState(null,'','#home');
  if(!guest()&&Access.listeningURL(route)){
    location.replace(Access.listeningURL(route));return;
  }
  let [screen,key]=route.split('/');screen=screen||'home';
  let selected=screen;const index=Number(key||0);
  const g=Object.hasOwn(lookup,key)?lookup[key]:null;
  if(screen==='quiz'&&g)selected=({writing:'write',sample:'sample'})[g.section]||'read';
  if(screen==='letter')selected='write';
  if(['topic','intro'].includes(screen))selected='speak';
  header(selected);
  if(screen==='documents')docs();
  else if(guest())welcome();
  else if(screen==='quiz'&&g)quiz(g);
  else if(screen==='read')reading(['grammar','notices','reading'].includes(key)?key:'grammar');
  else if(screen==='write')writing();
  else if(screen==='speak')speaking();
  else if(screen==='letter'&&Number.isInteger(index)&&LETTERS[index])letter(index);
  else if(screen==='topic'&&Number.isInteger(index)&&TOPICS[index])topic(index);
  else if(screen==='intro')personal();
  else if(screen==='sample')sample();
  else if(screen==='profile')profilePage();
  else if(screen==='progress')progress();
  else home();
  document.title=screen==='home'?'Autumn English · Luyện thi B1':(app.querySelector('h1')?.textContent||'Luyện thi B1')+' · Autumn English';
  window.scrollTo(0,0);
  if(openAuth)account(requested==='register'?'register':'login',null,locked?requested:'');
}
async function start(){
  Access.monitor();
  if(!guest()){
    // Guest pages never request the question banks, answers or grading scripts.
    await Promise.all(['content/quizzes','content/writing','content/letters','content/intro',
      'content/speaking','progress','practice','workshop'].map(file=>Access.load(file+'.js')));
    if(!Access.owns(user.id)){Access.reload();return}
    setupGroups();
  }
  window.addEventListener('hashchange',()=>{$('#dialog').close();render()});
  window.addEventListener('storage',e=>{
    if(guest())return;
    if(e.key==='ae1:ket:'+user.id && ['','#home','#profile','#progress'].includes(location.hash))render();
    if(e.key==='ae1:'+user.id&&!volatile){
      state={...schema(),...read(user.id,{})};
      syncing=true;try { render() } finally { syncing=false }
    }
  });
  render();
}
start().catch(err=>{console.error(err);Access.loadError()});
