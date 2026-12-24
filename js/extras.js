'use strict';
// Trilha em camadas: o pad toca sempre; arpejo e baixo entram conforme os destinos conectados
const BASE=[146.8,174.6,220,130.8];
const CH=[
 [[0,4,7,11],[-2,2,5,9],[-5,-1,2,6],[-7,-3,0,4]],
 [[0,4,7,11],[-3,0,4,7],[-2,2,5,9],[-5,0,4,7]],
 [[0,3,7,10],[-4,0,3,7],[-7,0,3,7],[-10,0,4,8]],
 [[0,4,7,11],[-3,0,3,7],[-5,0,4,7],[-2,2,5,7]]];
const ARP=[0,2,1,3,2,1,2,3];
let layers=0,bar=0,timer=null;
function voice(f,type,t,dur,vol,cut){
  const o=audio.createOscillator(),g=audio.createGain(),flt=audio.createBiquadFilter();
  o.type=type;o.frequency.value=f;flt.type='lowpass';flt.frequency.value=cut;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(1.2,dur*.3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(flt).connect(g).connect(musicBus);o.start(t);o.stop(t+dur+.05);
}
function playBar(){
  if(!sound||document.hidden)return;
  ac();
  const t=audio.currentTime+.05,ch=CH[T][bar%4],base=BASE[T],f=s=>base*2**(s/12);
  ch.forEach(s=>voice(f(s+12),'sawtooth',t,4.2,.018,900));
  if(layers>=2)ARP.forEach((k,i)=>voice(f(ch[k]+24),'triangle',t+i*.5,.45,.03,2600));
  if(layers>=3)[0,2].forEach(b=>voice(f(ch[0]),'sine',t+b,1.8,.12,500));
}
function music(n){
  layers=n;
  if(!timer&&sound){playBar();timer=setInterval(()=>{bar++;playBar()},4000)}
}
