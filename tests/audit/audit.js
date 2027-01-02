const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
const {Chess}=require(ROOT+'/chess.js');
global.window={};require(ROOT+'/content.js');require(ROOT+'/content2.js');
const V={p:100,n:300,b:315,r:500,q:900,k:0};
const uci=m=>m.from+m.to+(m.promotion||'');
function mat(g){let s=0;for(const row of g.board())for(const p of row)if(p)s+=(p.color==='w'?1:-1)*V[p.type];return s;}
function qs(g,a,b,d){const sp=(g.turn()==='w'?1:-1)*mat(g);if(d>8)return sp;if(sp>=b)return sp;if(sp>a)a=sp;
 for(const m of ord(g.moves({verbose:true}).filter(m=>m.captured||m.promotion))){g.move(m);const v=-qs(g,-b,-a,d+1);g.undo();if(v>=b)return v;if(v>a)a=v;}return a;}
const ord=ms=>ms.sort((x,y)=>(y.captured?V[y.captured]*10-V[y.piece]+1:0)-(x.captured?V[x.captured]*10-V[x.piece]+1:0));
function nm(g,d,a,b,ply){const ms=g.moves({verbose:true});if(!ms.length)return g.in_check()?-1e5+ply:0;if(d<=0)return qs(g,a,b,0);
 let best=-Infinity;for(const m of ord(ms)){g.move(m);const v=-nm(g,d-1,-b,-a,ply+1);g.undo();if(v>best)best=v;if(v>a)a=v;if(a>=b)break;}return best;}
function scores(fen,d){const g=new Chess(fen);return g.moves({verbose:true}).map(m=>{g.move(m);const v=-nm(g,d-1,-Infinity,Infinity,1);g.undo();return {san:m.san,u:uci(m),v};}).sort((x,y)=>y.v-x.v);}
function stat(fen){const g=new Chess(fen);return (g.turn()==='w'?1:-1)*mat(g);}
function fenOk(fen){const g=new Chess();const p=[];if(!g.load(fen))return ['не загружается'];
 const b=g.board().flat().filter(Boolean);const kw=b.filter(x=>x.type==='k'&&x.color==='w').length,kb=b.filter(x=>x.type==='k'&&x.color==='b').length;
 if(kw!==1||kb!==1)p.push('королей: белых '+kw+', чёрных '+kb);
 const rows=fen.split(' ')[0].split('/');if(/p/i.test(rows[0])||/p/i.test(rows[7]))p.push('пешка на 1/8 ряду');
 const f=fen.split(' ');f[1]=f[1]==='w'?'b':'w';f[3]='-';const h=new Chess();if(kw===1&&kb===1&&h.load(f.join(' '))&&h.in_check())p.push('сторона, которая НЕ ходит, под шахом');
 if(g.game_over())p.push('игра уже окончена');return p;}
const C=window.COURSE.concat(window.COURSE2);const items=[];
C.forEach(m=>m.lessons.forEach(l=>l.tasks.forEach((t,i)=>items.push({id:l.id+'#'+(i+1),les:l.title,mod:m.title,t}))));
window.PLACEMENT.forEach((t,i)=>items.push({id:'проверка#'+(i+1),les:'Проверка уровня',mod:'-',t}));
window.MATE_POOL.forEach((f,i)=>items.push({id:'задачи-дня-мат#'+(i+1),les:'Задачи дня',mod:'-',t:{t:'move',q:'Мат в 1',fen:f,goal:'mate'}}));
Object.entries(window.EXTRA||{}).forEach(([k,ts])=>ts.forEach((t,i)=>items.push({id:k+'#x'+i,les:'Доп. задачи: '+k,mod:'-',t})));
module.exports={Chess,V,uci,scores,stat,fenOk,items,nm,mat};
if(require.main===module){
 // node audit.js ГЛУБИНА [фильтр по id, например '#x' — только дополнительные задачи]
 const D=+process.argv[2]||4,ONLY=process.argv[3]&&new RegExp(process.argv[3]);const out=[];let n=0;
 for(const it of items){const t=it.t;if(!t.fen||(ONLY&&!ONLY.test(it.id)))continue;n++;
  const fp=fenOk(t.fen);const L=[];if(t.t!=='move'&&fp.length&&!(fp.length===1&&/королей/.test(fp[0])))L.push('FEN: '+fp.join('; '));
  if(t.t==='move'){if(fp.length)L.push('FEN: '+fp.join('; '));
   const g=new Chess(t.fen);
   if(t.goal==='list'){const sc=scores(t.fen,D),st=stat(t.fen),best=sc[0].v;
    for(const a of t.ans){const s=sc.find(x=>x.u===a||x.u.slice(0,4)===a);if(!s){L.push('ответ '+a+' НЕЛЕГАЛЕН');continue;}
     if(s.v<best-80)L.push('ответ '+s.san+' хуже лучшего: '+s.v+' против '+sc[0].san+' '+best);
     if(s.v<=st+50&&s.v>-5e4&&s.v<5e4)L.push('ответ '+s.san+' НЕ выигрывает материал (до '+st+', после '+s.v+')');}
    const ansV=Math.min(...t.ans.map(a=>{const s=sc.find(x=>x.u===a||x.u.slice(0,4)===a);return s?s.v:1e9;}));
    const alt=sc.filter(x=>!t.ans.includes(x.u)&&!t.ans.includes(x.u.slice(0,4))&&x.v>=ansV-30&&x.v>st+50);
    if(alt.length)L.push('другие ходы тоже выигрывают, но засчитываются как ошибка: '+alt.slice(0,6).map(x=>x.san+'('+x.v+')').join(' '));
    it.info='до '+st+'; лучшие: '+sc.slice(0,4).map(x=>x.san+' '+x.v).join(', ');}
   if(t.goal==='mate'){const mm=g.moves({verbose:true}).filter(m=>{g.move(m);const r=g.in_checkmate();g.undo();return r});if(!mm.length)L.push('НЕТ мата в 1');it.info='матов: '+mm.map(m=>m.san).join(' ');}
   if(t.goal==='check'){const c=g.moves({verbose:true}).filter(m=>{g.move(m);const r=g.in_check();g.undo();return r});if(!c.length)L.push('нет шахов');it.info='шахи: '+c.map(m=>m.san).join(' ');}
  }
  out.push({it,L});if(L.length)console.log('\n✗ '+it.id+' «'+it.les+'» — '+it.t.q+'\n   '+it.t.fen+'\n   '+(it.info||'')+'\n   '+L.join('\n   '));else process.stderr.write('.');}
 for(const {it,L} of [])console.log('\n✗ '+it.id+' «'+it.les+'» — '+it.t.q+'\n   '+it.t.fen+'\n   '+(it.info||'')+'\n   '+L.join('\n   '));
 console.log('\nпозиций проверено:',n,' с замечаниями:',out.filter(x=>x.L.length).length);}
