/* Shared by main practice, KET and the printable answer key. */
'use strict';
const Autumn = (() => {
  const options = {
    sea: ['Biển + Thu', 'Xanh nước biển và cam lá phong', '#0b639c', 'autumn'],
    night: ['Biển về đêm', 'Xanh đậm, dịu mắt khi học tối', '#0a1c32', 'night'],
    dawn: ['Thu buổi sáng', 'Kem ấm và cam nắng sớm', '#91421b', 'dawn']
  };
  const root = document.documentElement;
  const base = document.currentScript.getAttribute('src').startsWith('../') ? '../' : '';
  const rootLink = base ? '../index.html' : '';
  const author = 'https://web.facebook.com/trhieu.le.HNC';
  const byline = `<a class="ae-author" href="${author}" target="_blank" rel="noopener noreferrer" title="Facebook của TrHieuLe">by TrHieuLe<svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12 12 4M4 4h8v8"/></svg></a>`;
  const identity = `<div class="ae-brand"><a class="ae-name" href="${rootLink}#home"><img src="${base}assets/logo.svg" alt="">Autumn English</a>${byline}</div>`;
  const symbols = {
    sea:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3v18a9 9 0 0 0 0-18',
    dawn:'M7.5 12a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    night:'M20.6 14.5A9 9 0 0 1 9.5 3.4a9 9 0 1 0 11.1 11.1ZM17 2v6m-3-3h6',
    download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    close:'M6 6l12 12M18 6 6 18', arrow:'M4 12h16m-6-6 6 6-6 6',
    up:'M12 21V4m-7 7 7-7 7 7', check:'M4 12l5 5L20 6'
  };
  const glyph = (name,n=20) => `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${name==='sea'?'currentColor':'none'}" fill-rule="evenodd" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[name]}"/></svg>`;
  const themeButton=()=>`<button type="button" class="ae-circle" aria-label="Đổi giao diện" aria-haspopup="dialog" title="Đổi giao diện">${glyph(root.dataset.theme,22)}</button>`;
  function apply(name) {
    if(!Object.hasOwn(options,name))name='sea';
    root.dataset.theme=name;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',options[name][2]);
    document.querySelectorAll('.ae-circle').forEach(el=>{el.innerHTML=glyph(name,22);el.title='Đổi giao diện · '+options[name][0]});
    document.querySelectorAll('[data-palette]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.palette===name));
  }
  let initial='sea';
  try{initial=localStorage.getItem('ae1:theme')}catch{}
  apply(initial);
  window.addEventListener('storage',e=>{if(e.key==='ae1:theme')apply(e.newValue)});
  const footer = `<div class="ae-footer-inner">
    <div class="ae-foot-top">
      <div>${identity}<p>Luyện thi tiếng Anh B1<br>Nghe, đọc, viết và nói mỗi ngày.</p></div>
      <div><b>Luyện tập</b><a href="${base}listen/index.html">Nghe KET</a><a href="${rootLink}#read">Đọc</a><a href="${rootLink}#write">Viết</a><a href="${rootLink}#speak">Nói</a></div>
      <div><b>Ôn thi</b><a href="${rootLink}#sample">Đề mẫu B1</a><a href="${base}listen/index.html#the-nho">Thẻ nhớ KET</a><a href="${rootLink}#progress">Tiến độ của tôi</a></div>
      <div><b>Kho tài liệu</b><a href="${rootLink}#documents">Mở từng đề gốc</a><a class="ae-download" href="${rootLink}#documents">${glyph('download',18)} Tải toàn bộ tài liệu</a></div>
    </div><div class="ae-foot-base"><span id="storage">Tiến độ lưu riêng trên trình duyệt này</span><button class="ae-up">Về đầu trang ${glyph('up',16)}</button></div></div>`;
  window.addEventListener('DOMContentLoaded',()=>{
    const foot=document.querySelector('.ae-footer');
    if(foot){
      foot.innerHTML=footer;
      if(!Access.active){
        foot.querySelector('#storage').textContent='Đăng nhập để làm bài và lưu tiến độ';
        foot.querySelectorAll('a[href^="listen/"]').forEach(a=>{
          a.href=a.hash==='#the-nho'?'#listen/the-nho':'#listen';
        });
      }
    }
    const holder=document.querySelector('#ae-tools');
    if(holder&&Access.active){
      holder.innerHTML=identity+'<div class="ae-account"><a class="ket-user"></a>'+themeButton()+'</div>';
      const link=holder.querySelector('.ket-user');
      const learner=Access.active;
      link.textContent=learner.name+' · '+learner.class;
      link.title='Hồ sơ học viên · '+link.textContent;
      link.href='../index.html#profile';
    }
    const head=document.querySelector('#header, .ket>header, .key-page>#ae-tools');
    if(head){
      const measure=()=>root.style.setProperty('--ae-head',Math.ceil(head.getBoundingClientRect().height)+'px');
      const shade=()=>root.classList.toggle('scrolled',window.scrollY>3);
      measure();shade();
      if('ResizeObserver' in window)new ResizeObserver(measure).observe(head);
      else window.addEventListener('resize',measure);
      window.addEventListener('scroll',shade,{passive:true});
    }
    const dialog=document.createElement('dialog');
    dialog.className='ae-picker';
    dialog.setAttribute('aria-labelledby','ae-appearance');
    document.body.append(dialog);
    document.addEventListener('click', e=>{
      if(e.target.closest('.ae-circle')){
        dialog.innerHTML=`<div class="ae-title"><h2 id="ae-appearance">Giao diện</h2><button type="button" class="ae-x" aria-label="Đóng">${glyph('close')}</button></div>
          ${Object.entries(options).map(([k,[name,desc,,pic]])=>`<button type="button" class="ae-option" data-palette="${k}" aria-pressed="${k===root.dataset.theme}"><img src="${base}assets/${pic}.png" alt=""><span><b>${name}</b><small>${desc}</small></span>${glyph('check')}</button>`).join('')}`;
        dialog.showModal();
        dialog.querySelector('[aria-pressed=true]').focus();
      }
      const btn=e.target.closest('[data-palette]');
      if(btn){
        apply(btn.dataset.palette);
        try{localStorage.setItem('ae1:theme',btn.dataset.palette)}catch{}
        dialog.close();
      }
      if(e.target.closest('.ae-x')||e.target===dialog)dialog.close();
      if(e.target.closest('.ae-up'))window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    });
  });
  return {byline, identity, themeButton, glyph};
})();
