// 15  the whale pump 282.4 - 315.4
// a phytoplankton cell with a small face. i picks the shape
// phytoplankton: three glassy diatom shapes (wheel, chain rod, rounded triangle), not spiky germs
const w_cell=(x,y,s,T,i=0,face=1,open=0)=>{const c=['#7BEA8E','#45D0A8','#C4EC62'][i%3],c2=['#3FB868','#1F9C86','#8CC53A'][i%3],w=Math.sin(T*2.2+i*1.9);
 const sp=d=>`<path d="${d}" stroke="#D8FFE4" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 const body=i%3==0?sp([0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(k=>{const a=k/14*TAU,r=k%2?66:82;return`M${f1(Math.cos(a)*40)} ${f1(Math.sin(a)*40)}L${f1(Math.cos(a)*r)} ${f1(Math.sin(a)*r)}`}).join(''))+`<circle r="46" fill="${c2}"/><circle r="38" fill="${c}"/><circle r="25" fill="none" stroke="#EFFFF2" stroke-width="3" stroke-dasharray="3 9"/>`
  :i%3==1?sp('M-58 -26Q-88 -60 -80 -82M-58 26Q-88 60 -80 82M58 -26Q88 -60 80 -82M58 26Q88 60 80 82M-22 -28V-52M22 -28V-52M-22 28V52M22 28V52')+[-1,0,1].map(k=>`<rect x="${k*44-20}" y="-28" width="40" height="56" rx="12" fill="${k?c2:c}"/><path d="M${k*44-12} -18h24M${k*44-12} 19h24" stroke="#EFFFF2" stroke-width="4" stroke-linecap="round"/>`).join('')
  :sp('M0 -46V-84M-38 34L-70 56M38 34L70 56')+`<path d="M0 -50Q14 -44 46 26Q46 40 32 42H-32Q-46 40 -46 26Q-14 -44 0 -50Z" fill="${c}" stroke="${c2}" stroke-width="10" stroke-linejoin="round"/><circle cy="-30" r="5" fill="#EFFFF2"/><circle cx="-29" cy="27" r="5" fill="#EFFFF2"/><circle cx="29" cy="27" r="5" fill="#EFFFF2"/>`;
 return G(`translate(${f1(x)} ${f1(y)}) rotate(${f1(w*8)}) scale(${f1(s*100)/100})`,body+(face?`<circle cx="-12" cy="-3" r="6" fill="#0E2A1E"/><circle cx="12" cy="-3" r="6" fill="#0E2A1E"/><circle cx="-10" cy="-5" r="2" fill="#fff"/><circle cx="14" cy="-5" r="2" fill="#fff"/>`+(open>0?`<ellipse cy="15" rx="${7+open*4}" ry="${3+open*8}" fill="#0E2A1E"/>`:`<path d="M-9 11q9 9 18 0" stroke="#0E2A1E" stroke-width="4" fill="none" stroke-linecap="round"/>`):''))};
const w_plume=(x,y,T,t0,n=46)=>[...Array(n)].map((_,i)=>{const u=T-t0-rnd(i)*1.6;if(u<0)return'';const k=cl(u/2.4);return`<circle cx="${f1(x-k*(120+rnd(i*3)*340)+Math.sin(T*1.4+i)*14)}" cy="${f1(Math.max(318,y+(rnd(i*5)-.35)*k*190+Math.cos(T+i)*9))}" r="${f1((10+rnd(i*7)*30)*(.4+k*.8))}" fill="${['#D89A3A','#E8B84A','#B87A3A'][i%3]}" opacity="${f1(.8*(1-k*.45))}"/>`}).join('');
const w_atom=(x,y,s,txt,c,T,i)=>G(`translate(${f1(x+Math.sin(T*1.6+i)*10)} ${f1(y+Math.cos(T*1.9+i*2)*10)}) scale(${f1(s*100)/100})`,`<circle r="46" fill="${c}"/><circle cx="-12" cy="-14" r="11" fill="#fff" opacity=".5"/><text y="14" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="40" fill="#fff">${txt}</text>`);
const w_sea=(T,{wl=250,sk='day'}={})=>sky(sk,wl+40)+sun(1600,110,60)+clouds(T,10,'#FFFFFF',3,8)+`<rect x="-200" y="${wl}" width="2320" height="1100" fill="#1F86B8"/><rect x="-200" y="${wl+270}" width="2320" height="900" fill="#155E96"/><rect x="-200" y="${wl+540}" width="2320" height="700" fill="#0E3A72"/>`+rays(T,{x:1350,a:.18,top:wl,len:760,sp:600});
S.s15=T=>shots(T,[
[282.4,T=>{const u=T-282.4;return water('blue','deep',.35)+deeps(T)+school(1350,420,22,230,110,T,{s:.7,c:['#8FD0F0','#5AA8D8'],seed:7})+school(330,640,12,120,70,T,{s:.55,c:['#8FD0F0','#5AA8D8'],seed:9})+reef(T)+rays(T,{x:960,a:.3,lean:0,sp:240,n:5})+glow2(960,-40,760,'#BFFFF0',.35)+snow(T,{a:.4,vy:6})
 +look(960,560,1.0+u*.02,whale('hump',520+u*190,690+Math.sin(T*.8)*16,.42,{t:T*.9,amp:30,eye:u>2?'happy':'open'}))},'x',.7],
[286.6,T=>{const u=T-286.6;const g=(d)=>pop(T-286.9-d);return water('sun','blue',.6)+rays(T,{x:960,a:.26,lean:0,sp:500,n:8})+snow(T,{a:.35,vy:-8})+glow2(960,590,620,'#9BFFC8',.3*seg(u,.2,2))
 +look(960,540,1.06-u*.012,[...Array(26)].map((_,i)=>{const a=i/26*TAU,rx=520+rnd(i)*360,ry=330+rnd(i*3)*150;return w_cell(960+Math.cos(a)*rx,590+Math.sin(a)*ry*.95,(.5+rnd(i*5)*.5)*g(rnd(i*7)*2.4),T,i,0)}).join('')
 +[[360,380,0],[1560,800,1],[520,870,2]].map(([x,y,i])=>G(`translate(${x} ${y}) scale(${g(1.0+i*.5)})`,school(0,0,12,100,60,T,{s:.6,c:['#FFD23F','#E8901C'],dir:i==1?-1:1,seed:i+3}))).join('')
 +jelly(1520,330,1.1*g(2.0),T,'#C98BFF',2)+jelly(230,690,.8*g(2.6),T,'#FF9AC8',5)
 +whale('hump',960+u*14,590+Math.sin(T*.8)*14,.9,{t:T*.6,amp:22,eye:'happy'}))
 +lab(T,290.0,291.6,960,170,'They help keep it alive',{fill:'#1F8A6A',z:56,ptr:'none'})},'i',.6],
[291.65,T=>{const u=T-291.65,wl=250;let x,y,rot,dir=1,gulp=0;
 const dive=EASE.soft(seg(T,291.8,293.0)),rise=EASE.soft(seg(T,293.3,294.6));
 if(T<293.15){x=lp(520,900,dive);y=lp(380,850,dive);rot=Math.sin(dive*Math.PI)*34;gulp=seg(T,292.5,292.95)*(1-seg(T,293.05,293.3))*.7}
 else{x=lp(900,1360,rise);y=lp(850,330,rise);rot=-Math.sin(rise*Math.PI)*32;gulp=(1-seg(T,293.05,293.3))*.7}
 const loop=seg(T,296.6,298.2);
 return w_sea(T,{wl})+swarm(1080,900,36,200,90,T,1.1)+(T>295.1?w_plume(x-210,y+40,T,295.15):'')+whale('hump',x,y+Math.sin(T*1.6)*6,.5,{t:T,amp:30,rot,gulp,eye:'happy'})
 +`<g opacity=".4">${swell(wl+4,T,'#2AA0CC',8,1.5)}</g>`+(rise>.95?v_spout(x+190,y-60,T,294.55,.55):'')
 +(loop>0?`<g fill="none" stroke="#FFF0CC" stroke-width="16" stroke-linecap="round" stroke-dasharray="4 34" stroke-dashoffset="${f1(-T*110)}" opacity="${loop}"><path d="M560 470Q430 800 830 930"/><path d="M1200 930Q1640 820 1540 470"/><path d="M1140 292Q900 250 610 320"/></g><g fill="#FFF0CC" opacity="${loop}"><path d="M860 940L800 906L796 962Z"/><path d="M1536 446L1508 506L1566 506Z"/><path d="M584 330L646 296L648 352Z"/></g>`:'')
 +lab(T,291.9,293.4,460,900,'Dive to feed',{fill:'#1B5AA8',z:52,ptr:'none'})+lab(T,293.75,295.35,900,170,'Rise to breathe',{fill:'#C9395C',z:52,ptr:'none'})+lab(T,295.5,298.9,520,620,'Nutrient-rich waste',{fill:'#A8701E',z:50,ptr:'none'})+bigT(T,299.0,300.9,960,125,'THE WHALE PUMP',{z:128,c:'#1F9E8C'})},'w',.5],
[300.45,T=>{const u=T-300.45,wl=250,bloom=seg(T,303.6,305.9);return w_sea(T,{wl})+w_plume(1500,620,T,298.6,60)
 +[...Array(12)].map((_,i)=>{const k=EASE.soft(seg(T,300.6+i*.12,302.4+i*.12));return w_atom(lp(1180+rnd(i)*200,260+i*125,k),lp(640+rnd(i*3)*120,360+rnd(i*5)*130,k),pop(T-300.55-i*.1)*(1-bloom*.85),i%2?'N':'Fe',i%2?'#4A8AF0':'#C8603A',T,i)}).join('')
 +[...Array(64)].map((_,i)=>{const s=pop(T-303.7-rnd(i*3)*2.2);return s<=0?'':w_cell(60+((i*197)%1760)+rnd(i)*50+Math.sin(T*1.3+i)*22+(T-303.7)*16,310+rnd(i*7)*430+Math.cos(T*1.7+i*2)*18,s*(.45+rnd(i*5)*.55),T,i,i%4==0?1:0)}).join('')
 +`<g opacity=".35">${swell(wl+4,T,'#2AA0CC',8,1.5)}</g>`
 +lab(T,300.8,303.3,960,880,'Iron + nitrogen',{fill:'#C8603A',z:62,ptr:'none'})+lab(T,304.3,307.4,960,930,'Phytoplankton bloom',{fill:'#1F8A4A',z:62,ptr:'none'})},'x',.5],
[307.45,T=>{const u=T-307.45,suck=seg(T,308.3,308.7);return water('sun','blue',.45)+rays(T,{x:960,a:.28,lean:-80,sp:600,n:8})+snow(T,{a:.3,vy:-8})
 +[[520,620,3.0,0],[1000,690,3.5,1],[1470,600,3.0,2]].map(([x,y,s,i])=>w_cell(x,y+Math.sin(T*1.7+i)*16,s*pop(u-i*.14),T,i,1,suck*(.6+.4*Math.sin(T*5+i)))).join('')
 +[0,1,2,3,4,5].map(j=>{const i=j>>1,side=j%2?1:-1,tx=[520,1000,1470][i],ty=[620,690,600][i],q=(T*.5+(j%2)*.5+i*.17)%1;return u<.5?'':w_atom(lp(tx+side*215,tx+side*70,q),lp(130,ty,q*q),(1.35-q*.45)*(1-seg(q,.9,1))*seg(u,.5,1.0),'CO₂','#6E6A9A',T,i)}).join('')
 +lab(T,310.0,311.7,960,990,'Carbon dioxide in',{fill:'#5A568A',z:60,ptr:'none'})},'i',.45],
[311.75,T=>{const u=T-311.75,wl=470,br=Math.sin((T-312)*2.1);return sky('day',wl+30)+sun(330,170,80)+clouds(T,40,'#FFFFFF',4,3)+`<rect x="-200" y="${wl}" width="2320" height="900" fill="#1F86B8"/><rect x="-200" y="${wl+300}" width="2320" height="600" fill="#155E96"/>`
 +[0,1,2,3,4,5,6].map(i=>w_cell(160+i*270+rnd(i)*60,880+rnd(i*3)*110+Math.sin(T*1.6+i)*12,1.05,T,i,1)).join('')
 +`<g transform="translate(1360 ${wl+Math.sin(T*1.8)*6}) rotate(${f1(Math.sin(T*1.3)*1.6)})">${fig('sami',{x:0,y:-18,S:96,view:'tq',emo:'joy',hl:[-1.1,br>0?-2.4:-1.7],hr:[1.1,br>0?-2.4:-1.7],hk:['open','open'],bl:br>.55?1:0,shadow:0})}<path d="M-230 -20H230Q200 66 140 70H-140Q-200 66 -230 -20Z" fill="#E8603A"/><path d="M-218 4H218" stroke="#FFD23F" stroke-width="16" stroke-linecap="round"/></g>`
 +[190,460,730,1000,1800].map((x,c)=>[0,1].map(j=>{const q=(T*.36+j*.5+c*.21)%1,top=c==1||c==2?430:240,o=seg(q,0,.12)*(1-seg(q,.82,1))*seg(u,.3,.9);return u<.3?'':`<g opacity="${f1(o)}">${w_atom(x+(j?34:-34),lp(850,top,q),.95+q*.2,'O₂','#3FC4E8',T,c)}</g>`}).join('')).join('')
 +foam(wl+20,T,8,9)+lab(T,313.0,315.6,520,300,'Oxygen we breathe',{fill:'#1F9EB8',z:60,ptr:'none'})},'x',.5]
]);
