'use strict';
// Áudio sintetizado: efeitos (SFX) com ruído filtrado e tons suaves, sem arquivos externos
let audio=null,master,sfxBus,musicBus,noiseB;
function ac(){
  if(!audio){
    audio=new(window.AudioContext||window.webkitAudioContext)();
    const comp=audio.createDynamicsCompressor();comp.connect(audio.destination);
    master=audio.createGain();master.gain.value=.9;master.connect(comp);
    sfxBus=audio.createGain();sfxBus.gain.value=.8;sfxBus.connect(master);
    musicBus=audio.createGain();musicBus.gain.value=.85;musicBus.connect(master);
    noiseB=audio.createBuffer(1,audio.sampleRate*.5,audio.sampleRate);
    const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    addEventListener('pointerdown',()=>audio.resume());
  }
  if(audio.state==='suspended')audio.resume();
  return audio;
}
function note(n){return 261.6*2**(([0,2,4,7,9][n%5]+12*(Math.floor(n/5)%3))/12)}
function tone(freq,dur,delay=0,type='sine',vol=.07,out){
  if(!sound)return;
  try{
    ac();const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
    o.type=type;o.frequency.value=freq;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(out||sfxBus);o.start(t);o.stop(t+dur+.03);
  }catch(e){}
}
function puff(f,q,dur,vol,delay=0,type='bandpass'){
  if(!sound)return;
  try{
    ac();const t=audio.currentTime+delay,s=audio.createBufferSource(),flt=audio.createBiquadFilter(),g=audio.createGain();
    s.buffer=noiseB;flt.type=type;flt.frequency.value=f;flt.Q.value=q;
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(flt).connect(g).connect(sfxBus);s.start(t,Math.random()*.4);s.stop(t+dur+.03);
  }catch(e){}
}
function buzz(p){try{navigator.vibrate?.(p)}catch(e){}}
// Efeitos: curtos e macios, para combinar com o clima zen
const sfx={
  turn(){puff(1500,.9,.06,.3);tone(150+rnd(0,30),.08,0,'triangle',.2)},
  link(n,delay=0){tone(note(n),.45,delay,'sine',.13);tone(note(n)*2,.25,delay+.03,'sine',.035);puff(3200,1.2,.12,.1,delay)},
  refuse(){tone(190,.12,0,'sawtooth',.04)},
  ice(){puff(4000,2,.25,.25,0,'highpass');tone(1400,.12,0,'triangle',.07)},
  place(){tone(note(3),.25,0,'triangle',.14);puff(2000,1,.08,.08)},
  weather(k){if(k==='clear'||k==='night')return;puff(k==='wind'?900:k==='rain'?500:300,.6,k==='wind'?1.6:.9,.2,0,'lowpass')},
  win(){[0,4,7,12].forEach((k,i)=>tone(note(k+5),1.2,i*.09,'triangle',.1))}
};
