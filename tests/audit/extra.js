// Дополнительные задачи (window.EXTRA): нет ли другого хода, который подходит под текст вопроса,
// но будет засчитан как ошибка. Плюс зеркальные варианты и отсутствие повторов.
const A=require('./audit.js'),F=require('./appfn.js');const L='abcdefgh';let bad=0,n=0;const seen=new Set();
const DIR={b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};DIR.q=DIR.b.concat(DIR.r);
const pinned=(g,from)=>{const p=g.get(from),o=[];if(!DIR[p.type])return o;for(const [df,dr] of DIR[p.type]){let x=L.indexOf(from[0])+df,y=+from[1]+dr,f=null;while(x>=0&&x<8&&y>0&&y<9){const q=g.get(L[x]+y);if(q){if(!f){if(q.color==='w'||q.type==='k')break;f=q.type+L[x]+y;}else{if(q.color==='b'&&q.type==='k')o.push(f);break;}}x+=df;y+=dr;}}return o;};
const hits=(g,sq)=>{const t=F.flipTurn(g);return new Set(t.moves({verbose:true}).filter(m=>m.from===sq&&m.captured&&m.captured!=='p').map(m=>m.to));};
for(const [k,ts] of Object.entries(window.EXTRA))ts.forEach((t,i)=>{n++;const id=k+'#x'+i,g=new F.Chess(t.fen),e=[];
 if(seen.has(t.fen))e.push('повтор позиции');seen.add(t.fen);
 if(!/^\S+ w - - 0 1$/.test(t.fen))e.push('ход белых, без рокировок');
 for(const m of g.moves({verbose:true})){const u=m.from+m.to;const ok=t.ans.includes(u);g.move(m);
  const safe=!g.moves({verbose:true}).some(r=>r.to===m.to&&F.captureGain(g,r)>0);let fits;
  if(/^Свяжи/.test(t.q))fits=pinned(g,m.to).length>0;
  else if(/связан/.test(t.q))fits=m.piece==='p'&&hits(g,m.to).size>0;
  else if(/^Одна фигура/.test(t.q))fits=ok;
  else fits=hits(g,m.to).size>=2&&m.piece===g.get(m.to).type;
  g.undo();
  if(ok&&!fits)e.push('ответ '+m.san+' не подходит под вопрос');
  if(!ok&&fits&&safe)e.push('подходит и другой ход: '+m.san);}
 if(e.length){bad++;console.log('✗',id,t.q,t.fen,'\n  ',e.join('; '));}});
console.log(bad?'extra FAIL: '+bad:'extra: '+n+' дополнительных задач, вопрос и ответ однозначны');process.exitCode=bad?1:0;
