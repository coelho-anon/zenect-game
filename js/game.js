'use strict';
// Fluxo da fase

function clear(){clearTimeout(cineT);cineDone=null;timers.forEach(clearTimeout);timers=[];board.querySelectorAll('.actor').forEach(a=>a.remove());document.body.classList.remove('bars')}
function makeLevel(){
  clear();N=sizes[level];T=themes[level];document.body.dataset.t=T;
  paths=makePaths(pairs[level]);tiles=Array.from({length:N*N},()=>({base:[],rot:0,start:0}));
  for(const p of paths)for(let i=1;i<p.length;i++){
    const a=p[i-1],b=p[i],d=dirs.findIndex((_,k)=>near(a,k)===b);
    if(!tiles[a].base.includes(d)){tiles[a].base.push(d);tiles[b].base.push((d+3)%6)}
  }
  par=0;
  tiles.forEach(t=>{
    if(!t.base.length){t.decoy=true;if(level){const d=Math.random()*6|0;t.base=[d,(d+2+(Math.random()*3|0))%6]}}
    if(!t.base.length)return;
    const o=[1,2,3,4,5].filter(k=>!same(ports(t,k),t.base));
    t.start=t.rot=o.length?pick(o):0;
    if(!t.decoy){let k=0;while(!same(ports(t,t.rot+k),t.base))k++;par+=k}
  });
  setupRules();scenery();build();decorate();restart();weather.set(level);intro();
}
function restart(){
  clear();won=false;moves=0;tiles.forEach(t=>t.rot=t.start);resetRules();
  const lit=paint();litCount=lit.size;doneN=reached().length;music(doneN);
  board.querySelectorAll('.army').forEach(a=>a.style.display='');
  $('next').disabled=true;$('next').classList.remove('go');stars(0);pips();
}
function stars(n){$('stars').innerHTML='<svg viewBox="0 0 24 24"><path d="M12 1l3 8h8l-6 5 2 9-7-5-7 5 2-9-6-5h8z"/></svg>'.repeat(3);[...$('stars').children].slice(0,n).forEach((s,i)=>later(()=>{s.classList.add('on');tone(note(i*2+5),.5)},i*600))}
function pips(){
  $('pips').innerHTML='';
  for(let i=0;i<10;i++){
    const b=document.createElement('button');b.disabled=i>completed;
    b.className=i===level?'now':i<completed?'done':'';b.setAttribute('aria-label','Fase '+(i+1));
    b.onclick=()=>go(i);$('pips').appendChild(b);
  }
}
function go(i){level=i;save('zenectLevel',i);makeLevel()}
function refuse(i){bounce(tiles[i].el.querySelector('.lift'));tone(150,.08)}
function rotate(i){
  const t=tiles[i];
  if(placing)return place(i);
  if(won||!t.base.length||t.fixed||t.crow)return refuse(i);
  if(t.ice){t.ice=false;tone(1200,.12,0,'triangle');burst(t.x,t.y-8,8);paint();return}
  t.rot++;if(t.twin!=null)tiles[t.twin].rot++;
  moves++;tone(rnd(170,230),.06,0,'triangle');buzz(8);
  check();
}
const reached=()=>paths.filter(p=>from(p[0]).has(p.at(-1)));
function check(){
  const lit=paint(),gain=lit.size-litCount;litCount=lit.size;
  for(let k=0;k<Math.min(gain,4);k++)tone(note(lit.size+k),.4,k*.12);
  const n=reached().length;
  if(n>doneN){const g=tiles[reached().at(-1).at(-1)];[0,2,4].forEach((k,j)=>tone(note(k+5),.9,j*.18));burst(g.x,g.y-20,8)}
  doneN=n;music(n);
  if(n===paths.length){if(T===2)startTowers();else finish()}
}
