'use strict';
const guest = () => user.id==='default';
const clean = s=>String(s??'').normalize('NFKC').trim().replace(/\s+/g,' ');
const normalizeIdentity = s=>clean(s).toLocaleLowerCase('vi');
function matchProfile(list, name, classroom){
  return list.find(p=>p.id!=='default' && normalizeIdentity(p.name)===normalizeIdentity(name) && normalizeIdentity(p.class)===normalizeIdentity(classroom));
}
const profileFields=[
 ['name','Họ và tên','Ví dụ: Nguyễn An',60],
 ['class','Lớp','Ví dụ: 64A',30],
 ['university','Trường','Ví dụ: Thuy Loi University',100],
 ['major','Ngành học','Ví dụ: Robotics',80],
 ['year','Năm học','Ví dụ: fourth',35],
 ['target','Mục tiêu học tập','Ví dụ: Đạt B1 học kỳ này',100]
];
const avatar = p=>esc(clean(p.name).split(' ').filter((x,i,a)=>i===0||i===a.length-1).map(w=>Array.from(w)[0]).join('').toLocaleUpperCase('vi'));
function loginTools(){
 return guest()?`<button class="ae-login" data-account="login" aria-label="Đăng nhập hoặc đăng ký">Đăng nhập</button><button class="primary ae-register" data-account="register">Đăng ký</button>`:
 `<button class="user" id="profiles" title="Hồ sơ học viên" aria-label="Hồ sơ học viên · ${esc(user.name)}"><span>${avatar(user)}</span><b>${esc(user.name)}</b><i></i></button>`;
}
function switchUser(p,requested=''){
  if(!write('user',p.id))return false;
  const leaving=p.id==='default';
  const target=leaving?'home':requested||'profile';
  $('#dialog').close();
  // Reload drops all previously loaded training data when the learner changes.
  const external=Access.listeningURL(target);
  if(external)location.replace(external);
  else {
    history.replaceState(null,'','#'+target);
    Access.reload();
  }
  return true;
}
function showProfiles(){if(guest())account('login');else go('profile')}
function account(mode='login',old=null,requested=''){
  const editing=mode==='edit', login=mode==='login', current=old||(editing?user:{});
  const title=editing?'Chỉnh sửa hồ sơ':login?'Đăng nhập':'Đăng ký học viên';
  const legacy=profiles.filter(p=>p.id!=='default'&&!p.class);
  const input=([key,label,placeholder,limit])=>
   `<label>${label}<input name="${key}" maxlength="${limit}" value="${esc(current[key])}" placeholder="${placeholder}" autocomplete="off" ${key==='name'||key==='class'?'required':''}></label>`;
  popup(`<div class="ae-title"><h2 id="dialog-title">${title}</h2><button class="ae-x" data-close aria-label="Đóng">${Autumn.glyph('close')}</button></div>
  ${editing?'':`<div class="auth-switch">${['login','register'].map(k=>`<button type="button" data-account="${k}" aria-pressed="${mode===k}">${k==='login'?'Đăng nhập':'Đăng ký'}</button>`).join('')}</div>`}
  ${requested?`<div class="ae-restricted">${icon('lock',18)}<span>Đăng nhập hoặc đăng ký để mở ${requested.startsWith('listen/the-nho')?'thẻ nhớ KET':requested==='listen'?'bài nghe KET':requested==='answers'?'bảng đáp án':requested==='progress'?'tiến độ của bạn':'phần luyện tập'}. Bạn sẽ trở lại đúng mục vừa chọn.</span></div>`:''}
  <form id="authForm">
    <div class="ae-fields">${profileFields.slice(0,2).map(input).join('')}</div>
    ${login?'':`<details class="ae-extra" ${editing?'open':''}><summary>Thông tin thêm (tùy chọn)</summary><div class="ae-fields">${profileFields.slice(2).map(input).join('')}</div></details>`}
    <small>${login?'Nhập đúng tên và lớp đã đăng ký trên trình duyệt này. ':editing?'Nếu đổi tên hoặc lớp, hãy dùng thông tin mới để đăng nhập. ':'Hồ sơ mới có tiến độ riêng trên trình duyệt này. '}Không có mật khẩu. Người biết tên và lớp có thể mở hồ sơ trên máy này.</small>
    <div role="alert" id="authError"></div>
    <button type="submit" class="primary">${editing?'Lưu hồ sơ':login?'Đăng nhập':'Tạo hồ sơ'}</button>
  </form>
  ${login&&legacy.length?`<details class="ae-extra"><summary>Bổ sung lớp cho hồ sơ cũ</summary>${legacy.map((p,i)=>`<button class="person" data-legacy="${i}">${esc(p.name)}</button>`).join('')}</details>`:''}
  ${guest()?'<a class="ae-skip" data-close href="#documents">Xem và tải đề gốc không cần đăng nhập</a>':''}`);
  const form=$('#authForm');
  $('#dialog').setAttribute('aria-labelledby','dialog-title');
  const error=message=>{$('#authError').textContent=message};
  $$('[data-legacy]').forEach(el=>el.onclick=()=>account('edit',legacy[+el.dataset.legacy],requested));
  $$('#dialog [data-account]').forEach(btn=>btn.onclick=()=>{
    const {name, class:cls}=Object.fromEntries(new FormData(form));account(btn.dataset.account,null,requested);
    $('#authForm [name=name]').value=name;$('#authForm [name=class]').value=cls;
  });
  form.oninput=()=>error('');
  form.onsubmit=e=>{
    e.preventDefault();
    const fields=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,clean(v)]));
    if(!fields.name||!fields.class)return error('Vui lòng điền cả họ tên và lớp.');
    profiles=Access.profiles();
    const found=matchProfile(profiles,fields.name,fields.class);
    const denied='Không lưu được. Kiểm tra quyền lưu dữ liệu và dung lượng trình duyệt.';
    if(login){
      if(!found)return error('Không tìm thấy hồ sơ. Hãy kiểm tra tên và lớp, hoặc chọn Đăng ký trên máy này.');
      if(!switchUser(found,requested))error(denied);
      return;
    }
    if(found&&found.id!==current.id)return error('Tên và lớp này đã đăng ký. Hãy đăng nhập hoặc dùng tên khác.');
    const p={...current,...fields,id:current.id||'u'+Date.now(),created:current.created||Date.now()};
    const next=editing?profiles.map(item=>item.id===p.id?p:item):[...profiles,p];
    if(!write('profiles',next))return error(denied);
    profiles=next;
    if(current.id===user.id){user=p;$('#dialog').close();render();notify('Đã cập nhật hồ sơ.')}
    else if(!switchUser(p,requested))error(denied);
  };
}
function resetStudent(){
  if(guest()||!Access.owns(user.id))return;
  const label=user.name;
  ask('Đặt lại cả bốn kỹ năng?', 'Xóa bài làm, bản nháp, thông tin tự giới thiệu và tiến độ nghe của hồ sơ '+label+' trên trình duyệt này. Không thể hoàn tác. Tên, lớp và các hồ sơ khác được giữ nguyên.', 'Xóa tiến độ',()=>{
    state=schema();
    const ok=save()&&write('ket:'+user.id,{answers:{},results:{},cardReview:{},last:'51',part:1,resetId:Date.now()});
    go('home');notify(ok?'Đã đặt lại tiến độ học tập.':'Chưa lưu được thay đổi. Kiểm tra bộ nhớ trình duyệt.');
  });
}
function profilePage(){
  if(guest()){showProfiles();return}
  const result=totals(), k=ket();
  const last=k.updated>(state.updated||0)?['Luyện nghe KET',listenLink]:state.last?[state.lastTitle,'#'+state.last]:null;
  app.innerHTML=introTitle('Autumn English','Hồ sơ học viên','Thông tin và bài làm của bạn trên trình duyệt này.', '<button id="logout">Đăng xuất</button>')+
  `<div class="student-layout">
    <section class="panel identity-card"><div class="row"><span class="avatar">${avatar(user)}</span><div><h2>${esc(user.name)}</h2><div class="muted">${user.class?'Lớp '+esc(user.class):'Hồ sơ cũ · Chưa thêm lớp'}</div></div></div>
      <dl>${profileFields.slice(2).map(([key,title])=>`<dt>${title}</dt><dd>${esc(user[key]||'Chưa điền')}</dd>`).join('')}</dl>
      <button class="primary" id="editStudent">${icon('write',17)}Chỉnh sửa hồ sơ</button>
    </section>
    <div>${journey(result)}<div class="panel ae-recap"><h2>Hoạt động học tập</h2>
       ${result.details.map(([href,label,v,n])=>`<a href="${href}"><span>${label}</span><strong>${v}/${n}</strong>${meter(v,n)}</a>`).join('')}
       ${last?`<a class="file" href="${esc(last[1])}">Học tiếp · ${esc(last[0])} ${Autumn.glyph('arrow',16)}</a>`:''}</div></div></div>
    <div class="row between actions"><small>Đăng nhập bằng họ tên và lớp trên trình duyệt này. Dữ liệu không đồng bộ giữa các thiết bị.</small><button class="danger" id="resetProfile">Xóa tiến độ</button></div>`;
  $('#editStudent').onclick=()=>account('edit');
  $('#logout').onclick=()=>{if(!switchUser(profiles.find(p=>p.id==='default')))notify('Chưa thể đăng xuất. Kiểm tra quyền lưu dữ liệu.')};
  $('#resetProfile').onclick=resetStudent;
}
