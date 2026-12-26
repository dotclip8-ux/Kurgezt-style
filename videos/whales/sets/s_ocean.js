// ---------- water, light, floor, sky ----------
const SEA={sun:['#8DEBE0','#2AAFCE','#1670B4','#124A92'],blue:['#2596C4','#1666A8','#123C88','#101F62'],deep:['#14407E','#10245E','#0B1444','#060A2C'],abyss:['#0A1442','#060B2C','#03061A','#01020C'],cold:['#1A3A80','#1B245E','#1A1446','#0D0A2E'],gold:['#BFF0C8','#3DC0C4','#1C78A8','#153E7C'],night:['#232A78','#1A1C5C','#110F42','#080828']};
const water=(k,k2,m=0)=>{const a=SEA[k],b=SEA[k2||k];return bg(a.map((c,i)=>[i/3,m?mix(c,b[i],m):c]))};
const rays=(T,{x=1300,a=.22,c='#CFFFF0',n=6,len=1000,top=-60,sp=360,lean=-240}={})=>{const[u,d]=lin([[0,c,a],[1,c,0]]);let o='';for(let i=0;i<n;i++){const xx=x+(i-n/2)*sp/1.6+Math.sin(T*.35+i*2)*40,w=40+rnd(i*3)*90,l=len*(.7+rnd(i*5)*.5);o+=`<path d="M${f1(xx)} ${top}h${f1(w)}L${f1(xx+lean+w*2.2)} ${f1(top+l)}h${f1(-w*2.6)}Z" fill="${u}" opacity="${f1(.55+.45*Math.sin(T*.7+i*1.7)**2)}"/>`}return d+o};
const glow2=(x,y,r,c,a=1)=>{const[u,d]=rad([[0,c,a],[.45,c,a*.45],[1,c,0]]);return d+`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${u}"/>`};
// drifting specks. vy>0 they fall (the camera rises), vy<0 they rise (the camera sinks)
const snow=(T,{n=90,c='#BFE4FF',a=.5,vy=14,vx=5,seed=4,r=3.2}={})=>{let o='';for(let i=0;i<n;i++){const x=((rnd(seed+i)*2100+T*vx*(.5+rnd(i))+Math.sin(T*.6+i)*14)%2100+2100)%2100-90,y=((rnd(seed+i*3)*1240+T*vy*(.5+rnd(i*5)))%1240+1240)%1240-80;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1+rnd(seed+i*7)*r)}" fill="${c}" opacity="${f1(a*(.35+rnd(i*9)*.65))}"/>`}return o};
// a stream of bubbles from a point, born after t0
const bubs=(x,y,T,{t0=-99,t1=1e9,rate=6,rise=150,life=2.4,r=13,sp=26,c='#CFF6FF',seed=1}={})=>{let o='';const i1=Math.floor((Math.min(T,t1)-t0)*rate),i0=Math.max(0,Math.floor((T-life-t0)*rate));if(t0<-50){for(let i=Math.floor((T-life)*rate);i<=Math.floor(T*rate);i++)o+=one(i,i/rate)}else for(let i=i0;i<=i1;i++)o+=one(i,t0+i/rate);
 function one(i,b){const u=T-b;if(u<0||u>life)return'';const k=u/life,q=r*(.35+rnd(seed+i*3)*.75)*(.6+k*.6),xx=x+(rnd(seed+i*7)-.5)*sp*(1+k*3)+Math.sin(u*5+i)*8*k,yy=y-u*rise*(.7+rnd(seed+i*11)*.5);return`<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${f1(q)}" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="${f1(1.5+q*.1)}" opacity="${f1(.95*(1-k*k))}"/><circle cx="${f1(xx-q*.32)}" cy="${f1(yy-q*.34)}" r="${f1(q*.24)}" fill="#fff" opacity="${f1(.9*(1-k))}"/>`}
 return o};
// water surface seen from below: bright wavy lid at height y
const lid=(y,T,{c='#BDF8EC',a=.75,c2='#5CD6D2'}={})=>{const wave=(off,amp,sp)=>{let d=`M-200 -400H2120V${y+off}`;for(let x=2120;x>=-200;x-=80)d+=`L${x} ${f1(y+off+Math.sin(x*.011+T*sp)*amp+Math.sin(x*.027-T*sp*1.4)*amp*.5)}`;return d+'Z'};let g='';for(let i=0;i<26;i++){const x=((i*173+T*(24+rnd(i)*30))%2200)-130;g+=pill(x,y-14-rnd(i*5)*46+Math.sin(T*2+i)*5,50+rnd(i*3)*110,9,'#FFFFFF')}return`<path d="${wave(26,13,1.3)}" fill="${c2}" opacity="${a*.6}"/><path d="${wave(0,11,1.7)}" fill="${c}" opacity="${a}"/><g opacity=".6">${g}</g>`};
// sea surface seen from above the water: front band with foam, horizon at y
const swell=(y,T,c,amp=14,sp=1.2,len=.008,ph=0)=>{let d=`M-300 1500V${y}`;for(let x=-300;x<=2240;x+=60)d+=`L${x} ${f1(y+Math.sin(x*len+T*sp+ph)*amp+Math.sin(x*len*2.3-T*sp*1.6+ph)*amp*.4)}`;return`<path d="${d}V1500Z" fill="${c}"/>`};
const foam=(y,T,n=22,seed=2,c='#FFFFFF')=>{let o='';for(let i=0;i<n;i++)o+=pill(((rnd(seed+i)*2200+T*(20+rnd(i)*40))%2200)-140,y+rnd(seed+i*3)*(1080-y)+Math.sin(T*2+i)*4,28+rnd(seed+i*5)*90,8,c,0);return`<g opacity=".45">${o}</g>`};
const SKIES={dusk:['#4A3A8C','#B65A9A','#FF8A6A','#FFC96A'],day:['#3FA8E0','#7CD0EC','#B8EEF0','#E8FCF0'],dawn:['#2E2A72','#7A4A96','#F27A72','#FFD27A'],night:['#0C0C36','#1A1A58','#33307A','#5A4A92']};
const sky=(k,yh)=>{const c=SKIES[k];const[u,d]=lin(c.map((v,i)=>[i/3,v]));return d+`<rect x="-300" y="-600" width="2520" height="${yh+620}" fill="${u}"/>`};
const sun=(x,y,r,c='#FFF2B0')=>glow2(x,y,r*3.4,c,.55)+`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const clouds=(T,y,c,n=4,seed=5)=>{let o='';for(let i=0;i<n;i++)o+=cloud(((rnd(seed+i)*2400+T*(6+i*3))%2500)-440,y+rnd(seed+i*3)*140,.5+rnd(seed+i*5)*.6,c);return o};
// sea floor: rounded rocks and plants. y = ground line
const floorSet=(y,T,{c=['#0E1A4E','#1B2C6A','#2A4488','#3D63A8'],seed=11,weeds=1}={})=>{let o=`<path d="M-400 1600V${y}Q100 ${y-70} 520 ${y-10}T1400 ${y-30}T2400 ${y-10}V1600Z" fill="${c[1]}"/>`;for(let i=0;i<9;i++){const x=rnd(seed+i)*2200-200,w=120+rnd(seed+i*3)*260,h=50+rnd(seed+i*5)*120;o+=boulder(x,y+40+rnd(seed+i*7)*90,w,h,c)}
 if(weeds)for(let i=0;i<14;i++){const x=rnd(seed+i*13)*2100-90,h=60+rnd(seed+i*17)*150,sw=Math.sin(T*1.2+i)*22,col=['#1F9E8C','#8E4AA8','#C2487A','#2F7FA8'][i%4];o+=`<path d="M${f1(x)} ${y+60}Q${f1(x-sw)} ${f1(y+60-h*.5)} ${f1(x+sw)} ${f1(y+60-h)}" stroke="${col}" stroke-width="${f1(13+rnd(i)*9)}" fill="none" stroke-linecap="round"/><path d="M${f1(x+22)} ${y+62}Q${f1(x+22+sw)} ${f1(y+62-h*.35)} ${f1(x+40-sw)} ${f1(y+62-h*.6)}" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>`}
 return o+pills(40,-100,y+60,2100,400,c[0],seed)};
// dark cliff silhouettes at the frame edges
const cliff=(side,c,c2,seed=3,w=420,yt=200)=>{let d=`M${-300} 1400V${yt}`;const pts=6;for(let i=0;i<=pts;i++)d+=`L${f1(w*(1-i/pts*.55)+rnd(seed+i)*90-200*(i==0))} ${f1(yt+i*(1180-yt)/pts+rnd(seed+i*3)*50)}`;d+='L-300 1400Z';const art=`<path d="${d}" fill="${c}" stroke="${c}" stroke-width="40" stroke-linejoin="round"/>${pills(16,0,yt+90,w*.55,820,c2,seed)}`;return side<0?art:G('translate(1920 0) scale(-1 1)',art)};

// three planes behind/in front of a subject in open water
const deeps=(T,{c='#061040',a=.34,floor=1,fishes=1,near=1}={})=>{let o='';const W=2600;
 if(floor)for(const[sp,y,h,al,seed]of[[7,985,190,a*.7,3],[18,1050,150,a,8]]){for(let k=0;k<2;k++){const x=((-T*sp)%W+W)%W+(k-1)*W;let d=`M${f1(x)} 1400V${y}`;for(let i=1;i<=13;i++)d+=`Q${f1(x+i*200-100)} ${f1(y-rnd(seed+i%13)*h*(i%3?1:1.6))} ${f1(x+i*200)} ${f1(y+rnd(seed+i%13+20)*30)}`;o+=`<path d="${d}V1400Z" fill="${c}" opacity="${f1(al*100)/100}"/>`}}
 if(fishes)for(let i=0;i<11;i++){const x=((1500+rnd(i*3)*420+T*(16+rnd(i)*10))%2200)-140,y=640+rnd(i*7)*190+Math.sin(T*1.6+i)*9;o+=`<path transform="translate(${f1(x)} ${f1(y)}) scale(${f1(1.7+rnd(i*9)*.6)})" d="M-13 0L-27 -10Q-23 0 -27 10ZM-18 0Q0 -13 18 0Q0 13 -18 0Z" fill="#9CD2F4" opacity=".3"/>`}
 if(near)for(let i=0;i<9;i++){const x=((rnd(i*11+2)*2200-T*(70+rnd(i)*60))%2200+2200)%2200-140,y=rnd(i*13+5)*1080+Math.sin(T+i)*20;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(7+rnd(i*5)*9)}" fill="#BFE4FF" opacity=".13"/>`}
 return o};

const reef=(T,{y=1110,a=1}={})=>{const frond=(x,h,c,i,w)=>{const sw=Math.sin(T*1.3+i)*34;let o=`<path d="M${x} ${y}Q${f1(x-40+sw*.4)} ${f1(y-h*.5)} ${f1(x+sw)} ${f1(y-h)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  for(let k=1;k<5;k++){const q=k/5.4,d=k%2?1:-1,px=x+2*q*(1-q)*(-40+sw*.4)+q*q*sw,py=y-2*q*(1-q)*h*.5-q*q*h;o+=`<path d="M${f1(px)} ${f1(py)}q${d*46} ${-10} ${d*62} ${-62}q${-d*50} ${4} ${-d*62} ${62}Z" fill="${c}"/>`}return o};
 let o='';[[40,330,'#1C9A82',26],[130,230,'#2FBF96',22],[225,150,'#7A4AB8',20],[1700,160,'#7A4AB8',20],[1795,260,'#2FBF96',22],[1885,370,'#1C9A82',26]].forEach(([x,h,c,w],i)=>o+=frond(x,h,c,i,w));
 o+=`<path d="M-200 ${y}Q-120 ${y-190} 90 ${y-140}Q200 ${y-200} 300 ${y-80}Q390 ${y-70} 430 ${y}V1300H-200Z" fill="#14205E"/><path d="M1490 ${y}Q1540 ${y-90} 1660 ${y-90}Q1760 ${y-210} 1880 ${y-140}Q2060 ${y-190} 2120 ${y}V1300H1490Z" fill="#14205E"/>`;
 return`<g opacity="${a}">${o}</g>`};
