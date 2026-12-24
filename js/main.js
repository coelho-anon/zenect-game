'use strict';
// Entrada do jogador e início

const hit=e=>e.target.closest('.tile');
board.addEventListener('pointerdown',e=>{const el=hit(e);if(el&&e.isPrimary&&!e.button)rotate(+el.dataset.i)});
board.addEventListener('contextmenu',e=>e.preventDefault());
board.addEventListener('keydown',e=>{const el=hit(e);if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();rotate(+el.dataset.i)}});
// tocar no cenário: as formas reagem
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,.tile'))return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(bg.getScreenCTM().inverse());
  burst(p.x,p.y,6,bg,.25);tone(note(Math.random()*10|0),.15);
  bg.querySelectorAll('.deco').forEach(el=>{const r=el.getBoundingClientRect();if(Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height/2-e.clientY)<80)bounce(el)});
});
const icon=()=>$('soundBtn').classList.toggle('off',!sound);
$('soundBtn').onclick=()=>{sound=!sound;save('zenectSound',sound);icon();music(layers);tone(note(4),.15)};
$('reset').onclick=restart;
$('next').onclick=()=>{if(won)go((level+1)%10)};
icon();makeLevel();
