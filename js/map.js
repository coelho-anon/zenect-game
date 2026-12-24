'use strict';
// Mapa-múndi: cada lugar mostra o problema ou a solução; o caminho se abre a cada vitória

const spot=i=>[180+[0,85,45,-60,-90,-15,80,75,-35,0][i],1450-i*148];
const seg=i=>{const [a,b]=spot(i),[c,d]=spot(i+1);return `M${a} ${b}C${a} ${b-80} ${c} ${d+80} ${c} ${d}`};
const place2=(x,y,h,s=1,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${h}</g></g>`;
function diorama(t,done){
  const ground=['#8cc06a','#d9bd82','#8d7bb0','#d2a447'][t];
  let h=P('-62 0-40-28 18-34 60-12 54 18 8 34-44 24',ground)+P('-62 0-44 24 8 34 54 18 60-12 60 4 54 34 8 50-44 40-62 16','#0004')+P('-62 0-40-28 18-34 0 0','#fff3');
  const crack='<path d="M-22 4L-6 10 4 2 20 8M-6 10L-10 18" fill="none" stroke="#7a5a35" stroke-width="2"/>';
  if(t===0)h+=P('-14-32 12-34 22 32-6 36','#3f97a8')+(done
    ?P('-32-4 32-4 32 8-32 8','#c99a5f')+place2(40,-6,castle,.9)+place2(-4,2,king,.7,'hop')
    :P('-32-4-10-4-14 8-32 8','#c99a5f')+P('16-4 32-4 32 8 12 8','#c99a5f')+P('-6 14 6 18 3 24-8 20','#c99a5f')+place2(40,-6,castle,.9)+place2(-34,0,king,.7));
  if(t===1)h+=P('-36 2-18-16 22-18 38 2 16 22-20 20',done?'#3f9fc4':'#a98a5c')+(done
    ?place2(-12,4,fish,1,'wiggle')+place2(14,14,fish,.8,'wiggle')+place2(16,-4,lotus,.9)
    :crack+place2(2,14,`<g transform="rotate(25)">${fish}</g>`,.8,'hop'));
  if(t===2){h+=place2(4,-4,barn,1.1);
    h+=done?place2(-36,6,tower,.9)+place2(40,10,tower,.9)
      :[[-38,8],[36,16],[-10,26]].map(([x,y])=>place2(x,y,P('-9-10 0-22 0 0','#ff5d6c')+P('0-22 9-10 0 0','#b82e48'),1,'hop')).join('');}
  if(t===3){for(let k=0;k<7;k++)h+=place2(-36+k*12,8+(k%2)*10,P('-5 0-9-22-2-8 0-30 2-8 9-22 5 0',done?'#f7dc7c':'#8f7038'),done?.9:.45,'sway');
    h+=done?place2(30,-6,scare,1.1):place2(-18,-22,crow,1.2,'hop')+place2(20,-10,crow,1,'hop')+place2(2,12,crow,1.1,'hop');}
  return h+(done?place2(-44,14,happy('#d9485f','#a92f46'),.9,'hop')+place2(46,22,happy('#5d87d6','#3d5fa8'),.8,'hop'):'');
}
function world(){
  let n=7;const r=()=>(n=n*16807%2147483647)/2147483647;
  let h='';
  [['#5f925f',1560],['#7fae6c',1150],['#8a7aa6',700],['#cfd8e6',330]].forEach(([c,y])=>h+=`<path d="M0 ${y}L60 ${y-40} 130 ${y-10} 220 ${y-55} 300 ${y-15} 360 ${y-45}V0H0Z" fill="${c}"/>`);
  h=`<rect width="360" height="1620" fill="#4f8357"/>`+h;
  // rio e montanhas
  h+='<path d="M-10 1330C90 1260 250 1400 370 1290" fill="none" stroke="#3f97a8" stroke-width="34"/><path d="M-10 1330C90 1260 250 1400 370 1290" fill="none" stroke="#bfefff" stroke-width="3" stroke-dasharray="10 28" class="flow"/>';
  for(const [x,y,s] of [[50,170,1.6],[300,120,2],[180,70,1.3],[330,330,1.1]])h+=place2(x,y,P('-40 30 0-35 0 30','#9aa6c4')+P('0-35 40 30 0 30','#66708f')+P('-12-16 0-35 12-16 3-20-3-12','#fff'),s);
  const items=[];
  for(let i=0;i<110;i++){const x=r()*360,y=240+r()*1340;if([...Array(10).keys()].some(k=>Math.hypot(x-spot(k)[0],y-spot(k)[1])<85))continue;items.push([x,y,r()])}
  items.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>{
    const c=y>1150?['#7cc49a','#3f8a6c']:y>700?['#a5cf6f','#5c9448']:['#a48ac0','#554078'];
    h+=place2(x,y,k<.75?P('-9 0 0-28 0 2',c[0])+P('0-28 9 0 0 2',c[1]):P('-9 0-4-8 1-11 0 1','#d5dbd6')+P('1-11 9-3 8 0 0 1','#8d9a9b'),.7+k*.5,'sway');
  });
  for(const [x,y] of [[40,430],[250,620],[60,980],[270,1180]])h+=place2(x,y,P('-30 0-16-13-2-8 8-20 24-6 34 0','#ffffffb0'),1,'cloud');
  return h;
}
function showMap(fresh){
  const now=Math.min(completed,9),open=i=>i<completed;
  let h=world();
  for(let i=0;i<9;i++)h+=`<path d="${seg(i)}" fill="none" stroke="#0004" stroke-width="16" stroke-linecap="round"/>`+(open(i)?`<path id="seg${i}" d="${seg(i)}" pathLength="100" fill="none" stroke="#f6e2ae" stroke-width="10" stroke-linecap="round" stroke-dasharray="100"/>`:`<path d="${seg(i)}" fill="none" stroke="#fff7" stroke-width="5" stroke-dasharray="3 11"/>`);
  for(let i=9;i>=0;i--){
    const [x,y]=spot(i);
    h+=`<g data-l="${i}" transform="translate(${x} ${y})" style="${i>completed?'filter:saturate(.25) brightness(.8)':'cursor:pointer'}">${i===now&&completed<10?'<ellipse rx="72" ry="44" fill="none" stroke="#ffd56a" stroke-width="5" class="beacon"/>':''}${diorama(themes[i],i<completed)}</g>`;
  }
  h+=`<g id="hero" style="pointer-events:none">${place2(0,0,king,1.2,'hop')}</g>`;
  const m=$('map');
  m.innerHTML=`<button class="btn close" aria-label="Fechar mapa"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><svg class="world" viewBox="0 0 360 1620">${h}</svg>`;
  m.classList.add('on');music(0);
  const hero=m.querySelector('#hero'),at=([x,y])=>`translate(${x}px,${y+30}px)`;
  const opening=fresh&&completed<10?m.querySelector('#seg'+(completed-1)):null;
  hero.style.transform=at(spot(opening?completed-1:now));
  m.querySelector(`[data-l="${opening?completed-1:now}"]`).scrollIntoView({block:'center'});
  if(!opening||calm)return void(opening&&(hero.style.transform=at(spot(now))));
  opening.animate([{strokeDashoffset:100},{strokeDashoffset:0}],{duration:1800,delay:700,fill:'both',easing:'ease-in-out'});
  const len=opening.getTotalLength();
  hero.animate(Array.from({length:21},(_,i)=>{const p=opening.getPointAtLength(len*i/20);return{transform:at([p.x,p.y])}}),{duration:2600,delay:2300,fill:'forwards',easing:'ease-in-out'});
  [0,2,4,7].forEach((k,i)=>tone(note(k+5),.8,.8+i*.35));
  setTimeout(()=>m.querySelector(`[data-l="${now}"]`)?.scrollIntoView({block:'center',behavior:'smooth'}),2300);
}
$('mapBtn').onclick=()=>showMap();
$('map').addEventListener('click',e=>{
  const g=e.target.closest('[data-l]');
  if(e.target.closest('.close'))$('map').classList.remove('on');
  else if(g&&+g.dataset.l<=completed){$('map').classList.remove('on');go(+g.dataset.l)}
});
