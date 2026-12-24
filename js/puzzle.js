'use strict';
// Regras do quebra-cabeça: rotas com bifurcação, peças falsas e fluxo por cor

const pairs=[1,1,2,2,2,3,3,3,3,3],hue=['#ff6b6b','#ffd23f','#b56bff'];
let paths=[],doneN=0;
const near=(id,d)=>{const q=id%N+dirs[d][0],r=Math.floor(id/N)+dirs[d][1];return q>=0&&r>=0&&q<N&&r<N?r*N+q:-1};
const around=id=>[0,1,2,3,4,5].map(d=>near(id,d)).filter(n=>n>=0);
const pick=a=>a[Math.random()*a.length|0];
function walkFrom(id,len,used){
  const p=[id],seen=new Set(p);
  while(p.length<len){
    const o=around(id).filter(n=>!used.has(n)&&!seen.has(n));
    if(!o.length)break;
    id=pick(o);p.push(id);seen.add(id);
  }
  return p;
}
function makePaths(k){
  const min=k===1?N+1:N===4?4:4;
  for(;;){
    const used=new Set(),out=[];
    for(let tries=0;tries<300&&out.length<k;tries++){
      const id=Math.random()*N*N|0;if(used.has(id))continue;
      const p=walkFrom(id,min+(Math.random()*3|0),used);
      if(p.length>=min){p.c=out.length;out.push(p);p.forEach(x=>used.add(x))}
    }
    if(out.length<k)continue;
    // bifurcação: uma fonte abastece dois destinos (peça em T)
    if(level>=4)for(const p of out){
      const i=1+(Math.random()*(p.length-2)|0),branch=walkFrom(p[i],3,used);
      if(branch.length<2)continue;
      const route=p.slice(0,i).concat(branch);route.c=p.c;out.push(route);break;
    }
    return out;
  }
}
const ports=(t,rot=t.rot)=>t.base.map(p=>(p-rot%6+12)%6);
const same=(a,b)=>a.every(x=>b.includes(x));
const linked=(id,d)=>{const n=near(id,d);return n>=0&&ports(tiles[n]).includes((d+3)%6)};
function from(start){
  const seen=new Set([start]);
  for(const id of seen)for(const d of ports(tiles[id]))if(linked(id,d))seen.add(near(id,d));
  return seen;
}
