'use strict';
// Cutscenes de abertura e final feliz

const cine=$('cine'),stage=cine.firstElementChild;let cineT;
function anim(svg,html,frames,ms,delay=0,opts={}){
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;g.style.pointerEvents='none';svg.appendChild(g);
  g.animate(frames.map(f=>({transform:f})),{duration:ms,delay,fill:'both',easing:'ease-in-out',...opts});return g;
}
const tr=(x,y,s=1,r=0)=>`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;
const still=(x,y,s=1)=>[tr(x,y,s),tr(x,y,s)];
let cineDone;
function endIntro(){clearTimeout(cineT);cine.classList.remove('on');const f=cineDone;cineDone=null;f?.()}
function intro(){
  stage.innerHTML='';cine.classList.add('on');
  const add=(h,f,ms,d,o)=>anim(stage,h,f,ms,d,o),loop={iterations:Infinity,direction:'alternate'};
  if(T===0){
    add(P('-30-20 30-20 45 90-45 90','#3f97a8')+P('-120 5-28 5-42 90-120 90','#6c9a5b')+P('28 5 120 5 120 90 42 90','#6c9a5b'),still(0,0),1);
    add(castle,still(72,8,1.4),1);
    add(P('-55 8-18 8-18 18-55 18','#c99a5f')+P('18 8 55 8 55 18 18 18','#c99a5f'),still(0,0),1);
    [-1,0,1].forEach(i=>add(P('-6 0 6 0 6 10-6 10','#c99a5f'),[tr(i*12,8),tr(i*14,75,1,i*70+40)],1600,2600+(i+1)*350));
    [king,soldier,soldier].forEach((h,i)=>add(h,[tr(-120-i*22,8),tr(-28-i*20,8)],3200,i*150));
  }else if(T===1){
    add(P('-90 20-55-15 40-20 90 15 55 55-45 60','#b39566'),still(0,0),1);
    add(P('-75 20-45-8 35-12 75 15 45 45-38 48','#3f9fc4'),[tr(0,0),tr(-4,14,.25)],4500,500);
    [-35,5,40].forEach((x,i)=>add(fish,[tr(x,18,1,-25),tr(x+6,30,1,35)],450+i*90,2500,loop));
    add(P('-6 0 0-30 6 0','#fff3cf'),still(60,-45,1.5),1);
  }else if(T===2){
    add(P('-120 35 0 20 120 40 120 90-120 90','#3b335e'),still(0,0),1);
    [30,52,74].forEach(x=>add(barn,still(x,32),1));
    for(let i=0;i<4;i++)add(P('-9-10 0-24 0 0','#ff5d6c')+P('0-24 9-10 0 0','#b82e48')+P('-4-13-1-11-4-9','#ffe39a'),[tr(-130-i*22,36),tr(-12-i*22,32)],5000,i*120);
  }else{
    add(P('-120 25 120 25 120 90-120 90','#8a5f30'),still(0,0),1);
    [-60,-30,0,30,60].forEach((x,i)=>add(P('-5 0-9-22-2-8 0-30 2-8 9-22 5 0','#f2d673'),[tr(x,28),tr(x,28,.3)],1800,2600+i*250));
    [-60,-30,0,30,60].forEach((x,i)=>add(crow,[tr(x*3,-110-i*8),tr(x+8,14)],2500,i*220));
  }
  tone(note(2),1.2,.2);tone(note(0),1.6,1);
  cineT=setTimeout(endIntro,6000);
}
cine.addEventListener('click',endIntro);
const happy=(c,d)=>man(c,d)+'<circle cy="-22" r="7" fill="#f2c9a0"/><path d="M-3-24v1M3-24v1" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>'+P('-6-14-13-25-10-26-4-17','#f2c9a0')+P('6-14 13-25 10-26 4-17','#f2c9a0')+'<path d="M-3.5-20.5q3.5 3.5 7 0" fill="none" stroke="#3a2a20" stroke-width="1.2" stroke-linecap="round"/>';
const heart=P('0 0-7-7-6-11-3-12 0-9 3-12 6-11 7-7','#ff6b81');
function outro(done){
  stage.innerHTML='';cineDone=done;cine.classList.add('on');
  const add=(h,f,ms,d,o)=>anim(stage,h,f,ms,d,o),loop={iterations:Infinity,direction:'alternate'};
  if(T===0){
    add(P('-120 5 120 5 120 90-120 90','#6c9a5b')+P('-30-20 30-20 45 90-45 90','#3f97a8')+P('-55 8 55 8 55 18-55 18','#c99a5f'),still(0,0),1);
    add(castle,still(72,8,1.4),1);
    [king,soldier,soldier].forEach((h,i)=>add(`<g class="hop">${h}</g>`,[tr(-90-i*22,10),tr(45-i*22,10)],3800,i*200));
  }else if(T===1){
    add(P('-90 20-55-15 40-20 90 15 55 55-45 60','#b39566'),still(0,0),1);
    add(P('-75 20-45-8 35-12 75 15 45 45-38 48','#3f9fc4'),[tr(-4,14,.25),tr(0,0)],2500);
    [-35,5,40].forEach((x,i)=>add(fish,[tr(x,28),tr(x+8,-8,1,-30)],800,2200+i*300,loop));
  }else if(T===2){
    add(P('-120 35 0 20 120 40 120 90-120 90','#3b335e'),still(0,0),1);
    [30,52,74].forEach(x=>add(barn,still(x,32),1));
    [0,1,2].forEach(i=>add(P('-9-10 0-24 0 0','#ff5d6c')+P('0-24 9-10 0 0','#b82e48'),[tr(-20-i*22,32),tr(-160-i*22,36)],2600,i*150));
    [0,1,2].forEach(i=>add(tower,[tr(-70+i*24,40,.1),tr(-70+i*24,40,1.2)],900,i*200));
  }else{
    add(P('-120 25 120 25 120 90-120 90','#8a5f30'),still(0,0),1);
    add(barn,still(65,28,1.3),1);
    [-60,-30,0,30].forEach((x,i)=>add(P('-5 0-9-22-2-8 0-30 2-8 9-22 5 0','#f2d673'),[tr(x,30,.2),tr(x,30,1.3)],2200,i*250));
    add(crow,[tr(20,0),tr(-170,-110)],2500);
  }
  add(P('-120 48 120 44 120 100-120 100',['#6c9a5b','#8ab27a','#54467a','#8a5f30'][T]),still(0,0),1);
  // o povo comemora: sempre termina em felicidade
  [['#d9485f','#a92f46'],['#5d87d6','#3d5fa8'],['#4fae74','#35825a'],['#e8a23a','#bd7a1e'],['#9b6bd1','#7447a8']].forEach(([c,d],i)=>{
    const x=-68+i*34,y=66+(i%2)*9;
    add(`<g class="hop" style="animation-delay:${i*.15}s">${happy(c,d)}</g>`,[tr(x,y+60,1.3),tr(x,y,1.3)],700,900+i*180);
    add(heart,[tr(x,y-35,.3),tr(x+rnd(-12,12),y-95,1.2)],2200,2000+i*350,{iterations:Infinity});
  });
  [0,2,4,7,4,7,9,12].forEach((k,i)=>tone(note(k+5),.8,.6+i*.35));
  cineT=setTimeout(endIntro,7000);
}
