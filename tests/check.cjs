// Run with Node.js 18+ in the project directory or in tests/
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
if (fs.existsSync(path.join(__dirname,'..','index.html')))process.chdir(path.join(__dirname,'..'));
const s={};
for(const f of ['access','content/quizzes','content/writing','content/speaking','content/letters','content/intro','state','practice','workshop','listen/data']){
  const code=fs.readFileSync(f+'.js','utf8');
  vm.runInNewContext(code,s,{filename:f+'.js'});
}
const {QUIZZES,WRITING,TOPICS,LETTERS,INTRO,DATA,checkWriting,lengthOf}=vm.runInNewContext('({QUIZZES,WRITING,TOPICS,LETTERS,INTRO,DATA,checkWriting,lengthOf})',s);
const asset=f=>assert.ok(fs.statSync(f).size>50,'Tệp '+f);
const count=l=>l.reduce((n,x)=>n+x.items.length,0);
assert.equal(count(QUIZZES),205);assert.equal(count(WRITING),90);
assert.equal(new Set([...QUIZZES,...WRITING].map(g=>g.id)).size,37);
for(const [name,n] of Object.entries({grammar:110,notices:50,reading:30,sample:15})){
  const all=QUIZZES.filter(g=>g.section===name).flatMap(g=>g.items);
  assert.equal(all.length,n);assert.equal(new Set(all.map(q=>q.n)).size,n);
}
for(const g of [...QUIZZES,...WRITING]){
  asset('originals/'+g.pdf+'.pdf'); if(g.audio)asset(g.audio);
  for(const q of g.items){
    assert.ok(q.why?.length>25&&q.q.length>=4,JSON.stringify(q));
    if(q.options){
      for(const letter of q.a)assert.ok(q.options['ABCDEFGH'.indexOf(letter)]);
      assert.ok([3,4,8].includes(q.options.length));assert.ok(q.options.every(o=>o.length));
      if(q.images)q.images.forEach(asset);
      if(g.section==='grammar')assert.equal(q.q.match(/____/g)?.length,Number(q.n)<=10?2:1);
    }else{
      for(const a of q.answers)assert.ok(checkWriting(q,a.toUpperCase()),a);
      assert.ok(checkWriting(q,q.answers[0].slice(q.prefix.length).trim()));
      assert.equal(checkWriting(q,''),false);
      assert.equal(checkWriting(q,'This is wrong.'),false);
    }
  }
}
assert.equal(checkWriting(WRITING[0].items[0],'My uncle has not painted his house since last year'),true);
assert.equal(checkWriting(WRITING[0].items[0],'My uncle has painted his house since last year'),false);
assert.equal(DATA.length,12);
for(const t of DATA){
  for(let n=1;n<=3;n++){
    asset('listen/audio/'+t.id+n+'.mp3');
    assert.equal(t['p'+n].length,5);
    assert.equal(t['p'+n].map(q=>q.a).join(''),t.keys[n-1]);
    for(const q of t['p'+n]){
      assert.ok(q.note.trim());
      q.images?.forEach(f=>asset('listen/'+f));
    }
    for(let i=1;i<=(n===1?2:1);i++)asset('listen/img/'+t.id+'p'+n+'-'+i+'.jpg');
  }
}
assert.equal(TOPICS.length,10);
assert.equal(TOPICS.reduce((s,t)=>s+t.discussion.length,0),48);
assert.ok(TOPICS.every(t=>t.models.length===2&&t.models.every(m=>lengthOf(m.body)>90)&&t.discussion.every(([q,a])=>q&&a)));
assert.ok(Object.keys(INTRO.fields).every(k=>INTRO.text.includes('['+k+']')));
for(const l of LETTERS){
  const n=lengthOf(l.example);
  console.log(l.title,n);
  assert.ok(n>=80&&n<=100);
}
console.log('OK: KET 180 · B1 listening 15 · reading 190 · transformations 90 · letters 7 · topics 10');
