'use strict';
// Clima

const weather=(()=>{
  const cv=$('sky'),c=cv.getContext('2d'),kinds=['clear','wind','rain','snow','night'];
  const drops=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),s:.5+Math.random()}));
  const amt={clear:0,wind:0,rain:0,snow:0,night:0};
  let now=0,since=0,last=0,pile=0,snowNow='';
  let lastDraw=0;
  function frame(ms){
    if(ms-lastDraw<33||document.hidden){requestAnimationFrame(frame);return}
    lastDraw=ms;
    const dt=Math.min(.05,(ms-last)/1000);last=ms;
    if(!cine.classList.contains('on')&&!won&&(since+=dt)>18){since=0;now=(now+1)%5;onWeather(kinds[now]);document.body.classList.toggle('windy',kinds[now]==='wind')}
    if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
    const w=cv.width,h=cv.height;c.clearRect(0,0,w,h);
    kinds.forEach((k,i)=>amt[k]+=((i===now?1:0)-amt[k])*dt*.6);
    pile=Math.max(0,Math.min(1,pile+dt*(kinds[now]==='snow'?.07:-.05)));
    const sv=(Math.round(pile*17)/20).toFixed(2);if(sv!==snowNow){snowNow=sv;board.style.setProperty('--snow',sv)}
    c.fillStyle=`rgba(28,40,92,${amt.night*.2+amt.rain*.12})`;c.fillRect(0,0,w,h);
    if(!calm)drops.forEach((p,i)=>{
      const t=ms/1000;
      if(amt.rain>.05){c.strokeStyle=`rgba(205,235,255,${amt.rain*.6})`;const y=(p.y+t*p.s*.9)%1*h,x=p.x*w;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+14);c.stroke()}
      if(amt.snow>.05){c.fillStyle=`rgba(255,255,255,${amt.snow})`;c.beginPath();c.arc(p.x*w+Math.sin(t+i)*14,(p.y+t*p.s*.07)%1*h,1.5+p.s*1.5,0,7);c.fill()}
      if(amt.wind>.05&&i<28){c.fillStyle=`rgba(${i%2?'240,160,78':'255,235,160'},${amt.wind})`;const x=(p.x+t*p.s*.22)%1*w,y=p.y*h+Math.sin(t*3+i)*18;c.beginPath();c.moveTo(x,y-5);c.lineTo(x+7,y);c.lineTo(x-4,y+4);c.fill()}
      if(amt.night>.05&&i<20){c.fillStyle=`rgba(255,240,150,${amt.night*(.5+.5*Math.sin(t*2+i))})`;c.beginPath();c.arc(p.x*w+Math.sin(t*.4+i)*30,p.y*h+Math.cos(t*.5+i)*20,2.5,0,7);c.fill()}
    });
    if(pile>.02){c.fillStyle='#f4f8ff';c.beginPath();c.moveTo(0,h);for(let i=0;i<=10;i++)c.lineTo(i*w/10,h-pile*(18+(i*37%5)*6));c.lineTo(w,h);c.fill()}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return{set(n){now=n%5;since=0;pile=0;onWeather(kinds[now]);document.body.classList.toggle('windy',kinds[now]==='wind')}};
})();
