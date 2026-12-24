const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url'),fs=require('fs');
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({offline:true,viewport:{width:390,height:844}});p.setDefaultTimeout(2500);p.on('pageerror',e=>console.log(e.message));
await p.goto(pathToFileURL(require('path').resolve(__dirname,'Review_Study.html')).href);
const click=id=>p.locator('#'+id).click();
await p.evaluate(()=>{for(let i=1;i<=1000;i++){let d=deck(i);if(String(d.truth)!==String(d.hints.flatMap((x,j)=>x.kind?[j+1]:[])))throw Error('matcher '+i)}});
async function pick(){
let ids=await p.evaluate(()=>{let seen=new Set;return [...document.querySelectorAll('tbody tr')].flatMap((r,i)=>{let k=[...r.cells].slice(2).map(c=>c.textContent.replace(/[ -]/g,'')).join('|');if(seen.has(k))return [i];seen.add(k);return []})});assert.equal(ids.length,2);
await p.evaluate(ids=>ids.forEach(i=>document.querySelectorAll('input')[i].click()),ids);await click('submit')}
for(let i=0;i<3;i++){await click('start');await pick();
if(!i){await click('reveal');await p.reload();await click('start');assert.match(await p.innerText('body'),/attempts: 1/)}
for(let j=0;j<8;j++){await click('reveal');await pick()}
if(i<2)await click('next')}
assert.match(await p.innerText('body'),/24 timed lists/);
const get=async id=>{let dl=p.waitForEvent('download');await click(id);return fs.readFileSync(await (await dl).path())};
let csv=(await get('csv')).toString(),json=await get('json');assert.equal(csv.split('\n').length,25);assert.equal(csv.match(/,manual,/g).length,12);
await click('next');let upload=buffer=>p.setInputFiles('#load',{name:'test.json',mimeType:'application/json',buffer});
await upload(Buffer.from('{}'));await p.waitForSelector('text=Import cancelled',{timeout:1500}).catch(()=>{});assert.match(await p.innerText('body'),/Import cancelled/);
await upload(json);await p.waitForSelector('#next');assert.match(await p.innerText('body'),/0 new sessions/);await p.evaluate(()=>localStorage.clear());await p.reload();await upload(json);await p.waitForSelector('#next');assert.match(await p.innerText('body'),/3 new sessions/);
console.log('PASS offline mobile, 1000 decks, 24 QA trials, interruption, both exports, invalid/duplicate/fresh imports');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
