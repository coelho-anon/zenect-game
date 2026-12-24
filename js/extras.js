'use strict';
// Música que cresce a cada destino conectado e mapa do reino

let layers=0,beat=0;
function music(n){layers=n}
setInterval(()=>{
  if(!layers||document.hidden||!audio)return;
  const b=beat++%8;
  if(b%4===0)tone(note(b?3:0)/2,1.2);
  if(layers>1&&b%2)tone(note(5+[0,2,4,2][b>>1]),.35);
  if(layers>2&&[0,3,6].includes(b))tone(note(10+b%5),.7,0,'triangle');
},420);
function showMap(){
  const xy=i=>[i%2?45:-45,150-i*33];
  let h=`<path d="M${[...Array(10).keys()].map(xy).join('L')}" fill="none" stroke="#f3dfae" stroke-width="7" stroke-dasharray="2 6"/>`;
  for(let i=9;i>=0;i--){
    const [x,y]=xy(i),done=i<completed;
    h+=`<g data-l="${i}" transform="translate(${x} ${y})" opacity="${i<=completed?1:.3}">${P('-30 0-15-12 15-12 30 0 15 12-15 12',done?'#8cc06a':'#9a9a9a')}${P('-30 0-15 12 15 12 30 0 30 7 15 19-15 19-30 7','#0005')}<g transform="scale(.8)">${done?goals[themes[i]]+`<g transform="translate(24 4)"><g class="hop">${happy(hue[i%3],'#553a66')}</g></g>`:P('-4 0 0-9 4 0','#fff')}</g></g>`;
  }
  $('map').innerHTML=`<svg viewBox="-90 -175 180 350">${h}</svg>`;$('map').classList.add('on');
}
$('mapBtn').onclick=showMap;
$('map').onclick=e=>{const g=e.target.closest('[data-l]');if(g&&+g.dataset.l>completed)return;$('map').classList.remove('on');if(g)go(+g.dataset.l)};
