const ROOT=require('path').resolve(__dirname,'../..'); const OUT=require('os').tmpdir();
// Достаём функции тренера прямо из app.js, чтобы проверять ровно тот код, что на сайте.
const fs=require('fs');const {Chess}=require(ROOT+'/chess.js');
const src=fs.readFileSync(ROOT+'/app.js','utf8');
function grab(name){const re=new RegExp('(^|\\n)(const '+name+' = [^\\n]*|function '+name+'\\([^]*?\\n\\})');const m=src.match(re);if(!m)throw new Error('нет '+name);return m[2];}
const names=['VAL','ORDV','capVal','see','captureGain','dangers','matOf','capFirst','mQS','mSearch','moveValues','punishReply','mateMoves','forcedMate1','nullMove','geomTargets','PN','ruSan','FORK_MIN','flipTurn','attackTargets','hitsTwo','forkReply','canKeep','forkText'];
const FILES='abcdefgh';
const code=names.map(grab).join('\n')+'\nmodule.exports={'+names.join(',')+'};';
const M={exports:{}};new Function('module','Chess','FILES',code)(M,Chess,FILES);module.exports=Object.assign({Chess},M.exports);
