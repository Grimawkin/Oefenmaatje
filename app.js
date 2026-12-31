
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={
  get(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return def}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};

/* =================== INSTRUMENTEN =================== */
// t = transpositie: klinkend = genoteerd (g-sleutel) + t. lo/hi = bereik in g-sleutelnotatie.
const INSTR=[
  {id:'sop',name:'Es-sopraancornet',short:'Es-sopraan',t:3,kind:'valves',lo:54,hi:81,clefs:['treble'],trig:true,ic:'🎺'},
  {id:'cor',name:'Cornet in Bes',short:'Cornet',t:-2,kind:'valves',lo:54,hi:82,clefs:['treble'],trig:true,ic:'🎺'},
  {id:'bug',name:'Bugel in Bes',short:'Bugel',t:-2,kind:'valves',lo:54,hi:79,clefs:['treble'],ic:'🎺'},
  {id:'alt',name:'Althoorn in Es',short:'Althoorn',t:-9,kind:'valves',lo:54,hi:79,clefs:['treble'],ic:'📯'},
  {id:'bar',name:'Bariton in Bes',short:'Bariton',t:-14,kind:'valves',lo:54,hi:79,clefs:['treble','bass'],ic:'📯'},
  {id:'tbn',name:'Tenortrombone',short:'Trombone',t:-14,kind:'slide',lo:54,hi:79,clefs:['treble','bass'],ic:'🎺'},
  {id:'btb',name:'Bastrombone',short:'Bastrombone',t:-14,kind:'slide',lo:54,hi:76,clefs:['bass'],ic:'🎺'},
  {id:'eup',name:'Euphonium in Bes',short:'Euphonium',t:-14,kind:'valves',lo:54,hi:81,clefs:['treble','bass'],v4:true,lo4:48,ic:'📯'},
  {id:'ebb',name:'Es-bas',short:'Es-bas',t:-21,kind:'valves',lo:54,hi:76,clefs:['treble','bass'],v4:true,lo4:48,ic:'📯'},
  {id:'bbb',name:'Bes-bas',short:'Bes-bas',t:-26,kind:'valves',lo:54,hi:76,clefs:['treble','bass'],v4:true,lo4:48,ic:'📯'}
];
let cfg=Object.assign({instr:null,clef:'treble',level:1,a4:442,lift:true},store.get('bo.cfg',{}));
// eenmalig: oude standaard 440 → nieuwe standaard 442
if(!cfg.v2){if(+cfg.a4===440)cfg.a4=442;cfg.v2=true;try{localStorage.setItem('bo.cfg',JSON.stringify(cfg));}catch(e){}}
if(cfg.instr&&!INSTR.some(x=>x.id===cfg.instr))cfg.instr=null; // bv. oud 'slagwerk'
const baseI=()=>INSTR.find(x=>x.id===cfg.instr)||INSTR[1];
// vier ventielen (compenserend): extra laag bereik tot de genoteerde lage Cis
const physicalI=()=>{const b=baseI();return (b.v4&&cfg.fourV!==false)?Object.assign({},b,{lo:b.lo4,four:true}):b;};
const I=()=>{const b=physicalI();const saved=cfg.ranges?.[b.id];if(!saved)return b;const lo=Math.max(b.lo,Math.min(b.hi,Number(saved.lo))),hi=Math.max(b.lo,Math.min(b.hi,Number(saved.hi)));return Number.isInteger(lo)&&Number.isInteger(hi)&&lo<=hi?{...b,lo,hi}:b;};
const isBass=()=>cfg.clef==='bass'&&I().clefs.includes('bass');
const shift=()=>isBass()?0:I().t;            // klinkend = display + shift
const toDisp=tw=>isBass()?tw+I().t:tw;        // g-sleutelnotatie -> eigen notatie
const toTw=d=>isBass()?d-I().t:d;
const sounding=d=>d+shift();
function hz(m){const a=Math.max(400,Math.min(480,+cfg.a4||442));return a*Math.pow(2,(m-69)/12);}
const PHOTOS={"sop":{"src":"photos/sop.jpg","source":"https://commons.wikimedia.org/wiki/File:CornEb.02.jpg","author":"ricchard","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Es-sopraancornet"},"cor":{"src":"photos/cor.png","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Cornet_YCR-6330II_crop.png","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YCR-6330II"},"bug":{"src":"photos/bug.jpg","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Flugelhorn_YFH-8310Z.jpg","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YFH-8310Z"},"alt":{"src":"photos/alt.jpg","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Alto_horn_YAH-203.tif","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YAH-203"},"bar":{"src":"photos/bar.jpg","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Baritone_horn_YBH-301.tif","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YBH-301"},"tbn":{"src":"photos/tbn.png","source":"https://commons.wikimedia.org/wiki/File:Yamaha_tenor_trombone_YSL-882V.png","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YSL-882V"},"btb":{"src":"photos/btb.jpg","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Bass_trombone_YBL-822_G_horizontal.tif","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YBL-822G"},"eup":{"src":"photos/eup.jpg","source":"https://commons.wikimedia.org/wiki/File:BC_Euphonium_ed1.jpg","author":"Besson / Buffet Crampon","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Besson euphonium"},"bbb":{"src":"photos/bbb.jpg","source":"https://commons.wikimedia.org/wiki/File:Yamaha_Contrabass_tuba_YBB-321.tif","author":"Yamaha Corporation","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","model":"Yamaha YBB-321"},"ebb":{"src":"photos/ebb.jpg","author":"Herkomst: Thomann","license":"Maker en gebruiksrechten nog niet vastgesteld","model":"Es-bas"}};
function saveCfg(){store.set('bo.cfg',cfg);}
// aantal octaven omhoog zodat de laagste klinkende toon minstens ~185 Hz (Fis3) is
function liftOct(m){return cfg.lift===false?0:Math.max(0,Math.ceil((54-m)/12));}

/* =================== NOTENNAMEN =================== */
const NAT={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const LET='CDEFGAB';
const SP_FLAT=[['C',0],['D',-1],['D',0],['E',-1],['E',0],['F',0],['G',-1],['G',0],['A',-1],['A',0],['B',-1],['B',0]];
const SP_SHARP=[['C',0],['C',1],['D',0],['D',1],['E',0],['F',0],['F',1],['G',0],['G',1],['A',0],['A',1],['B',0]];
const SP_DEF=[['C',0],['C',1],['D',0],['E',-1],['E',0],['F',0],['F',1],['G',0],['A',-1],['A',0],['B',-1],['B',0]];
function nl(L,a){
  if(a===0)return L;
  if(a>0)return L+'is'.repeat(a);
  if(L==='E'||L==='A')return L+'s'+'es'.repeat(-a-1);
  if(L==='B')return 'Bes'+'es'.repeat(-a-1);
  return L+'es'.repeat(-a);
}
const pc=m=>((m%12)+12)%12;
function spellDef(m,table){const [L,a]=(table||SP_DEF)[pc(m)];return note(m,L,a);}
function note(m,L,a){return {m,L,a};}
function nameOf(m){const [L,a]=SP_DEF[pc(m)];return nl(L,a);}

/* =================== GREPEN =================== */
const VALVES={54:'123',55:'13',56:'23',57:'12',58:'1',59:'2',60:'0',61:'123',62:'13',63:'23',64:'12',65:'1',66:'2',67:'0',68:'23',69:'12',70:'1',71:'2',72:'0',73:'12',74:'1',75:'2',76:'0',77:'1',78:'2',79:'0',80:'23',81:'12',82:'1',83:'2',84:'0'};
const SLIDE={40:'7',41:'6',42:'5',43:'4',44:'3',45:'2',46:'1',47:'7',48:'6',49:'5',50:'4',51:'3',52:'2',53:'1',54:'5',55:'4',56:'3',57:'2',58:'1',59:'4',60:'3',61:'2',62:'1',63:'3',64:'2',65:'1',66:'3',67:'2/4',68:'3',69:'2',70:'1',71:'2',72:'1'};
// 4 ventielen: zuivere hulpgrepen (4 i.p.v. 1-3, 2-4 i.p.v. 1-2-3) en het extra lage register (compenserend)
const VALVES4={62:'4',61:'24',55:'4',54:'24',53:'14',52:'124',51:'234',50:'134',49:'1234',48:'0'};
// triggers (1e en 3e ventiel) bij cornet en sopraan: 1-3 en 1-2-3 in het lage register zijn te hoog
const TRIG={62:1,61:1,55:1,54:1};
const fmtV=v=>v==='0'?'0':v.split('').join('-');
function fingInfo(d){
  const ins=I();
  const tw=ins.kind==='valves'?toTw(d):null;
  if(ins.kind==='valves'&&ins.four&&VALVES4[tw]){return {txt:fmtV(VALVES4[tw]),alt:VALVES[tw]&&VALVES[tw]!==VALVES4[tw]?fmtV(VALVES[tw]):''};}
  if(ins.kind==='valves'&&ins.trig&&TRIG[tw])return {txt:fingering(d),alt:'',trig:true};
  return {txt:fingering(d),alt:''};
}
function fingering(d){
  const ins=I();
  if(ins.kind==='valves'){const tw=toTw(d);const v=(ins.four&&VALVES4[tw])||VALVES[tw];return v==null?'':fmtV(v);}
  if(ins.kind==='slide'){const v=SLIDE[sounding(d)];return v==null?'':v;}
  return '';
}

/* =================== NOTENBALK (SVG) =================== */
// voortekening: aantal kwinten (+ = kruisen, − = mollen)
const FIFTH={F:-1,C:0,G:1,D:2,A:3,E:4,B:5};
const fifths=(L,a)=>FIFTH[L]+7*a;
function sigAcc(key,L){
  if(key>0)return 'FCGDAEB'.indexOf(L)<key?1:0;
  if(key<0)return 'BEADGCF'.indexOf(L)<-key?-1:0;
  return 0;
}
function enharmUp(L,a){const li=(LET.indexOf(L)+6)%7;const NL=LET[li];let na=pc(NAT[L]+a)-NAT[NL];if(na<-6)na+=12;if(na>6)na-=12;return [NL,na];}
function sigLabel(k){return k===0?'geen voortekening':k>0?`${k} ${k===1?'kruis':'kruisen'}`:`${-k} ${k===-1?'mol':'mollen'}`;}
function fillLast(seq,per){const t=seq.reduce((a,x)=>a+x.d,0);if(seq.length&&t%per)seq[seq.length-1].d+=per-t%per;return seq;}
// Noto Music-glyphcontouren (Google, SIL OFL 1.1). Geen extern lettertype nodig.
const MUSIC_GLYPHS={"g":"M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z","f":"M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z","1":"M502 82 404 39V-135H357V20L196 -58V-233H149V-77L51 -124V-46L149 0V245L51 198V276L149 323V482H196V342L357 420V590H404V439L502 485V408L404 361V116L502 160ZM357 97V342L196 264V19Z","-1":"M51 524H88V179Q117 220 148.0 243.5Q179 267 209 267Q250 267 273.0 242.0Q296 217 296 173Q296 115 263 70Q241 40 208.0 19.0Q175 -2 138.5 -13.5Q102 -25 69 -25H51ZM88 141V3Q115 3 153 25Q192 47 215.5 83.0Q239 119 239 162Q239 191 230.5 206.5Q222 222 199 222Q171 222 140.5 198.0Q110 174 88 141Z","0":"M306 -213H259V-59L51 -156V404H98V264L306 361ZM259 19V261L98 186V-57Z","2":"M224 0V45Q224 64 211.5 75.0Q199 86 181 86Q162 86 149.0 75.0Q136 64 136 47V0H50V86H105Q119 86 127.5 100.0Q136 114 136 131Q136 147 126.5 161.5Q117 176 111 176H50V262H136V209Q136 195 149.0 185.5Q162 176 181 176Q196 176 210.0 185.0Q224 194 224 207V262H310V176H259Q246 176 235.0 160.5Q224 145 224 131Q224 114 233.5 100.0Q243 86 259 86H310V0Z","-2":"M218 107Q210 95 192.5 78.0Q175 61 147 39Q92 -4 50 -55V615H79V225Q125 262 163 262Q195 262 218 242V615H249V225Q286 262 333 262Q365 262 391.0 240.5Q417 219 417 178Q417 146 398.0 119.0Q379 92 347 65L278 6Q239 -28 218 -55ZM249 12Q289 54 316.0 95.5Q343 137 343 170Q343 198 330.0 210.5Q317 223 302 223Q286 223 270.5 211.5Q255 200 249 180ZM79 12 120 59Q149 92 161.0 117.0Q173 142 173 170Q173 221 132 221Q116 221 100.5 209.5Q85 198 79 180Z"};
function musicGlyph(key,x,y,scale,ax,ay){
  const d=MUSIC_GLYPHS[key];if(!d)return '';
  return `<path d="${d}" transform="translate(${x} ${y}) scale(${scale} ${-scale}) translate(${-ax} ${-ay})" fill="currentColor"/>`;
}
function accSvg(type,x,y){
  const anchors={1:[276,179,.024],'-1':[172,112,.032],0:[178,96,.03],2:[180,131,.031],'-2':[233,134,.028]};
  const a=anchors[type];return a?musicGlyph(type,x,y,a[2],a[0],a[1]):'';
}
function renderStaff(box,items,opts){
  opts=opts||{};
  const clef=opts.clef||(isBass()?'bass':'treble');
  const key=opts.key||0,per=opts.beats||4;
  const sp=10,W=Math.max(280,(box.clientWidth||600)-16),narrow=W<480,noteW=(opts.noteW||40)*(narrow?.84:1),mPad=narrow?10:14,fSize=narrow?11:12;
  const sigW=Math.abs(key)*12+(key?6:0),clefW=42+sigW;
  // maten bepalen
  const measures=[];let cur=[],beats=0;
  items.forEach((it,i)=>{cur.push(i);beats+=it.d;if(beats>=per-1e-6){measures.push(cur);cur=[];beats=0;}});
  if(cur.length)measures.push(cur);
  // maten over regels verdelen
  const avail=W-clefW-14,lines=[];let ln=[],used=0;
  measures.forEach(m=>{const w=m.length*noteW+mPad;if(ln.length&&used+w>avail){lines.push(ln);ln=[];used=0;}ln.push(m);used+=w;});
  if(ln.length||!lines.length)lines.push(ln);
  const top=56,staffH=4*sp,below=48,fingH=opts.fing?23:0,labH=items.some(x=>x.label)?18:0;
  const LH=top+staffH+below+fingH+labH+6;
  const ref=clef==='treble'?30:18;
  const off=clef==='treble'?0:-14;
  let s=`<svg viewBox="0 0 ${W} ${LH*lines.length}" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system,system-ui,sans-serif">`;
  lines.forEach((line,li)=>{
    s+=`<rect class="lnbg" data-l="${li}" x="0" y="${li*LH+4}" width="${W}" height="${LH-8}" rx="8"/>`;
    const y0=li*LH+top,yb=y0+staffH;
    const yOf=di=>yb-(di-ref)*sp/2;
    const isFinal=li===lines.length-1;
    const nNotes=line.reduce((a,m)=>a+m.length,0),natural=nNotes*noteW+line.length*mPad;
    let stretch=natural?avail/natural:1;if(isFinal)stretch=Math.min(stretch,1.25);
    const nW=noteW*stretch,pW=mPad*stretch;
    const endX=isFinal?Math.min(W-4,clefW+8+natural*stretch-pW/2+2):W-4;
    for(let k=0;k<5;k++)s+=`<line x1="4" x2="${endX}" y1="${y0+k*sp}" y2="${y0+k*sp}" stroke="currentColor" stroke-width="1"/>`;
    s+=`<line x1="4" x2="4" y1="${y0}" y2="${yb}" stroke="currentColor"/>`;
    s+=clef==='treble'?clefG(14,y0,sp):clefF(10,y0,sp);
    // voortekening
    const SH=[38,35,39,36,33,37,34],FL=[34,37,33,36,32,35,31];
    for(let k=0;k<Math.abs(key);k++){
      const di=(key>0?SH[k]:FL[k])+off;const x=44+k*12;
      s+=accSvg(key>0?1:-1,x+4,yOf(di));
    }
    let x=clefW+8;
    line.forEach((m,mi)=>{
      const state={};
      m.forEach(i=>{
        const it=items[i];const cx=x+nW/2;
        s+=`<g class="n" data-i="${i}" data-l="${li}">`;
        if(it.rest){
          if(it.d>=4)s+=`<rect x="${cx-6}" y="${y0+sp}" width="12" height="${sp/2}" fill="currentColor"/>`;
          else s+=`<rect x="${cx-6}" y="${y0+2*sp-sp/2}" width="12" height="${sp/2}" fill="currentColor"/>`;
        }else{
          const oct=(it.m-NAT[it.L]-it.a)/12-1;
          const di=oct*7+LET.indexOf(it.L);
          const y=yOf(di);
          for(let l=ref-2;l>=di;l-=2)s+=`<line x1="${cx-10}" x2="${cx+10}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor" stroke-width="1.2"/>`;
          for(let l=ref+10;l<=di;l+=2)s+=`<line x1="${cx-10}" x2="${cx+10}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor" stroke-width="1.2"/>`;
          const filled=it.d<2;
          s+=`<ellipse cx="${cx}" cy="${y}" rx="6.2" ry="4.4" transform="rotate(-20 ${cx} ${y})" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="${filled?1:1.8}"/>`;
          if(it.d<4){
            const up=di<ref+4;
            s+=up?`<line x1="${cx+5.6}" x2="${cx+5.6}" y1="${y-1}" y2="${y-34}" stroke="currentColor" stroke-width="1.3"/>`
                 :`<line x1="${cx-5.6}" x2="${cx-5.6}" y1="${y+1}" y2="${y+34}" stroke="currentColor" stroke-width="1.3"/>`;
          }
          // toevallig teken alleen als het afwijkt van voortekening / eerder in de maat
          const sk=it.L+oct;const expect=sk in state?state[sk]:sigAcc(key,it.L);
          if(it.a!==expect){
            s+=accSvg(it.a,cx-15,y);
          }
          state[sk]=it.a;
          if(opts.fing){
            const fi=fingInfo(it.m);
            const hot=fi.alt||fi.trig;
            if(fi.txt){
              const fw=Math.min(nW-2,Math.max(17,fi.txt.length*5.2+(fi.trig?9:5)));
              s+=`<rect class="fingChip${hot?' special':''}" x="${cx-fw/2}" y="${yb+below-1}" width="${fw}" height="18" rx="4"/><text class="fingText${hot?' special':''}" x="${cx}" y="${yb+below+12}" font-size="${fi.trig&&fi.txt.length>3?fSize-2:fSize}" font-weight="${hot?800:650}" text-anchor="middle"${fi.trig?' letter-spacing="-0.4"':''}>${fi.txt}${fi.trig?'<tspan font-size="7" dy="-4">T</tspan>':''}${fi.alt?`<title>Hulpgreep, zuiverder dan ${fi.alt}</title>`:fi.trig?'<title>Trigger gebruiken: deze greep is van zichzelf te hoog</title>':''}</text>`;
            }
          }
        }
        if(it.label)s+=`<text x="${cx}" y="${yb+below+fingH+12}" font-size="10" text-anchor="middle" fill="#8a7a66">${esc(it.label)}</text>`;
        s+='</g>';
        x+=nW;
      });
      x+=pW;
      const isLast=isFinal&&mi===line.length-1;
      const bx=isLast?endX:(mi===line.length-1?W-4:x-pW/2);
      if(isLast){s+=`<line x1="${bx-4}" x2="${bx-4}" y1="${y0}" y2="${yb}" stroke="currentColor" stroke-width="1"/><line x1="${bx}" x2="${bx}" y1="${y0}" y2="${yb}" stroke="currentColor" stroke-width="3.5"/>`;}
      else s+=`<line x1="${bx}" x2="${bx}" y1="${y0}" y2="${yb}" stroke="currentColor" stroke-width="1"/>`;
    });
  });
  s+='</svg>';
  box.innerHTML=s;
}
// Sleutels: G-lus op de tweede lijn van onder, F-stippen rond de vierde.
function clefG(x,y0,sp){return musicGlyph('g',x+8,y0+3*sp,sp/250,355,250);}
function clefF(x,y0,sp){return musicGlyph('f',x+16,y0+sp,sp/220,396,644);}
function highlight(box,i){box.querySelectorAll('.n').forEach(g=>g.classList.toggle('hl',+g.dataset.i===i));if(i<0)box.querySelectorAll('.lnbg').forEach(r=>r.classList.remove('on'));}

/* =================== AUDIO =================== */
let ctx=null,outBus=null,master=null,droneBus=null,synthBus=null;
// iOS speelt webgeluid standaard zacht af als "systeemgeluid". Een stil, doorlopend
// muziekspoor zet het apparaat in muziekmodus: luider, en ook hoorbaar in stille modus.
let unmuteEl=null;
function silentWavUrl(){
  const sr=8000,n=sr/2,b=new ArrayBuffer(44+n*2),v=new DataView(b);
  const w=(o,str)=>{for(let i=0;i<str.length;i++)v.setUint8(o+i,str.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}));
}
function mediaMode(){
  try{if(navigator.audioSession&&!TU.on)navigator.audioSession.type='playback';}catch(e){}
  try{
    if(!unmuteEl){unmuteEl=document.createElement('audio');unmuteEl.setAttribute('playsinline','');unmuteEl.setAttribute('x-webkit-airplay','deny');unmuteEl.loop=true;unmuteEl.preload='auto';unmuteEl.src=silentWavUrl();}
    if(unmuteEl.paused){const p=unmuteEl.play();if(p&&p.catch)p.catch(()=>{});}
  }catch(e){}
}
function audio(){
  mediaMode();
  if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    // begrenzer: alles flink harder, zonder dat het kraakt
    outBus=ctx.createGain();outBus.gain.value=2.2;
    const lim=ctx.createDynamicsCompressor();
    lim.threshold.value=-8;lim.knee.value=4;lim.ratio.value=16;lim.attack.value=0.002;lim.release.value=0.12;
    const safe=ctx.createGain();safe.gain.value=0.85;outBus.connect(lim);lim.connect(safe);safe.connect(ctx.destination);
    master=ctx.createGain();master.connect(outBus);master.gain.value=$('vol').value/100;
    droneBus=ctx.createGain();droneBus.connect(outBus);droneBus.gain.value=$('dVol').value/100;
  }
  if(ctx.state==='suspended')ctx.resume();
  return ctx;
}
function click(time,kind,dest){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='square';
  o.frequency.value=kind===0?1760:kind===3?1400:kind===1?1050:700;
  const peak=kind===2?0.2:kind===0?0.6:kind===3?0.52:0.45;
  g.gain.setValueAtTime(0.0001,time);
  g.gain.exponentialRampToValueAtTime(peak,time+0.002);
  g.gain.exponentialRampToValueAtTime(0.0001,time+0.05);
  o.connect(g);g.connect(dest||master);o.start(time);o.stop(time+0.06);
}
let noiseBuf=null;
function noise(){if(noiseBuf)return noiseBuf;const n=ctx.sampleRate*0.1|0;noiseBuf=ctx.createBuffer(1,n,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return noiseBuf;}
// klankkleur per instrument: aanzet (s), filter piek/rust (x grondtoon), klankkast (Hz), vibrato (cents)
function timbre(){
  const id=I().id;
  if(id==='sop'||id==='cor')return{at:.045,pk:6,su:3.2,fm:1300,vib:5};
  if(id==='bug')return{at:.05,pk:4.5,su:2.6,fm:1000,vib:5};
  if(id==='alt')return{at:.055,pk:4.2,su:2.6,fm:900,vib:4.5};
  if(id==='bar'||id==='eup')return{at:.06,pk:3.6,su:2.3,fm:750,vib:4.5};
  if(id==='tbn')return{at:.05,pk:4,su:2.4,fm:800,vib:3.5};
  return{at:.075,pk:2.8,su:1.8,fm:520,vib:3};
}
function brass(freq,time,dur,dest,level){
  const L=level||0.5,d=Math.max(0.06,dur*0.92);
  if(cfg.nat===false){ // eenvoudige klank (zoals voorheen)
    const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();
    o.type='sawtooth';o.frequency.value=freq;fl.type='lowpass';fl.Q.value=0.8;
    fl.frequency.setValueAtTime(Math.min(8000,freq*1.5),time);fl.frequency.linearRampToValueAtTime(Math.min(10000,freq*4),time+0.08);
    g.gain.setValueAtTime(0.0001,time);g.gain.exponentialRampToValueAtTime(L,time+0.03);
    g.gain.setTargetAtTime(L*0.75,time+0.03,0.15);g.gain.setTargetAtTime(0.0001,time+d,0.03);
    o.connect(fl);fl.connect(g);g.connect(dest);o.start(time);o.stop(time+d+0.3);return;
  }
  const T=timbre(),end=time+d;
  const g=ctx.createGain(),fl=ctx.createBiquadFilter(),fm=ctx.createBiquadFilter();
  fl.type='lowpass';fl.Q.value=1.1;
  const top=v=>Math.min(9500,Math.max(300,freq*v));
  fl.frequency.setValueAtTime(top(1.3),time);
  fl.frequency.exponentialRampToValueAtTime(top(T.pk),time+T.at);
  fl.frequency.setTargetAtTime(top(T.su),time+T.at,0.12);
  fm.type='peaking';fm.frequency.value=T.fm;fm.Q.value=1.2;fm.gain.value=5;
  g.gain.setValueAtTime(0.0001,time);
  g.gain.exponentialRampToValueAtTime(L*0.9,time+T.at);
  g.gain.setTargetAtTime(L*0.68,time+T.at,0.18);
  g.gain.setTargetAtTime(0.0001,end,0.04);
  fl.connect(fm);fm.connect(g);g.connect(dest);
  // twee licht verstemde oscillatoren = levendiger dan één
  const vg=ctx.createGain();vg.gain.setValueAtTime(0,time);
  if(d>0.45){vg.gain.setValueAtTime(0,time+0.2);vg.gain.linearRampToValueAtTime(T.vib,time+0.6);}
  const lfo=ctx.createOscillator();lfo.frequency.value=5.2;lfo.connect(vg);lfo.start(time);lfo.stop(end+0.3);
  [-2.5,2.5].forEach(c=>{
    const o=ctx.createOscillator(),og=ctx.createGain();o.type='sawtooth';og.gain.value=0.55;
    o.frequency.setValueAtTime(freq*Math.pow(2,-18/1200),time);        // kleine "scoop" naar de toon
    o.frequency.exponentialRampToValueAtTime(freq,time+0.045);
    o.detune.value=c;vg.connect(o.detune);
    o.connect(og);og.connect(fl);o.start(time);o.stop(end+0.3);
  });
  // zacht ademgeluid bij de aanzet
  const ns=ctx.createBufferSource();ns.buffer=noise();
  const nf=ctx.createBiquadFilter();nf.type='bandpass';nf.frequency.value=Math.min(4000,freq*3);nf.Q.value=0.8;
  const ng=ctx.createGain();ng.gain.setValueAtTime(L*0.22,time);ng.gain.exponentialRampToValueAtTime(0.0001,time+0.07);
  ns.connect(nf);nf.connect(ng);ng.connect(dest);ns.start(time);ns.stop(time+0.08);
}
function chime(){
  audio();const t=ctx.currentTime+0.02;
  [[880,0],[1318.5,0.16]].forEach(([f,dt])=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t+dt);g.gain.exponentialRampToValueAtTime(0.4,t+dt+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dt+0.6);
    o.connect(g);g.connect(outBus);o.start(t+dt);o.stop(t+dt+0.65);
  });
}
let wakeLock=null,wakeUsers=0;
async function syncWake(){
  try{
    if(wakeUsers>0){
      if(!wakeLock&&navigator.wakeLock&&document.visibilityState==='visible'){
        const w=await navigator.wakeLock.request('screen');wakeLock=w;
        w.addEventListener('release',()=>{if(wakeLock===w)wakeLock=null;});
      }
    }else if(wakeLock){const w=wakeLock;wakeLock=null;await w.release();}
  }catch(e){}
}
function keepAwake(on){wakeUsers=Math.max(0,wakeUsers+(on?1:-1));syncWake();}
// terug in de app (na een andere app, telefoontje of schermvergrendeling): scherm weer aan houden en geluid hervatten
function wakeAudio(){try{if(ctx&&ctx.state!=='running'){mediaMode();ctx.resume();}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){syncWake();wakeAudio();}});
document.addEventListener('pointerdown',wakeAudio,true);
function stopEverything(){stopMetro();stopDrone();stopSeq();stopChord();stopTuner();if(!au.paused)au.pause();}

/* =================== NAVIGATIE =================== */
const TITLES={home:'Brassband Euphonia',instrument:'Instrument',toonladders:'Toonladders',techniek:'Techniek',akkoorden:'Akkoorden',inblazen:'Inblazen',routine:'Routine',metro:'Metronoom',drone:'Stemtoon',loop:'Loop',log:'Logboek',tuner:'Stemapparaat',hulp:'Handleiding',credits:'Beeldverantwoording',theorie:'Muziektheorie'};
function go(id){
  if(!TITLES[id])id='home';
  stopTheoryAudio();stopSeq();stopChord();if(id!=='tuner')stopTuner();
  document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===id));
  $('back').style.display=id==='home'?'none':'inline-block';
  $('subTitle').textContent=TITLES[id];
  window.scrollTo(0,0);
  if(id!=='routine'&&R.active&&!R.paused)pauseRoutine();

  if(id==='tuner')$('tuTrend').hidden=true;
  if(id==='toonladders')renderScale();
  if(id==='akkoorden')renderChord();
  if(id==='inblazen')renderExercise();
  if(id==='techniek')renderTech();
  if(id==='theorie'){document.querySelectorAll('.thEntry[open]').forEach(d=>{const e=TH.entries.find(e=>e.term===d.querySelector('strong').textContent);if(e)drawTheoryExample(d,e);});}
  syncBar();
  try{if(location.hash.slice(1)!==id)history.replaceState(null,'','#'+id);}catch(e){}
}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
  if(b.classList.contains('off')){return;}
  go(b.dataset.go);
}));
$('back').addEventListener('click',()=>go('home'));
window.addEventListener('hashchange',()=>go(location.hash.slice(1)));

/* =================== INSTRUMENT-INSTELLINGEN =================== */
function fillInstrSelect(sel){sel.innerHTML=INSTR.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');}
fillInstrSelect($('iSel'));fillInstrSelect($('frInstr'));$('frInstr').value='cor';
function intervalName(t){
  const map={3:'een kleine terts hoger','-2':'een grote secunde lager','-9':'een grote sext lager','-14':'een octaaf + grote secunde lager','-21':'een octaaf + grote sext lager','-26':'twee octaven + grote secunde lager',0:'zoals genoteerd'};
  return map[t]||'';
}
function updateRangeUI(){
  const b=physicalI(),ins=I();
  const options=Array.from({length:b.hi-b.lo+1},(_,i)=>b.lo+i).map(m=>{const d=toDisp(m);return `<option value="${m}">${nameOf(d)}${Math.floor(d/12)-1}</option>`;}).join('');
  $('iRangeLo').innerHTML=options;$('iRangeHi').innerHTML=options;
  $('iRangeLo').value=ins.lo;$('iRangeHi').value=ins.hi;
}
function saveRange(changed){
  let lo=+$('iRangeLo').value,hi=+$('iRangeHi').value;
  if(lo>hi){if(changed==='lo')hi=lo;else lo=hi;}
  cfg.ranges={...cfg.ranges,[baseI().id]:{lo,hi}};saveCfg();updateRangeUI();
}
$('iRangeLo').addEventListener('change',()=>saveRange('lo'));
$('iRangeHi').addEventListener('change',()=>saveRange('hi'));
$('iRangeReset').addEventListener('click',()=>{if(cfg.ranges)delete cfg.ranges[baseI().id];saveCfg();updateRangeUI();});
function applyInstrument(){
  const ins=I();
  if(!ins.clefs.includes(cfg.clef))cfg.clef=ins.clefs[0];
  saveCfg();
  $('iSel').value=ins.id;
  $('iClefRow').style.display=ins.clefs.length>1?'':'none';
  document.querySelectorAll('#iClef button').forEach(b=>b.classList.toggle('on',b.dataset.v===cfg.clef));
  document.querySelectorAll('#iLevel button').forEach(b=>b.classList.toggle('on',+b.dataset.v===+cfg.level));
  $('tuRef').textContent='A = '+cfg.a4+' Hz';
  $('iA4').value=cfg.a4;$('iLift').checked=cfg.lift!==false;$('iFourRow').style.display=baseI().v4?'':'none';$('iFour').checked=cfg.fourV!==false;$('iNat').checked=cfg.nat!==false;
  const perc=ins.kind==='perc';
  const clefTxt=isBass()?'f-sleutel, in C (je leest wat klinkt)':'g-sleutel';
  $('instrumentBadge').style.display=cfg.instr?'':'none';
  $('firstRun').style.display=cfg.instr?'none':'';
  $('badgeName').textContent=ins.name;
  const pic=PHOTOS[ins.id],photo=$('heroPhoto');
  $('heroMedia').hidden=!pic||!cfg.instr;
  if(pic&&cfg.instr){
    if(photo.getAttribute('src')!==pic.src)photo.src=pic.src;
    photo.alt=ins.name;
  }else{photo.removeAttribute('src');photo.alt='';}
  $('badgeInfo').textContent=perc?'Metronoom, routines en logboek':`${clefTxt} · ${cfg.level==2?'gevorderd':'basis'}`;
  document.querySelectorAll('.tile.pitch').forEach(t=>t.classList.toggle('off',perc));
  let info;
  if(perc){info='Voor slagwerk zijn toonladders, akkoorden en de stemtoon niet van toepassing. Metronoom, tempoladder, routines, loop en logboek werken wel. Ritme-oefeningen staan op het verlanglijstje.';}
  else{
    const ex=toDisp(60);
    info=`<b>${ins.name}</b><br>Notatie: ${clefTxt}.<br>`+
      (isBass()?`Je leest in C: een genoteerde ${nameOf(ex)} klinkt ook als ${nameOf(ex)}.`:`Een genoteerde C klinkt als <b>${nameOf(60+ins.t)}</b> (${intervalName(ins.t)}).`)+
      `<br>Grepen: ${ins.kind==='slide'?'trekstanden 1–7':ins.four?'ventielen 1-2-3-4 (0 = open). Een <b style="color:#e08a2c">oranje</b> greep is een hulpgreep met het 4e ventiel: 4 in plaats van 1-3 en 2-4 in plaats van 1-2-3. Die klinkt zuiverder, want 1-3 en 1-2-3 zijn van zichzelf te hoog.':ins.trig?'ventielen 1-2-3 (0 = open). Een <b style="color:#e08a2c">oranje</b> greep met een <b>T</b> vraagt om de trigger: bij 1-3 (lage D en G) de trigger van het 3e ventiel uittrekken, bij 1-2-3 (lage Cis en Fis) nog verder, of beide triggers':'ventielen 1-2-3 (0 = open)'}.`+
      (ins.four||ins.trig?'<br><i>Je gehoor gaat altijd voor: deze grepen zijn een hulpmiddel. Elk instrument en elke speler is anders, dus luister naar de band en stel bij.</i>':'')+
      `<br>Toonladders: ${cfg.level==2?'twee octaven waar het bereik dat toelaat':'één octaaf'}.`+
      `<br>Stemtoon: A = ${cfg.a4} Hz.`;
  }
  $('iInfo').innerHTML=info;
  $('sOct').value=cfg.level==2?'2':'1';
  updateRangeUI();
  initDroneUI();
}
$('iFour').addEventListener('change',e=>{cfg.fourV=e.target.checked;stopEverything();applyInstrument();});
$('iSel').addEventListener('change',e=>{cfg.instr=e.target.value;cfg.clef=I().clefs[0];stopEverything();applyInstrument();techInstrChanged();});
document.querySelectorAll('#iClef button').forEach(b=>b.addEventListener('click',()=>{cfg.clef=b.dataset.v;stopEverything();applyInstrument();}));
document.querySelectorAll('#iLevel button').forEach(b=>b.addEventListener('click',()=>{cfg.level=+b.dataset.v;applyInstrument();}));
$('iNat').addEventListener('change',e=>{cfg.nat=e.target.checked;saveCfg();});
$('iLift').addEventListener('change',e=>{cfg.lift=e.target.checked;saveCfg();if(D.on)startDrone();if(C.on)startChord();droneLabel();});
$('iA4').addEventListener('change',e=>{cfg.a4=Math.max(430,Math.min(450,+e.target.value||442));applyInstrument();});
$('frOk').addEventListener('click',()=>{cfg.instr=$('frInstr').value;cfg.clef=I().clefs[0];$('firstRun').style.display='none';applyInstrument();techInstrChanged();});

/* =================== SPEEL-ENGINE (notenreeks) =================== */
const P={cur:-2,playing:false,bus:null,raf:null,times:[],box:null,end:0,onEnd:null};
function playSeq(seq,o){
  stopEverything();audio();
  P.bus=ctx.createGain();P.bus.connect(master);
  const beat=60/o.bpm;let t=ctx.currentTime+0.12;
  if(o.countIn){for(let i=0;i<4;i++)click(t+i*beat,i===0?0:1,P.bus);t+=4*beat;}
  const start=t;P.times=[];let b=0;
  const ms=seq.filter(x=>!x.rest).map(x=>sounding(x.m));const up=ms.length?12*liftOct(Math.min(...ms)):0;
  seq.forEach(it=>{
    const when=start+b*beat;P.times.push(when);
    if(!it.rest&&o.tone)brass(hz(sounding(it.m)+up),when,it.d*beat,P.bus);
    b+=it.d;
  });
  if(o.click)for(let i=0;i<Math.ceil(b);i++)click(start+i*beat,1,P.bus);
  P.cur=-2;P.line=-1;P.seq=seq;P.follow=o.follow!==false;P.end=start+b*beat;P.box=o.box;P.onEnd=o.onEnd;P.playing=true;
  keepAwake(true);
  const loop=()=>{
    if(!P.playing)return;
    const now=ctx.currentTime;let cur=-1;
    for(let i=0;i<P.times.length;i++)if(P.times[i]<=now)cur=i;
    if(cur!==P.cur){P.cur=cur;highlight(P.box,cur);followNote(cur);}
    if(now>=P.end+0.1){const cb=P.onEnd;stopSeq();if(cb)cb();return;}
    P.raf=requestAnimationFrame(loop);
  };
  P.raf=requestAnimationFrame(loop);
}
// meescrollen als een bladomslag: de actieve notenbalk licht op; is het de onderste balk
// die nog in beeld past, dan springt die naar boven op een rustig moment (rust, lange noot
// of laatste noot van de regel). Valt de actieve balk buiten beeld, dan direct.
function followNote(i){
  if(i<0||!P.box)return;
  const g=P.box.querySelector(`.n[data-i="${i}"]`);if(!g)return;
  const l=+g.dataset.l;
  if(l!==P.line){P.line=l;P.box.querySelectorAll('.lnbg').forEach(r=>r.classList.toggle('on',+r.dataset.l===l));}
  if(!P.follow)return;
  const lnR=P.box.querySelector(`.lnbg[data-l="${l}"]`).getBoundingClientRect();
  const topM=12,botM=window.innerHeight-($('playBar').classList.contains('on')?96:16);
  const turn=()=>window.scrollBy({top:lnR.top-topM,behavior:'auto'});
  if(lnR.top<0||lnR.bottom>botM){turn();return;}
  const nx=P.box.querySelector(`.lnbg[data-l="${l+1}"]`);if(!nx)return;
  if(nx.getBoundingClientRect().bottom<=botM)return; // volgende balk staat al in beeld
  const it=P.seq[i],ng=P.box.querySelector(`.n[data-i="${i+1}"]`);
  const lastOfLine=!ng||+ng.dataset.l!==l;
  const restAhead=P.seq.slice(i+1).some((x,k)=>{const gg=P.box.querySelector(`.n[data-i="${i+1+k}"]`);return gg&&+gg.dataset.l===l&&(x.rest||x.d>=2);});
  if(it.rest||(it.d>=2&&!restAhead)||lastOfLine)turn();
}
// zwevende speelknop: zichtbaar als de gewone speelknop buiten beeld is
let barIO=null;const barSeen=new Map();
function activePlayBtn(){const sec=document.querySelector('main>section.on');return sec?sec.querySelector('[data-seqplay]'):null;}
function syncBar(){
  const real=activePlayBtn(),bar=$('playBar'),bb=$('playBarBtn');
  const show=!!real&&barSeen.get(real)===false;
  bar.classList.toggle('on',show);
  if(real){bb.textContent=real.textContent;bb.classList.toggle('stop',real.classList.contains('stop'));}
}
function watchPlayBtn(btn){
  if(!('IntersectionObserver' in window))return;
  if(!barIO)barIO=new IntersectionObserver(es=>{es.forEach(e=>barSeen.set(e.target,e.isIntersecting));syncBar();});
  barIO.observe(btn);
}
$('playBarBtn').addEventListener('click',()=>{const real=activePlayBtn();if(real)real.click();});
function stopSeq(){
  if(!P.playing)return;
  P.playing=false;cancelAnimationFrame(P.raf);
  if(P.bus){const b=P.bus;P.bus=null;try{b.gain.setTargetAtTime(0.0001,ctx.currentTime,0.02);setTimeout(()=>{try{b.disconnect()}catch(e){}},120);}catch(e){}}
  if(P.box)highlight(P.box,-1);
  keepAwake(false);
  document.querySelectorAll('[data-seqplay]').forEach(b=>{b.textContent='▶ Speel';b.classList.remove('stop');});
  syncBar();
}
// herbruikbare spelerkaart
function buildPlayer(card,key,getSeq,getBox,getTitle,defBpm){
  const st=Object.assign({follow:true},store.get('bo.player.'+key,{bpm:defBpm,mode:'both',grow:0,rep:false}));
  card.innerHTML=`<h2>Oefenen</h2>
  <div class="row"><label>Tempo</label><input type="number" min="30" max="240" data-k="bpm" value="${Math.max(30,Math.min(240,+st.bpm||defBpm))}"><label>bpm</label>
  <button class="b sm" data-k="minus">−4</button><button class="b sm" data-k="plus">+4</button></div>
  <div class="row"><div class="seg" data-k="mode">
    <button data-v="both">Toon + tik</button><button data-v="tone">Alleen toon</button><button data-v="click">Alleen tik (jij speelt)</button>
  </div></div>
  <div class="row"><label class="check"><input type="checkbox" data-k="rep" ${st.rep?'checked':''}> Herhalen</label>
  <label>elke keer +</label><input type="number" min="0" max="10" data-k="grow" value="${Math.max(0,Math.min(10,+st.grow||0))}" style="width:60px"><label>bpm</label></div>
  <div class="row"><label class="check"><input type="checkbox" data-k="follow" ${st.follow?'checked':''}> Meescrollen met de noten</label></div>
  <div class="row" style="margin-top:12px"><button class="b big" data-seqplay="${key}">▶ Speel</button></div>
  <div class="row"><button class="b" data-k="done" style="flex:1">✓ Gehaald op dit tempo</button></div>
  <div class="status" data-k="msg"></div>`;
  const q=k=>card.querySelector(`[data-k="${k}"]`);
  const save=()=>store.set('bo.player.'+key,st);
  const segs=q('mode').querySelectorAll('button');
  const updSeg=()=>segs.forEach(b=>b.classList.toggle('on',b.dataset.v===st.mode));updSeg();
  segs.forEach(b=>b.addEventListener('click',()=>{st.mode=b.dataset.v;updSeg();save();}));
  const setB=v=>{st.bpm=Math.max(30,Math.min(240,Math.round(v)));q('bpm').value=st.bpm;save();};
  q('bpm').addEventListener('change',e=>setB(+e.target.value||defBpm));
  q('minus').addEventListener('click',()=>setB(st.bpm-4));
  q('plus').addEventListener('click',()=>setB(st.bpm+4));
  q('rep').addEventListener('change',e=>{st.rep=e.target.checked;save();});
  q('follow').addEventListener('change',e=>{st.follow=e.target.checked;P.follow=st.follow;save();});
  q('grow').addEventListener('change',e=>{st.grow=Math.max(0,Math.min(10,+e.target.value||0));save();});
  const btn=card.querySelector('[data-seqplay]');
  const start=()=>{
    const seq=getSeq();if(!seq||!seq.length){q('msg').textContent='Niets te spelen binnen jouw bereik.';return;}
    playSeq(seq,{follow:st.follow,bpm:st.bpm,tone:st.mode!=='click',click:st.mode!=='tone',countIn:true,box:getBox(),onEnd:()=>{
      if(st.rep){if(st.grow)setB(st.bpm+st.grow);q('msg').textContent=`Nog een keer, nu op ${st.bpm} bpm`;start();}
    }});
    btn.textContent='■ Stop';btn.classList.add('stop');q('msg').textContent='';syncBar();
  };
  watchPlayBtn(btn);
  btn.addEventListener('click',()=>{if(P.playing)stopSeq();else start();});
  q('done').addEventListener('click',()=>{
    const seq=getSeq();if(!seq||!seq.some(n=>!n.rest)){q('msg').textContent='Geen oefening om te registreren.';return;}
    const notes=seq.filter(n=>!n.rest).map(n=>n.m),range=`${nameOf(Math.min(...notes))}${Math.floor(Math.min(...notes)/12)-1}–${nameOf(Math.max(...notes))}${Math.floor(Math.max(...notes)/12)-1}`;
    const extra=key==='scale'?` · ${(Math.max(...notes)-Math.min(...notes))/12} octaaf/octaven`:key.startsWith('tech.')?` · ${$('tRep').value} per adem · ${$('tSteps').value} stappen gevraagd`:'';
    const variant=`${I().name} · ${isBass()?'f-sleutel':'g-sleutel'} · ${range}${extra}`;
    const recordKey=JSON.stringify([I().id,cfg.clef,!!I().four,key,getTitle(),seq.map(n=>[n.rest?null:n.m,n.d])]);
    addLog({t:Date.now(),piece:getTitle(),min:0,bpm:st.bpm,note:'',variant,recordKey});
    q('msg').textContent=`Genoteerd: ${getTitle()} op ${st.bpm} bpm. 💪`;
  });
}

/* =================== TOONLADDERS =================== */
const TONICS=[['C',0],['G',0],['D',0],['A',0],['E',0],['B',0],['F',1],['C',1],['F',0],['B',-1],['E',-1],['A',-1],['D',-1],['G',-1]];
$('sTonic').innerHTML=TONICS.map((t,i)=>`<option value="${i}">${nl(t[0],t[1])}</option>`).join('');
const sState=store.get('bo.scale',{tonic:9,type:'maj',start:null});
$('sTonic').value=sState.tonic;$('sType').value=sState.type;
const STEPS={maj:[2,2,1,2,2,2,1],nat:[2,1,2,2,1,2,2],har:[2,1,2,2,1,3,1],mel:[2,1,2,2,2,2,1]};
const TYPENAME={maj:'majeur',nat:'mineur (natuurlijk)',har:'mineur (harmonisch)',mel:'mineur (melodisch)',chr:'chromatisch'};
function dispRange(){const ins=I();let lo=toDisp(ins.lo),hi=toDisp(ins.hi);return [lo,hi];}
function diatonic(L,a,startM,intervals){
  const out=[note(startM,L,a)];let m=startM,li=LET.indexOf(L);
  intervals.forEach(iv=>{
    m+=iv;li++;const LL=LET[li%7];const oct=Math.floor(li/7);
    const base=(Math.floor((startM-NAT[L]-a)/12)+oct)*12+NAT[LL];
    out.push(note(m,LL,m-base));
  });
  return out;
}
function scaleKey(){
  let [L,a]=TONICS[+$('sTonic').value];const type=$('sType').value;
  if(type==='chr')return {L,a,key:0};
  let k=fifths(L,a)-(type==='maj'?0:3);
  if(type!=='maj'&&k<=-7){[L,a]=enharmUp(L,a);k=fifths(L,a)-3;}
  return {L,a,key:k};
}
function scaleSeq(){
  const {L,a,key}=scaleKey();const type=$('sType').value;
  const [lo,hi]=dispRange();const tpc=pc(NAT[L]+a);
  let octs=+$('sOct').value;
  const cands=o=>{const r=[];for(let m=lo;m+12*o<=hi;m++)if(pc(m)===tpc)r.push(m);return r;};
  let c=cands(octs);let msg='';
  if(!c.length&&octs===2){octs=1;c=cands(1);msg='Twee octaven past niet in het bereik, dus één octaaf.';}
  if(!c.length){$('sStart').innerHTML='';return {seq:[],msg:'Deze toonladder past niet in je ingestelde bereik.'};}
  const startSel=$('sStart');
  const prev=+startSel.value;
  startSel.innerHTML=c.map((m,i)=>`<option value="${m}">${c.length===1?'':(i===0?'laag ':i===c.length-1?'hoog ':'midden ')}(${nl(L,a)}${Math.floor(m/12)-1})</option>`).join('');
  const pick=c.includes(prev)?prev:(c.includes(sState.start)?sState.start:c[0]);
  startSel.value=pick;
  let up,down;
  if(type==='chr'){
    up=[note(pick,L,a)];for(let i=1;i<=12*octs;i++){const n=spellDef(pick+i,SP_SHARP);up.push(n);}
    up[up.length-1]=note(pick+12*octs,L,a);
    down=[];for(let i=12*octs-1;i>=0;i--)down.push(i===0?note(pick,L,a):spellDef(pick+i,SP_FLAT));
  }else{
    let iv=[];for(let o=0;o<octs;o++)iv=iv.concat(STEPS[type]);
    up=diatonic(L,a,pick,iv);
    if(type==='mel'){let ivn=[];for(let o=0;o<octs;o++)ivn=ivn.concat(STEPS.nat);down=diatonic(L,a,pick,ivn).reverse().slice(1);}
    else down=up.slice(0,-1).reverse();
  }
  const seq=up.concat(down).map(n=>Object.assign({d:1},n));
  seq[seq.length-1].d=2;fillLast(seq,4);
  return {seq,msg,key};
}
let curScale=[];
function scaleTitle(){const {L,a}=scaleKey();return `${nl(L,a)} ${TYPENAME[$('sType').value]}`;}
function updTonicLabels(){
  const minor=['nat','har','mel'].includes($('sType').value);const o=$('sTonic').options;
  o[11].textContent=minor?'Gis':'As';
  [12,13].forEach(i=>{o[i].hidden=minor;o[i].disabled=minor;});
  if(minor&&$('sTonic').value==='12')$('sTonic').value='7';
  if(minor&&$('sTonic').value==='13')$('sTonic').value='6';
}
function renderScale(){
  stopSeq();
  if(I().kind==='perc')return;
  updTonicLabels();
  const {seq,msg,key}=scaleSeq();curScale=seq;
  $('sTitle').textContent=`${scaleTitle()}`+($('sType').value==='chr'?'':' · '+sigLabel(key||0))+(isBass()?' · f-sleutel':'');
  $('sMsg').textContent=msg;
  sState.tonic=+$('sTonic').value;sState.type=$('sType').value;sState.start=+$('sStart').value;store.set('bo.scale',sState);
  const show=$('sFing').checked;
  renderStaff($('sStaff'),seq,{fing:show,key:key||0});
  $('sMeta').textContent=seq.length?I().short+' · '+(isBass()?'F-sleutel':'G-sleutel'):'';
  $('sLegend').innerHTML=show&&seq.length?(I().kind==='slide'?'<span class="legendChip">1–7</span> Trekstanden':'<span class="legendChip">0</span> Open ventielen'+(I().trig?'<span class="legendChip special">T</span> Trigger':I().four?'<span class="legendChip special">4</span> Hulpgreep':'')):'';

}
['sTonic','sType','sOct','sStart','sFing'].forEach(id=>$(id).addEventListener('change',renderScale));
buildPlayer($('sPlayer'),'scale',()=>curScale,()=>$('sStaff'),()=>'Toonladder '+scaleTitle(),80);

/* =================== AKKOORDEN =================== */
const ROOTS=SP_FLAT.map(x=>x.slice());ROOTS[6]=['F',1];
$('cRoot').innerHTML=ROOTS.map((r,i)=>`<option value="${i}">${nl(r[0],r[1])}</option>`).join('');
const cState=store.get('bo.chord',{root:10,type:'maj',role:1});
$('cRoot').value=cState.root;$('cType').value=cState.type;
const CHORD={maj:[0,4,7],min:[0,3,7],dom:[0,4,7,10]};
const ROLE=['grondtoon','terts','kwint','septiem'];
const RATIO={0:1,3:6/5,4:5/4,7:3/2,10:7/4};
const CENTS={0:0,3:15.6,4:-13.7,7:2,10:-31.2};
function chordRoot(){
  let [L,a]=ROOTS[+$('cRoot').value];const t=$('cType').value;
  let k=fifths(L,a)-(t==='min'?3:t==='dom'?1:0);
  if(t==='min'&&k<=-7){[L,a]=enharmUp(L,a);k=fifths(L,a)-3;}
  return {L,a,key:k};
}
function chordNotes(){
  const {L,a}=chordRoot();const ivs=CHORD[$('cType').value];
  const {lo:pl,hi:ph}=physicalI();const lo=toDisp(pl),hi=toDisp(ph),center=toDisp(62);
  let best=null;for(let m=lo;m<=hi-12;m++)if(pc(m)===pc(NAT[L]+a)&&(best==null||Math.abs(m-center)<Math.abs(best-center)))best=m;
  if(best==null)best=lo;
  const base=Math.floor((best-NAT[L]-a)/12);
  const notes=ivs.map((iv,k)=>{
    const li=LET.indexOf(L)+2*k;const LL=LET[li%7];const m=best+iv;
    const nat=(base+Math.floor(li/7))*12+NAT[LL];
    return Object.assign(note(m,LL,m-nat),{d:2,label:ROLE[k],iv});
  });
  notes.push(Object.assign(note(best+12,L,a),{d:2,label:'octaaf',iv:12}));
  return fillLast(notes,4);
}
let curChord=[];
function renderChord(){
  if(I().kind==='perc')return;
  curChord=chordNotes();
  const {L,a,key}=chordRoot();
  $('cTitle').textContent=`${nl(L,a)} ${$('cType').selectedOptions[0].textContent.toLowerCase()}`;
  renderStaff($('cStaff'),curChord,{fing:$('cFing').checked,noteW:52,key});
  const n=CHORD[$('cType').value].length;
  if(cState.role>=n)cState.role=1;
  $('cRole').innerHTML=ROLE.slice(0,n).map((r,i)=>`<button data-v="${i}" class="${i===cState.role?'on':''}">${r}</button>`).join('');
  $('cRole').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{cState.role=+b.dataset.v;saveC();renderChord();if(C.on)startChord();}));
  const nt=curChord[cState.role];const c=CENTS[nt.iv];
  const tips={
    0:`Jij speelt de <b>grondtoon</b> (${nl(nt.L,nt.a)}). Jij bent het fundament: speel hem precies, zoals je stemapparaat aangeeft.`,
    4:`Jij speelt de <b>grote terts</b> (${nl(nt.L,nt.a)}). Speel hem ongeveer <b>14 cent lager</b> dan het stemapparaat aangeeft. Dan smelt hij in het akkoord. Te hoog klinkt scherp en "zuur".`,
    3:`Jij speelt de <b>kleine terts</b> (${nl(nt.L,nt.a)}). Speel hem ongeveer <b>16 cent hoger</b> dan het stemapparaat aangeeft.`,
    7:`Jij speelt de <b>kwint</b> (${nl(nt.L,nt.a)}). Die mag een heel klein beetje <b>hoger</b> (2 cent): bijna recht, maar je hoort een zweving meteen.`,
    10:`Jij speelt de <b>septiem</b> (${nl(nt.L,nt.a)}). Zuiver ligt die maar liefst <b>31 cent lager</b>. In de praktijk spelen bands hem vaak iets minder laag, maar wel duidelijk omlaag.`
  };
  $('cTip').innerHTML=tips[nt.iv]+(fingering(nt.m)?` <span class="muted">Greep: ${fingInfo(nt.m).txt}${fingInfo(nt.m).alt?` (zuiverder dan ${fingInfo(nt.m).alt})`:fingInfo(nt.m).trig?', met trigger':''}.</span>`:'');
  saveC();
}
function saveC(){cState.root=+$('cRoot').value;cState.type=$('cType').value;store.set('bo.chord',cState);}
['cRoot','cType','cFing'].forEach(id=>$(id).addEventListener('change',()=>{renderChord();if(C.on)startChord();}));
const C={on:false,nodes:[]};
function voiceSus(f,level){
  const t=ctx.currentTime,g=ctx.createGain();
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(level,t+0.3);
  const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;
  const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=Math.min(9000,f*9);
  o.connect(fl);fl.connect(g);g.connect(droneBus);o.start();
  return {g,oscs:[o]};
}
function killNodes(arr){if(!ctx)return;const t=ctx.currentTime;arr.forEach(v=>{v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0.0001,t,0.08);v.oscs.forEach(o=>{try{o.stop(t+0.5)}catch(e){}});});}
function startChord(){
  const wasOn=C.on;stopMetro();stopDrone();stopSeq();if(!au.paused)au.pause();
  audio();killNodes(C.nodes);C.nodes=[];
  const root=curChord[0];const f0=hz(sounding(root.m)+12*liftOct(sounding(root.m)-12));
  C.nodes.push(voiceSus(f0/2,0.55));
  curChord.slice(0,-1).forEach((n,i)=>{if(i!==cState.role)C.nodes.push(voiceSus(f0*RATIO[n.iv],0.45));});
  if(!wasOn){C.on=true;keepAwake(true);}
  $('cBand').textContent='■ Stop';$('cBand').classList.add('stop');
}
function stopChord(){
  killNodes(C.nodes);C.nodes=[];
  if(C.on){C.on=false;keepAwake(false);}
  $('cBand').textContent='▶ Band speelt mee';$('cBand').classList.remove('stop');
}
$('cBand').addEventListener('click',()=>C.on?stopChord():startChord());
$('cCompare').addEventListener('click',()=>{
  stopEverything();audio();
  const root=curChord[0];const f0=hz(sounding(root.m)+12*liftOct(sounding(root.m)-12));const t=ctx.currentTime+0.1;
  const play=(start,just)=>{
    const g=ctx.createGain();g.gain.setValueAtTime(0.0001,start);g.gain.exponentialRampToValueAtTime(0.4,start+0.2);g.gain.setTargetAtTime(0.0001,start+2.4,0.1);g.connect(droneBus);
    [f0/2].concat(curChord.slice(0,-1).map(n=>just?f0*RATIO[n.iv]:f0*Math.pow(2,n.iv/12))).forEach(f=>{
      const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;const fl=ctx.createBiquadFilter();fl.frequency.value=Math.min(7000,f*6);o.connect(fl);fl.connect(g);o.start(start);o.stop(start+3);
    });
  };
  play(t,false);play(t+3.2,true);
  $('cCmpStatus').textContent='Nu: getemperd (zoals het stemapparaat)…';
  setTimeout(()=>{$('cCmpStatus').textContent='Nu: zuiver (zoals een goede band)…';},3200);
  setTimeout(()=>{$('cCmpStatus').textContent='Hoorde je de rust in het tweede akkoord? Dat is waar je naartoe werkt.';},6400);
});

/* =================== INBLAZEN =================== */
const COMBOS=[0,1,2,3,4,5,6];
function slurBlock(parts,durs){
  const out=[];
  COMBOS.forEach(s=>{
    const ns=parts.map(p=>p-s);
    if(ns.every(m=>m>=I().lo&&m<=I().hi))ns.forEach((m,i)=>out.push({tw:m,d:durs[i]}));
  });
  return out;
}
const EX=[
  {id:'long',name:'Lange tonen',bpm:60,desc:'Hele noten met een hele rust ertussen. Speel elke toon recht, rond en met een rustig crescendo en diminuendo. Adem in tijdens de rust.',
   gen:()=>{const o=[];[67,66,65,64,63,62,61,60].forEach(m=>{o.push({tw:m,d:4});o.push({rest:true,d:4});});return o;}},
  {id:'soft',name:'Zachte aanzet',bpm:72,desc:'Korte, zachte noten op dezelfde toon. Zet de toon aan met "doe" in plaats van "toe", zonder harde tong. Daarna een halve tel lager.',
   gen:()=>{const o=[];[67,65,64,62,60].forEach(m=>{o.push({tw:m,d:1},{tw:m,d:1},{tw:m,d:2},{rest:true,d:4});});return o;}},
  {id:'slur1',name:'Lipslurs 1: twee tonen',bpm:72,desc:'Binden zonder tong: alleen je lippen en lucht doen het werk. Per greep, steeds een halve toon lager.',
   gen:()=>slurBlock([60,67,60],[2,2,4])},
  {id:'slur2',name:'Lipslurs 2: drie tonen',bpm:80,desc:'Drie boventonen per greep. Houd de lucht snel en de lippen soepel. Niet knijpen bij de hoge noot.',
   gen:()=>slurBlock([60,67,72,67,60],[1,1,1,1,4])},
  {id:'slur3',name:'Lipslurs 3: hoog',bpm:84,desc:'Voor gevorderden: tot de zesde boventoon. Stop als je lip moe wordt: rust is ook oefenen.',
   gen:()=>slurBlock([67,72,76,79,76,72,67],[1,1,1,1,1,1,2])},
  {id:'five',name:'Vingervlugheid: vijf tonen',bpm:96,key:true,desc:'Tonen 1 t/m 5 van de toonladder op en neer. Begin langzaam en verhoog het tempo pas als het écht gelijk loopt.',
   gen:null}
];
$('eSel').innerHTML=EX.map((e,i)=>`<option value="${i}">${e.name}</option>`).join('');
$('eKey').innerHTML=TONICS.map((t,i)=>`<option value="${i}">${nl(t[0],t[1])} majeur</option>`).join('');
const eState=store.get('bo.ex',{i:0,key:9});
$('eSel').value=eState.i;$('eKey').value=eState.key;
let curEx=[];
let curExKey=0;
function exSeq(){
  const ex=EX[+$('eSel').value];curExKey=0;
  if(ex.id==='five'){
    const [L,a]=TONICS[+$('eKey').value];const [lo,hi]=dispRange();const tpc=pc(NAT[L]+a);
    let best=null;const center=toDisp(62);
    for(let m=lo;m+7<=hi;m++)if(pc(m)===tpc&&(best==null||Math.abs(m-center)<Math.abs(best-center)))best=m;
    if(best==null)return [];
    const up=diatonic(L,a,best,[2,2,1,2]);
    curExKey=fifths(L,a);
    const pat=up.concat(up.slice(1,-1).reverse());
    const seq=pat.concat(pat).map(n=>Object.assign({d:1},n));
    seq.push(Object.assign({d:4},up[0]));
    return seq;
  }
  const raw=ex.gen();
  if(raw.some(it=>!it.rest&&(it.tw<I().lo||it.tw>I().hi)))return [];
  return raw.map(it=>it.rest?it:Object.assign({d:it.d},spellDef(toDisp(it.tw))));
}
function renderExercise(){
  stopSeq();
  if(I().kind==='perc')return;
  const ex=EX[+$('eSel').value];
  $('eKeyRow').style.display=ex.key?'':'none';
  $('eDesc').textContent=ex.desc;
  $('eTitle').textContent=ex.name;
  curEx=exSeq();
  $('eMsg').textContent=curEx.length?'':'Deze oefening valt buiten het bereik van je instrument. Kies een andere.';
  renderStaff($('eStaff'),curEx,{fing:$('eFing').checked,key:curExKey});
  eState.i=+$('eSel').value;eState.key=+$('eKey').value;store.set('bo.ex',eState);
}
['eSel','eKey','eFing'].forEach(id=>$(id).addEventListener('change',()=>{
  if(id==='eSel'){const ex=EX[+$('eSel').value];const st=store.get('bo.player.ex.'+ex.id,null);rebuildExPlayer();}
  renderExercise();
}));
function rebuildExPlayer(){const ex=EX[+$('eSel').value];buildPlayer($('ePlayer'),'ex.'+ex.id,()=>curEx,()=>$('eStaff'),()=>ex.key?`${ex.name} (${$('eKey').selectedOptions[0].textContent})`:ex.name,ex.bpm);}
rebuildExPlayer();

/* =================== TECHNIEK =================== */
// Patronen: 'c' = halve tonen t.o.v. de grondtoon, 'g' = trappen van de majeurtoonladder (1 = grondtoon).
// Lengtes zijn veelvouden van 4, zodat elk blokje netjes in hele maten valt.
const TECH=[
  {id:'chrom',name:'Chromatisch kringetje',bpm:80,c:[0,1,2,1],
   desc:'Drie halve tonen heen en weer, steeds opnieuw, gebonden. Houd de lucht gelijkmatig en de bewegingen klein.'},
  {id:'five',name:'Vijf tonen op en neer',bpm:80,g:[1,2,3,4,5,4,3,2],
   desc:'Tonen 1 t/m 5 van de majeurtoonladder op en neer. Na elk blokje schuift het een halve toon op, dus je komt vanzelf door alle toonsoorten.'},
  {id:'arp1',name:'Gebroken akkoord',bpm:72,g:[1,3,5,3],
   desc:'Grondtoon, terts en kwint. Laat de lucht doorstromen bij de sprongen. De lippen doen het werk, niet de druk op het mondstuk.'},
  {id:'oct',name:'Toonladder tot de none',bpm:72,g:[1,2,3,4,5,6,7,8,9,8,7,6,5,4,3,2],
   desc:'De toonladder tot net boven het octaaf en terug. Speel de bovenkant net zo ontspannen als de onderkant.'},
  {id:'arp2',name:'Akkoord tot de decime',bpm:66,g:[1,3,5,8,10,8,5,3],
   desc:'Een gebroken akkoord over meer dan een octaaf. Begin laag en rustig, en stop als het knijpen wordt.'},
  {id:'four',name:'Toonladder in groepjes van vier',bpm:72,g:[1,2,3,4,2,3,4,5,3,4,5,6,4,5,6,7,5,6,7,8,8,7,6,5,4,3,2,1],
   desc:'Telkens vier tonen omhoog, en een trap hoger opnieuw. Daarna de toonladder in één keer terug.'}
];
const MAJ=[0,2,4,5,7,9,11];
// grondtoon-spelling per toonhoogte (gangbare majeurtoonsoorten)
const KEYSP=[['C',0],['D',-1],['D',0],['E',-1],['E',0],['F',0],['F',1],['G',0],['A',-1],['A',0],['B',-1],['B',0]];
function techOffsets(ex){return ex.c?ex.c:ex.g.map(k=>12*Math.floor((k-1)/7)+MAJ[(k-1)%7]);}
function techBlock(ex,root,reps){
  const [L,a]=KEYSP[pc(root)];const li0=LET.indexOf(L);const octBase=Math.floor((root-NAT[L]-a)/12);
  const one=ex.c?ex.c.map(o=>spellDef(root+o)):
    ex.g.map(k=>{
      const off=12*Math.floor((k-1)/7)+MAJ[(k-1)%7],m=root+off;
      const li=li0+k-1,LL=LET[li%7],base=(octBase+Math.floor(li/7))*12+NAT[LL];
      return note(m,LL,m-base);
    });
  const out=[];
  for(let r=0;r<reps;r++)one.forEach(n=>out.push(Object.assign({d:1},n)));
  out[0].label=ex.c?nameOf(root):nl(L,a)+' majeur';
  out.push(Object.assign({d:2},ex.c?spellDef(root):note(root,L,a)));
  out.push({rest:true,d:2});
  return out;
}
$('tSel').innerHTML=TECH.map((e,i)=>`<option value="${i}">${e.name}</option>`).join('');
// instrumentgroep: lage koperblazers spreken trager aan en hebben meer lucht nodig
function techGroup(){const id=I().id;return ['ebb','bbb','btb'].includes(id)?'laag':['bar','eup','tbn'].includes(id)?'midden':'hoog';}
const TECH_GRP={hoog:{f:1,rep:2},midden:{f:0.9,rep:2},laag:{f:0.75,rep:1}};
const tState=store.get('bo.tech',{i:0,dir:1,rep:TECH_GRP[techGroup()].rep,steps:5,start:null});
$('tSel').value=Math.min(tState.i,TECH.length-1);$('tDir').value=tState.dir;$('tRep').value=tState.rep;$('tSteps').value=tState.steps;
let curTech=[];
function techSeq(){
  const ex=TECH[+$('tSel').value];const offs=techOffsets(ex);
  const lowO=Math.min(...offs),highO=Math.max(...offs);
  const [lo,hi]=dispRange();
  const fits=r=>r+lowO>=lo&&r+highO<=hi;
  const cands=[];for(let r=lo;r<=hi;r++)if(fits(r))cands.push(r);
  const sel=$('tStart');
  if(!cands.length){sel.innerHTML='';return {seq:[],msg:'Deze oefening past niet in het bereik van je instrument. Kies een andere.'};}
  const prev=sel.value===''?null:+sel.value;
  sel.innerHTML=cands.map(r=>`<option value="${r}">${ex.c?nameOf(r):nl(...KEYSP[pc(r)])}${Math.floor(r/12)-1}</option>`).join('');
  const dir=+$('tDir').value;
  let pick=cands.includes(prev)?prev:cands.includes(tState.start)?tState.start:null;
  if(pick==null){ // standaard: omhoog vanaf ongeveer de genoteerde C, omlaag vanaf ongeveer de G daarboven
    const target=toDisp(dir>0?60:67);pick=cands.reduce((b,r)=>Math.abs(r-target)<Math.abs(b-target)?r:b,cands[0]);
  }
  sel.value=pick;tState.start=pick;
  const steps=+$('tSteps').value,reps=+$('tRep').value;
  const seq=[];let n=0,r=pick;
  while(n<steps&&fits(r)){seq.push(...techBlock(ex,r,reps));n++;r+=dir;}
  const msg=n<steps?`Na ${n} ${n===1?'stap':'stappen'} kom je aan de rand van je bereik, dus daar stopt de oefening.`:'';
  return {seq,msg};
}
function techTitle(){const ex=TECH[+$('tSel').value];return `${ex.name} · vanaf ${$('tStart').selectedOptions[0]?$('tStart').selectedOptions[0].textContent:''} ${+$('tDir').value>0?'omhoog':'omlaag'}`;}
function renderTech(){
  stopSeq();
  if(I().kind==='perc')return;
  const ex=TECH[+$('tSel').value];
  $('tDesc').textContent=ex.desc+(I().kind==='slide'?' Trombone: speel gebonden met een zachte legatotong ("doe" of "loe") en beweeg de schuif snel en kort, zodat je niet tussen de tonen glijdt.':'')+(techGroup()==='laag'?' Lage tonen spreken trager aan: neem een rustig tempo en adem op tijd.':'');
  $('tTitle').textContent=ex.name;
  const r=techSeq();curTech=r.seq;$('tMsg').textContent=r.msg;
  renderStaff($('tStaff'),curTech,{fing:$('tFing').checked,key:0});
  Object.assign(tState,{i:+$('tSel').value,dir:+$('tDir').value,rep:+$('tRep').value,steps:+$('tSteps').value});store.set('bo.tech',tState);
}
function rebuildTechPlayer(){
  const ex=TECH[+$('tSel').value],g=techGroup();
  const bpm=Math.max(40,Math.round(ex.bpm*TECH_GRP[g].f/2)*2);
  buildPlayer($('tPlayer'),'tech.'+ex.id+(g==='hoog'?'':'.'+g),()=>curTech,()=>$('tStaff'),techTitle,bpm);
}
let techLastGrp=techGroup();
function techInstrChanged(){
  const g=techGroup();if(g===techLastGrp)return;techLastGrp=g;
  $('tRep').value=TECH_GRP[g].rep;tState.rep=TECH_GRP[g].rep;tState.start=null;$('tStart').innerHTML='';store.set('bo.tech',tState);
  rebuildTechPlayer();
}
['tSel','tDir','tRep','tStart','tSteps','tFing'].forEach(id=>$(id).addEventListener('change',()=>{
  if(id==='tSel'){tState.start=null;$('tStart').value='';rebuildTechPlayer();}
  if(id==='tDir'){tState.start=null;$('tStart').innerHTML='';}
  if(id==='tStart')tState.start=+$('tStart').value;
  renderTech();
}));
rebuildTechPlayer();

/* =================== METRONOOM =================== */
const M={bpm:90,beats:4,den:4,grp:'',sub:1,accent:true,playing:false,nextTime:0,tick:0,timer:null,queue:[],ladderBars:0,ladder:false};
const saved=store.get('cornet.metro',null);
if(saved){Object.assign(M,{bpm:saved.bpm||90,beats:saved.beats||4,den:saved.den||4,grp:saved.grp||'',sub:saved.sub||1,accent:saved.accent!==false});}
$('beats').innerHTML=Array.from({length:15},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');
$('bpm').value=M.bpm;$('beats').value=M.beats;$('den').value=M.den;$('sub').value=M.sub;$('accent').checked=M.accent;
function saveMetro(){store.set('cornet.metro',{bpm:M.bpm,beats:M.beats,den:M.den,grp:M.grp,sub:M.sub,accent:M.accent})}
// groeperingen: alle verdelingen van n tellen in groepjes van 2 en 3 (max. 12 keuzes)
function groupings(n){
  const out=[];const rec=(left,acc)=>{if(out.length>200)return;if(left===0){out.push(acc.join('+'));return;}if(left>=2)rec(left-2,acc.concat(2));if(left>=3)rec(left-3,acc.concat(3));};
  rec(n,[]);
  const score=g=>{const p=g.split('+').map(Number);return (new Set(p).size===1?0:1)*100+p.length;};
  return out.sort((a,b)=>score(a)-score(b)).slice(0,12);
}
function defaultGroup(n,den){
  if(den<8||n<4)return '';
  if(n%3===0)return Array(n/3).fill(3).join('+');
  if(n===5)return '2+3';if(n===7)return '2+2+3';
  return groupings(n)[0]||'';
}
const NOTE_SYM={2:'𝅗𝅥',4:'♩',8:'♪',16:'𝅘𝅥𝅯'};
const NOTE_NAME={2:'halve noot',4:'kwartnoot',8:'achtste noot',16:'zestiende noot'};
function buildGrpUI(){
  const n=M.beats,opts=groupings(n);
  $('compoundRow').hidden=!(M.den===8&&n%3===0&&n>=6);
  if($('compoundRow').hidden)$('compoundPulse').checked=false;
  $('grp').innerHTML=`<option value="">geen (alleen accent op tel 1)</option>`+opts.map(g=>`<option value="${g}">${g}</option>`).join('');
  if(M.grp&&!opts.includes(M.grp))M.grp='';
  $('grp').value=M.grp;
  $('grpRow').style.display=n>=4?'':'none';
  $('bpmUnit').textContent=`${NOTE_SYM[M.den]} per minuut`;
  $('meterName').textContent=`${M.beats}/${M.den}`+(M.grp?` · ${M.grp}`:'')+` · tel = ${NOTE_NAME[M.den]}`;
}
function groupStarts(){const st=new Set([0]);if(M.grp){let i=0;M.grp.split('+').forEach(g=>{st.add(i);i+=+g;});}return st;}
function tempoName(b){
  b=b*4/M.den*($('compoundPulse').checked?3:1); // tempoaanduiding naar kwartnoot-tempo
  if(b<60)return'Largo';if(b<66)return'Larghetto';if(b<76)return'Adagio';if(b<108)return'Andante';
  if(b<120)return'Moderato';if(b<156)return'Allegro';if(b<176)return'Vivace';if(b<200)return'Presto';return'Prestissimo (succes!)';
}
function setBpm(v){
  const mx=M.den>=8?400:240;$('bpm').max=mx;
  M.bpm=Math.max(30,Math.min(mx,Math.round(v)));
  $('bpm').value=M.bpm;$('bpmVal').textContent=M.bpm;$('tempoName').textContent=tempoName(M.bpm);
  $('tempoArc').setAttribute('stroke-dasharray',Math.max(0,Math.min(100,(M.bpm-30)/(mx-30)*100)).toFixed(2)+' 100');
  saveMetro();
}
function buildDots(){
  const d=$('dots');d.innerHTML='';$('beatCount').textContent='Tel – / '+M.beats;
  const gs=groupStarts();
  for(let i=0;i<M.beats;i++){
    if(i>0&&M.grp&&gs.has(i)){const g=document.createElement('span');g.className='dgap';d.appendChild(g);}
    const s=document.createElement('div');s.className='dot'+(M.accent?(i===0?' acc':gs.has(i)&&M.grp?' grp':''):'');s.textContent=i+1;s.setAttribute('aria-label','Tel '+(i+1));d.appendChild(s);
  }
}
function prepareBars(){
 const raw=$('barChain').value.trim();
 const bars=[];
 if(raw){
  for(const item of raw.split(/[,;\s]+/)){
   const m=/^([1-9]|1[0-5])\/(2|4|8|16)$/.exec(item);
   if(!m||bars.length===32){$('chainStatus').textContent='Gebruik maximaal 32 maten, bijvoorbeeld 4/4 3/4 5/8.';return false}
   bars.push({n:+m[1],d:+m[2]});
  }
 }
 M.chain=bars;M.gap=+$('quietBars').value;M.dotted=$('compoundPulse').checked&&M.den===8&&M.beats%3===0&&M.beats>=6;
 $('chainStatus').textContent=bars.length?'De reeks herhaalt. Het tempo geldt voor '+(M.dotted?'de gepunte kwart':NOTE_NAME[M.den])+'.':'';
 return true;
}
function barSpec(){
 const bar=M.chain[M.bar%M.chain.length]||{n:M.beats,d:M.den};
 const grouped=M.dotted&&bar.d===8&&bar.n>=6&&bar.n%3===0;
 const group=M.chain.length?defaultGroup(bar.n,bar.d):M.grp;
 const starts=[0];if(!grouped&&group)for(const a of group.split('+'))starts.push(starts.at(-1)+Number(a));
 return {n:grouped?bar.n/3:bar.n,ratio:(M.den/bar.d)*(grouped?3:1)/(M.dotted?3:1),name:bar.n+'/'+bar.d,starts,quiet:M.gap>0&&M.bar%(4+M.gap)>=4};
}
function scheduler(){
 while(M.nextTime<ctx.currentTime+.12){
  const bar=barSpec(),beat=Math.floor(M.tick/M.sub),first=M.tick%M.sub===0;
  if(!bar.quiet)click(M.nextTime,!first?2:!M.accent?1:beat===0?0:bar.starts.includes(beat)?3:1);
  if(first)M.queue.push({beat,time:M.nextTime,bar});
  M.nextTime+=60/M.bpm/M.sub*bar.ratio;
  if(++M.tick>=bar.n*M.sub){M.tick=0;M.bar++;barDone()}
 }
}
function barDone(){
  if(!M.ladder)return;
  M.ladderBars++;
  const every=Math.max(1,+$('lBars').value||4);
  const end=+$('lEnd').value||M.bpm,step=Math.max(1,+$('lStep').value||1);
  if(M.ladderBars>=every){M.ladderBars=0;if(M.bpm<end)setBpm(Math.min(end,M.bpm+step));else if(M.bpm>end)setBpm(Math.max(end,M.bpm-step));}
  $('ladderStatus').textContent=M.bpm===end?`Doel bereikt: ${end} bpm. Applaus! 👏`:`Nu ${M.bpm} bpm · volgende stap over ${every-M.ladderBars} maat/maten`;
}
function draw(){
  if(!M.playing)return;
  const dots=$('dots').children;
  while(M.queue.length&&M.queue[0].time<=ctx.currentTime){
    const q=M.queue.shift();
    if(q.beat===0&&(M.chain.length||M.dotted)){
      dots.innerHTML=Array.from({length:q.bar.n},(_,i)=>'<div class="dot '+(M.accent&&q.bar.starts.includes(i)?i?'grp':'acc':'')+'">'+(i+1)+'</div>').join('');
    }
    const ds=[...dots].filter(x=>x.classList.contains('dot'));
    for(let i=0;i<ds.length;i++)ds[i].classList.toggle('lit',i===q.beat);
    $('beatCount').textContent=q.bar.name+' · '+(q.bar.quiet?'Stil · ':'')+'Tel '+(q.beat+1)+' / '+q.bar.n;
    M.swing=!M.swing;$('beatPulse').style.left=M.swing?'calc(100% - 13px)':'13px';
    $('metroDial').classList.toggle('downbeat',q.beat===0&&M.accent);

  }
  requestAnimationFrame(draw);
}
function startMetro(useLadder){
  if(M.playing)stopMetro();
  stopSeq();stopChord();
  audio();
  M.bar=0;M.chain=[];M.gap=0;M.dotted=false;
  if(useLadder&&!prepareBars()){$('barChain').closest('details').open=true;$('barChain').focus();return;}
  M.ladder=!!useLadder&&$('ladderOn').checked;
  if(M.ladder){setBpm(+$('lStart').value||M.bpm);M.ladderBars=0;$('ladderStatus').textContent=`Start op ${M.bpm} bpm`;}
  M.playing=true;M.tick=0;M.queue=[];M.nextTime=ctx.currentTime+0.08;M.swing=false;$('metroState').textContent='Loopt';$('metroState').dataset.state='tuned';$('metroDial').classList.add('running');
  M.timer=setInterval(scheduler,25);scheduler();
  requestAnimationFrame(draw);
  $('play').textContent='■ Stop';$('play').classList.add('stop');
  keepAwake(true);
}
function stopMetro(){
  if(!M.playing)return;
  M.playing=false;clearInterval(M.timer);buildDots();
  [...$('dots').children].forEach(d=>d.classList.remove('lit'));M._gs=null;
  $('play').textContent='▶ Start';$('play').classList.remove('stop');$('metroState').textContent='Gereed';$('metroState').dataset.state='idle';$('metroDial').classList.remove('running','downbeat');$('beatCount').textContent='Tel – / '+M.beats;$('beatPulse').style.left='50%';
  keepAwake(false);
}
$('play').addEventListener('click',()=>M.playing?stopMetro():startMetro(true));
$('bpm').addEventListener('input',e=>setBpm(+e.target.value));
document.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>setBpm(M.bpm+(+b.dataset.d))));
function meterChanged(){stopMetro();M.tick=0;M._gs=null;buildGrpUI();pulseLabel();buildDots();setBpm(M.bpm);saveMetro();}
$('beats').addEventListener('change',e=>{M.beats=+e.target.value;M.grp=defaultGroup(M.beats,M.den);meterChanged();});
$('den').addEventListener('change',e=>{M.den=+e.target.value;M.grp=defaultGroup(M.beats,M.den);meterChanged();});
$('grp').addEventListener('change',e=>{M.grp=e.target.value;meterChanged();});
$('sub').addEventListener('change',e=>{M.sub=+e.target.value;M.tick=0;saveMetro();});
$('accent').addEventListener('change',e=>{M.accent=e.target.checked;M._gs=null;buildDots();saveMetro();});
$('vol').addEventListener('input',e=>{if(master)master.gain.value=e.target.value/100;});
$('ladderOn').addEventListener('change',e=>{
  M.ladderBars=0;
  $('ladderStatus').textContent=e.target.checked?'Druk op Start: de ladder begint bij je starttempo.':'';
  if(M.playing){M.ladder=e.target.checked;if(M.ladder)setBpm(+$('lStart').value||M.bpm);}
});
let taps=[];
$('tap').addEventListener('click',()=>{
  const t=performance.now();
  if(taps.length&&t-taps[taps.length-1]>2000)taps=[];
  taps.push(t);if(taps.length>5)taps.shift();
  if(taps.length>=2)setBpm(60000/((taps[taps.length-1]-taps[0])/(taps.length-1)));
});
$('tempoTicks').innerHTML=Array.from({length:48},(_,i)=>`<line x1="120" y1="${i%4===0?32:34}" x2="120" y2="40" class="${i%4===0?'majorTick':'minorTick'}" transform="rotate(${i*7.5} 120 120)"/>`).join('');
function pulseLabel(){
 if($('compoundPulse').checked){$('bpmUnit').textContent='♩. per minuut';$('meterName').textContent=M.beats+'/8 · tel = gepunte kwart';}
}
for(const id of ['compoundPulse','barChain','quietBars'])$(id).onchange=()=>{stopMetro();buildGrpUI();pulseLabel();$('chainStatus').textContent=''};
buildGrpUI();setBpm(M.bpm);buildDots();


/* =================== STEMAPPARAAT =================== */
function detectPitch(buf,sr,minF,maxF){
  let data=buf,rate=sr;
  if(minF<90){const h=new Float32Array(buf.length>>1);for(let i=0;i<h.length;i++)h[i]=(buf[2*i]+buf[2*i+1])*0.5;data=h;rate=sr/2;}
  let rms=0;for(let i=0;i<data.length;i++)rms+=data[i]*data[i];rms=Math.sqrt(rms/data.length);
  if(rms<0.008)return null;
  const maxLag=Math.min(Math.floor(rate/minF),(data.length>>1)-1),minLag=Math.max(2,Math.floor(rate/maxF));
  const W=Math.min(data.length-maxLag-1,Math.max(3*maxLag,1024));
  const c=new Float32Array(maxLag+2);c[0]=1;let run=0;
  for(let tau=1;tau<=maxLag+1;tau++){let s=0;for(let i=0;i<W;i++){const x=data[i]-data[i+tau];s+=x*x;}run+=s;c[tau]=run?s*tau/run:1;}
  let tau=-1;
  for(let t=minLag;t<=maxLag;t++){if(c[t]<0.15){while(t+1<=maxLag&&c[t+1]<c[t])t++;tau=t;break;}}
  if(tau<0)return null;
  const x0=c[tau-1],x1=c[tau],x2=c[tau+1];const den=x0+x2-2*x1;const sh=den?(x0-x2)/(2*den):0;
  return {f:rate/(tau+sh),clarity:1-x1,rms};
}
(function drawGauge(){
 const point=(v,r)=>[160+r*Math.sin(v*Math.PI/120),165-r*Math.cos(v*Math.PI/120)];
 const arc=(a,b,r,col,w)=>'<path d="M'+point(a,r)+' A'+r+' '+r+' 0 0 1 '+point(b,r)+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 let s=arc(-50,50,146,'var(--line)',3)+arc(-15,15,146,'var(--brass)',3)+arc(-5,5,146,'var(--ok)',5);
 for(let i=-50;i<=50;i++){
 const major=i%10===0,[x,y]=point(i,138),[u,v]=point(i,major?124:i%5===0?128:133);
 s+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+(i===0?'var(--ok)':'var(--muted)')+'" stroke-width="'+(major?1.7:1)+'" opacity="'+(major?1:.6)+'"/>';
 if(major){const [tx,ty]=point(i,110);s+='<text x="'+tx+'" y="'+(ty+4)+'" text-anchor="middle" fill="var(--muted)" font-size="10">'+signedCent(i)+'</text>'}
 }
 $('tuGauge').innerHTML=s+'<g id="tuNeedle" style="transform-origin:160px 165px"><path d="M154 8H166L160 19Z" fill="var(--reading)"/><path d="M160 19V44" stroke="var(--reading)" stroke-width="2.8"/></g><g class="gaugeDirection"><text x="12" y="157">TE LAAG</text><text x="308" y="157" text-anchor="end">TE HOOG</text></g>';
})();
function signedCent(v){const x=Math.round(v);return x>0?'+'+x:x<0?'−'+Math.abs(x):'0'}
let lineSamples=[],lineNote=null;
function resetLine(){lineNote=null;lineSamples=[]}
function trackPitch(m,dev){
 const now=performance.now();
 if(m!==lineNote||now-lineSamples.at(-1)?.t>400){resetLine();lineNote=m}
 lineSamples.push({t:now,v:dev});
 while(now-lineSamples[0].t>15000)lineSamples.shift();
 const duration=(now-lineSamples[0].t)/1000;
 if(duration<.65)return;
 const vals=lineSamples.map(x=>x.v),avg=vals.reduce((a,b)=>a+b,0)/vals.length;
 const sd=Math.sqrt(vals.reduce((a,b)=>a+(b-avg)**2,0)/vals.length);
 const scale=Math.max(20,Math.ceil(Math.max(...vals.map(Math.abs))/10)*10);
 const y=v=>52-v*42/scale;
 const path=lineSamples.map(x=>[30+280*(x.t-lineSamples[0].t)/(1000*duration),y(x.v)].join(',')).join(' ');
 $('tuTrend').hidden=false;
 $('tuTrendNote').textContent=nameOf(m-shift())+' · '+duration.toFixed(1).replace('.',',')+' s';
 $('tuPlot').innerHTML='<rect x="30" y="'+y(5)+'" width="280" height="'+(y(-5)-y(5))+'" fill="var(--ok)" opacity=".12"/>'+[scale,0,-scale].map(v=>'<text x="24" y="'+(y(v)+3)+'" font-size="10" text-anchor="end" fill="var(--muted)">'+signedCent(v)+'</text><path d="M30 '+y(v)+'h280" stroke="var(--line)"/>').join('')+'<polyline points="'+path+'" stroke="var(--brass)" stroke-width="2" fill="none" stroke-linejoin="round"/>';
 $('tuMean').textContent=signedCent(avg)+' cent';$('tuSpread').textContent=sd.toFixed(1).replace('.',',')+' cent';
 $('tuEnd').textContent=signedCent(vals.slice(-3).reduce((a,b)=>a+b,0)/3-vals.slice(0,3).reduce((a,b)=>a+b,0)/3)+' cent';
}
function tunerVisual(state,label){
  $('tuFace').dataset.state=state;$('tuLive').textContent=label;$('tuLive').dataset.state=state;
}
function clearTunerReadout(){
  resetLine();
  $('tuNote').textContent='–';$('tuCentValue').textContent='–';$('tuInfo').textContent='Speel een lange toon';$('tuCents').textContent='Nog geen meting';setNeedle(0);
}
const TU={on:false,stream:null,src:null,an:null,buf:null,iv:null,hist:[],target:0,quiet:0,pending:false,request:0};
function setNeedle(dev){const d=Math.max(-50,Math.min(50,dev))*1.5;const n=$('tuNeedle');if(n)n.style.transform=`rotate(${d}deg)`;}
async function startTuner(){
  stopEverything();audio();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('tuStatus').style.color='var(--warn)';$('tuStatus').textContent='Deze browser geeft geen toegang tot de microfoon.';return;}
  const request=++TU.request;TU.pending=true;clearTunerReadout();tunerVisual('waiting','Microfoon openen');$('tuStart').textContent='■ Annuleren';
  try{
    try{if(navigator.audioSession)navigator.audioSession.type='play-and-record';}catch(e){}
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    if(request!==TU.request){stream.getTracks().forEach(t=>t.stop());return;}TU.stream=stream;TU.pending=false;
  }catch(e){
    if(request!==TU.request)return;TU.pending=false;tunerVisual('idle','Geen toegang');$('tuStart').textContent='Start stemapparaat';
    try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(err){}
    $('tuStatus').style.color='var(--warn)';
    $('tuStatus').textContent='Geen toegang tot de microfoon. Controleer de microfoonrechten in je browserinstellingen.';
    return;
  }
  const ins=physicalI();
  TU.minF=hz(ins.lo+ins.t-4);TU.maxF=hz(ins.hi+ins.t+5);
  TU.src=ctx.createMediaStreamSource(TU.stream);TU.an=ctx.createAnalyser();
  TU.an.fftSize=TU.minF<90?8192:4096;TU.src.connect(TU.an);
  TU.buf=new Float32Array(TU.an.fftSize);TU.hist=[];TU.quiet=0;
  TU.on=true;keepAwake(true);TU.iv=setInterval(tunerTick,90);
  $('tuStart').textContent='■ Stop stemapparaat';$('tuStart').classList.add('stop');
  tunerVisual('waiting','Luistert');$('tuStatus').style.color='var(--muted)';$('tuStatus').textContent='Speel een lange toon.';
}
function stopTuner(){
  if(!TU.on&&!TU.pending)return;
  TU.request++;TU.pending=false;
  clearInterval(TU.iv);TU.on=false;
  try{TU.src.disconnect();}catch(e){}
  if(TU.stream)TU.stream.getTracks().forEach(t=>t.stop());
  TU.stream=null;keepAwake(false);
  try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
  $('tuStart').textContent='Start stemapparaat';$('tuStart').classList.remove('stop');
  $('tuStatus').textContent='';clearTunerReadout();tunerVisual('idle','Gereed');
}
function tunerTick(){
  TU.an.getFloatTimeDomainData(TU.buf);
  const r=detectPitch(TU.buf,ctx.sampleRate,TU.minF,TU.maxF);
  if(!r||r.clarity<0.8){
    if(++TU.quiet===7){TU.hist=[];clearTunerReadout();tunerVisual('waiting','Luistert');$('tuStatus').textContent='Speel een lange toon.';}
    return;
  }
  TU.quiet=0;$('tuBig').classList.remove('tu-dim');
  TU.hist.push(r.f);if(TU.hist.length>5)TU.hist.shift();
  const f=TU.hist.slice().sort((a,b)=>a-b)[TU.hist.length>>1];
  const a4=Math.max(400,Math.min(480,+cfg.a4||442));
  const mf=69+12*Math.log2(f/a4);const m=Math.round(mf);const cents=(mf-m)*100;
  const dev=cents-TU.target;
  const disp=m-shift();
  $('tuNote').textContent=nameOf(disp);
  $('tuInfo').textContent=(shift()===0?'':'klinkt als '+nameOf(m)+' · ')+f.toFixed(1).replace('.',',')+' Hz';
  const ad=Math.abs(dev);
  const state=ad<5?'tuned':ad<15?'near':'offpitch',txt=ad<5?'Zuiver':dev>0?'Te hoog':'Te laag';
  const rounded=Math.round(dev);
  $('tuCentValue').textContent=rounded>0?'+'+rounded:rounded<0?'−'+Math.abs(rounded):'0';
  $('tuCents').textContent=txt+(TU.target?' · doel '+(TU.target>0?'+':'')+TU.target+' cent':'');
  if($('tuFace').dataset.state!==state)tunerVisual(state,'Meting actief');
  $('tuStatus').textContent='';
  setNeedle(dev);trackPitch(m,dev);
}
$('tuStart').addEventListener('click',()=>(TU.on||TU.pending)?stopTuner():startTuner());
document.querySelectorAll('#tuTarget button').forEach(b=>b.addEventListener('click',()=>{
  $('tuTrend').hidden=true;TU.hist=[];TU.target=+b.dataset.v;clearTunerReadout();if(TU.on)tunerVisual('waiting','Luistert');document.querySelectorAll('#tuTarget button').forEach(x=>x.classList.toggle('on',x===b));
}));

/* =================== STEMTOON =================== */
$('dNote').innerHTML=SP_DEF.map((x,i)=>`<option value="${i}">${nl(x[0],x[1])}</option>`).join('');
const dSaved=store.get('bo.drone',{});
['dNote','dOct','dTone'].forEach(k=>{if(dSaved[k]!=null&&!(k==='dTone'&&dSaved[k]==='warm'))$(k).value=dSaved[k];});
$('dFifth').checked=!!dSaved.dFifth;$('dLow').checked=!!dSaved.dLow;
const D={nodes:[],on:false};
function nearest(p,center){let best=null;for(let m=center-12;m<=center+12;m++)if(pc(m)===p&&(best==null||Math.abs(m-center)<Math.abs(best-center)))best=m;return best;}
function droneDisp(){return nearest(+$('dNote').value,toDisp(64))+12*(+$('dOct').value);}
function droneLabel(){
  const d=droneDisp(),s=sounding(d);
  $('dWritten').textContent=nameOf(d);
  const lo=liftOct($('dLow').checked?s-12:s);
  $('dSounds').textContent=(shift()===0?'':'klinkt als '+nameOf(s)+' · ')+hz(s).toFixed(1).replace('.',',')+' Hz'+(lo?` · afgespeeld ${lo} octaaf hoger`:'');
  store.set('bo.drone',{dNote:$('dNote').value,dOct:$('dOct').value,dTone:$('dTone').value,dFifth:$('dFifth').checked,dLow:$('dLow').checked});
}
function initDroneUI(){
  const ins=I();
  $('dInstrInfo').textContent=`Afgestemd op: ${ins.name}${isBass()?' (f-sleutel, in C)':''} · A = ${cfg.a4} Hz. Wijzig dit bij Instrument.`;
  const q=[[10,'Stem-Bes'],[9,'Stem-A'],[5,'Stem-F']];
  $('dQuick').innerHTML=q.map(([p,n])=>{const w=pc(p-shift());return `<button class="b" data-qp="${w}">${n}<br><span class="muted">jij speelt ${nameOf(w)}</span></button>`;}).join('');
  $('dQuick').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{$('dNote').value=b.dataset.qp;$('dOct').value='0';droneLabel();startDrone();}));
  droneLabel();
  if(D.on)startDrone();
}
function makeVoice(f,level){
  const tone=$('dTone').value,t=ctx.currentTime;
  const g=ctx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(level,t+0.25);
  const oscs=[];
  if(tone==='sine'){const o=ctx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);oscs.push(o);}
  else if(tone==='warm'||tone==='brass'){
    const o=ctx.createOscillator();o.type=tone==='brass'?'sawtooth':'triangle';o.frequency.value=f;
    const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=Math.min(8000,f*(tone==='brass'?6:8));o.connect(fl);fl.connect(g);oscs.push(o);
  }else{
    [[1,1],[2,0.35],[3,0.15],[4,0.08]].forEach(([h,a])=>{const o=ctx.createOscillator();o.type='sine';o.frequency.value=f*h;const ga=ctx.createGain();ga.gain.value=a;o.connect(ga);ga.connect(g);oscs.push(o);});
  }
  g.connect(droneBus);oscs.forEach(o=>o.start());
  return {g,oscs};
}
function startDrone(){
  stopSeq();stopChord();
  audio();killNodes(D.nodes);D.nodes=[];
  let s=sounding(droneDisp());s+=12*liftOct($('dLow').checked?s-12:s);
  D.nodes.push(makeVoice(hz(s),0.6));
  if($('dFifth').checked)D.nodes.push(makeVoice(hz(s+7),0.35));
  if($('dLow').checked)D.nodes.push(makeVoice(hz(s-12),0.45));
  if(!D.on){D.on=true;keepAwake(true);}
  $('dPlay').textContent='■ Stemtoon uit';$('dPlay').classList.add('stop');
}
function stopDrone(){
  killNodes(D.nodes);D.nodes=[];
  if(D.on){D.on=false;keepAwake(false);}
  $('dPlay').textContent='▶ Stemtoon aan';$('dPlay').classList.remove('stop');
}
$('dPlay').addEventListener('click',()=>D.on?stopDrone():startDrone());
['dNote','dOct','dTone','dFifth','dLow'].forEach(id=>$(id).addEventListener('change',()=>{droneLabel();if(D.on)startDrone();}));
$('dVol').addEventListener('input',e=>{if(droneBus)droneBus.gain.value=e.target.value/100;});

/* =================== LOOP =================== */
const au=new Audio();au.preload='auto';
const L2={A:null,B:null,rounds:0};
function fmt(s){if(s==null||isNaN(s))return'–';const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1);}
function fmt0(s){if(!isFinite(s))return'0:00';const m=Math.floor(s/60),r=Math.floor(s%60);return m+':'+(r<10?'0':'')+r;}
function setRate(p){
  au.playbackRate=p/100;au.preservesPitch=true;au.webkitPreservesPitch=true;au.mozPreservesPitch=true;
  $('speed').value=p;$('speedVal').textContent=p+'%';
}
$('file').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  if(au.src)URL.revokeObjectURL(au.src);
  au.src=URL.createObjectURL(f);
  $('fileName').textContent='Geladen: '+f.name;
  $('aPlay').disabled=false;L2.A=L2.B=null;updAB();setRate(+$('speed').value);
});
au.addEventListener('loadedmetadata',()=>{$('dur').textContent=fmt0(au.duration);});
au.addEventListener('play',()=>{$('aPlay').textContent='❚❚ Pauze';$('aPlay').classList.add('stop');keepAwake(true);requestAnimationFrame(watch);});
au.addEventListener('pause',()=>{$('aPlay').textContent='▶ Afspelen';$('aPlay').classList.remove('stop');keepAwake(false);});
$('aPlay').addEventListener('click',()=>{
  if(au.paused){
    stopMetro();stopDrone();stopSeq();stopChord();
    if($('loopOn').checked&&L2.A!=null&&L2.B!=null&&(au.currentTime<L2.A||au.currentTime>=L2.B))au.currentTime=L2.A;
    au.play().catch(()=>{$('loopStatus').textContent='Afspelen lukte niet, probeer opnieuw te tikken.';});
  }else au.pause();
});
let seeking=false;
$('seek').addEventListener('input',e=>{seeking=true;if(au.duration)au.currentTime=e.target.value/1000*au.duration;});
$('seek').addEventListener('change',()=>{seeking=false;});
function watch(){
  if(au.duration){
    if(!seeking)$('seek').value=Math.round(au.currentTime/au.duration*1000);
    $('cur').textContent=fmt0(au.currentTime);
  }
  if($('loopOn').checked&&L2.A!=null&&L2.B!=null&&L2.B>L2.A&&au.currentTime>=L2.B){
    au.currentTime=L2.A;L2.rounds++;
    if($('speedUp').checked)setRate(Math.min(100,+$('speed').value+5));
    $('loopStatus').textContent=`Herhaling ${L2.rounds} · ${$('speed').value}%`;
  }
  if(!au.paused)requestAnimationFrame(watch);
}
function updAB(){$('aVal').textContent=fmt(L2.A);$('bVal').textContent=fmt(L2.B);L2.rounds=0;$('loopStatus').textContent='';}
$('setA').addEventListener('click',()=>{L2.A=au.currentTime;if(L2.B!=null&&L2.B<=L2.A)L2.B=null;updAB();});
$('setB').addEventListener('click',()=>{if(L2.A!=null&&au.currentTime<=L2.A)return;L2.B=au.currentTime;updAB();});
$('clrAB').addEventListener('click',()=>{L2.A=L2.B=null;updAB();});
document.querySelectorAll('[data-nudge]').forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.nudge,n=+b.dataset.n;if(L2[k]==null)return;
  L2[k]=Math.max(0,Math.min(au.duration||1e9,L2[k]+n));
  if(L2.A!=null&&L2.B!=null&&L2.B<=L2.A){if(k==='A')L2.A=L2.B-0.1;else L2.B=L2.A+0.1;}
  updAB();
}));
$('speed').addEventListener('input',e=>setRate(+e.target.value));

/* =================== LOGBOEK =================== */
let log=store.get('cornet.log',[]);
function addLog(entry){log.push(entry);store.set('cornet.log',log);renderLog();}
const T={start:null,acc:0,iv:null};
function elapsed(){return T.acc+(T.start?Date.now()-T.start:0);}
function showTimer(){const s=Math.floor(elapsed()/1000);$('timer').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('mins').value=Math.round(s/60);}
$('logTimerStart').addEventListener('click',()=>{
  if(T.start){T.acc+=Date.now()-T.start;T.start=null;clearInterval(T.iv);$('logTimerStart').textContent='▶ Verder';}
  else{T.start=Date.now();T.iv=setInterval(showTimer,500);$('logTimerStart').textContent='❚❚ Pauze';}
  showTimer();
});
$('tReset').addEventListener('click',()=>{T.start=null;T.acc=0;clearInterval(T.iv);$('logTimerStart').textContent='▶ Timer';showTimer();});
$('wGoal').value=store.get('cornet.goal',120);
$('wGoal').addEventListener('change',()=>{store.set('cornet.goal',Math.max(10,+$('wGoal').value||120));renderLog();});
function dayKey(d){const x=new Date(d);return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate();}
function renderLog(){
  const now=new Date();const monday=new Date(now);monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
  const wk=log.filter(e=>e.t>=monday.getTime()).reduce((a,e)=>a+(e.min||0),0);
  const goal=Math.max(10,+$('wGoal').value||120);const pct=Math.round(wk/goal*100);
  $('wMin').textContent=wk;$('wPct').textContent=pct+'%'+(pct>=100?' 🎉':'');$('wBar').style.width=Math.min(100,pct)+'%';
  $('sTotal').textContent=log.filter(e=>e.min>0).length;
  $('sHours').textContent=(log.reduce((a,e)=>a+(e.min||0),0)/60).toFixed(1).replace('.',',');
  const days=new Set(log.filter(e=>e.min>0||e.bpm).map(e=>dayKey(e.t)));let streak=0;const d=new Date();
  if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);
  while(days.has(dayKey(d))){streak++;d.setDate(d.getDate()-1);}
  $('sStreak').textContent=streak;
  const rec=Object.create(null);log.forEach(e=>{if(e.piece&&e.bpm){const k=e.recordKey||'legacy:'+e.piece;if(!rec[k]||e.bpm>rec[k].bpm)rec[k]={bpm:e.bpm,t:e.t,piece:e.piece,variant:e.variant||'Oud of handmatig record · variant onbekend'};}});
  const keys=Object.keys(rec).sort((a,b)=>rec[b].t-rec[a].t);
  $('records').innerHTML=keys.length?keys.map(k=>`<li><div class="main"><div>${esc(rec[k].piece)}</div><div class="muted">${esc(rec[k].variant)}</div><div class="muted">${new Date(rec[k].t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'})}</div></div><span class="pill">${rec[k].bpm} bpm</span></li>`).join(''):'<li class="muted">Tik bij een toonladder of oefening op "Gehaald", of vul bij een sessie het gehaalde tempo in. Dan verschijnen hier je records.</li>';
  const ul=$('logList');ul.innerHTML='';
  if(!log.length)ul.innerHTML='<li class="muted">Nog niks gelogd. De eerste toon is altijd de moeilijkste.</li>';
  log.slice().reverse().slice(0,30).forEach(e=>{
    const li=document.createElement('li');
    const dt=new Date(e.t).toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'short'});
    const parts=[dt];if(e.variant)parts.push(esc(e.variant));if(e.min)parts.push(e.min+' min');if(e.bpm)parts.push(e.bpm+' bpm');
    li.innerHTML=`<div class="main"><div>${esc(e.piece||'Vrij oefenen')}</div><div class="muted">${parts.join(' · ')}</div><div class="muted">${esc(e.note||'')}</div></div><button class="del" title="Verwijder">✕</button>`;
    li.querySelector('.del').addEventListener('click',()=>{log=log.filter(x=>x!==e);store.set('cornet.log',log);renderLog();});
    ul.appendChild(li);
  });
  const dl=$('pieces');dl.innerHTML='';
  [...new Set(log.map(e=>e.piece).filter(p=>p&&!p.startsWith('Routine:')))].slice(-20).forEach(p=>{const o=document.createElement('option');o.value=p;dl.appendChild(o);});
}
$('save').addEventListener('click',()=>{
  const min=Math.max(0,Math.round(+$('mins').value||0));
  if(!min&&!$('note').value.trim()&&!$('bpmDone').value){$('saveStatus').style.color='var(--warn)';$('saveStatus').textContent='Vul minuten, tempo of een notitie in.';return;}
  addLog({t:Date.now(),piece:$('piece').value.trim(),min,bpm:+$('bpmDone').value||null,note:$('note').value.trim()});
  $('note').value='';$('bpmDone').value='';$('tReset').click();
  $('saveStatus').style.color='var(--ok)';$('saveStatus').textContent='Opgeslagen. Goed bezig! 🎺';
});
$('copy').addEventListener('click',async()=>{
  const txt=log.map(e=>`${new Date(e.t).toLocaleDateString('nl-NL')} | ${e.piece||'Vrij oefenen'}${e.variant?' | '+e.variant:''}${e.min?' | '+e.min+' min':''}${e.bpm?' | '+e.bpm+' bpm':''}${e.note?' | '+e.note:''}`).join('\n')||'(leeg logboek)';
  try{await navigator.clipboard.writeText(txt);$('copyStatus').style.color='var(--ok)';$('copyStatus').textContent='Gekopieerd!';}
  catch(e){$('copyStatus').style.color='var(--warn)';$('copyStatus').textContent='Kopiëren werd geblokkeerd door de browser.';}
});

/* =================== BACK-UP =================== */
const BK=/^(bo|cornet)\./;
function backupData(){
  const d={};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(BK.test(k))d[k]=localStorage.getItem(k);}}catch(e){}
  return {app:'oefenmaatje',versie:1,datum:new Date().toISOString(),data:d};
}
function bkMsg(t,warn){$('bkStatus').style.color=warn?'var(--warn)':'var(--ok)';$('bkStatus').textContent=t;}
$('bkExport').addEventListener('click',async()=>{
  const txt=JSON.stringify(backupData());const name='oefenmaatje-backup-'+new Date().toISOString().slice(0,10)+'.json';
  try{
    const file=new File([txt],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Back-up Oefenmaatje'});bkMsg('Back-up gedeeld. Bewaar hem bijvoorbeeld in Bestanden.');return;}
  }catch(e){if(e&&e.name==='AbortError'){bkMsg('');return;}}
  try{
    if(/claude\.ai|claudeusercontent/.test(location.hostname))throw 0; // hier zijn downloads geblokkeerd
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=name;
    document.body.appendChild(a);a.click();a.remove();bkMsg('Back-up opgeslagen als '+name+'. Kijk bij je downloads.');
  }catch(e){
    try{await navigator.clipboard.writeText(txt);bkMsg('Opslaan als bestand kan hier niet. De back-up staat op je klembord: plak hem in een notitie.');}
    catch(e2){bkMsg('Een back-up maken lukt niet in deze browser.',true);}
  }
});
let bkPending=null;
$('bkFile').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';bkPending=null;$('bkRestore').style.display='none';if(!f)return;
  try{
    const j=JSON.parse(await f.text());
    if(!j||j.app!=='oefenmaatje'||!j.data||typeof j.data!=='object')throw 0;
    const data={};
    Object.keys(j.data).forEach(k=>{if(BK.test(k)&&typeof j.data[k]==='string'){JSON.parse(j.data[k]);data[k]=j.data[k];}});
    if(!Object.keys(data).length)throw 0;
    const lg=data['cornet.log']?JSON.parse(data['cornet.log']):[];const rt=data['cornet.routines']?JSON.parse(data['cornet.routines']):[];
    if(!Array.isArray(lg)||!lg.every(e=>e&&typeof e==='object'&&Number.isFinite(e.t)&&Number.isFinite(e.min)&&e.min>=0&&(e.bpm==null||Number.isFinite(e.bpm))&&['piece','note','variant','recordKey'].every(k=>e[k]==null||typeof e[k]==='string')))throw 0;
    if(!Array.isArray(rt)||(data['cornet.routines']&&!rt.length)||!rt.every(r=>r&&typeof r.name==='string'&&Array.isArray(r.steps)&&r.steps.every(s=>s&&typeof s.n==='string'&&['none','drone','metro'].includes(s.tool)&&Number.isFinite(s.m)&&s.m>=1&&s.m<=120&&(s.bpm==null||Number.isFinite(s.bpm)&&s.bpm>=30&&s.bpm<=240)&&(s.grow==null||Number.isFinite(s.grow)&&s.grow>=0&&s.grow<=10))))throw 0;
    bkPending=data;$('bkRestore').style.display='';
    bkMsg(`Back-up van ${new Date(j.datum).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'})} gevonden, met ${lg.length} regels in het logboek. Terugzetten vervangt alles wat nu op dit apparaat staat.`,true);
  }catch(err){bkMsg('Dit bestand is geen back-up van het Oefenmaatje.',true);}
});
$('bkRestore').addEventListener('click',()=>{
  if(!bkPending)return;
  const old=backupData().data;
  try{
    Object.keys(old).forEach(k=>localStorage.removeItem(k));
    Object.keys(bkPending).forEach(k=>localStorage.setItem(k,bkPending[k]));
    location.reload();
  }catch(e){
    try{Object.keys(bkPending).forEach(k=>localStorage.removeItem(k));Object.keys(old).forEach(k=>localStorage.setItem(k,old[k]));bkMsg('Terugzetten mislukt. De oude gegevens zijn teruggezet.',true);}
    catch(err){bkMsg('Terugzetten mislukt en herstel is niet volledig gelukt. Bewaar je back-up.',true);}
  }
});

/* =================== ROUTINES =================== */
const DEFAULTS=[
  {name:'Dagelijks (30 min)',steps:[
    {n:'Ademhaling & buzzen op het mondstuk',m:2,tool:'none'},
    {n:'Lange tonen op de stemtoon',m:5,tool:'drone'},
    {n:'Lipslurs',m:5,tool:'metro',bpm:72,grow:1},
    {n:'Toonladders & articulatie',m:5,tool:'metro',bpm:84,grow:1},
    {n:'Techniek',m:5,tool:'metro',bpm:90,grow:1},
    {n:'Concertstuk: lastige passages',m:6,tool:'none'},
    {n:'Uitspelen: zacht en mooi',m:2,tool:'drone'}]},
  {name:'Kort maar krachtig (15 min)',steps:[
    {n:'Lange tonen op de stemtoon',m:4,tool:'drone'},
    {n:'Lipslurs',m:4,tool:'metro',bpm:72,grow:1},
    {n:'Concertstuk: één passage',m:6,tool:'none'},
    {n:'Uitspelen',m:1,tool:'drone'}]},
  {name:'Concertvoorbereiding (45 min)',steps:[
    {n:'Inspelen: lange tonen',m:6,tool:'drone'},
    {n:'Lipslurs & flexibiliteit',m:6,tool:'metro',bpm:76,grow:1},
    {n:'Lastige passages met tempoladder',m:10,tool:'metro',bpm:80,grow:2},
    {n:'Concertprogramma doorspelen',m:18,tool:'none'},
    {n:'Uitspelen: zacht en mooi',m:5,tool:'drone'}]}
];
let routines=store.get('cornet.routines',null)||JSON.parse(JSON.stringify(DEFAULTS));
let rIdx=Math.max(0,Math.min(store.get('cornet.rIdx',0),routines.length-1));
function saveRoutines(){store.set('cornet.routines',routines);store.set('cornet.rIdx',rIdx);}
const ICON={none:'🎺',drone:'🎵',metro:'⏱️'};
const total=r=>r.steps.reduce((a,s)=>a+(+s.m||0),0);
function renderRoutineSelect(){
  const sel=$('rSel');sel.innerHTML='';
  routines.forEach((r,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${r.name} · ${total(r)} min`;sel.appendChild(o);});
  sel.value=rIdx;
}
function renderRoutineList(){
  const r=routines[rIdx];const ul=$('rList');
  ul.innerHTML=r.steps.map((s,i)=>{
    let cls='';if(R.active||R.finished){if(R.states[i]==='done')cls='done';else if(R.states[i]==='skipped')cls='skipped';else if(R.active&&i===R.i)cls='now';}
    const mode=s.tool==='metro'?'Metronoom':s.tool==='drone'?'Stemtoon':'Vrij spelen';
    const status=cls==='done'?'Voltooid':cls==='skipped'?'Overgeslagen':cls==='now'?'Nu bezig':mode;
    return `<li class="${cls}"><span class="stepIndex" aria-hidden="true">${cls==='done'?'✓':cls==='skipped'?'–':i+1}</span><span class="stepDetail"><strong>${esc(s.n)}</strong><small>${status}${s.tool==='metro'?' · '+s.bpm+' bpm'+(s.grow?' · +'+s.grow:''):''}</small></span><span class="m">${s.m} min</span></li>`;
  }).join('')||'<li class="muted">Nog geen onderdelen.</li>';
  if(!R.active&&!R.finished)resetRunView();else renderRoutineProgress();
}
function lockRoutineEditor(lock){
  ['rSel','rName','rAdd','rNew','rDel','rReset'].forEach(id=>$(id).disabled=lock);
  $('rEdit').querySelectorAll('input,select,button').forEach(el=>el.disabled=lock);
}
let pendingGrowth=null;
function clearGrowth(){pendingGrowth=null;$('rGrow').style.display='none';}
function renderEditor(){
  const r=routines[rIdx];$('rName').value=r.name;
  const box=$('rEdit');box.innerHTML='';
  r.steps.forEach((s,i)=>{
    const d=document.createElement('div');d.className='edit';
    d.innerHTML=`<div class="row"><input type="text" value="${esc(s.n)}" data-k="n"><input type="number" min="1" max="120" value="${s.m}" data-k="m"><label>min</label></div>
    <div class="row"><select data-k="tool"><option value="none">🎺 Vrij</option><option value="drone">🎵 Stemtoon</option><option value="metro">⏱️ Metronoom</option></select>
    <span style="display:${s.tool==='metro'?'contents':'none'}"><input type="number" min="30" max="240" value="${s.bpm||80}" data-k="bpm"><label>bpm</label><label>groei</label><input type="number" min="0" max="10" value="${s.grow||0}" data-k="grow"></span>
    <span style="margin-left:auto;display:flex;gap:4px"><button class="b sm" data-a="up">↑</button><button class="b sm" data-a="down">↓</button><button class="b sm" data-a="del">✕</button></span></div>`;
    d.querySelector('[data-k=tool]').value=s.tool;
    d.querySelectorAll('[data-k]').forEach(inp=>inp.addEventListener('change',()=>{
      clearGrowth();R.finished=false;const k=inp.dataset.k;
      const limits={m:[1,120],bpm:[30,240],grow:[0,10]};
      s[k]=(k==='n'||k==='tool')?inp.value:Math.max(limits[k][0],Math.min(limits[k][1],Math.round(+inp.value||limits[k][0])));
      if(limits[k])inp.value=s[k];
      if(k==='tool'){if(s.tool==='metro'&&!s.bpm)s.bpm=80;renderEditor();}
      saveRoutines();renderRoutineSelect();renderRoutineList();
    }));
    d.querySelectorAll('[data-a]').forEach(btn=>btn.addEventListener('click',()=>{
      if(R.active){$('rEditStatus').textContent='Stop eerst de routine om te schuiven of te verwijderen.';return;}
      clearGrowth();R.finished=false;const a=btn.dataset.a;
      if(a==='del')r.steps.splice(i,1);
      else{const j=a==='up'?i-1:i+1;if(j<0||j>=r.steps.length)return;[r.steps[i],r.steps[j]]=[r.steps[j],r.steps[i]];}
      saveRoutines();renderAll();
    }));
    box.appendChild(d);
  });
}
function renderAll(){renderRoutineSelect();renderRoutineList();renderEditor();lockRoutineEditor(R.active);}
$('rSel').addEventListener('change',e=>{if(R.active)return;clearGrowth();R.finished=false;if(R.active)stopRoutine(false);rIdx=+e.target.value;saveRoutines();renderAll();resetRunView();});
$('rName').addEventListener('change',e=>{if(R.active)return;clearGrowth();R.finished=false;routines[rIdx].name=e.target.value.trim()||'Mijn routine';saveRoutines();renderRoutineSelect();});
$('rAdd').addEventListener('click',()=>{if(R.active)return;clearGrowth();R.finished=false;routines[rIdx].steps.push({n:'Nieuw onderdeel',m:5,tool:'none'});saveRoutines();renderAll();});
$('rNew').addEventListener('click',()=>{if(R.active)return;clearGrowth();R.finished=false;if(R.active)stopRoutine(false);routines.push({name:'Mijn routine',steps:[{n:'Lange tonen',m:5,tool:'drone'}]});rIdx=routines.length-1;saveRoutines();renderAll();resetRunView();$('rEditStatus').textContent='Nieuwe routine gemaakt. Pas hem hierboven aan.';});
let delArmed=false;
$('rDel').addEventListener('click',()=>{if(R.active)return;clearGrowth();R.finished=false;
  if(routines.length<=1){$('rEditStatus').textContent='Je hebt minstens één routine nodig.';return;}
  if(!delArmed){delArmed=true;$('rDel').textContent='Zeker weten? Tik nog eens';setTimeout(()=>{delArmed=false;$('rDel').textContent='Verwijder deze routine';},3000);return;}
  delArmed=false;$('rDel').textContent='Verwijder deze routine';
  if(R.active)stopRoutine(false);
  routines.splice(rIdx,1);rIdx=0;saveRoutines();renderAll();resetRunView();
});
let resetArmed=false;
$('rReset').addEventListener('click',()=>{if(R.active)return;clearGrowth();R.finished=false;
  if(!resetArmed){resetArmed=true;$('rReset').textContent='Eigen routines gaan verloren. Tik nog eens';setTimeout(()=>{resetArmed=false;$('rReset').textContent='Standaardroutines terugzetten';},3000);return;}
  resetArmed=false;$('rReset').textContent='Standaardroutines terugzetten';
  if(R.active)stopRoutine(false);
  routines=JSON.parse(JSON.stringify(DEFAULTS));rIdx=0;saveRoutines();renderAll();resetRunView();
});
const R={active:false,paused:false,finished:false,states:[],i:0,left:0,stepLen:0,last:0,spent:0,iv:null};
function mmss(ms){const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function renderRoutineProgress(){
  const r=routines[rIdx],states=R.active||R.finished?R.states:[],done=states.filter(x=>x==='done').length,skip=states.filter(x=>x==='skipped').length;
  $('rDoneCount').textContent=done+' van '+r.steps.length+' voltooid'+(skip?' · '+skip+' overgeslagen':'');
  $('rSegments').innerHTML=r.steps.map((s,i)=>{const state=states[i]==='done'?'done':states[i]==='skipped'?'skipped':R.active&&R.i===i?'current':'pending';
    const label=state==='done'?'voltooid':state==='skipped'?'overgeslagen':state==='current'?'bezig':'nog te doen';
    return `<span class="routineSegment ${state}" style="flex:${Math.max(1,+s.m||1)}" title="${esc(s.n)}: ${label}" aria-label="${esc(s.n)}: ${label}"></span>`;}).join('');
  $('rElapsed').textContent=mmss(R.active||R.finished?R.spent:0)+' / '+mmss(total(r)*60000);
}
function setRoutineArc(p){
  p=Math.max(0,Math.min(100,p||0));$('rBar').style.width=p+'%';$('rArc').setAttribute('stroke-dasharray',p+' 100');$('rBarTrack').setAttribute('aria-valuenow',String(Math.round(p)));
}
function resetRunView(){
  const r=routines[rIdx];if(!R.active&&!R.finished)$('rStatus').textContent='';
  $('rStepName').textContent=r.steps.length?`${r.steps.length} onderdelen · ${total(r)} minuten`:'Deze routine is nog leeg';
  $('rTimerLabel').textContent=R.finished?'Geoefend':'Totale duur';
  $('rTimer').textContent=mmss(R.finished?R.spent:total(r)*60000);$('rNext').textContent='';
  setRoutineArc(0);renderRoutineProgress();
}
function stopTools(){stopMetro();stopDrone();}
function startStep(){
  const r=routines[rIdx],s=r.steps[R.i];
  R.stepLen=R.left=Math.max(1,+s.m||1)*60000;
  stopTools();
  if(s.tool==='metro'){setBpm(s.bpm||80);startMetro(false);}
  else if(s.tool==='drone'&&I().kind!=='perc'){startDrone();}
  $('rTimerLabel').textContent='Resterend';$('rStepName').textContent=`${R.i+1}/${r.steps.length} · ${s.n}${s.tool==='metro'?' · '+M.bpm+' bpm':''}`;
  const nx=r.steps[R.i+1];$('rNext').textContent=nx?'Hierna: '+nx.n:'Laatste onderdeel!';
  renderRoutineList();updRun();
}
function updRun(){$('rTimer').textContent=mmss(R.left);setRoutineArc(100*(1-R.left/R.stepLen));$('rElapsed').textContent=mmss(R.spent)+' / '+mmss(total(routines[rIdx])*60000);}
function tick(){
  const now=Date.now(),dt=now-R.last;R.last=now;
  if(R.paused)return;
  const used=Math.min(Math.max(0,dt),R.left);R.left-=used;R.spent+=used;
  if(R.left<=0){chime();nextStep('done');}else updRun();
}
function nextStep(state){const r=routines[rIdx];R.states[R.i]=state;R.i++;R.last=Date.now();if(R.i>=r.steps.length){finishRoutine();return;}startStep();}
function startRoutine(){
  const r=routines[rIdx];if(!r.steps.length)return;
  stopEverything();audio();
  clearGrowth();Object.assign(R,{active:true,paused:false,finished:false,states:r.steps.map(()=>null),i:0,spent:0,last:Date.now()});lockRoutineEditor(true);
  R.iv=setInterval(tick,250);keepAwake(true);
  $('rStart').textContent='■ Stop routine';$('rStart').classList.add('stop');
  $('rPause').disabled=false;$('rSkip').disabled=false;$('rPause').textContent='❚❚ Pauze';$('rStatus').textContent='';
  startStep();
}
function stopRoutine(logIt){
  if(!R.active)return;
  clearInterval(R.iv);stopTools();keepAwake(false);
  const r=routines[rIdx];const done=R.states.filter(x=>x==='done').length,skipped=R.states.filter(x=>x==='skipped').length,min=Math.round(R.spent/60000);
  R.active=false;R.finished=true;lockRoutineEditor(false);
  $('rStart').textContent='▶ Start routine';$('rStart').classList.remove('stop');
  $('rPause').disabled=true;$('rSkip').disabled=true;$('rPause').textContent='❚❚ Pauze';
  if(logIt!==false&&min>=1){
    addLog({t:Date.now(),piece:'Routine: '+r.name,min,bpm:null,note:`Gestopt: ${done} voltooid, ${skipped} overgeslagen van ${r.steps.length} onderdelen`});
    $('rStatus').textContent=`Gestopt. ${min} min in je logboek gezet.`;
  }else $('rStatus').textContent=logIt===false?'Gestopt.':'Gestopt. Minder dan een halve minuut: geen oefentijd gelogd.';
  renderRoutineList();resetRunView();
  $('rStepName').textContent='Routine gestopt';
}
function finishRoutine(){
  clearInterval(R.iv);stopTools();keepAwake(false);
  const r=routines[rIdx],done=R.states.filter(x=>x==='done').length,skipped=R.states.filter(x=>x==='skipped').length,min=Math.round(R.spent/60000),complete=done===r.steps.length;
  const note=complete?'Volledig afgerond':`${done} voltooid, ${skipped} overgeslagen`;
  if(min>0)addLog({t:Date.now(),piece:'Routine: '+r.name,min,bpm:null,note});
  R.active=false;R.finished=true;lockRoutineEditor(false);
  $('rStart').textContent='▶ Start routine';$('rStart').classList.remove('stop');
  $('rPause').disabled=true;$('rSkip').disabled=true;$('rPause').textContent='❚❚ Pauze';
  renderAll();resetRunView();
  $('rStepName').textContent=complete?'Routine afgerond':'Routine beëindigd';setRoutineArc(complete?100:0);
  $('rStatus').textContent=note+'. '+(min>0?`${min} min gelogd.`:'Minder dan een halve minuut: geen oefentijd gelogd.');
  if(complete&&r.steps.some(s=>s.tool==='metro'&&s.grow>0&&s.bpm<240)){pendingGrowth=r;$('rGrow').style.display='';}
}
$('rGrow').addEventListener('click',()=>{
  if(!pendingGrowth||R.active||pendingGrowth!==routines[rIdx])return;
  pendingGrowth.steps.forEach(s=>{if(s.tool==='metro'&&s.grow>0)s.bpm=Math.min(240,(s.bpm||80)+s.grow);});
  saveRoutines();clearGrowth();renderAll();$('rStatus').textContent+=' Tempo’s verhoogd voor de volgende keer.';
});
function pauseRoutine(){
  if(!R.active||R.paused)return;
  R.paused=true;R.last=Date.now();stopTools();$('rTimerLabel').textContent='Gepauzeerd';$('rPause').textContent='▶ Verder';$('rStatus').textContent='Gepauzeerd. Even de lippen laten rusten.';
}
$('rStart').addEventListener('click',()=>R.active?stopRoutine(true):startRoutine());
$('rPause').addEventListener('click',()=>{
  if(!R.active)return;
  if(!R.paused){pauseRoutine();return;}
  R.paused=false;R.last=Date.now();$('rTimerLabel').textContent='Resterend';const s=routines[rIdx].steps[R.i];
  if(s.tool==='metro'){setBpm(s.bpm||80);startMetro(false);}else if(s.tool==='drone'&&I().kind!=='perc')startDrone();$('rPause').textContent='❚❚ Pauze';$('rStatus').textContent='';
});
$('rSkip').addEventListener('click',()=>{if(R.active){R.paused=false;$('rPause').textContent='❚❚ Pauze';nextStep('skipped');}});

/* =================== START =================== */
function applyTheme(mode){
  const light=mode==='light';
  document.documentElement.dataset.theme=light?'light':'dark';
  store.set('bo.theme',light?'light':'dark');
  const btn=$('themeToggle');
  btn.setAttribute('aria-label',light?'Donkere weergave':'Lichte weergave');
  btn.setAttribute('aria-pressed',String(light));
  document.querySelector('meta[name="theme-color"]').content=light?'#f4f2ee':'#11151b';
}
applyTheme(store.get('bo.theme','dark'));
$('themeToggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='light'?'dark':'light'));
$('heroPhoto').addEventListener('error',()=>$('heroMedia').hidden=true);
$('photoCredits').innerHTML='<ul class="help">'+Object.values(PHOTOS).map(pic=>`<li>${pic.source?`<a href="${esc(pic.source)}" target="_blank" rel="noopener noreferrer">${esc(pic.model)}</a>`:esc(pic.model)} — ${esc(pic.author)} · ${pic.licenseUrl?`<a href="${esc(pic.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(pic.license)}</a>`:esc(pic.license)}</li>`).join('')+'</ul>';


let installPrompt=null;
const installBtn=$('installApp'),installStatus=$('installStatus');
function showInstalled(){
  installBtn.hidden=true;installStatus.hidden=false;installStatus.textContent='Oefenmaatje is geopend als geïnstalleerde app.';
}
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(standalone())showInstalled();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(!standalone())installBtn.hidden=false;});
window.addEventListener('appinstalled',()=>{installPrompt=null;showInstalled();});
installBtn.addEventListener('click',async()=>{
  if(!installPrompt)return;
  const prompt=installPrompt;installPrompt=null;installBtn.hidden=true;
  try{await prompt.prompt();const choice=await prompt.userChoice;installStatus.hidden=false;installStatus.textContent=choice.outcome==='accepted'?'Installatie bevestigd in je browser.':'Installatie niet voltooid. Gebruik eventueel de stappen hieronder.';}
  catch(e){installStatus.hidden=false;installStatus.textContent='Installeren via de knop lukte niet. Volg de stappen hieronder.';}
});
const ua=navigator.userAgent||'';
const platform=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'ios':/Android/.test(ua)?'android':/Windows/.test(ua)?'windows':/Macintosh|Mac OS X/.test(ua)?'mac':'ios';
document.querySelectorAll('.installPlatform').forEach(el=>{el.open=el.dataset.platform===platform;});

/* =================== MUZIEKTHEORIE =================== */
function pulse32(bus,t,d,f=392,vol=.14){
 const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='triangle';osc.frequency.value=f;
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(vol,t+.006);gain.gain.setValueAtTime(vol,t+d*.72);gain.gain.linearRampToValueAtTime(0,t+d);
 osc.connect(gain);gain.connect(bus);osc.start(t);osc.stop(t+d+.01);
}
const listening32={
 'Maatsoort':['3/4 en daarna 6/8. Hoor hoe het accent verschuift.',[2,1,2,1,2,1,2,1,2,1,2,1,2,1,1,2,1,1,2,1,1,2,1,1],.24],
 'Samengestelde maatsoort':['6/8 met twee hoofdaccenten per maat.',[2,1,1,2,1,1,2,1,1,2,1,1],.25],
 'Onregelmatige maatsoort':['5/8 als 2 + 3, daarna als 3 + 2.',[2,1,2,1,1,2,1,2,1,1,2,1,1,2,1,2,1,1,2,1],.26],
 'Triool':['Eerst twee achtsten per tel, daarna drie gelijke noten per tel.',[2,0,0,1,0,0,2,0,0,1,0,0,2,0,1,0,1,0,2,0,1,0,1,0],.115],
 'Syncopatie':['De hoge tik geeft de tel. De lage klank schuift naar de tussentel.',[1,0,1,0,1,0,1,0,0,1,0,1,0,1,0,1],.3,.8,2],
 'Swing':['Rechte achtsten en daarna een lang-kortvoorbeeld op trioolbasis.',[2,0,0,1,0,0,2,0,0,1,0,0,2,0,0,0,1,0,2,0,0,0,1,0],.11],
 'Hemiool':['Twee groepen van drie en daarna drie groepen van twee.',[2,1,1,2,1,1,2,1,2,1,2,1],.3],
 'Staccato':['Vier korte, losse tonen.',[1,1,1,1],.48,.33],
 'Tenuto':['Vier gedragen tonen.',[1,1,1,1],.48,.97],
 'Marcato':['Hoor het verschil tussen gewone en benadrukte aanzetten.',[1,1,2,2,1,1,2,2],.4,.75],
 'Dubbele tongslag':['Ritmisch model van ta-ka. De tikken laten de groepering horen.',[2,1,2,1,2,1,2,1],.18,.55],
 'Drievoudige tongslag':['Ritmisch model van ta-ta-ka in groepjes van drie.',[2,1,1,2,1,1,2,1,1,2,1,1],.17,.55]
};
function hear32(example,button){
 if(thPlaying===button){stopTheoryAudio();return}
 stopTheoryAudio();stopEverything();audio();
 const [,pattern,step,length=.58,beat]=example;
 thBus=ctx.createGain();thBus.connect(outBus);
 const start=ctx.currentTime+.06;
 pattern.forEach((v,i)=>{const at=start+i*step;if(v)pulse32(thBus,at,step*length,392,v===2?.18:.085);if(beat&&i%beat===0)pulse32(thBus,at,.04,1100,.065)});
 thPlaying=button;button.textContent='Stop';button.setAttribute('aria-pressed','true');
 thTimer=setTimeout(stopTheoryAudio,(pattern.length*step+.14)*1000);
}
const TH=window.OefenTheorie;
let thCategory='all',thLimit=24,thBus=null,thTimer=null,thPlaying=null;
const thCat=id=>TH.categories.find(c=>c[0]===id)?.[1]||'';
function stopTheoryAudio(){
  clearTimeout(thTimer);
  if(thBus&&ctx){const b=thBus;try{b.gain.setTargetAtTime(0,ctx.currentTime,.015);setTimeout(()=>{try{b.disconnect()}catch(e){}},100);}catch(e){}}
  thBus=null;if(thPlaying){thPlaying.textContent='♪ Luister';thPlaying.setAttribute('aria-pressed','false');}thPlaying=null;
}
function theoryNotes(e){
 const nums=e.example.split(/[,+]/).map(Number);
 return nums.map(m=>{
  let n=spellDef(m);
  if(e.term==='Kleine secunde'&&m===61)n=note(m,'D',-1);
  if(e.term==='Verminderde drieklank'&&m===66)n=note(m,'G',-1);
  if(e.term==='Overmatige drieklank'&&m===68)n=note(m,'G',1);
  return {...n,d:1,label:nl(n.L,n.a)};
 });
}
function playTheory(e,button){
 if(thPlaying===button){stopTheoryAudio();return;}
 stopTheoryAudio();stopEverything();
 try{
  audio();const notes=theoryNotes(e),chord=e.example.includes('+'),t=ctx.currentTime+.06;
  thBus=ctx.createGain();thBus.gain.value=.18;thBus.connect(outBus);
  notes.forEach((n,i)=>{
   const start=t+(chord?0:i*.62),duration=chord?1.25:.52;
   const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=440*2**((n.m-69)/12);
   g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.22/Math.sqrt(chord?notes.length:1),start+.035);g.gain.setValueAtTime(.22/Math.sqrt(chord?notes.length:1),start+duration-.07);g.gain.linearRampToValueAtTime(0,start+duration);
   o.connect(g);g.connect(thBus);o.start(start);o.stop(start+duration+.01);
  });
  thPlaying=button;button.textContent='■ Stop';button.setAttribute('aria-pressed','true');
  thTimer=setTimeout(stopTheoryAudio,(chord?1.4:notes.length*.62+.12)*1000);
 }catch(e){stopTheoryAudio();$('thAudioStatus').textContent='Geluid is niet beschikbaar in deze browser.';}
}
function drawTheoryExample(detail,entry){
 if(!entry.example)return;
 const target=detail.querySelector('.thStaff');
 if(!target||target.dataset.drawn)return;
 target.dataset.drawn='1';
 renderStaff(target,theoryNotes(entry),{clef:'treble',noteW:44,key:0});
}
function renderTheory(){
 const input=$('thSearch'),q=input.value.trim(),items=TH.search(q,thCategory),list=$('thResults');
 stopTheoryAudio();
 $('thCount').textContent=items.length+' '+(items.length===1?'begrip':'begrippen')+(q?' gevonden':'');
 $('thClear').hidden=!q;
 $('thCategories').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===thCategory)));
 list.innerHTML='';
 const frag=document.createDocumentFragment();
 for(const e of items.slice(0,thLimit)){
  const d=document.createElement('details');d.className='thEntry';
  const s=document.createElement('summary');s.innerHTML='<span class="thEntryMain"><strong>'+esc(e.term)+'</strong><span>'+esc(thCat(e.cat))+'</span></span><span class="thChevron" aria-hidden="true">⌄</span>';
  d.appendChild(s);
  const c=document.createElement('div');c.className='thDetail';
  const sign=e.sign?'<div class="thSymbol" aria-label="Muzikaal teken">'+esc(e.sign)+'</div>':'';
  c.innerHTML=sign+'<p class="thDefinition">'+esc(e.definition)+'</p><div class="thTip"><b>In de praktijk</b><p>'+esc(e.tip)+'</p></div>'+(e.example?'<div class="thExample"><span class="thSmall">'+(e.example.includes('+')?'Akkoordtonen, afzonderlijk genoteerd':'Interval')+' · klinkende toonhoogte</span><div class="staff thStaff"></div><button class="b thListen" aria-pressed="false">♪ Luister</button></div>':'');
  if(e.example){c.querySelector('.thListen').addEventListener('click',ev=>playTheory(e,ev.currentTarget));d.addEventListener('toggle',()=>{if(d.open)drawTheoryExample(d,e);else if(d.contains(thPlaying))stopTheoryAudio();});}
  if(listening32[e.term]){
    const sample=listening32[e.term],box=document.createElement('div');box.className='thExample';
    box.innerHTML='<p class="muted">'+esc(sample[0])+'</p><button class="b thListen" aria-pressed="false">♪ Luister</button>';
    const button=box.querySelector('button');button.onclick=()=>hear32(sample,button);
    d.addEventListener('toggle',()=>{if(!d.open&&thPlaying===button)stopTheoryAudio()});c.append(box);
  }
  d.appendChild(c);frag.appendChild(d);
 }
 list.appendChild(frag);
 $('thEmpty').hidden=items.length!==0;
 $('thMore').hidden=items.length<=thLimit;
 $('thMore').textContent='Toon '+Math.min(24,Math.max(0,items.length-thLimit))+' meer';
}
function initTheory(){
 if(!TH)return;
 const holder=$('thCategories');
 for(const [sign,term] of Object.entries(TH.symbols)){
   const b=document.createElement('button');b.className='b';b.textContent=sign;b.setAttribute('aria-label',sign+' · '+term.join(' of '));
   b.onclick=()=>{thCategory='all';thLimit=24;$('thSearch').value=sign;$('signPicker').open=false;renderTheory();if($('thResults').children.length===1)$('thResults').firstChild.open=true;$('thSearch').focus();};
   $('signGrid').append(b);
 }
 for(const [id,title] of [['all','Alles'],...TH.categories]){
  const b=document.createElement('button');b.type='button';b.className='thCategory';b.dataset.category=id;b.textContent=title;b.setAttribute('aria-pressed',String(id==='all'));
  b.addEventListener('click',()=>{thCategory=id;thLimit=24;renderTheory();});holder.appendChild(b);
 }
 $('thSearch').addEventListener('input',()=>{thLimit=24;renderTheory();});
 $('thClear').addEventListener('click',()=>{$('thSearch').value='';thCategory='all';thLimit=24;renderTheory();$('thSearch').focus();});
 $('thReset').addEventListener('click',()=>{$('thSearch').value='';thCategory='all';thLimit=24;renderTheory();$('thSearch').focus();});
 $('thMore').addEventListener('click',()=>{const old=thLimit;thLimit+=24;renderTheory();$('thResults').children[old]?.querySelector('summary')?.focus();});
 renderTheory();
}

initTheory();
if(!cfg.instr){$('firstRun').style.display='';}
applyInstrument();
renderLog();showTimer();renderAll();resetRunView();
let rsT=null;window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{const on=document.querySelector('main>section.on');if(!on)return;if(on.id==='toonladders')renderScale();if(on.id==='akkoorden')renderChord();if(on.id==='inblazen')renderExercise();if(on.id==='techniek')renderTech();},300);});
if(location.hash.length>1)go(location.hash.slice(1));
// melding bij een nieuwe versie: bij openen/terugkeren kijken we (hooguit elke 10 min) naar het versienummer in sw.js
const APP_V=33;let updChecked=0,updDismissed=0;
async function checkUpdate(force){
  if(!window.isSecureContext||location.protocol==='file:'||/claude\.ai|claudeusercontent/.test(location.hostname))return;
  const now=Date.now();if(!force&&now-updChecked<10*60*1000)return;updChecked=now;
  try{
    const t=await (await fetch('sw.js',{cache:'no-store'})).text();
    const v=+((t.match(/oefenmaatje-v(\d+)/)||[])[1]||0);
    if(v>APP_V&&v!==updDismissed){
      $('updBar').classList.add('on');$('updBar').dataset.v=v;
      try{const r=await navigator.serviceWorker.getRegistration();if(r)r.update();}catch(e){}
    }
  }catch(e){}
}
$('updGo').addEventListener('click',async()=>{
  $('updGo').textContent='Bezig…';
  try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update();}catch(e){}
  location.reload();
});
$('updX').addEventListener('click',()=>{updDismissed=+$('updBar').dataset.v;$('updBar').classList.remove('on');});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate();});
window.addEventListener('load',()=>setTimeout(()=>checkUpdate(true),3000));
setInterval(()=>{if(document.visibilityState==='visible')checkUpdate();},30*60*1000);
if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'&&!/claude\.ai|claudeusercontent/.test(location.hostname)){
  window.addEventListener('load',()=>{try{navigator.serviceWorker.register('sw.js').catch(()=>{});}catch(e){}});
}
})();
