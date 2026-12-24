'use strict';
// Som e vibração

function note(n){return 261.6*2**(([0,2,4,7,9][n%5]+12*(Math.floor(n/5)%3))/12)}
function tone(f,dur,delay=0,type='sine'){
  if(!sound)return;
  try{
    audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();
    const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
    o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);
    g.gain.exponentialRampToValueAtTime(type==='square'?.02:.07,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(audio.destination);o.start(t);o.stop(t+dur+.02);
  }catch(e){}
}
function buzz(p){try{navigator.vibrate?.(p)}catch(e){}}
