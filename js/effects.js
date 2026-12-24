'use strict';
// Efeitos visuais

const later=(f,ms)=>timers.push(setTimeout(f,ms));
function bounce(el){if(!calm)el.animate([{scale:'1'},{scale:'1.18 .82'},{scale:'.94 1.08'},{scale:'1'}],{duration:320})}
function burst(x,y,n,target=board,size=1){
  if(calm)return;
  for(let i=0;i<n;i++){
    const c=document.createElementNS('http://www.w3.org/2000/svg','path'),a=rnd(0,7),d=rnd(25,75)*size;
    c.setAttribute('d',`M0 ${-6*size}L${5*size} ${4*size}L${-5*size} ${3*size}Z`);c.setAttribute('fill',i%3?'#fff':'#ffd56a');c.style.pointerEvents='none';
    target.appendChild(c);
    c.animate([{transform:`translate(${x}px,${y}px)`,opacity:1},{transform:`translate(${x+Math.cos(a)*d}px,${y+Math.sin(a)*d}px) rotate(300deg)`,opacity:0}],{duration:600,easing:'ease-out',fill:'forwards'}).onfinish=()=>c.remove();
  }
}
