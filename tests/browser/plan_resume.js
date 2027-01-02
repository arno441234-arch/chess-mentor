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

const login=async(pa,mail,newUser)=>{await pa.goto(('file://'+ROOT+'/index.html')); await pa.waitForTimeout(500);
 if(newUser){await pa.click('#a-sw'); await pa.fill('#a-name','Тест');} await pa.fill('#a-mail',mail); await pa.fill('#a-pass','шахматы2027'); if(newUser) await pa.check('#a-ok'); await pa.click('#a-go'); await pa.waitForTimeout(900);};
const txt=async(pa,sel)=>((await pa.$(sel))?(await pa.textContent(sel)).trim().replace(/\s+/g,' '):null);
async function solve(pa){ // решить текущее задание правильно
 const t=await pa.evaluate(()=>{const q=document.querySelector('#q').textContent;const all=window.COURSE.concat(window.COURSE2);for(const m of all)for(const l of m.lessons)for(const t of l.tasks)if(t.q===q)return t;return null;});
 if(!t) return 'unknown';
 if(t.t==='quiz'){await pa.click(`.opt[data-k="${t.a}"]`);}
 else if(t.t==='find'){for(const a of t.ans) await pa.click(`[data-sq=${a}]`);}
 else return 'type '+t.t;
 await pa.waitForTimeout(250); return 'ok';}
(async()=>{const b=await chromium.launch(); const errs=[];
 const A=await b.newContext({viewport:{width:1280,height:900}}); await wire(A); const pa=await A.newPage(); pa.on('pageerror',e=>errs.push('A:'+e.message));
 await login(pa,'t@example.com',true);
 console.log('1. после регистрации:',await txt(pa,'h1'),'| кнопки:',await txt(pa,'.choose'));
 await pa.click('#b-test'); await pa.waitForTimeout(300); await pa.click('#go'); await pa.waitForTimeout(300);
 let k=0; while(await pa.$('#skip:not([hidden])')){await pa.click('#skip'); await pa.waitForTimeout(150); k++; if(k>20)break;}
 console.log('2. проверка уровня: «Не знаю» нажато',k,'раз →',await txt(pa,'h1'));
 await pa.click('#hm'); await pa.waitForTimeout(300);
 console.log('3. главный:',await txt(pa,'.daycard'));
 await pa.screenshot({path:require('path').join(OUT,'home_new.png')});
 await pa.click('#t-play'); await pa.waitForTimeout(200); console.log('   игра до занятия закрыта:',!!(await pa.$('.daycard')));
 await pa.click('#b-cont'); await pa.waitForTimeout(300); console.log('4. Продолжить →',await txt(pa,'.intro h1'));
 await pa.click('#start'); await pa.waitForTimeout(300);
 console.log('   задание 1:',await solve(pa), await txt(pa,'#fb')); await pa.click('#next'); await pa.waitForTimeout(200);
 // задание 2: сначала ошибка
 const t2=await pa.evaluate(()=>{const q=document.querySelector('#q').textContent;for(const l of window.COURSE[0].lessons)for(const t of l.tasks)if(t.q===q)return t;});
 await pa.click(`.opt[data-k="${(t2.a+1)%t2.opts.length}"]`); await pa.waitForTimeout(200); console.log('   задание 2 ошибка:',await txt(pa,'#fb'));
 await pa.click('#hintb'); await pa.waitForTimeout(200); console.log('   подсказка:',await txt(pa,'#fb'));
 console.log('  ',await solve(pa)); await pa.click('#next'); await pa.waitForTimeout(200);
 const q3=await txt(pa,'#q'); console.log('   задание 3:',q3,'→ выхожу'); await pa.click('#quit'); await pa.waitForTimeout(1200);
 console.log('5. главный после выхода:',await txt(pa,'#b-cont'));
 // устройство B
 const B=await b.newContext({viewport:{width:390,height:844},isMobile:true}); await wire(B); const pb=await B.newPage(); pb.on('pageerror',e=>errs.push('B:'+e.message));
 await login(pb,'t@example.com',false);
 console.log('6. телефон: главный:',await txt(pb,'.daycard'));
 await pb.click('#b-cont'); await pb.waitForTimeout(400); const qb=await txt(pb,'#q'); console.log('   Продолжить → задание:',qb,'| то же место:',qb===q3);
 await pb.screenshot({path:require('path').join(OUT,'phone_resume.png')});
 for(let j=0;j<10;j++){ if(!(await pb.$('#q'))) break; console.log('   решаю:',await solve(pb)); await pb.click('#next'); await pb.waitForTimeout(250);}
 console.log('7. после урока:',await txt(pb,'.done-box'));
 await pb.click('#pl-next'); await pb.waitForTimeout(300); console.log('   Дальше ▶ →',await txt(pb,'.intro h1'));
 await pb.click('#home-btn'); await pb.waitForTimeout(300); console.log('   главный:',await txt(pb,'.daycard .cnt'));
 await pb.waitForTimeout(500);
 // следующий день (сдвиг часов на сутки)
 const Cx=await b.newContext({viewport:{width:1280,height:900}}); await wire(Cx);
 await Cx.addInitScript(()=>{const D=Date, sh=864e5; class FD extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+sh);} static now(){return D.now()+sh;}} window.Date=FD;});
 const pc=await Cx.newPage(); pc.on('pageerror',e=>errs.push('C:'+e.message));
 await login(pc,'t@example.com',false);
 console.log('8. завтра: главный:',await txt(pc,'.daycard'));
 await pc.click('#b-cont'); await pc.waitForTimeout(400); console.log('   первое задание разминки:',await txt(pc,'#q'),'| вопрос с ошибкой был:',t2.q);
 await pc.screenshot({path:require('path').join(OUT,'tomorrow.png')});
 // новичок
 const Dx=await b.newContext({viewport:{width:1280,height:900}}); await wire(Dx); const pd=await Dx.newPage(); pd.on('pageerror',e=>errs.push('D:'+e.message));
 await login(pd,'n@example.com',true); await pd.click('#b-zero'); await pd.waitForTimeout(300);
 console.log('9. новичок: главный:',await txt(pd,'.daycard'));
 await pd.click('#b-cont'); await pd.waitForTimeout(300); await pd.click('#start'); await pd.waitForTimeout(300); await solve(pd); await pd.click('#next'); await pd.waitForTimeout(200); await solve(pd); await pd.click('#next'); await pd.waitForTimeout(200);
 await pd.click('[data-sq=a1]'); await pd.waitForTimeout(1300); console.log('   новичок ошибся на доске, авто-подсказка:',await txt(pd,'#fb'));
 // пешечный бой
 await pd.evaluate(()=>go('play',{mode:'pawns',auto:true})); await pd.waitForTimeout(300); console.log('10. пешечный бой:',await txt(pd,'.panel h1'), (await pd.$$('.board [data-sq] .pc, .board .pc')).length);
 await pd.screenshot({path:require('path').join(OUT,'pawns.png')});
 // мирроры: проверка легальности в странице
 const mir=await pd.evaluate(()=>{const out=[];let n=0;for(const m of window.COURSE.concat(window.COURSE2))for(const l of m.lessons)l.tasks.forEach((t,k)=>{const x=mirrorTask(t);if(!x)return;n++;const g=new Chess();if(!g.load(x.fen)){out.push(l.id+'#'+k+' FEN');return;}
   if(x.t==='move'){if(x.ans){for(const a of x.ans){const mv=g.move({from:a.slice(0,2),to:a.slice(2,4),promotion:a[4]||'q'});if(!mv)out.push(l.id+'#'+k+' ход '+a);else g.undo();}}
     if(x.goal==='mate'&&!g.moves({verbose:true}).some(m=>{g.move(m);const r=g.in_checkmate();g.undo();return r;}))out.push(l.id+'#'+k+' нет мата');}
   if(x.from&&!g.get(x.from))out.push(l.id+'#'+k+' from');});return {n,out};});
 console.log('11. зеркальные варианты:',mir.n,'проблемы:',mir.out);
 console.log('page errors:',errs); await b.close();})();
