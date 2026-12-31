const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync(__dirname+'/../app.js','utf8'),html=fs.readFileSync(__dirname+'/../index.html','utf8');
const parts=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)};
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
const element=()=>({value:'',children:[],dataset:{},style:{},querySelectorAll:()=>[],classList:{add(){},remove(){}},append(b){this.children.push(b)}});
const dom={},$=id=>dom[id]??=element();let time=0;
const context=vm.createContext({$,performance:{now:()=>time},document:{createElement:element},cancelAnimationFrame(){},nameOf:()=> 'A',shift:()=>0,assert,console});
const run=code=>vm.runInContext(code,context);
run(parts('function detectPitch','(function drawGauge')+parts('function signedCent','function tunerVisual'));
for(const f of [55,110,220,442,884]){
 const buf=Float32Array.from({length:8192},(_,i)=>.3*Math.sin(2*Math.PI*f*i/48000));const pitch=context.detectPitch(buf,48000,40,1200);assert(Math.abs(1200*Math.log2(pitch.f/f))<2)
}
for(let i=0;i<21;i++){time+=90;context.trackPitch(69,10-i)}
assert.equal($('tuMean').textContent,'0 cent');assert.equal($('tuEnd').textContent,'−18 cent');
assert(!$('tuPlot').innerHTML.includes('NaN'));
run(parts('function groupings','function buildGrpUI')+parts('function prepareBars','function barDone')+parts('const listening32','function hear32'));
const th=require('../theory.js');for(const name of run('Object.keys(listening32)'))assert(th.entries.some(e=>e.term===name),name);
Object.assign(context,{M:{beats:4,den:4,bar:0,bpm:60,tick:0,sub:1,nextTime:0,queue:[]},ctx:{currentTime:12.9},click(){},barDone(){}});
$('barChain').value='4/4 3/4 5/8';$('quietBars').value='2';assert(context.prepareBars());context.scheduler();
assert.equal(context.M.queue[12].time,9.5);context.M.bar=4;assert(context.barSpec().quiet);context.M.bar=6;assert(!context.barSpec().quiet);
$('barChain').value='';$('compoundPulse').checked=true;Object.assign(context.M,{beats:6,den:8});context.prepareBars();assert.equal(context.barSpec().n,2);assert.equal(context.barSpec().ratio,1);
console.log('PASS toonhoogte, intonatie, maatwisselingen, stille maten en 12 luistervoorbeelden')
