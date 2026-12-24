'use strict';
// Música que cresce a cada destino conectado

let layers=0,beat=0;
function music(n){layers=n}
setInterval(()=>{
  if(!layers||document.hidden||!audio)return;
  const b=beat++%8;
  if(b%4===0)tone(note(b?3:0)/2,1.2);
  if(layers>1&&b%2)tone(note(5+[0,2,4,2][b>>1]),.35);
  if(layers>2&&[0,3,6].includes(b))tone(note(10+b%5),.7,0,'triangle');
},420);