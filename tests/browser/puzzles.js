// Задачи по уровню: рейтинг, подбор, ошибка → «Мои ошибки», «Штурм», перетаскивание фигур, слияние устройств
const {chromium,DB,USERS,txt,student,login,ok,ROOT}=require('./_mock.js'); global.window=global.window||{}; require(ROOT+'/puzzles.js'); const P={},{Chess}=require(ROOT+'/chess.js'); window.PUZ_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');P[a[1].split(' ')[0]]=a;const g=new Chess(a[1]+' 0 1');g.move(a[2].split(' ')[0],{sloppy:true});P[g.fen().split(' ')[0]]=a;}); // позиция до и после хода соперника
const fenOf=pa=>pa.evaluate(()=>{const G={'♚':'k','♛':'q','♜':'r','♝':'b','♞':'n','♟':'p'};let f='';for(let r=8;r>0;r--){let e=0;for(const c of 'abcdefgh'){const x=document.querySelector(`#bd [data-sq=${c+r}] .pc`);if(!x){e++;continue;}if(e){f+=e;e=0;}const p=G[x.textContent[0]];f+=x.classList.contains('w')?p.toUpperCase():p;}if(e)f+=e;if(r>1)f+='/';}return f;});
const play=async(pa,u)=>{await pa.click(`#bd [data-sq=${u.slice(0,2)}]`);await pa.click(`#bd [data-sq=${u.slice(2,4)}]`);if(u[4]){await pa.click(`#ctl [data-c=${u[4]}]`);}};
const solve=async pa=>{const p=P[await fenOf(pa)];if(!p)return null;const mv=p[2].split(' ');for(let i=1;i<mv.length;i+=2){await pa.waitForFunction(()=>document.querySelector('#bd .mv')&&document.querySelector('#bd .last'),null,{timeout:4000});await pa.waitForTimeout(i===1?900:950);await play(pa,mv[i]);}await pa.waitForSelector('#next:not([hidden])',{timeout:3000});return p;};
(async()=>{const b=await chromium.launch();
 const main=async()=>{const pa=await login(await b.newContext({viewport:{width:1200,height:1000}}),'p@e.com',student());
  const db=async()=>{await pa.evaluate(()=>pushDb&&pushDb()).catch(()=>{});return JSON.parse(await pa.evaluate(()=>{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k);if(v.includes('"placed"'))return v;}}));};
  await pa.evaluate(()=>go('puzzles')); await pa.waitForSelector('#z-go'); const r0=+(await txt(pa,'.stat b')); ok(r0>=300&&r0<=900,'первый рейтинг '+r0);
  await pa.click('#z-go'); await pa.waitForSelector('#bd .pc'); const ratings=[];
  for(let i=0;i<6;i++){ await pa.waitForSelector('#bd .pc');
   if(i===2){ // ошибка: любой другой ход
     const p=P[await fenOf(pa)]; await pa.waitForTimeout(1000); const good=p[2].split(' ')[1]; const alt=await pa.evaluate(([f,m,good])=>{const g=new Chess(f+' 0 1');g.move(m,{sloppy:true});const x=g.moves({verbose:true}).find(v=>{if(v.from+v.to===good.slice(0,4)||v.promotion)return false;g.move(v);const k=g.in_checkmate();g.undo();return !k;});return x.from+x.to;},[p[1],p[2].split(' ')[0],good]);
     await play(pa,alt); await pa.waitForFunction(()=>document.querySelector('#fb').className.includes('bad')); ok((await txt(pa,'#fb')).length>10,'ошибка объяснена: '+await txt(pa,'#fb'));
     await pa.waitForTimeout(1500); await play(pa,good); const mv=p[2].split(' '); for(let k=3;k<mv.length;k+=2){await pa.waitForTimeout(1000);await play(pa,mv[k]);} await pa.waitForSelector('#next:not([hidden])'); ratings.push(+p[3]);
   } else { const p=await solve(pa); if(!p){ok(false,'задача не найдена');break;} ratings.push(+p[3]); }
   await pa.click('#next'); }
  await pa.waitForSelector('.done-box'); const s=await db(); ok(s.pz.n===6&&s.pz.r>r0,'решил 5 из 6: рейтинг '+r0+' → '+s.pz.r+', задачи '+ratings.join(' ')); ok(Object.keys(s.own).length===1,'нерешённая задача попала в «Мои ошибки»');
  ok(ratings.every(x=>Math.abs(x-r0)<420),'задачи рядом с уровнем');
  await pa.evaluate(()=>go('puzzles')); await pa.waitForSelector('#z-own:not([disabled])'); await pa.click('#z-own'); await pa.waitForSelector('#bd .pc'); ok((await txt(pa,'.panel .mute')).includes('Мои ошибки'),'«Мои ошибки» открываются');
  // штурм: три ошибки подряд заканчивают
  await pa.evaluate(()=>go('puzzles')); await pa.click('#z-storm'); await pa.waitForSelector('#st-h'); await pa.waitForTimeout(600); const sp=P[await fenOf(pa)]; ok(!!sp,'штурм начался: '+await txt(pa,'#st-h')); await pa.click('#quit'); await pa.waitForSelector('#more'); ok(/Штурм|рекорд/i.test(await txt(pa,'.done-box')),'штурм окончен');
  // родители видят отчёт
  await pa.evaluate(()=>go('parent')); ok(/Рейтинг задач: \d+/.test(await txt(pa,'main')),'отчёт родителям с рейтингом'); ok(!pa.errs.length,'ошибок страницы нет '+pa.errs);};
 const drag=async()=>{const pa=await login(await b.newContext({viewport:{width:390,height:844}}),'d@e.com',student());
  await pa.evaluate(()=>go('play')); await pa.click('#start'); await pa.waitForSelector('#bd .mv'); const c=async s=>{const x=await (await pa.$(`#bd [data-sq=${s}]`)).boundingBox();return [x.x+x.width/2,x.y+x.height/2];};
  await pa.$eval('#bd',e=>e.scrollIntoView()); const A=await c('e2'),B=await c('e4'); await pa.mouse.move(...A); await pa.mouse.down(); await pa.mouse.move(A[0],A[1]-30,{steps:3}); const gh=!!(await pa.$('.ghost')); await pa.mouse.move(...B,{steps:4}); await pa.mouse.up(); await pa.waitForTimeout(60);
  ok(gh&&!!(await pa.$('#bd [data-sq=e4] .pc.w'))&&!(await pa.$('.ghost')),'фигуру можно перетащить: e2–e4');
  ok(await pa.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'на телефоне ничего не вылезает за край'); ok(!pa.errs.length,'ошибок страницы нет '+pa.errs);};
 const merge=async()=>{const pa=await login(await b.newContext(),'m@e.com',student());
  const r=await pa.evaluate(()=>{const f=(pz,own)=>({ts:1,placed:true,pz,own,les:{},storm:5});const m=mergeProgress(Object.assign(f({r:700,n:30,best:720,h:{'2027-01-01':700},th:{},seen:['a','b']},{x:{at:5,box:2}}),{ts:2}),f({r:600,n:10,best:800,h:{'2026-12-31':600},th:{},seen:['c']},{x:{at:9,box:0},y:{at:1,box:1}}));const old=mergeProgress({ts:1,placed:true,les:{}},{ts:2,placed:true,les:{}});return {m,old};});
  ok(r.m.pz.r===700&&r.m.pz.best===800&&r.m.pz.seen.length===3&&Object.keys(r.m.pz.h).length===2&&r.m.own.x.box===0&&r.m.own.y,'два устройства: рейтинг, история и ошибки не теряются'); ok(r.old.pz&&r.old.pz.n===0&&r.old.own,'старый прогресс открывается');};
 await Promise.all([main(),drag(),merge()]); await b.close();})().catch(e=>{console.log('✗ FAIL',e.message);process.exit(1);});
