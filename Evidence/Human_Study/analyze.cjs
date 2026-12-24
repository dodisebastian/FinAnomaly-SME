// AI-assisted (Claude). Rebuilds each list from its seed, checks the six exports and writes results.csv.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const here=__dirname,read=f=>fs.readFileSync(path.join(here,f),'utf8');
const src=fs.readFileSync(path.join(here,'../../Review_Study.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const context={localStorage:{getItem:()=>null},window:{addEventListener(){}},document:{getElementById:()=>({})}};
vm.createContext(context);
vm.runInContext(src.slice(0,src.indexOf('function intro()'))+src.match(/function mode\(a,i\)\{.*\}/)[0]+';this.deck=deck;this.mode=mode',context);
const sessions=['review-study.json','review-study_1.json','review-study_2.json'].flatMap(f=>JSON.parse(read(f)).sessions);
const csv=['review-study.csv','review-study_1.csv','review-study_2.csv'].flatMap(f=>read(f).trim().split(/\r?\n/).slice(1));
assert.equal(new Set(sessions.map(s=>s.id)).size,3,'three distinct session IDs');
assert.equal(csv.length,24,'24 CSV rows');
const rows=[];
for(const s of sessions){
 assert.equal(s.trials.length,8);
 s.trials.forEach((t,i)=>{
  const deck=context.deck(t.seed),mode=context.mode(s,i),seen=new Set(),expected=[];
  // Answer key derived again from the visible cells, independently of the app's group labels.
  deck.rows.forEach((r,j)=>{const k=[r.s,r.id.replace(/[\s-]/g,''),r.x].join('|');if(seen.has(k))expected.push(j+1);seen.add(k)});
  assert.equal(String(expected),String(deck.truth));
  const correct=Number(String(t.picks)===String(expected));
  const line=[s.id,i+1,mode,t.ms/1000,t.picks.join(' + '),expected.join(' + '),correct,t.seed,s.stops].join();
  assert.ok(csv.includes(line),'CSV row differs from JSON: '+line);
  rows.push({s,mode,seconds:t.ms/1000,hits:t.picks.filter(p=>expected.includes(p)).length,correct,line:line+','+t.picks.filter(p=>expected.includes(p)).length});
 });
}
fs.writeFileSync(path.join(here,'results.csv'),'session,list,mode,seconds,picks,expected,correct,seed,interruptions_per_session,repeats_found\n'+rows.map(r=>r.line).join('\n')+'\n');
for(const id of ['All',...sessions.map(s=>s.id)])for(const mode of ['manual','assisted']){
 const r=rows.filter(x=>x.mode===mode&&(id==='All'||x.s.id===id)),t=r.map(x=>x.seconds).sort((a,b)=>a-b),n=r.length;
 console.log(id,mode,'mean',(t.reduce((a,b)=>a+b,0)/n).toFixed(4),'median',((t[n/2-1]+t[n/2])/2).toFixed(3),'repeats',r.reduce((a,x)=>a+x.hits,0)+'/'+2*n,'correct lists',r.reduce((a,x)=>a+x.correct,0)+'/'+n);
}
