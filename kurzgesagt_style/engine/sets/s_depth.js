// Depth for open water, sky or space, where there is no ground to build planes from.
//   deeps(T,{c,a,floor,fishes,near})  far mounds, a distant school and near specks, each at its own speed
//   reef(T,{y,a})                     swaying plants and rocks in the two lower corners
// Draw deeps() before the subject. Draw reef() where it does not cover a label.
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
