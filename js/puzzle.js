'use strict';
// Regras do quebra-cabeça

const pairs=[1,1,2,2,2,3,3,3,3,3],hue=['#ff6b6b','#ffd23f','#b56bff'];
let paths=[],doneN=0;
function near(id,d){const q=id%N+dirs[d][0],r=Math.floor(id/N)+dirs[d][1];return q>=0&&q<N&&r>=0&&r<N?r*N+q:-1}
function makePaths(k){
  const min=k===1?N+1:N===4?4:5;
  for(;;){
    const used=new Set(),out=[];
    for(let tries=0;tries<300&&out.length<k;tries++){
      let id=Math.random()*N*N|0;if(used.has(id))continue;
      const p=[id],seen=new Set(p),len=min+(Math.random()*3|0);
      while(p.length<len){
        const o=[0,1,2,3,4,5].map(d=>near(id,d)).filter(n=>n>=0&&!used.has(n)&&!seen.has(n));
        if(!o.length)break;
        id=o[Math.random()*o.length|0];p.push(id);seen.add(id);
      }
      if(p.length>=min){out.push(p);p.forEach(x=>used.add(x))}
    }
    if(out.length===k)return out;
  }
}
const ports=(t,rot=t.rot)=>t.base.map(p=>(p-rot%6+12)%6);
const same=(a,b)=>a.every(x=>b.includes(x));
const linked=(id,d)=>{const n=near(id,d);return n>=0&&ports(tiles[n]).includes((d+3)%6)};
function flow(){
  const seen=new Set(paths.map(p=>p[0])),q=[...seen];
  for(const id of q)for(const d of ports(tiles[id]))if(linked(id,d)){const n=near(id,d);if(!seen.has(n)){seen.add(n);q.push(n)}}
  return seen;
}
