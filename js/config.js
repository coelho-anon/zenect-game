'use strict';
// Estado global, níveis e persistência

const $=id=>document.getElementById(id),board=$('board'),bg=$('bg');
const sizes=[3,3,4,4,4,5,5,5,5,5],themes=[0,1,2,3,0,1,2,3,1,0];
const dirs=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let level=Math.min(9,Math.max(0,+load('zenectLevel',0)||0)),completed=+load('zenectCompleted',0)||0,sound=load('zenectSound',true);
let N,T,tiles,moves,par,won,litCount,timers=[],audio;
const rnd=(a,b)=>a+Math.random()*(b-a);
