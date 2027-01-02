// Общая заглушка Supabase и вход для новых тестов
const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
const chromium=require('playwright')[process.env.ENGINE||'chromium']; // ENGINE=webkit — проверка в Safari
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

const txt=async(pa,sel)=>((await pa.$(sel))?(await pa.textContent(sel)).trim().replace(/\s+/g,' '):'');
// ученик, который уже знает мат: прогресс до тактики; over — что добавить
function student(over){ global.window=global.window||{}; require(ROOT+'/content.js'); require(ROOT+'/content2.js'); const les={}; for(const m of window.COURSE){ if(m.id==='tactics')break; for(const l of m.lessons) les[l.id]={done:true,stars:2,at:'2026-12-20'}; } return Object.assign({placed:true,known:{},les,days:{},ts:Date.now()},over); }
async function login(ctx,mail,data){ await wire(ctx); const pa=await ctx.newPage(); pa.errs=[]; pa.on('pageerror',e=>pa.errs.push(e.message));
  if(data){ const u={id:'s'+(++n),aud:'authenticated',role:'authenticated',email:mail,user_metadata:{},app_metadata:{},created_at:new Date().toISOString()}; USERS[mail]={u,pw:'шахматы2027'}; DB[u.id]=data; }
  await pa.goto('file://'+ROOT+'/index.html'); await pa.waitForSelector('#a-go'); if(!data){ await pa.click('#a-sw'); await pa.fill('#a-name','Тест'); await pa.check('#a-ok'); }
  await pa.fill('#a-mail',mail); await pa.fill('#a-pass','шахматы2027'); await pa.click('#a-go'); await pa.waitForSelector(data?'#b-cont, #t-play':'#b-zero'); return pa; }
let bad=0; const ok=(c,t)=>{ if(!c){bad++;process.exitCode=1;} console.log((c?'✓ ':'✗ FAIL ')+t); };
module.exports={ROOT,OUT,chromium,DB,EV,USERS,wire,txt,student,login,ok};
