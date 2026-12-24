'use strict';
// Animação de vitória no tabuleiro

const at=id=>tr(tiles[id].x,tiles[id].y-8);
function finish(){
  won=true;const fresh=level+1>completed;completed=Math.max(completed,level+1);
  save('zenectCompleted',completed);save('zenectLevel',(level+1)%10);
  document.body.classList.add('bars');
  const STEP=1100;let end=0;
  const actor=(h,f,ms,d,o)=>{const g=anim(board,h,f,calm?1:ms,calm?0:d,o);g.setAttribute('class','actor');return g};
  board.querySelectorAll('.army').forEach(a=>{if(T===0)a.style.display='none'});
  paths.forEach((p,j)=>{
    const route=p.map(at),ms=p.length*STEP;
    if(T===0)[j?soldier:king,soldier,soldier].forEach((h,i)=>{
      const d=j*600+i*900;end=Math.max(end,d+ms);
      actor(`<g class="hop">${h}</g>`,route,ms,d);
    });
    if(T===1){end=Math.max(end,7000);for(let i=0;i<3;i++)actor(`<g class="wiggle">${fish}</g>`,route,ms*1.3,j*500+i*1500,{iterations:Infinity,direction:'alternate'})}
    if(T===2){
      const stop=p.length-1,d=j*900,walkMs=stop*STEP;end=Math.max(end,d+walkMs+2400);
      const foe=actor(P('-9-10 0-22 0 0','#ff5d6c')+P('0-22 9-10 0 0','#b82e48'),p.slice(0,stop).map(at),walkMs,d);
      const a=tiles[towers[j%towers.length]],b=tiles[p[stop-1]];
      later(()=>{actor(`<circle r="7" fill="#fff3a0"/>`,[tr(a.x,a.y-45),tr((a.x+b.x)/2,b.y-75),tr(b.x,b.y-18)],1200,0).animate([{opacity:1},{opacity:1,offset:.9},{opacity:0}],{duration:1200,fill:'forwards'})},d+walkMs);
      later(()=>{foe.animate([{opacity:1},{opacity:0}],{duration:1200,fill:'forwards'});actor(`<g class="grow">${lotus}</g>`,[tr(b.x,b.y),tr(b.x,b.y)],1,0);tone(note(j*2),1)},d+walkMs+1200);
    }
    if(T===3){
      p.forEach((id,i)=>{const t=tiles[id];later(()=>{actor(`<g class="grow">${P('-4 0-7-14-2-3 0-19 2-3 7-14 4 0','#fff0a0')}</g>`,[tr(t.x+16,t.y),tr(t.x+16,t.y)],1,0);tone(note(i),.8)},j*400+i*600)});
      const d=j*700+1500;end=Math.max(end,d+ms);
      actor(`<g class="hop">${man('#5d87d6','#3d5fa8')}${P('-11-23 0-33 11-23','#e8b84a')}</g>`,route,ms,d);
    }
  });
  [0,2,4,7,4,7,9].forEach((k,i)=>tone(note(k),1.4,.5+i*.9));
  later(()=>{
    music(0);
    outro(()=>{
      document.body.classList.remove('bars');
      stars(moves<=par?3:moves<=par*1.6?2:1);
      $('next').disabled=false;$('next').classList.add('go');pips();later(()=>showMap(fresh),2400);
    });
  },calm?600:end+900);
}
