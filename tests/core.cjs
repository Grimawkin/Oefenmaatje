// Kleine regressietests zonder browser of externe dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..'),src=fs.readFileSync(path.join(root,'app.js'),'utf8');
const slice=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j);};
const elements=new Map(), $=id=>{if(!elements.has(id))elements.set(id,{value:'',innerHTML:'',style:{},classList:{add(){},remove(){}},addEventListener(){}});return elements.get(id);};
const context=vm.createContext({console,$,document:{querySelectorAll:()=>[]},store:{get:(k,d)=>d,set(){}},localStorage:{setItem(){}}});
vm.runInContext(slice('const INSTR=','/* =================== NOTENBALK')+slice('const FIFTH=','function accSvg(')+slice('const TONICS=','let curScale='),context);
const result=vm.runInContext(`
(()=>{
const pitches={sop:63,cor:58,bug:58,alt:51,bar:46,tbn:46,btb:46,eup:46,ebb:39,bbb:34};
let scales=0,notes=0;
for(const instr of INSTR){
 cfg.instr=instr.id;cfg.fourV=true;cfg.ranges={};
 for(const clef of instr.clefs){
  cfg.clef=clef;
  if(sounding(toDisp(60))!==pitches[instr.id])throw Error('Transpositie '+instr.id+' '+clef);
  for(let tonic=0;tonic<TONICS.length;tonic++)for(const type of Object.keys(TYPENAME))for(const octs of [1,2]){
   $('sTonic').value=tonic;$('sType').value=type;$('sOct').value=octs;$('sStart').value='';
   const {seq}=scaleSeq();if(!seq.length)continue;
   scales++;const [lo,hi]=dispRange();
   for(const n of seq){notes++;if(n.m<lo||n.m>hi||pc(NAT[n.L]+n.a)!==pc(n.m))throw Error('Notatie/bereik '+instr.id+' '+type+' '+tonic);}
   if(seq[0].m!==seq.at(-1).m)throw Error('Begin/einde');
  }
 }
}
cfg.instr='eup';cfg.clef='treble';cfg.fourV=true;if(fingering(62)!=='4'||fingering(61)!=='2-4')throw Error('Compensatie');
cfg.fourV=false;if(fingering(62)!=='1-3')throw Error('Drie ventielen');
cfg.instr='cor';if(!fingInfo(62).trig)throw Error('Trigger');
cfg.instr='tbn';cfg.clef='bass';if(fingering(58)!=='1'||fingering(57)!=='2')throw Error('Trekstand');
cfg.ranges={tbn:{lo:60,hi:65}};if(I().lo!==60||I().hi!==65||physicalI().lo!==54)throw Error('Persoonlijk bereik');
cfg.a4=442;if(Math.abs(hz(69)-442)>1e-10||Math.abs(hz(81)-884)>1e-10)throw Error('Frequentie');
return {scales,notes};
})()`,context);
console.log('PASS transposities, grepen, trekstanden, frequenties en '+result.scales+' toonladders ('+result.notes+' noten) op bereik, spelling en begin/einde');
// Test de daadwerkelijke service-worker code met nagebootste cache-API.
(async()=>{
 const handlers={},deleted=[],kept=['ander-project','oefenmaatje-v22','oefenmaatje-v26:https://example.com/Oefenmaatje/','oefenmaatje-v22:https://example.com/Anders/'];
 const scope='https://example.com/Oefenmaatje/';
 const cache={addAll:async()=>{},match:async()=>undefined,put:async()=>{}};
 const sw={registration:{scope},location:{origin:'https://example.com'},addEventListener:(name,fn)=>handlers[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),{self:sw,URL,Response,caches:{open:async()=>cache,keys:async()=>kept,delete:async k=>deleted.push(k)},fetch:async()=>new Response('no',{status:404})});
 let wait;handlers.activate({waitUntil:p=>wait=p});await wait;
 assert.deepEqual(deleted,['oefenmaatje-v22']);
 let handled=false;handlers.fetch({request:{method:'GET',url:'https://example.com/Anders/index.html'},respondWith:()=>{handled=true;}});assert(!handled);
 let response;handlers.fetch({request:{method:'GET',url:scope+'app.js'},respondWith:p=>response=p});assert.equal((await response).status,404);
 console.log('PASS service-worker cache-isolatie en geen HTML-fallback voor assets');
})().catch(err=>{console.error(err);process.exitCode=1;});

// Roep de routinefuncties zelf aan met een gecontroleerde klok en minimale DOM.
const routineElements=new Map(),routineLogs=[];
const el=id=>{if(!routineElements.has(id))routineElements.set(id,{style:{},setAttribute(k,v){this[k]=v},classList:{add(){},remove(){}},addEventListener(type,fn){this[type]=fn;}});return routineElements.get(id);};
let now=0;
const rt=vm.createContext({console,$:el,Date:{now:()=>now},setInterval:()=>1,clearInterval(){},stopMetro(){},stopDrone(){},startMetro(){},startDrone(){},setBpm(){},audio(){},stopEverything(){},keepAwake(){},chime(){},I:()=>({kind:'valves'}),M:{bpm:80},addLog:e=>routineLogs.push(e),renderAll(){},renderRoutineList(){},esc:s=>s,lockRoutineEditor(){},saveRoutines(){},ICON:{metro:'⏱️'},total:r=>r.steps.reduce((a,s)=>a+s.m,0),rIdx:0,routines:[{name:'Test',steps:[{n:'Techniek',m:1,tool:'metro',bpm:80,grow:2}]}]});
vm.runInContext("let pendingGrowth=null;"+slice('function clearGrowth(){','function renderEditor(){')+slice('const R={','/* =================== START'),rt);
const get=code=>vm.runInContext(code,rt);
get('startRoutine();nextStep("skipped")');assert.equal(routineLogs.length,0);assert.equal(get('routines[0].steps[0].bpm'),80);assert.equal(get('pendingGrowth'),null);assert.match(el('rStatus').textContent,/overgeslagen/);assert.match(el('rDoneCount').textContent,/0 van 1 voltooid · 1 overgeslagen/);assert.match(el('rSegments').innerHTML,/routineSegment skipped/);
get('startRoutine()');now=61000;get('tick()');assert.equal(routineLogs.length,1);assert.equal(routineLogs[0].min,1);assert.equal(get('routines[0].steps[0].bpm'),80);assert(get('pendingGrowth!==null'));assert.equal(el('rDoneCount').textContent,'1 van 1 voltooid');assert.equal(el('rBarTrack')['aria-valuenow'],'100');el('rGrow').click();assert.equal(get('routines[0].steps[0].bpm'),82);el('rGrow').click();assert.equal(get('routines[0].steps[0].bpm'),82);
get('startRoutine();pauseRoutine()');now+=100000;get('tick()');assert.equal(get('R.spent'),0);get('stopRoutine(true)');assert.equal(routineLogs.length,1);
console.log('PASS routine overslaan/voltooien, geen fictieve tijd, optionele eenmalige tempogroei en pauzetijd');
