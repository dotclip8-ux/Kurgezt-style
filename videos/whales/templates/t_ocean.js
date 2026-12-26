// ---------- film UI: the seven rules badges, labels, counters, joins ----------
const BADGE=[['Air','#27B7D9'],['Cold','#5B6CF0'],['Pressure','#9A55D8'],['Food','#F2703A'],['Dark','#34418F'],['Sleep','#C4508E'],['Family','#E84A62']];
const icon=i=>[
 '<circle cx="-12" cy="12" r="22" fill="none" stroke="#fff" stroke-width="7"/><circle cx="18" cy="-14" r="14" fill="none" stroke="#fff" stroke-width="6"/><circle cx="-6" cy="-30" r="7" fill="#fff"/>',
 '<path d="M0 -36V36M-31 -18L31 18M-31 18L31 -18M-10 -34L0 -24L10 -34M-10 34L0 24L10 34" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 '<circle r="12" fill="#fff"/><path d="M0 -40v16M-9 -32l9 10l9 -10M0 40v-16M-9 32l9 -10l9 10M-40 0h16M-32 -9l10 9l-10 9M40 0h-16M32 -9l-10 9l10 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 '<path d="M-28 16Q-14 -30 26 -18Q40 -10 32 6Q10 -2 -4 8Q-22 30 -30 24Z" fill="#fff"/><path d="M-8 8l-5 20M6 2l-1 22M18 2l5 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="-10" r="4" fill="#B0401C"/>',
 '<path d="M-40 0Q0 -36 40 0Q0 36 -40 0Z" fill="#fff"/><circle r="14" fill="#1E2A6E"/><path d="M-30 30L30 -30" stroke="#FFD23F" stroke-width="8" stroke-linecap="round"/>',
 '<path d="M8 -34A36 36 0 1 0 34 14A28 28 0 0 1 8 -34Z" fill="#fff"/><path d="M14 -24h18l-18 18h18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 '<path d="M0 32Q-42 4 -36 -16Q-30 -34 -12 -28Q-4 -24 0 -16Q4 -24 12 -28Q30 -34 36 -16Q42 4 0 32Z" fill="#fff"/>'][i];
// one round badge. done = tick in the corner
const badge=(i,x,y,r,{done=0,s=1,dim=0}={})=>{if(s<=0)return'';const[n,c]=BADGE[i],k=r/62*s;return G(`translate(${f1(x)} ${f1(y)}) scale(${f1(k*100)/100})`,`<circle cx="6" cy="9" r="62" fill="#050620" opacity=".4"/><circle r="62" fill="#FFF0CC"/><circle r="51" fill="${dim?mix(c,'#23254A',.7):c}"/><g opacity="${dim?.45:1}">${icon(i)}</g>${done?`<circle cx="42" cy="42" r="23" fill="#35C27A" stroke="#FFF0CC" stroke-width="6"/><path d="M32 42l8 8 13 -15" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''}`)};
// chapter marker: badge n pops large in the middle, then the row of seven slides in at the top with n lit
const CHPOS=[[370,330],[1540,330],[1560,250],[960,290],[1550,300],[360,330],[300,170]];   // where each big badge appears
const chapter=(T,t0,n,{y=92,hold=3.6}={})=>{const u=T-t0;if(u<0||u>hold+.5)return'';const out=1-EASE.travel(seg(u,hold,hold+.5));
 const fly=EASE.travel(seg(u,1.45,2.15)),[cx,cy]=CHPOS[n],gap=108;let o='';
 for(let i=0;i<7;i++){const x=960+(i-3)*gap;if(i==n)continue;o+=badge(i,x,y-(1-EASE.out(seg(u,1.4+i*.04,2.0+i*.04)))*240-(1-out)*240,40,{done:i<n,dim:i>n})}
 const bx=lp(cx,960+(n-3)*gap,fly),by=lp(cy,y,fly)-(1-out)*240,br=lp(118,52,fly);
 o+=badge(n,bx,by,br,{s:pop(u)});
 if(u<2.1){const k=seg(u,.15,.45)*(1-seg(u,1.4,1.75));if(k>0)o+=G(`translate(${cx} ${cy+196}) scale(${pop(u-.15)})`,`<text text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="90" fill="#FDFDFD" stroke="#0A0C30" stroke-width="14" paint-order="stroke" opacity="${k}">${BADGE[n][0]}</text>`)}
 return o};
// label that pops at a and leaves at b
const lab=(T,a,b,x,y,txt,o={})=>{if(T<a||T>b+.3)return'';const s=T>b?1-EASE.out(seg(T,b,b+.3)):pop(T-a);return s<=0?'':G('translate(6 8)',label(x,y,txt,{...o,fill:'#07071F',ink:'#07071F',s}),'opacity=".3"')+label(x,y,txt,{...o,s})};
// big rounded number or word
const bigT=(T,a,b,x,y,txt,{z=180,c='#FF5C7A',ink='#FDFDFD'}={})=>{if(T<a||T>b+.3)return'';const s=T>b?1-EASE.out(seg(T,b,b+.3)):pop(T-a);return s<=0?'':G(`translate(${x} ${y}) scale(${s})`,`<text y="${z*.35}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${z}" fill="${ink}" stroke="${c}" stroke-width="${z*.17}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`)};
const note=(txt,a=.75)=>`<text x="1875" y="1045" text-anchor="end" font-family="Figtree" font-weight="600" font-size="40" fill="#E8F4FF" opacity="${a}">${txt}</text>`;
// fades and joins. A/B are finished pictures
const fadeIn=(T,a,d,s)=>G('',s,`opacity="${f1(seg(T,a,a+d)*100)/100}"`);
const xfade=(A,B,p)=>p<=0?A:p>=1?B:A+`<g opacity="${p.toFixed(3)}">${B}</g>`;
// circle opens from (x,y) to show B, with a pale ring
const iris=(A,B,p,x=960,y=540)=>{if(p<=0)return A;if(p>=1)return B;const r=EASE.whip(p)*2300;return A+clipShape(circ(x,y,r),B)+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#DFFBFF" stroke-width="14"/>`};
// B pushes in from the right over A
const push=(A,B,p)=>{if(p<=0)return A;if(p>=1)return B;const x=1920*(1-EASE.travel(p));return G(`translate(${f1(-(1920-x)*.35)} 0)`,A)+G(`translate(${f1(x)} 0)`,B+`<rect x="-14" y="0" width="14" height="1080" fill="#EFFCFF"/>`)};
// shot switcher: list of [start,fn,join,duration]; join = 'x' crossfade, 'i' iris, 'w' slanted wipe, 'p' push
const shots=(T,L)=>{let i=0;while(i<L.length-1&&T>=L[i+1][0])i++;const[a,f,j,d=.7]=L[i],N=L[i+1];const build=(k,t)=>L[k][1](t);
 // a join is centred on the start of the new shot
 for(const k of[i,i+1]){const s=L[k];if(k>0&&s&&s[2]&&Math.abs(T-s[0])<(s[3]||.7)/2){const D=s[3]||.7,p=(T-s[0])/D+.5,A=build(k-1,T),B=build(k,T);return s[2]=='x'?xfade(A,B,p):s[2]=='i'?iris(A,B,p,s[4]?.[0],s[4]?.[1]):s[2]=='w'?wipe(A,B,p,{line:'#EFFCFF'}):push(A,B,p)}}
 return f(T)};
