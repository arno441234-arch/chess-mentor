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
 const run=async(task)=>{await pa.evaluate(t=>runTasks([t],{title:'тест',mode:'lesson',done:()=>{document.title='DONE'}}),task);await pa.waitForTimeout(200);};
 const mv=async(a,b2,wait=400)=>{await pa.click(`[data-sq=${a}]`);await pa.click(`[data-sq=${b2}]`);await pa.waitForTimeout(wait);};
 const fb=async()=>(await pa.textContent('#fb')).trim();
 const C=await pa.evaluate(()=>{const all=window.COURSE.concat(window.COURSE2);const f=id=>{const [l,i]=id.split('#');for(const m of all)for(const x of m.lessons)if(x.id===l)return x.tasks[+i-1];};return {t14:f('think1#4'),t25:f('think2#5'),f3:f('fork#3'),f4:f('fork#4'),pr:f('promo#2'),d1:f('double#1'),p2:f('pin#2'),s23:f('str2#3'),o22:f('open2#2')};});
 await run(C.t14); await mv('a1','a5',300); console.log('1. Лa5 в «безопасном ходе»:',await fb()); await pa.waitForTimeout(1800); await mv('a1','a2'); console.log('   Лa2:',await fb());
 await run(C.t25); await mv('a1','b1',300); console.log('2. Лb1:',await fb()); await pa.waitForTimeout(1800); await mv('a1','a4'); console.log('   Лxa4:',await fb());
 await run(C.f3); await mv('d3','d4'); console.log('3. вилка пешкой d4:',await fb());
 await run(C.f4); await mv('d1','a4',1100); console.log('4. вилка ферзём Фa4:',await fb()); await pa.waitForTimeout(300); await mv('d1','e2'); console.log('   Фe2+:',await fb());
 await run(C.pr); await pa.click('[data-sq=e7]'); await pa.click('[data-sq=e8]'); await pa.waitForTimeout(200); await pa.click('[data-c=r]'); await pa.waitForTimeout(1100); console.log('5. превращение в ладью:',await fb()); await pa.waitForTimeout(300);
 await pa.click('[data-sq=e7]'); await pa.click('[data-sq=e8]'); await pa.waitForTimeout(200); await pa.click('[data-c=q]'); await pa.waitForTimeout(400); console.log('   в ферзя:',await fb());
 await run(C.d1); await mv('d1','d4'); console.log('6. ладья d4+:',await fb());
 await run(C.p2); await mv('d4','d5'); console.log('7. связка d5:',await fb());
 await run(C.s23); await mv('d1','d7'); console.log('8. ладья на 7-ю:',await fb());
 await run(C.o22); await pa.click('[data-sq=g7]'); await pa.click('[data-sq=g6]'); await pa.waitForTimeout(1100); console.log('9. детский мат g6:',await fb()); await pa.waitForTimeout(300); await mv('b8','c6'); console.log('   Кc6:',await fb());
 // тренер в партии: позиция, где конь защищён 1 раз, а нападают 2 ладьи
 console.log('page errors:',errs); await b.close();})();
