// ---------- mood toning: every set colour goes through tn(), so noon / ash / night / dawn are one drawing ----------
const MOOD={noon:['#FFFFFF',0,1],ash:['#4B3F5E',.52,.86],dusk:['#3A1E52',.6,.8],night:['#160F3C',.74,.78],dawn:['#5A1538',.55,.85],ruin:['#3E3A5C',.5,.9]};
let _m=[MOOD.noon,MOOD.noon,0];const setMood=(a,b=a,k=0)=>{_m=[MOOD[a],MOOD[b],k]};
const tn=(c,extra=0)=>{const one=m=>mix(c,m[0],cl(m[1]+(m[1]?extra:0)));return _m[2]<=0?one(_m[0]):_m[2]>=1?one(_m[1]):mix(one(_m[0]),one(_m[1]),_m[2])};
const rr=(x,y,w,h,r,f,a='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" ${a}/>`;
const pth=(d,f,a='')=>`<path d="${d}" fill="${f}" ${a}/>`;const strk=(d,c,w,a='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const flecks=(n,x,y,w,h,c,sd=1,s=1)=>{let o='';for(let i=0;i<n;i++)o+=rr(x+rnd(sd+i*3)*w,y+rnd(sd+i*7+1)*h,(9+rnd(sd+i)*32)*s,8*s,4*s,c);return o};
