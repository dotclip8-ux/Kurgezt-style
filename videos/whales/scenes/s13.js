// 13  family 241.2 - 264
const f_heart=(x,y,s,c='#FF5C7A')=>`<path transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s*100)/100})" d="M0 18C-28 -2 -34 -22 -18 -30Q-6 -34 0 -20Q6 -34 18 -30C34 -22 28 -2 0 18Z" fill="${c}"/>`;
const f_milk=(x,y,T,fill,s=1)=>{const id=uid(),jar='M-190 -250H190V-200Q250 -160 250 -90V210Q250 280 180 280H-180Q-250 280 -250 210V-90Q-250 -160 -190 -200Z',top=280-fill*430;let w=`M-300 400V${top}`;for(let xx=-300;xx<=300;xx+=30)w+=`L${xx} ${f1(top+Math.sin(xx*.022+T*2.2)*9)}`;
 return G(`translate(${x} ${y}) scale(${s})`,`<path d="${jar}" fill="#2A4A98"/><clipPath id="${id}"><path d="${jar}"/></clipPath><g clip-path="url(#${id})"><path d="${w}V400Z" fill="#FFF0C8"/><path d="M120 ${top+10}H250V300H-250V250Q60 270 120 ${top+10}Z" fill="#F2D89A"/>${[0,1,2,3,4].map(i=>`<circle cx="${-150+i*76}" cy="${f1(top+60+rnd(i)*120+Math.sin(T*1.5+i)*10)}" r="${12+rnd(i*3)*16}" fill="#FFDE8A"/>`).join('')}</g><path d="${jar}" fill="none" stroke="#E8F4FF" stroke-width="18"/><rect x="-216" y="-296" width="432" height="56" rx="24" fill="#FF6F5E"/><path d="M-204 -70V170" stroke="#FFFFFF" stroke-width="24" stroke-linecap="round" opacity=".55"/><path transform="translate(70 -300) rotate(14)" d="M-12 0V${top+300}" stroke="#C8D0F0" stroke-width="0"/>`)};
S.s13=T=>shots(T,[
[241.2,T=>{const u=T-241.2,h=seg(T,244.3,245.0);const P=[['hump',620,500,.66,0],['hump',1330,420,.56,1],['hump',1190,790,.6,2],['calf',700,800,.34,3]];
 return water('gold','blue',.5)+rays(T,{x:1200,a:.24,sp:560,n:8})+lid(60,T,{a:.6})+snow(T,{a:.3,vx:-30,vy:0})
 +look(960,540,1.0+u*.012,(h>0?`<path d="M760 500Q990 330 1330 420Q1480 640 1190 790Q940 900 700 800Q520 660 760 500" stroke="#FFD23F" stroke-width="9" fill="none" stroke-dasharray="3 26" stroke-linecap="round" opacity="${h}"/>`:'')
 +P.map(([sp,x,y,s,i])=>whale(sp,x+Math.sin(T*.8+i*2)*18,y+Math.sin(T*1.2+i)*12,s,{t:T+i,amp:24,eye:T>244.6?'happy':'open',rim:'#FFE0A0'})).join('')
 +(h>0?[0,1,2].map(i=>f_heart([980,1340,900][i],[350,640,880][i]+Math.sin(T*3+i)*8,1.7*pop(T-244.4-i*.18))).join(''):''))
 +chapter(T,241.5,6,{hold:3.4})+lab(T,244.7,246.9,960,1010,'Long social memory',{fill:'#C9395C',z:58,ptr:'none'})},'w',.5],
[246.95,T=>{const u=T-246.95,out=EASE.soft(seg(u,.2,2.5)),free=EASE.soft(seg(u,2.5,3.45));
 // the calf leaves tail first: head still hidden in the mother, tail and body sliding out below
 const cx=lp(1000,760,out)-free*130,cy=lp(560,720,out)+free*60+Math.sin(T*3)*5,rot=lp(-22,-30,out)+free*30;
 return water('sun','blue',.55)+rays(T,{x:900,a:.2,lean:-60})+deeps(T)+snow(T,{a:.3,vy:-8})
 +look(960,560,1.04+u*.008,whale('calf',cx,cy,.46,{t:T*1.4,amp:40,rot,eye:free>.3?'open':'closed'})
 +whale('hump',1140+u*16,430+Math.sin(T*1.1)*8,1.08,{t:T,amp:14,eye:'half',rot:-3})
 +(free>0?bubs(700,760,T,{t0:249.5,t1:250.1,rate:14,rise:120,r:11,sp:90}):''))
 +lab(T,247.45,249.6,lp(790,540,out),lp(700,830,out),'Born tail first',{fill:'#C9395C',z:60,ptr:'up'})},'w',.5],
[250.45,T=>{const u=T-250.45,up=EASE.soft(seg(u,.5,2.5)),wl=330,cx=1060,cy=lp(760,362,up);
 // the mother's snout sits under the calf and pushes it up
 const touch=EASE.out(seg(u,0,.7)),tx=cx-30,ty=cy+52+(1-touch)*90,mx=tx-400,my=ty+176;
 return sky('day',wl+40)+clouds(T,40,'#FFFFFF',3,4)+`<rect x="-200" y="${wl}" width="2320" height="900" fill="#1F86B8"/>`+rays(T,{x:1300,a:.2,top:wl,len:700})+`<rect x="-200" y="760" width="2320" height="400" fill="#155E96"/>`
 +whale('hump',mx,my,.9,{t:T,amp:14,rot:-24,eye:'happy'})+whale('calf',cx,cy,.4,{t:T*1.5,amp:30,rot:lp(-8,0,seg(u,1.8,2.8)),eye:up>.9?'happy':'closed'})
 +`<g opacity=".4">${swell(wl+6,T,'#2AA0CC',7,1.5)}</g>`+foam(wl+14,T,9,6)+(up>.92?v_spout(cx+138,cy-34,T,252.95,.55):'')
 +lab(T,251.2,253.0,470,200,'A gentle nudge',{fill:'#1B5AA8',z:58,ptr:'none'})+lab(T,253.15,254.9,470,200,'First breath',{fill:'#C9395C',z:66,ptr:'none'})},'w',.45],
[254.65,T=>{const u=T-254.65,fill=lp(.22,.75,EASE.soft(seg(u,.1,1.6))),fat=seg(T,257.4,258.6);return water('blue','deep',.45)+deeps(T)+snow(T,{a:.35,vy:-8})+glow2(700,600,560,'#FFD98A',.25)
 +f_milk(660,610,T,fill,1.1*pop(u))+whale('calf',lp(1900,1420,EASE.out(seg(u,.4,1.6))),700+Math.sin(T*2)*14,.52,{t:T*1.3,amp:36,dir:-1,eye:T>256.5?'happy':'wide'})
 +lab(T,255.6,257.3,660,185,'Thick and creamy',{fill:'#C8861E',z:58,ptr:'none'})
 +(fat>0?bigT(T,257.45,260.5,660,185,`35–50% fat`,{z:118,c:'#E0702E'})+G(`translate(1420 320) scale(${pop(T-257.6)})`,`<circle r="190" fill="#0E1448"/><circle r="120" fill="none" stroke="#3A5AB0" stroke-width="70"/><circle r="120" fill="none" stroke="#FFD23F" stroke-width="70" stroke-dasharray="${f1(754*lp(0,.43,fat))} 754" transform="rotate(-90)"/>`+f_heart(0,4,1.6,'#FFF0C8')):'')},'i',.45],
[260.3,T=>{const u=T-260.3;return water('sun','blue',.5)+rays(T,{x:1100,a:.22,sp:560})+snow(T,{a:.3,vx:-40,vy:0})
 +[[380,.3,.15],[950,.39,.95],[1540,.48,1.75]].map(([x,sc,d],i)=>{const k=pop(u-d);return k<=0?'':G(`translate(${x} ${600+Math.sin(T*1.6+i)*12}) scale(${k})`,whale('calf',0,0,sc,{t:T*1.4+i,amp:36,eye:i==2?'happy':'open'}))}).join('')
 +`<path d="M300 990H1600M1565 960L1610 990L1565 1020" stroke="#FFF0CC" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1500" stroke-dashoffset="${f1(1500*(1-EASE.soft(seg(u,.1,2.6))))}"/>`+lab(T,262.6,264.3,960,900,'In just weeks',{fill:'#1B5AA8',z:52,ptr:'none'})
 +lab(T,261.6,264.3,960,200,'Fast-growing swimmer',{fill:'#C9395C',z:58,ptr:'none'})},'x',.45]
]);
