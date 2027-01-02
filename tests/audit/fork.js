// Тренер в партии: предупреждение о вилке после ответа соперника (forkReply, canKeep из app.js).
// Каждая найденная вилка перепроверяется отдельным, более глубоким перебором из audit.js.
// часы стоят: в app.js поиск ограничен 0,6 с для слабых телефонов, а здесь проверяем логику, не скорость компьютера
const NOW=Date.now();Date.now=()=>NOW;
const F=require('./appfn.js'),A=require('./audit.js');
// Повторяет условие из makeMove() в app.js: mv — ход ребёнка в позиции fen.
function warn(fen,mv){const g=new F.Chess(fen),had=F.matOf(g);const m=g.move(mv,{sloppy:true});if(!m)throw new Error('нелегальный ход '+mv+' в '+fen);
 if(g.game_over()||F.mateMoves(g).length||F.dangers(g).length)return {other:true};
 const fk=F.forkReply(g);if(!fk)return {};
 g.undo();const keep=had+fk.v>=F.FORK_MIN&&F.canKeep(g,F.FORK_MIN-fk.v);g.move(m);
 g.move(fk.r);const loss=had-A.nm(g,3,-Infinity,Infinity,1);g.undo();
 return {san:fk.r.san,fork:fk.fork,text:F.forkText(fk),keep,loss};}
const C2='r1bqkb1r/ppp1pppp/5n2/3p4/1n1P4/2N1P3/PPP2PPP/R1BQKBNR w KQkq - 0 1';
// [что проверяем, позиция, ход ребёнка, ожидаемая вилка или null]
const T=[
 ['ферзь ушёл от c2 — вилка конём',C2,'d1f3','Nxc2+'],
 ['пешка прогнала коня',C2,'a2a3',null],
 ['король прикрыл c2',C2,'e1d2',null],
 ['начало партии','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','e2e4',null],
 ['ребёнок играет чёрными: конь f7','r1b2bnr/p1p5/n2kp1p1/1Q1p2N1/P2q3p/4R2P/1PPN1PP1/2B1KB1R b K - 0 15','d4b6','Nf7+'],
 ['вилка ферзём: король и ладья','4k2r/8/8/8/8/3q4/P7/K6R b - - 0 1','d3c4',null],
];
let bad=0;
for(const [name,fen,mv,want] of T){const r=warn(fen,mv);const got=r.keep?r.san:null;
 const ok=got===want&&(!got||r.loss>=120);if(!ok)bad++;
 console.log((ok?'✓ ':'✗ ')+name+': '+(got?r.text+' (потеря '+r.loss+')':'предупреждения нет')+(ok?'':' | ждали '+want+', получили '+JSON.stringify(r)));}
console.log(bad?'fork FAIL: '+bad:'fork: все проверки пройдены');process.exitCode=bad?1:0;
