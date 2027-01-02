const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
const {chromium}=require('playwright');
const DB={}; const EV=[]; const USERS={}; let n=0;
function sess(u){return {access_token:'tok-'+u.id,refresh_token:'r-'+u.id,expires_in:300000,expires_at:Math.floor(Date.now()/1000)+300000,token_type:'bearer',user:u};}
async function wire(ctx){
  await ctx.route('**/config.js*', r=>r.fulfill({contentType:'application/javascript',body:"window.CHESS_CONFIG={url:'https://test.supabase.co',key:'anon-test'};"}));
  await ctx.route('https://test.supabase.co/**', async r=>{
    const req=r.request(), url=new URL(req.url()), body=req.postData()?JSON.parse(req.postData()):null, auth=req.headers()['authorization']||'';
    const p=url.pathname;
    if(p==='/auth/v1/signup'){ if(USERS[body.email]) return r.fulfill({status:422,contentType:'application/json',body:JSON.stringify({code:422,error_code:'user_already_exists',msg:'User already registered'})});
      const u={id:'u'+(++n),aud:'authenticated',role:'authenticated',email:body.email,user_metadata:body.data||{},app_metadata:{},created_at:new Date().toISOString()}; USERS[body.email]={u,pw:body.password}; return r.fulfill({contentType:'application/json',body:JSON.stringify(sess(u))}); }
    if(p==='/auth/v1/token'){ const x=USERS[body.email]; if(!x||x.pw!==body.password) return r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({error:'invalid_grant',error_description:'Invalid login credentials',msg:'Invalid login credentials',error_code:'invalid_credentials'})}); return r.fulfill({contentType:'application/json',body:JSON.stringify(sess(x.u))}); }
    if(p==='/auth/v1/logout') return r.fulfill({status:204,body:''});
    if(p==='/auth/v1/user'){ const x=Object.values(USERS).find(v=>auth.endsWith(v.u.id)); return r.fulfill({contentType:'application/json',body:JSON.stringify(x.u)}); }
    if(p==='/rest/v1/events'){ const uid=auth.replace('Bearer tok-','');
      if(req.method()==='POST'){ const rows=Array.isArray(body)?body:[body]; if(rows.some(r=>r.user_id!==uid)) return r.fulfill({status:403,body:'{}'}); EV.push(...rows); return r.fulfill({status:201,contentType:'application/json',body:''}); }
      if(req.method()==='GET'){ return r.fulfill({contentType:'application/json',body:JSON.stringify(EV.filter(e=>e.user_id===uid).slice().reverse())}); } }
    if(p==='/rest/v1/progress'){ const uid=auth.replace('Bearer tok-','');
      if(req.method()==='GET'){ const want=url.searchParams.get('user_id').replace('eq.',''); if(want!==uid) return r.fulfill({contentType:'application/json',body:'[]'}); return r.fulfill({contentType:'application/json',body:JSON.stringify(DB[uid]?[{data:DB[uid]}]:[])}); }
      if(req.method()==='POST'){ const row=Array.isArray(body)?body[0]:body; if(row.user_id!==uid) return r.fulfill({status:403,body:'{}'}); DB[uid]=row.data; return r.fulfill({status:201,contentType:'application/json',body:'[]'}); }
    }
    console.log('UNMOCKED',req.method(),p); r.fulfill({status:404,body:'{}'});
  });
}


const login=async(pa,mail,newUser,hash='')=>{await pa.goto(('file://'+ROOT+'/index.html')+hash); await pa.waitForTimeout(500);
 if(newUser){await pa.click('#a-sw'); await pa.fill('#a-name','Ученик');} await pa.fill('#a-mail',mail); await pa.fill('#a-pass','шахматы2027'); if(newUser) await pa.check('#a-ok'); await pa.click('#a-go'); await pa.waitForTimeout(1200);};
const txt=async(pa,sel)=>((await pa.$(sel))?(await pa.textContent(sel)).trim().replace(/\s+/g,' '):null);
(async()=>{const b=await chromium.launch(); const errs=[];
 global.window={}; require(ROOT+'/content.js'); require(ROOT+'/content2.js');
 const les={}; let n=0; for(const m of window.COURSE){ if(m.id==='tactics'){les['fork']={done:true,stars:2,at:'2026-12-30'};break;} for(const l of m.lessons){les[l.id]={done:true,stars:2,at:'2026-12-2'+(n++%9)};} }
 const d={placed:true,known:{},les,days:{'2026-12-30':3,'2026-12-31':2}};
 const hash='#import='+Buffer.from(JSON.stringify(d)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const A=await b.newContext({viewport:{width:390,height:844},isMobile:true}); await wire(A); const pa=await A.newPage(); pa.on('pageerror',e=>errs.push(e.message)); pa.on('dialog',d=>d.accept());
 await login(pa,'m@example.com',true); await pa.click('#b-test'); await pa.waitForTimeout(200);
 await pa.goto(('file://'+ROOT+'/index.html')+hash); await pa.waitForTimeout(1500);
 // план уже мог собраться до импорта — пересобираем через «родителей»: смена времени занятия
 console.log('1. план:',await txt(pa,'.daycard'));
 await pa.screenshot({path:require('path').join(OUT,'m_home.png'),fullPage:true});
 await pa.click('#t-par'); await pa.waitForTimeout(300); await pa.selectOption('#p-mins','15'); await pa.selectOption('#p-mins','20'); await pa.waitForTimeout(200);
 console.log('2. родители, план:',await txt(pa,'ol.plan'));
 await pa.click('#hm'); await pa.waitForTimeout(300); console.log('3. план (20 мин):',await txt(pa,'.daycard'));
 // проходим шаги: решаем чем-нибудь, в том числе с ошибками — через подсказки/показ ответа
 for(let step=0;step<6;step++){
  if(!(await pa.$('#b-cont'))) break;
  await pa.click('#b-cont'); await pa.waitForTimeout(500);
  if(await pa.$('#start')){await pa.click('#start'); await pa.waitForTimeout(300);}
  if(await pa.$('#prac')){await pa.click('#prac'); await pa.waitForTimeout(300);
    const o=await pa.evaluate(()=>window.OPENINGS.find(x=>x.title===document.querySelector('.panel h1').textContent));
    const {Chess}=require(ROOT+'/chess.js'); const g=new Chess();
    for(const [san] of o.moves){ const mv=g.move(san); if(mv.color===o.side){ await pa.waitForTimeout(900); await pa.click(`[data-sq=${mv.from}]`); await pa.click(`[data-sq=${mv.to}]`); await pa.waitForTimeout(200);} }
    await pa.waitForTimeout(1200); console.log('   дебют сыгран:',await txt(pa,'#ctl'));
    await pa.click('#pl-next'); await pa.waitForTimeout(600); console.log('   Дальше ▶ →',await txt(pa,'.panel h1'), '| доска:', (await pa.$$('[data-sq]')).length);
    await pa.click('#home-btn'); await pa.waitForTimeout(300); break;}
  if(await pa.$('#threat')){console.log('   партия открыта'); break;}
  let c=0; while(await pa.$('#q') && c<12){ c++;
    // задачи по уровню: идём по подсказкам до конца линии
    if((await txt(pa,'.panel .mute'))==='Задачи по твоему уровню'){ for(let z=0;z<8&&!(await pa.$('#next:not([hidden])'));z++){ await pa.waitForTimeout(900); for(let y=0;y<3;y++){ const h=await pa.$$eval('.board .hint',e=>e.length); if(h===2) break; const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click(); await pa.waitForTimeout(80);} 
        const h=await pa.$$eval('.board .hint',e=>e.map(x=>[x.dataset.sq,x.classList.contains('mv')])); if(h.length!==2) break; h.sort((a,b)=>b[1]-a[1]); await pa.click(`[data-sq=${h[0][0]}]`); await pa.click(`[data-sq=${h[1][0]}]`); await pa.waitForTimeout(150); if(await pa.$('#ctl .promo')) await pa.click('[data-c=q]'); await pa.waitForTimeout(400);} 
      if(!(await pa.$('#next:not([hidden])'))){ console.log('✗ FAIL застрял на задаче:',await txt(pa,'#q'),await txt(pa,'#fb')); break; } await pa.click('#next'); await pa.waitForTimeout(200); continue; }
    // три раза «Подсказка» — потом ошибки показывают ответ; проще: нажимаем подсказку и ошибочные ходы не делаем; используем showAnswer через 3 неверных нажатия
    const tt=await pa.evaluate(()=>{const q=document.querySelector('.opt');return q?'quiz':document.querySelector('#chk')?'sq':'board';});
    if(tt==='quiz'){ const opts=await pa.$$('.opt'); for(const o of opts){ if(await pa.$('#next:not([hidden])')) break; if(!(await o.isDisabled())) {await o.click(); await pa.waitForTimeout(150);} } }
    else if(tt==='sq'){ for(let z=0;z<3;z++){ if(await pa.$('#next:not([hidden])')) break; await pa.click('#chk'); await pa.waitForTimeout(150);} }
    else { await (async()=>{const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click();})(); await pa.waitForTimeout(200); await (async()=>{const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click();})(); await pa.waitForTimeout(200);
      let h=await pa.$$eval('.board .hint',e=>e.map(x=>x.dataset.sq));
      for(let z=0;z<6&&h.length===1&&!(await pa.$('#next:not([hidden])'));z++){ await pa.click(`[data-sq=${h[0]}]`); await pa.waitForTimeout(200); await (async()=>{const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click();})(); await pa.waitForTimeout(200); h=await pa.$$eval('.board .hint',e=>e.map(x=>x.dataset.sq)); if(!(await pa.$('#q .x'))&&h.length===2)break; }
      const tryPair=async(h)=>{ await pa.click(`[data-sq=${h[0]}]`); await pa.click(`[data-sq=${h[1]}]`); await pa.waitForTimeout(300); if(!(await pa.$('#ctl .promo'))&&!(await pa.$('#next:not([hidden])'))&&!(await pa.$('.board .last'))){ await pa.click(`[data-sq=${h[1]}]`); await pa.click(`[data-sq=${h[0]}]`); await pa.waitForTimeout(300);} if(await pa.$('#ctl .promo')){await pa.click('[data-c=q]');} await pa.waitForTimeout(1300); };
      if(h.length===2){ await tryPair(h); } 
      if(await pa.$('#ctl .promo')){await pa.click('[data-c=q]'); await pa.waitForTimeout(900);} 
      if(!(await pa.$('#next:not([hidden])'))){ // mate2 вторая фаза или другое
        await (async()=>{const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click();})(); await pa.waitForTimeout(200); await (async()=>{const e=await pa.$('#hintb:not([hidden])'); if(e) await e.click();})(); await pa.waitForTimeout(200); const h2=await pa.$$eval('.board .hint',e=>e.map(x=>x.dataset.sq)); if(h2.length===2){await tryPair(h2);} }
    }
    if(!(await pa.$('#next:not([hidden])'))){ console.log('   застрял на:',await txt(pa,'#q'),'|',await txt(pa,'#fb')); break; }
    await pa.click('#next'); await pa.waitForTimeout(300);
  }
  console.log('   шаг',step+1,'→',await txt(pa,'.done-box h1'));
  if(await pa.$('#pl-next')) { await pa.click('#hm'); await pa.waitForTimeout(300); } else if(await pa.$('#hm')) {await pa.click('#hm'); await pa.waitForTimeout(300);}
 }
 console.log('4. главный:',await txt(pa,'.daycard'));
 await pa.click('#t-par'); await pa.waitForTimeout(300); console.log('5. трудности:',await txt(pa,'.card table'));
 await pa.screenshot({path:require('path').join(OUT,'m_parent.png'),fullPage:true});
 console.log('page errors:',errs); await b.close();})();
