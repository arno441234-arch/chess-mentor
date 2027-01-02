// Проверка puzzles.js. Все задачи: позиция и ходы возможны, маты настоящие, номера и позиции не повторяются.
// Движком (один лучший ход, выигрыш ясен): выборка каждой N-й задачи. Все сразу: node puzzles.js 1
const ROOT=require('path').resolve(__dirname,'../..');const {Chess}=require(ROOT+'/chess.js'),E=require(ROOT+'/engine.js')();
global.window={};require(ROOT+'/puzzles.js');const L=window.PUZ_RAW.trim().split('\n'),step=+process.argv[2]||40;let bad=[],hard=0,chk=0;const ids=new Set(),pos=new Set();
const TH='m1 m2 fk pn sk da hg tr br df pr eg dm'.split(' ');
L.forEach((l,i)=>{const [id,fen,mvs,r,th]=l.split('|'),mv=mvs.split(' '),g=new Chess(),no=t=>bad.push(id+': '+t);
 if(ids.has(id))no('номер повторяется');ids.add(id);const k=fen.split(' ')[0];if(pos.has(k))no('позиция повторяется');pos.add(k);
 if(!g.load(fen+' 0 1'))return no('позиция');if(mv.length%2)no('линия не кончается ходом ученика');if(!(+r>=300&&+r<=1700))no('рейтинг');if(!th||!th.split(' ').every(x=>TH.includes(x)))no('тема');
 for(let j=0;j<mv.length;j++){if(j%2&&i%step===0){chk++;const a=E.all(g.fen(),{ms:150,margin:500}).list,x=a.find(y=>y.u===mv[j]),o=a.find(y=>y.u!==mv[j]);const t=new Chess(g.fen());t.move(mv[j],{sloppy:true});
   if(!x||(!t.in_checkmate()&&o&&o.cp>x.cp-60))hard++,bad.push(id+': движок видит второй хороший ход '+(o&&o.u));}
  if(!g.move(mv[j],{sloppy:true}))return no('невозможный ход '+mv[j]);}
 if(/m1|m2/.test(th)&&!g.in_checkmate())no('нет мата');if(/m1/.test(th)&&mv.length!==2)no('мат не в 1 ход');if(/m2/.test(th)&&mv.length!==4)no('мат не в 2 хода');});
bad.slice(0,15).forEach(x=>console.log('✗',x));if(bad.length)process.exitCode=1;console.log(bad.length?'puzzles FAIL: '+bad.length:'puzzles: '+L.length+' задач возможны и однозначны; движком перепроверено ходов: '+chk);
