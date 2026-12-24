'use strict';
// Desenho do tabuleiro

const isGoal=i=>paths.some(p=>p[p.length-1]===i);
function paint(){
  const by=paths.map(p=>from(p[0])),lit=new Set(by.flatMap(s=>[...s]));
  tiles.forEach((t,i)=>{
    const c=t.el.classList;
    if(t.crow&&around(i).some(n=>lit.has(n)))t.crow=false;
    c.toggle('lit',lit.has(i));c.toggle('has',lit.has(i)&&i%2===1&&!isGoal(i)&&!t.decoy);
    c.toggle('ok',paths.some((p,j)=>p.at(-1)===i&&by[j].has(i)));c.toggle('iced',!!t.ice);c.toggle('crowed',!!t.crow);c.remove('hint');
    t.spin.style.transform=`rotate(${t.rot*60}deg)`;
    const pp=ports(t);t.spin.querySelectorAll('.peg').forEach((e,j)=>e.classList.toggle('ok',linked(i,pp[j])));
  });
  if(!level&&!moves)tiles.find(t=>t.base.length&&!same(ports(t),t.base))?.el.classList.add('hint');
  return lit;
}
const rad=p=>(90-p*60)*Math.PI/180;
function build(){
  tiles.forEach((t,i)=>{const q=i%N,r=Math.floor(i/N);t.x=-75*r;t.y=62.4*(q+r/2)});
  board.setAttribute('viewBox',`${-75*(N-1)-52} -60 ${75*(N-1)+104} ${93.6*(N-1)+128}`);
  const order=tiles.map((t,i)=>i).sort((a,b)=>tiles[a].y-tiles[b].y);
  const shadow=tiles.map(t=>P(`${t.x-35} ${t.y+22} ${t.x-11} ${t.y+52} ${t.x+35} ${t.y+52} ${t.x+59} ${t.y+22} ${t.x+35} ${t.y-8} ${t.x-11} ${t.y-8}`,'#000')).join('');
  board.innerHTML=`<g opacity=".16">${shadow}</g>`+order.map(i=>{
    const t=tiles[i],on=t.base.length;
    const s=paths.find(p=>p[0]===i)?.c??-1,g=paths.find(p=>p.at(-1)===i)?.c??-1,pair=Math.max(s,g);
    const d=t.base.map(p=>`M0 0L${(41*Math.cos(rad(p))).toFixed(1)} ${(41*Math.sin(rad(p))).toFixed(1)}`).join('');
    const pegs=t.base.map(p=>`<circle class="peg" cx="${34*Math.cos(rad(p))}" cy="${34*Math.sin(rad(p))}" r="4.5"/>`).join('');
    const road=on?`<path class="l0" d="${d}"/><circle class="c0" r="11.5"/><path class="l1" d="${d}"/><circle class="c1" r="7.5"/><path class="l2" d="${d}"/>${pegs}`:'';
    return `<g transform="translate(${t.x} ${t.y})"><g class="drop" style="animation-delay:${t.y*1.2|0}ms"><g class="tile${on?'':' empty'}" data-i="${i}" ${on?'tabindex="0" role="button" aria-label="Girar peça"':''}><g class="lift">
<path d="M-47 0L-23 29V51L-47 22Z" style="fill:var(--s1)"/><path d="M-23 29H23V51H-23Z" style="fill:var(--s2)"/><path d="M23 29L47 0V22L23 51Z" style="fill:var(--s2)"/>
<g transform="scale(1 .72)"><path class="face" d="M47 0L23 41H-23L-47 0L-23-41H23Z"/><path d="M-47 0L-23-41H23Z" fill="#fff2"/><path class="cap" d="M-47 0L-23-41H23L47 0L20-10L2 3L-24-8Z" fill="#fff"/>
${pair>=0?`<circle r="30" fill="none" stroke="${hue[pair]}" stroke-width="6"/>`:''}<g class="road"><g class="spin">${road}</g></g><circle class="tap" fill="none" stroke="#fff" stroke-width="4"/></g>
${g>=0?`<g transform="translate(0 -22) scale(.65)"><g class="goal">${goals[T]}</g></g>`:`<g transform="translate(-22 0) scale(.8)"><g class="prop">${props[T]}</g></g>`}
${s>=0?`<g transform="translate(0 -22) scale(.65)"><g class="army">${T===0?(s?soldier:king):P('-9 0-9-12 0-18 9-12 9 0',hue[s])}</g></g>`:''}
</g></g></g></g>`;
  }).join('');
  board.querySelectorAll('.tile').forEach(el=>{const t=tiles[el.dataset.i];t.el=el;t.spin=el.querySelector('.spin')});
}
