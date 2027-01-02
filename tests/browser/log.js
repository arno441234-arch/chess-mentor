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
 const A=await b.newContext({viewport:{width:1200,height:1000}}); await wire(A); const pa=await A.newPage(); pa.on('pageerror',e=>errs.push(e.message)); pa.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.log('console:',m.text())});
 await pa.goto(('file://'+ROOT+'/index.html')); await pa.waitForTimeout(500);
 await pa.click('#a-sw'); await pa.fill('#a-name','Ученик'); await pa.fill('#a-mail','son@example.com'); await pa.fill('#a-pass','шахматы2027'); await pa.check('#a-ok'); await pa.click('#a-go'); await pa.waitForTimeout(700);
 await pa.click('#b-test'); await pa.click('#go'); await pa.waitForTimeout(300);
 console.log('q:',await pa.textContent('#q'));
 await pa.click('[data-sq=a1]'); await pa.waitForTimeout(300); console.log('fb:',await pa.textContent('#fb'));
 await pa.click('#next'); await pa.waitForTimeout(200); console.log('q2:',await pa.textContent('#q'));
 await pa.click('#skip'); await pa.waitForTimeout(200); await pa.click('#quit'); await pa.waitForTimeout(300);
 await pa.evaluate(()=>{ setTimeout(()=>{ undefinedFn(); },0); }); await pa.waitForTimeout(200);
 // дебют: ошибка
 await pa.evaluate(()=>go('opening','italian')); await pa.waitForTimeout(200); await pa.click('#prac'); await pa.waitForTimeout(200);
 await pa.click('[data-sq=d2]'); await pa.click('[data-sq=d4]'); await pa.waitForTimeout(1200);
 await pa.click('#back'); await pa.waitForTimeout(200);
 await pa.waitForTimeout(16000);
 console.log('events on server:',EV.length, EV.map(e=>e.type).join(','));
 const w=EV.find(e=>e.type==='wrong'); console.log('wrong sample:',JSON.stringify(w&&w.data));
 const ow=EV.find(e=>e.type==='op_wrong'); console.log('op_wrong:',JSON.stringify(ow&&ow.data));
 await pa.evaluate(()=>go('parent')); await pa.waitForTimeout(200); await pa.click('#p-log'); await pa.waitForTimeout(800);
 console.log('LOG BOX:', (await pa.textContent('#p-logbox')).replace(/\s+/g,' ').slice(0,700));
 await pa.locator('#p-logbox').screenshot({path:require('path').join(OUT,'log.png')});
 console.log('page errors',errs); await b.close();})();
