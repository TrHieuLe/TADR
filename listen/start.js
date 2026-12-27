'use strict';
(async function startListening(){
  const page=document.body.dataset.memberPage;
  Access.monitor();
  if(!Access.owns(Access.active?.id)){
    Access.requestLogin(page);return;
  }
  // Mount inert markup only after validating the current name/class profile.
  const template=document.querySelector('#memberPage');
  template.replaceWith(template.content);
  if(page==='answers'){
    await Access.load('answers.js');
  }else{
    await Access.load('data.js');
    if(!Access.owns(Access.active.id)){Access.reload();return}
    await Access.load('app.js');
  }
})().catch(err=>{console.error(err);Access.loadError()});
