// Движок (engine.js): правила (perft), решение задач, сила уровней относительно друг друга.
const ROOT=require('path').resolve(__dirname,'../..');const F=require(ROOT+'/engine.js'),{Chess}=require(ROOT+'/chess.js');const E=F();let bad=0;
const ck=(ok,t)=>{if(!ok)bad++;console.log((ok?'✓ ':'✗ ')+t);};
const PF=[['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',[20,400,8902,197281]],['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',[48,2039,97862,4085603]],['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',[14,191,2812,43238,674624]],['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',[6,264,9467,422333]],['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',[44,1486,62379,2103487]]];
const t=Date.now();ck(PF.every(([f,c])=>c.every((x,i)=>E.perft(f,i+1)===x)),'правила: 5 эталонных позиций, до 4 млн узлов, '+(Date.now()-t)+' мс');
const TS=[['мат в 2','r1bq2r1/b4pk1/p1pp1p2/1p2pP2/1P2P1PB/3P4/1PPQ2P1/R3K2R w KQ - 0 1','d2h6'],['выигрыш ферзя вилкой','2r3k1/6p1/6Np/3q4/8/4B3/2PP4/2K5 w - - 0 1','g6e7'],['мат по последней','6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','d1d8'],['пешка в ферзи','8/P7/8/8/8/8/5k2/7K w - - 0 1','a7a8q'],['не пат, а победа','7k/8/5K2/6Q1/8/8/8/8 w - - 0 1','g5g7']];
for(const [n,f,u] of TS){const r=E.best(f,{ms:700});ck(r.best===u,n+': '+r.best+' (глубина '+r.depth+', оценка '+r.cp+')');}
{const g=new Chess('4k3/8/8/8/8/8/8/R3K3 w - - 0 1');let n=0;while(!g.game_over()&&n++<100){const u=E.best(g.fen(),{ms:60}).best;if(!g.move(u,{sloppy:true})){ck(false,'нелегальный ход '+u);break;}}ck(g.in_checkmate(),'ладьёй и королём ставит мат за '+Math.ceil(n/2)+' ходов');}
module.exports={E,ck};
if(bad)process.exitCode=1;console.log(bad?'engine FAIL: '+bad:'engine: все проверки пройдены');
