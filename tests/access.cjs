// Check member-only routes, old profiles and guest storage with a fake browser.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
process.chdir(path.resolve(__dirname,'..'));
function simulate(id='default',disabled=false){
 const list=[{id:'default',name:'Học viên'},{id:'u1',name:'Demo',class:'B1'},{id:'u2',name:'Cũ'}];
 const map=new Map([
   ['ae1:user',JSON.stringify(id)],['ae1:profiles',JSON.stringify(list)],
   ['ae1:default','{"last":"quiz/g1","drafts":{"l0":"old"}}'],
   ['ae1:ket:default','{"results":{"51-1-0":true}}']
 ]);
 const writes=[],reads=[];
 const localStorage={
   getItem(k){if(disabled)throw Error('unavailable');reads.push(k);return map.get(k)??null},
   setItem(k,v){writes.push(k);map.set(k,v)}
 };
 const context={localStorage,location:{hash:'',replace(url){context.url=url}},
    window:{addEventListener(){}},document:{body:{dataset:{memberPage:'practice'}}}};
 const run=code=>vm.runInNewContext(code,context);
 const load=file=>run(fs.readFileSync(file+'.js','utf8'));
 ['access','state','profile'].forEach(load);
 run('let syncing=false');
 return {context,run,load,writes,reads,map};
}
(async()=>{
 for(const [id,blocked] of [['default',false],['missing',false],['u2',false],['u1',true]]){
   const t=simulate(id,blocked);
   assert(t.run('guest()'));
   assert.equal(t.run('state.last'),'');
   assert.equal(t.run('Object.keys(ket()).length'),0);
   assert.equal(t.run('save()'),false);
   t.run("remember('quiz/g1','Quiz')");
   assert.equal(t.run("write('ket:default',{})"),false);
   assert.equal(t.run("write('u1',{})"),false);
   assert(!t.reads.includes('ae1:default')&&!t.reads.includes('ae1:ket:default'));
   assert.equal(t.writes.length,0);
   for(const page of ['','home','documents','register','login'])assert(t.run('Access.allowed('+JSON.stringify(page)+')'));
   for(const page of ['read','read/grammar','write','letter/2','speak','topic/0','quiz/g1','quiz/w1','intro','sample','profile','progress','listen','answers','listen/the-nho-1','documents/other']){
     assert(!t.run('Access.allowed('+JSON.stringify(page)+')'));
   }
   t.context.location.hash='#the-nho-2';
   await t.load('listen/start');
   assert.equal(t.context.url,'../index.html#listen/the-nho-2');
   t.context.document.body.dataset.memberPage='answers';
   await t.load('listen/start');
   assert.equal(t.context.url,'../index.html#answers');
   assert.equal(t.writes.length,0);
 }
 const t=simulate('u1');
 assert(!t.run('guest()'));
 assert.equal(t.run("Access.listeningURL('listen/the-nho-2')"),'listen/index.html#the-nho-2');
 assert.equal(t.run("Access.listeningURL('//example.org')"),'');
 assert.equal(t.run("Access.listeningURL('listen/../../')"),'');
 assert(t.run('save()'));
 assert(t.run("write('ket:u1',{results:{}})"));
 t.map.set('ae1:user','"default"');
 assert.equal(t.run('save()'),false);
 assert.equal(t.run("write('ket:u1',{})"),false);
 assert.deepEqual(t.writes,['ae1:u1','ae1:ket:u1']);
 for (const file of ['index.html','listen/index.html','listen/dap-an.html']){
   const html=fs.readFileSync(file,'utf8');
   assert(html.includes('access.js'));
   assert(!html.includes('content/quizzes.js')&&!html.includes('src="data.js"')&&!html.includes('<article>'));
 }
 assert.equal(fs.readdirSync('originals').filter(n=>n.endsWith('.pdf')).length,10);
 assert.equal((fs.readFileSync('listen/answers.js','utf8').match(/<article>/g)||[]).length,12);
 console.log('OK: guest routes, missing profile, blocked storage, old data untouched, sign-out, KET and 10 PDFs.');
})().catch(error=>{console.error(error);process.exitCode=1});
