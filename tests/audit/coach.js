// Насколько хорош тренер: в каждой задаче Lichess первый ход — настоящий промах живого игрока. Остановит ли тренер?
// И наоборот: на правильных ходах из решений он должен молчать. node coach.js [шаг выборки] [часть] [частей]
const ROOT=require('path').resolve(__dirname,'../..');const {Chess}=require(ROOT+'/chess.js'),E=require(ROOT+'/engine.js')();const A=require('./appfn.js');
global.window=global.window||{};require(ROOT+'/puzzles.js');const step=+process.argv[2]||90,sh=+process.argv[3]||0,ns=+process.argv[4]||1;
const F=A.load?A.load():A;const L=window.PUZ_RAW.trim().split('\n').filter((_,i)=>i%step===0).filter((_,i)=>i%ns===sh);
function old(fen,u){const g=new Chess(fen),had=F.matOf(new Chess(fen)),mv=g.move(u,{sloppy:true});if(g.game_over())return false;const gained=(mv.captured?F.VAL[mv.captured]:0)+(mv.promotion?F.VAL[mv.promotion]-100:0);
 if(F.mateMoves(g).length||F.dangers(g).some(d=>d.loss-gained>=200))return true;const fk=F.forkReply(g);if(!fk)return false;g.undo();return !(had+fk.v<F.FORK_MIN||!F.canKeep(g,F.FORK_MIN-fk.v));}
function deep(fen,u){const a=E.all(fen,{ms:450,margin:300}).list,x=a.find(y=>y.u===u),top=a[0].cp;if(!x||top-x.cp<200||top<-500||(x.cp>900&&top<E.MATE-100))return false;const g=new Chess(fen);g.move(u,{sloppy:true});const w=F.whyBad(g,E.best(g.fen(),{ms:200}));return !!w&&w.big>=200;}
let n=0,o=0,nw=0,m=0,fo=0,fn=0;for(const l of L){const [id,f,mvs]=l.split('|'),fen=f+' 0 1',mv=mvs.split(' ');n++;const a=old(fen,mv[0]);if(a)o++;if(a||deep(fen,mv[0]))nw++;
 const g=new Chess(fen);for(const u of mv.slice(0,-1))g.move(u,{sloppy:true});const t=new Chess(g.fen());t.move(mv[mv.length-1],{sloppy:true});if(t.game_over())continue;m++;const b=old(g.fen(),mv[mv.length-1]);if(b)fo++;if(b||deep(g.fen(),mv[mv.length-1]))fn++;}
console.log(JSON.stringify({n,o,nw,m,fo,fn}));if(ns===1){console.log(`тренер: промахов людей замечено ${Math.round(nw/n*100)}% (простые правила без движка: ${Math.round(o/n*100)}%), лишних предупреждений на верных ходах ${fn} из ${m}`);if(nw/n<.7||fn/m>.06){console.log('✗ тренер стал хуже');process.exitCode=1;}}
