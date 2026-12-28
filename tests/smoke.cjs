// Uitvoeren: npm install --no-save playwright && npx playwright install chromium
// node tests/smoke.cjs (vanuit de root of een andere map)
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
(async()=>{
  const server=http.createServer((req,res)=>{
    const u=new URL(req.url,'http://localhost');
    if(u.pathname==='/seed'){res.setHeader('content-type','text/html');return res.end('<html></html>');}
    if(!u.pathname.startsWith('/Oefenmaatje/')){res.statusCode=404;return res.end();}
    const p=path.join(root,u.pathname.slice('/Oefenmaatje/'.length)||'index.html');
    if(!p.startsWith(root+path.sep)||!fs.existsSync(p)){res.statusCode=404;return res.end();}
    res.setHeader('content-type',MIME[path.extname(p)]||'application/octet-stream');res.end(fs.readFileSync(p));
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  try {
    const context=await browser.newContext(),page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    const go=async id=>{if(!await page.locator('#home').isVisible())await page.locator('#back').click();await page.locator('[data-go="'+id+'"]:visible').first().click();};
    const stored=key=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
    await page.goto(base+'/seed');
    await page.evaluate(async()=>{await caches.open('ander-project');await caches.open('oefenmaatje-v22');localStorage.setItem('cornet.log',JSON.stringify([{t:Date.now(),piece:'Toonladder Bes majeur',min:0,bpm:88,note:''}]));});
    await page.goto(base+'/Oefenmaatje/');
    assert(await page.locator('#firstRun').isVisible());assert(!(await page.locator('#instrumentBadge').isVisible()));
    await page.locator('#frOk').click();assert(await page.locator('#instrumentBadge').isVisible());
    await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    assert.deepEqual((await page.evaluate(()=>caches.keys())).sort().map(k=>k.split(':')[0]),['ander-project','oefenmaatje-v26']);
    await page.locator('#heroPhoto').evaluate(img=>img.decode());
    assert(await page.locator('#heroMedia').isVisible());
    await page.locator('#themeToggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    await page.locator('#themeToggle').click();
    await page.locator('#modeSeg [data-m=simple]').click();
    assert(!(await page.locator('#extendedTools').isVisible()));
    await page.locator('#modeSeg [data-m=full]').click();
    console.log('PASS onboarding, foto, thema, weergave en cache-isolatie');
    await go('toonladders');
    await page.locator('#sPlayer [data-k=done]').click();
    await page.locator('#sStart').selectOption({index:1});
    await page.locator('#sPlayer [data-k=done]').click();
    const logs=await stored('cornet.log');assert.equal(logs.length,3);assert.notEqual(logs[1].recordKey,logs[2].recordKey);assert.equal(logs[0].bpm,88);
    await go('log');assert.equal(await page.locator('#records li').count(),3);
    await page.locator('#logTimerStart').click();assert((await page.locator('#logTimerStart').innerText()).includes('Pauze'));await page.locator('#tReset').click();
    console.log('PASS bestaande logboekgegevens en afzonderlijke registerrecords');
    await go('instrument');
    await page.locator('#iSel').selectOption('alt');
    assert((await page.locator('#iInfo').innerText()).includes('Es'));
    await page.locator('#iRangeLo').selectOption('60');await page.locator('#iRangeHi').selectOption('61');
    await go('toonladders');assert((await page.locator('#sMsg').innerText()).includes('past niet'));
    await page.locator('#sPlayer [data-k=done]').click();assert.equal((await stored('cornet.log')).length,3);
    await go('instrument');await page.locator('#iRangeReset').click();
    const specs={sop:'Es',cor:'Bes',bug:'Bes',alt:'Es',bar:'Bes',tbn:'Bes',eup:'Bes',ebb:'Es',bbb:'Bes'};
    for(const id of ['sop','cor','bug','alt','bar','tbn','btb','eup','ebb','bbb']){
      await page.locator('#iSel').selectOption(id);
      if(id!=='btb')assert((await page.locator('#iInfo').innerText()).includes('klinkt als '+specs[id]),id);
      for(const module of ['toonladders','inblazen','techniek','akkoorden']){
        await go(module);assert(await page.locator('#'+module+' .staff svg').count()>0,id+' '+module);
      }
      await go('instrument');
    }
    await page.locator('#iSel').selectOption('eup');await page.locator('#iClef button[data-v=bass]').click();
    assert((await page.locator('#iInfo').innerText()).includes('Je leest in C'));
    console.log('PASS 10 instrumenten, notenweergave en persoonlijk bereik');
    await go('routine');
    await page.locator('#rNew').click();
    await page.locator('#rEdit [data-k=m]').fill('1');await page.locator('#rEdit [data-k=m]').press('Tab');
    await page.locator('#rEdit [data-k=tool]').selectOption('metro');
    await page.locator('#rEdit [data-k=grow]').fill('3');await page.locator('#rEdit [data-k=grow]').press('Tab');
    let r=(await stored('cornet.routines')).at(-1);assert.equal(r.steps[0].grow,3);
    const bpm=r.steps[0].bpm;
    await page.locator('#rStart').click();assert(await page.locator('#rEdit [data-k=m]').isDisabled());
    await page.locator('#rSkip').click();assert((await page.locator('#rStatus').innerText()).includes('overgeslagen'));assert(!(await page.locator('#rGrow').isVisible()));
    assert.equal((await stored('cornet.routines')).at(-1).steps[0].bpm,bpm);
    await page.clock.install();
    await page.locator('#rStart').click();await page.clock.fastForward(61000);
    assert(await page.locator('#rGrow').isVisible());assert.equal((await stored('cornet.routines')).at(-1).steps[0].bpm,bpm);
    await page.locator('#rGrow').click();assert.equal((await stored('cornet.routines')).at(-1).steps[0].bpm,bpm+3);
    console.log('PASS overgeslagen routine, volledige routine en bevestigde tempogroei');
    await page.locator('#rStart').click();await go('metro');await go('routine');
    assert((await page.locator('#rPause').innerText()).includes('Verder'));await page.locator('#rStart').click();
    await go('toonladders');
    await page.locator('#sPlayer [data-seqplay]').click();assert((await page.locator('#sPlayer [data-seqplay]').innerText()).includes('Stop'));
    await page.locator('#sPlayer [data-seqplay]').click();
    await context.setOffline(true);await page.reload();assert((await page.locator('body').innerText()).includes('Toonladders'));
    assert.equal(await page.locator('#sStaff svg').count(),1);
    assert.equal(errors.length,0,errors.join('\n'));
    console.log('PASS afspeelbediening, pauzeren bij navigatie, offline herladen, geen JavaScript-fouten');
    await context.close();
  }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(err=>{console.error(err);process.exitCode=1;});
