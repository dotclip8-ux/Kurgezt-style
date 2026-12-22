// ---------- shared shot tools ----------
const at=(T,a,b)=>seg(T,a,b);const elerp=(a,b,k)=>a*Math.pow(b/a,k);
const look=(cx,cy,z,s,r=0)=>G(`translate(960 540) rotate(${r}) scale(${z}) translate(${-cx} ${-cy})`,s);         // camera: world point cx,cy in the frame centre
const shake=(T,t0,amp=12,d=.22)=>{const u=T-t0;if(u<0||u>d)return[0,0];const k=amp*(1-u/d);return[Math.sin(u*95)*k,Math.cos(u*118)*k]};
const poseMix=(a,b,k)=>{const o={};for(const q in{...a,...b}){const A=a[q],B=b[q];o[q]=A==null?B:B==null?A:Array.isArray(A)?A.map((v,i)=>typeof v=='number'&&typeof B[i]=='number'?lp(v,B[i],k):B[i]):typeof A=='number'?lp(A,B,k):k<.5?A:B}return o};
const bodyOf=n=>({leg:CAST[n].b.leg,tor:CAST[n].b.tor,sh:CAST[n].b.sh});
// walk or run by distance: feet are locked to the ground for any speed curve. dx = px travelled, S = figure scale
const stride=(n,S,dx,o={})=>{const g=gait(0,{...bodyOf(n),...o}),tt=dx/(g.v*S*CAST[n].D);return gait(tt,{...bodyOf(n),...o})};
// time marker, upper left: sun or moon on a dial + tag
const clock=(T,a,b,txt,ang,night=0)=>{const s=T<a?0:T>b?1-EASE.out(seg(T,b,b+.3)):pop(T-a);if(s<=0)return'';return G(`translate(150 130) scale(${s})`,`<circle cx="6" cy="8" r="62" fill="#1A0A24" opacity=".35"/><circle r="62" fill="#FFF0CC"/><circle r="50" fill="${night?'#241A5E':'#1E9BD6'}"/><path d="M-50 0A50 50 0 0 0 50 0Z" fill="${night?'#120A33':'#E0512F'}"/><g transform="rotate(${ang})"><circle cy="-32" r="13" fill="${night?'#E9E4FF':'#FFD23F'}"/>${night?'<circle cx="6" cy="-35" r="10" fill="#241A5E"/>':''}</g><circle r="7" fill="#FFF0CC"/>`+(()=>{const w=tw(txt,44,.62)+64;return`<path d="M70 -36H${70+w}L${70+w+26} 0L${70+w} 36H70Z" transform="translate(6 8)" fill="#1A0A24" opacity=".35"/><path d="M70 -36H${70+w}L${70+w+26} 0L${70+w} 36H70Z" fill="#A8325A"/><text x="${70+w/2+4}" y="16" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="44" fill="#FDFDFD">${txt}</text>`})())};
const veil=(c,a)=>a<=0?'':`<rect x="-10" y="-10" width="1940" height="1100" fill="${c}" opacity="${cl(a)}"/>`;
const blurG=(s,d)=>{if(d<.4)return s;const id=uid();return`<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${d}"/></filter><g filter="url(#${id})">${s}</g>`};
const clipShape=(d,s)=>{const id=uid();return`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`};
const circ=(x,y,r)=>`M${x-r} ${y}A${r} ${r} 0 1 1 ${x+r} ${y}A${r} ${r} 0 1 1 ${x-r} ${y}Z`;
// darkness with a hole of light: a = strength
const dark=(x,y,r,a,c='#0B0212',k=.2)=>{const id=uid();return`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="${k}" stop-color="${c}" stop-opacity="0"/><stop offset=".6" stop-color="${c}" stop-opacity="${a*.72}"/><stop offset="1" stop-color="${c}" stop-opacity="${a}"/></radialGradient><rect x="-900" y="-900" width="3900" height="3000" fill="url(#${id})"/>`};
const bird=(x,y,s,t,c)=>{const w=Math.sin(t*14)*26;return`<path d="M${x-34*s} ${y-w*s}Q${x-14*s} ${y-(8+w*.2)*s} ${x} ${y}Q${x+14*s} ${y-(8+w*.2)*s} ${x+34*s} ${y-w*s}" stroke="${c}" stroke-width="${6*s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`};
// star field
const stars=(n,T,sd=1,a=1)=>[...Array(n)].map((_,i)=>{const r=1+rnd(sd+i)*2.4,tw=.45+.55*Math.abs(Math.sin(T*(.5+rnd(i))+i));return rnd(i*7+sd)>.93?`<path transform="translate(${f1(rnd(sd+i*3)*2100-90)} ${f1(rnd(sd+i*5)*1200-60)}) scale(${f1(.7+tw)})" d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9Z" fill="#FFF3C8" opacity="${f1(a*tw)}"/>`:`<circle cx="${f1(rnd(sd+i*3)*2100-90)}" cy="${f1(rnd(sd+i*5)*1200-60)}" r="${f1(r)}" fill="#DDE8FF" opacity="${f1(a*tw)}"/>`}).join('');
