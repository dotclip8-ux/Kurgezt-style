// Many shots inside one scene, joins between them, and timed labels. Used as:
//   S.s01=T=>shots(T,[[0,T=>picture],[3.2,T=>picture,'x',.5],[7.1,T=>picture,'i',.5,[960,540]]]);
// joins: 'x' crossfade, 'i' iris, 'w' wipe, anything else pushes. The FIRST shot's join is ignored:
// the change from one scene to the next is set in JOIN in compositor/timeline.js.
const lab=(T,a,b,x,y,txt,o={})=>{if(T<a||T>b+.3)return'';const s=T>b?1-EASE.out(seg(T,b,b+.3)):pop(T-a);return s<=0?'':G('translate(6 8)',label(x,y,txt,{...o,fill:'#07071F',ink:'#07071F',s}),'opacity=".3"')+label(x,y,txt,{...o,s})};
const bigT=(T,a,b,x,y,txt,{z=180,c='#FF5C7A',ink='#FDFDFD'}={})=>{if(T<a||T>b+.3)return'';const s=T>b?1-EASE.out(seg(T,b,b+.3)):pop(T-a);return s<=0?'':G(`translate(${x} ${y}) scale(${s})`,`<text y="${z*.35}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${z}" fill="${ink}" stroke="${c}" stroke-width="${z*.17}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`)};
const note=(txt,a=.75)=>`<text x="1875" y="1045" text-anchor="end" font-family="Figtree" font-weight="600" font-size="40" fill="#E8F4FF" opacity="${a}">${txt}</text>`;
const fadeIn=(T,a,d,s)=>G('',s,`opacity="${f1(seg(T,a,a+d)*100)/100}"`);
const xfade=(A,B,p)=>p<=0?A:p>=1?B:A+`<g opacity="${p.toFixed(3)}">${B}</g>`;
const iris=(A,B,p,x=960,y=540)=>{if(p<=0)return A;if(p>=1)return B;const r=EASE.whip(p)*2300;return A+clipShape(circ(x,y,r),B)+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#DFFBFF" stroke-width="14"/>`};
const push=(A,B,p)=>{if(p<=0)return A;if(p>=1)return B;const x=1920*(1-EASE.travel(p));return G(`translate(${f1(-(1920-x)*.35)} 0)`,A)+G(`translate(${f1(x)} 0)`,B+`<rect x="-14" y="0" width="14" height="1080" fill="#EFFCFF"/>`)};
const shots=(T,L)=>{let i=0;while(i<L.length-1&&T>=L[i+1][0])i++;const[a,f,j,d=.7]=L[i],N=L[i+1];const build=(k,t)=>L[k][1](t);
 // a join is centred on the start of the new shot
 for(const k of[i,i+1]){const s=L[k];if(k>0&&s&&s[2]&&Math.abs(T-s[0])<(s[3]||.7)/2){const D=s[3]||.7,p=(T-s[0])/D+.5,A=build(k-1,T),B=build(k,T);return s[2]=='x'?xfade(A,B,p):s[2]=='i'?iris(A,B,p,s[4]?.[0],s[4]?.[1]):s[2]=='w'?wipe(A,B,p,{line:'#EFFCFF'}):push(A,B,p)}}
 return f(T)};
