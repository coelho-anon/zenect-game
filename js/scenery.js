'use strict';
// Cenário de fundo

function scenery(){
  const sh='<ellipse cx="2" cy="0" rx="9" ry="2.5" fill="#0003"/>';
  const tree=(a,b)=>sh+P('-1 0-1-6 1-6 1 0','#5a3f2e')+P('-8-5 0-18 0-3',a)+P('0-18 8-5 0-3',b)+P('-6-12 0-25 0-10',a)+P('0-25 6-12 0-10',b);
  const rock=sh+P('-8 0-4-7 1-10 0 1','#d5dbd6')+P('1-10 8-3 7 0 0 1','#8d9a9b');
  const tuft=P('-5 0-7-13-2-3 0-17 2-3 7-13 5 0','#f7dc7c');
  const spire=sh+P('-7 0 0-26 0 2','#a48ac0')+P('0-26 7 0 0 2','#554078');
  const sets=[[tree('#7cc49a','#3f8a6c'),rock],[tree('#a5cf6f','#5c9448'),tree('#f4b3c2','#cf738f'),rock],[spire,rock,tree('#7a6aa8','#43376b')],[tuft,tuft,tree('#f0a04e','#bd6a2c')]][T];
  // sol/lua facetado, nuvens e três camadas de relevo (luz vinda da esquerda)
  let h=`<g transform="translate(90 22) scale(.45)">${P('-11 0-6-10 5-10 11 0 5 10-6 10',T===2?'#f6eedc':'#fff3cf')}${P('-6-10 5-10 11 0 0 0','#fff8')}</g>`;
  if(T===2)for(let i=0;i<28;i++)h+=`<circle cx="${rnd(0,100)}" cy="${rnd(0,100)}" r="${rnd(.15,.45)}" fill="#fff9"/>`;
  else for(const [x,y] of [[8,34],[52,62],[22,96]])h+=`<g class="cloud" style="animation-delay:-${rnd(0,30)}s" opacity=".7"><g transform="translate(${x} ${y})">${P('-12 0-6-5-1-3 4-8 10-2 14 0','#fff')}${P('-12 0 14 0 6 3-5 3','#ffffffa0')}</g></g>`;
  [[132,16,'var(--h1)',7],[156,11,'var(--h2)',9],[180,8,'var(--h3)',14]].forEach(([y,amp,c,count])=>{
    const pts=[];for(let x=-8;x<=112;x+=15)pts.push([x+rnd(-4,4),y+(pts.length%2?-rnd(amp*.4,amp):rnd(0,amp*.4))]);
    h+=`<path d="M-10 210L${pts.join('L')}L115 210Z" style="fill:${c}"/>`;
    pts.forEach(([x,py],i)=>{const n=pts[i+1];if(n&&n[1]>py)h+=P(`${x} ${py} ${n} ${x+3} ${py+28}`,'#0000001c')});
    for(let i=0;i<count;i++){
      const x=rnd(2,98),k=Math.max(1,pts.findIndex(p=>p[0]>x)),a=pts[k-1],b=pts[k],gy=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])+rnd(1,6);
      h+=`<g transform="translate(${x} ${gy}) scale(${(y-100)/120*rnd(.8,1.2)})"><g class="sway deco" style="animation-delay:-${rnd(0,4)}s">${sets[Math.random()*sets.length|0]}</g></g>`;
    }
  });
  bg.innerHTML=h;
}
