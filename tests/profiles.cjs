// Local profile & progress regression tests (Node.js, no browser state needed).
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const store=new Map();
const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
const people=[{id:'default',name:'Học viên'},{id:'u1',name:'An',class:'K1'},{id:'u2',name:'Lê An',class:'67A'},{id:'u3',name:'Lê An',class:'67B'}];
localStorage.setItem('ae1:profiles',JSON.stringify(people));
localStorage.setItem('ae1:user','"u1"');
localStorage.setItem('ae1:ket:u1','{"results":{"51-1-0":true,"51-1-1":false}}');
const env={localStorage,listenLink:'listen/index.html'};
const run=text=>vm.runInNewContext(text,env);
for (const file of ['access','content/quizzes','content/writing','content/letters','content/speaking','content/intro','state','profile','progress'])run(fs.readFileSync(file+'.js','utf8'));
assert.equal(run('user.name'),'An');
assert.equal(run('totals().count'),1);
assert.equal(run('totals().total'),493);
assert.equal(run("matchProfile(profiles,' lê   AN ', '67a').id"),'u2');
assert.equal(run("matchProfile(profiles,'Lê An', '67b').id"),'u3');
assert.equal(run("matchProfile(profiles,'Lê An','67c')"),undefined);
assert.equal(run("matchProfile(profiles,'Học viên','')"),undefined);
run("user=profiles[2];state=schema()");
assert.equal(run('save()'),false);
assert.equal(run('totals().count'),0);
run("user=profiles[1];state=schema();write('ket:'+user.id,{});save()");
assert.equal(run('totals().count'),0);
run(`for(const g of groups)g.items.forEach((q,i)=>entries(g.id)[i]={graded:true,ok:true,value:'checked'});
write('ket:'+user.id,{results:Array(180).fill(true)});
TOPICS.forEach((t,i)=>state.done['t'+i]=true);
LETTERS.forEach((t,i)=>{state.drafts['l'+i]='written';state.done['l'+i]=true});
Object.keys(INTRO.fields).forEach(k=>state.fields[k]='filled');save()`);
assert.equal(run('totals().count'),493);
assert.equal(run('totals().percent'),100);
assert.equal(run("state.fields.class=' ';state.drafts.l0='';totals().count"),491);
assert.equal(run("state=schema();save();write('ket:'+user.id,{});totals().count"),0);
assert.equal(run("user=profiles[2];totals().count"),0);
assert.ok(fs.readFileSync('theme.js','utf8').includes('https://web.facebook.com/trhieu.le.HNC'));
assert.equal(fs.statSync('downloads/Autumn-English-data.zip').size,168995393);
for(const img of ['autumn','night','dawn'])assert.ok(fs.statSync('assets/'+img+'.png').size>100000);
for(const src of ['index.html','listen/index.html','listen/dap-an.html']){
 const html=fs.readFileSync(src,'utf8');
 for(const local of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   if(/^(?:#|https?:|data:)/.test(local[1]))continue;
   assert.ok(fs.existsSync(path.join(path.dirname(src),local[1].split('#')[0])),local[1]);
 }
}
console.log('OK: legacy profile, separate name/class, progress 0–493, reset isolation, ZIP, artwork, links.');
