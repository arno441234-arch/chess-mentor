const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
const {chromium}=require('playwright');
const DB={}; const EV=[]; const USERS={}; let n=0;
function sess(u){return {access_token:'tok-'+u.id,refresh_token:'r-'+u.id,expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:u};}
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
(async()=>{const b=await chromium.launch(); const errs=[];
 const A=await b.newContext({viewport:{width:1200,height:1000}}); await wire(A); const pa=await A.newPage(); pa.on('pageerror',e=>errs.push(e.message));
 await pa.goto(('file://'+ROOT+'/index.html')); await pa.waitForTimeout(500);
 await pa.click('#a-sw'); await pa.fill('#a-name','Тест'); await pa.fill('#a-mail','t@example.com'); await pa.fill('#a-pass','шахматы2027'); await pa.check('#a-ok'); await pa.click('#a-go'); await pa.waitForTimeout(700);
 await pa.evaluate(()=>go('play')); await pa.waitForTimeout(200); await pa.click('#start'); await pa.waitForTimeout(300);
 const mv=async(a,b2)=>{await pa.click(`[data-sq=${a}]`);await pa.click(`[data-sq=${b2}]`);await pa.waitForTimeout(1500);};
 await mv('e2','e4'); await mv('d1','h5'); 
 let t=(await pa.textContent('#fb')).trim(); console.log('после e4, Фh5:',t, '| кнопки тренера:', !!(await pa.$('#c-undo')));
 await pa.click('#threat'); await pa.waitForTimeout(300); console.log('«Что хочет соперник?»:',(await pa.textContent('#fb')).trim());
 // зевок: ферзь под пешку
 const fen=await pa.evaluate(()=>document.querySelector('#mn').textContent); console.log('ходов:',fen);
 // вилка после ответа соперника: партия начинается с заданной позиции (подменяем Chess только в тесте)
 const from=f=>pa.evaluate(f=>{const C=window.__C||(window.__C=Chess);window.Chess=function(x){return new C(x||f);};go('home');go('play');},f);
 await from('r1bqkb1r/ppp1pppp/5n2/3p4/1n1P4/2N1P3/PPP2PPP/R1BQKBNR w KQkq - 0 1'); await pa.click('#start'); await pa.waitForTimeout(300);
 const q=async(a,b2)=>{await pa.click(`[data-sq=${a}]`);await pa.click(`[data-sq=${b2}]`);await pa.waitForTimeout(900);};
 await q('d1','f3'); const fk=(await pa.textContent('#fb')).trim(); console.log((/вилку: Кxc2\+/.test(fk)&&await pa.$('#c-undo')?'✓':'✗ FAIL')+' вилка:',fk);
 await pa.click('#c-undo'); await pa.waitForTimeout(200); await q('a2','a3'); console.log((await pa.$('#c-undo')?'✗ FAIL':'✓')+' хороший ход a3: предупреждения нет');
 await from('r1bqkb1r/ppp1pppp/5n2/3p4/1n1P4/2N1PQ2/PPP2PPP/R1B1KBNR w KQkq - 0 1'); await pa.click('#start'); await pa.waitForTimeout(300);
 await pa.click('#threat'); await pa.waitForTimeout(300); const th=(await pa.textContent('#fb')).trim(); console.log((/хочет сделать вилку/.test(th)?'✓':'✗ FAIL')+' «Что хочет соперник?»:',th);
 console.log('page errors:',errs); await b.close();})();
