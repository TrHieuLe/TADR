/* One local session for the home page, KET and printed solutions.
   This is an interface restriction, not server-side authentication. */
'use strict';
const Access=(()=>{
  const fallback=()=>({id:'default',name:'Khách'});
  function read(key,defaultValue){
    try{return JSON.parse(localStorage.getItem('ae1:'+key))??defaultValue}
    catch{return defaultValue}
  }
  function profiles(){
    const list=read('profiles',[]);
    return [fallback(),...(Array.isArray(list)?list:[]).filter(p=>
      p&&typeof p.id==='string'&&/^u\d+$/.test(p.id)&&typeof p.name==='string'&&p.name.trim())];
  }
  function member(){
    const id=read('user','default');
    if(id==='default')return null;
    return profiles().find(p=>p.id===id&&typeof p.class==='string'&&p.class.trim())||null;
  }
  const active=member();
  function owns(id){return !!id&&id!=='default'&&active?.id===id&&member()?.id===id}
  function allowed(route){
    return ['','home','documents','login','register'].includes(route);
  }
  function listeningURL(route){
    if(route==='answers')return 'listen/dap-an.html';
    if(route==='listen')return 'listen/index.html';
    if(/^listen\/the-nho(?:-[123])?$/.test(route))return 'listen/index.html#'+route.slice(7);
    return '';
  }
  function requestLogin(key){
    const deck=/^#the-nho(?:-[123])?$/.test(location.hash)?'/'+location.hash.slice(1):'';
    location.replace('../index.html#'+(key==='answers'?'answers':'listen'+deck));
  }
  function reload(){
    document.documentElement.classList.add('ae-suspended');
    document.querySelectorAll('audio').forEach(audio=>audio.pause());
    window.speechSynthesis?.cancel();
    location.reload();
  }
  function monitor(){
    window.addEventListener('storage',e=>{
      if(e.key===null||e.key==='ae1:user'||e.key==='ae1:profiles')reload();
    });
    // Never display the preceding student's exercise on a cached history entry.
    window.addEventListener('pagehide',e=>{
      if(e.persisted&&active)document.documentElement.classList.add('ae-suspended');
    });
    window.addEventListener('pageshow',e=>{
      if(e.persisted&&(active||member()))reload();
    });
  }
  function load(file){
    return new Promise((resolve,reject)=>{
      const node=document.createElement('script');
      node.src=file;node.async=false;
      node.onload=resolve;node.onerror=()=>reject(new Error(file));
      document.head.append(node);
    });
  }
  function loadError(){
    const el=document.querySelector('#app')||document.body;
    el.innerHTML='<p role="alert">Không mở được bài học. Kiểm tra kết nối hoặc giải nén đầy đủ thư mục TADR.</p><button type="button">Thử lại</button>';
    el.querySelector('button').onclick=()=>location.reload();
  }
  return {active,read,profiles,member,owns,allowed,listeningURL,requestLogin,monitor,reload,load,loadError};
})();
