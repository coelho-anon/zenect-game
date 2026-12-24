'use strict';
// Uma regra por cena: pedras fixas, peças gêmeas, torres e corvos. O clima interfere.

let placing=false,towers=[],target=0;
const road=()=>new Set(paths.flat());
const free=()=>tiles.map((t,i)=>i).filter(i=>!tiles[i].decoy&&!tiles[i].fixed&&!tiles[i].crow&&tiles[i].twin==null);
function setupRules(){
  if(T===0&&level>=4)for(let n=0;n<2;n++){const t=tiles[pick(free())];t.fixed=true;t.rot=t.start=0}
  if(T===1){
    const a=pick(free()),b=pick(free().filter(i=>i!==a));
    const k=pick([1,2,3,4,5].filter(k=>!same(ports(tiles[a],k),tiles[a].base)));
    for(const [x,y] of [[a,b],[b,a]]){tiles[x].twin=y;tiles[x].start=tiles[x].rot=k}
  }
  if(T===3)for(const p of paths.slice(0,2)){const i=p.slice(2).find(i=>!tiles[i].crow&&!around(i).includes(p[0]));if(i!=null)tiles[i].perch=true}
}
function decorate(){
  tiles.forEach((t,i)=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.style.pointerEvents='none';
    g.innerHTML=(t.fixed?'<g transform="translate(20 8)">'+P('-12 0-7-12 3-14 0 2','#d5dbd6')+P('3-14 12-3 10 2 0 2','#7f8b90')+'</g>':'')
      +(t.twin!=null?'<path d="M14 12a8 6 0 1 0 8 6M28 12a8 6 0 1 1-8 6" fill="none" stroke="#fff" stroke-width="3"/>':'')
      +'<path class="ice" d="M-40 0L-20-30H20L40 0L20 26H-20Z"/>'+(t.perch?`<g class="perch" transform="translate(0 -4) scale(1.3)">${crow}</g>`:'')
      +`<g class="post" transform="translate(0 4)">${tower}</g>`;
    t.el.querySelector('.lift').appendChild(g);
  });
}
function resetRules(){placing=false;towers=[];tiles.forEach(t=>{t.ice=false;t.crow=!!t.perch;t.el.classList.remove('cov','towered')})}
function onWeather(kind){
  sfx.weather(kind);
  if(!tiles||!tiles[0].el||won)return;
  if(kind==='snow')for(let n=0;n<3;n++){const t=pick(tiles.filter(t=>t.base.length&&!t.fixed));t.ice=true}
  if(kind==='rain')tiles.forEach(t=>t.ice=false);
  if(kind==='wind')tiles.forEach(t=>t.crow=false);
  paint();
}
// Tower defense: o jogador escolhe onde ficam 2 torres
const covered=list=>[...road()].filter(i=>list.some(x=>around(x).includes(i)));
function spots(){const r=road(),all=tiles.map((t,i)=>i),o=all.filter(i=>!r.has(i));return o.length>2?o:all.filter(i=>!paths.some(p=>p[0]===i||p.at(-1)===i))}
function startTowers(){
  placing=true;const s=spots();let best=0;
  s.forEach((a,x)=>s.slice(x+1).forEach(b=>best=Math.max(best,covered([a,b]).length)));
  target=Math.ceil(best*.8);
  s.forEach(i=>tiles[i].el.classList.add('spot'));meter();
  [0,4,7].forEach((k,j)=>tone(note(k),.5,j*.2));
}
function meter(){const n=covered(towers).length;$('stars').innerHTML=Array.from({length:target},(_,i)=>`<i class="dot${i<n?' on':''}"></i>`).join('')}
function place(i){
  if(!spots().includes(i))return refuse(i);
  towers=towers.includes(i)?towers.filter(x=>x!==i):[...towers,i].slice(-2);
  sfx.place();
  const c=covered(towers);
  tiles.forEach((t,j)=>{t.el.classList.toggle('towered',towers.includes(j));t.el.classList.toggle('cov',c.includes(j))});
  meter();
  if(c.length>=target){placing=false;tiles.forEach(t=>t.el.classList.remove('spot'));stars(0);finish()}
}
