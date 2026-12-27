'use strict';
function totals(){
  const [[k,kn],[r,rn],[w,wn],[s,sn]]=stats();
  const sample=QUIZZES.filter(g=>g.section==='sample').map(result);
  const intro=Object.keys(INTRO.fields).every(key=>state.fields[key]?.trim());
  const details=[
    [listenLink,'Nghe KET',k,kn],
    ['#sample','Nghe mẫu B1',sample.reduce((a,x)=>a+x.ok,0),sample.reduce((a,x)=>a+x.total,0)],
    ['#read','Đọc',r,rn],
    ['#write','Viết lại câu',w,wn],
    ['#letter/0','Viết thư',LETTERS.filter((_,i)=>state.done['l'+i]&&state.drafts['l'+i]?.trim()).length,LETTERS.length],
    ['#intro','Giới thiệu bản thân',Number(intro),1],
    ['#speak','Chủ đề nói',s,sn]
  ];
  const count=details.reduce((a,x)=>a+x[2],0), total=details.reduce((a,x)=>a+x[3],0);
  return {details,count,total,percent:count/total*100};
}
const percentLabel=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:1})+'%';
function journey({total,count,percent}=totals(),expanded=false){
  const boat=`<svg aria-hidden="true" viewBox="0 0 42 42" width="38" height="38"><path fill="var(--blue)" d="M19 5v22H4z"/><path fill="var(--orange)" d="M22 9v18h15z"/><path d="M3 29h36l-6 7H10z" fill="var(--navy)"/><path fill="var(--orange)" d="M20 2l10 3-10 3z"/></svg>`;
  return `<section class="journey" aria-label="Tiến độ tổng">
   <div class="j-info"><div class="j-ring" style="--finish:${percent}%"><b>${percentLabel(percent)}</b></div>
    <div><h2>Tiến độ tổng</h2><small>${count} / ${total} mục hoàn thành</small></div></div>
   <div class="j-course" role="progressbar" aria-label="Tiến độ tổng" aria-valuemin="0" aria-valuenow="${count}" aria-valuemax="${total}">
    <div class="j-track"><div class="j-fill" style="--finish:${percent}%"><div class="j-boat">${boat}</div></div></div>
    <div class="j-marks" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
   </div>
   ${expanded?'':`<a href="#progress" class="file">Xem chi tiết ${Autumn.glyph('arrow',17)}</a>`}
  </section>`;
}
function progressInfo(){
  const t=totals();
  return journey(t,true)+`<details class="panel breakdown"><summary>Cách tính ${t.total} mục</summary>
    <p class="sub">Mỗi câu nghe, đọc đúng hoặc câu viết lại khớp mẫu được tính một lần. Phần đề mẫu dùng chung kết quả với bài tương ứng. Thẻ nhớ không cộng thêm điểm.</p>
    <p class="sub">Mỗi thư đã đánh dấu sau khi tự kiểm tra và mỗi chủ đề nói đã luyện được tính một mục. Điền đủ ${Object.keys(INTRO.fields).length} ô giới thiệu để hoàn thành thêm một mục.</p>
    <div class="ae-recap">${t.details.map(([url,label,v,n])=>`<a href="${url}"><span>${label}</span><strong>${v}/${n}</strong>${meter(v,n)}</a>`).join('')}</div></details>`;
}
