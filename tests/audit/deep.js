const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
const A=require('./audit.js');
const mods=['capture','tactics','think','strategy'];
const its=A.items.filter(it=>it.t.t==='move'&&it.t.goal==='list'&&/^(cap|fork|pin|double|think|str)/.test(it.id));
for(const it of its){const t=it.t;const sc=A.scores(t.fen,4),st=A.stat(t.fen);const a=sc.filter(x=>t.ans.includes(x.u)||t.ans.includes(x.u.slice(0,4)));const amin=Math.min(...a.map(x=>x.v));
 const alt=sc.filter(x=>!a.includes(x)&&x.v>=amin-30&&x.v>st+50);const worse=a.filter(x=>x.v<sc[0].v-80);
 console.log((alt.length||worse.length?'✗ ':'✓ ')+it.id+' '+t.q+' | ответ: '+a.map(x=>x.san+' '+x.v).join(', ')+' | лучший: '+sc[0].san+' '+sc[0].v+(alt.length?' | ДРУГИЕ ВЫИГРЫВАЮЩИЕ: '+alt.slice(0,5).map(x=>x.san+' '+x.v).join(' '):'')+(worse.length?' | ОТВЕТ НЕ ЛУЧШИЙ':''));}
