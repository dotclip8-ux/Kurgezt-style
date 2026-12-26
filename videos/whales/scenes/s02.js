// 2  the ancestors 15.2 - 29.6
const a_shore=(T,cx,{sea=1}={})=>sky('dusk',780)+sun(1420-cx*.04,330,86,'#FFE9A0')+clouds(T,90,'#D77CA0',4,3)
 +cam({x:cx,y:0},.15,`<path d="M-400 640Q0 430 380 590T1080 560T1800 600T2700 560V760H-400Z" fill="#8A4A8C"/>`)
 +cam({x:cx,y:0},.35,`<path d="M-400 690Q100 560 520 660T1300 640T2100 670T3000 640V800H-400Z" fill="#6A2F6E"/>`+[120,420,900,1500,2000].map((x,i)=>tree(x,672+i%2*18,.75+rnd(i)*.3,['#3E2A66','#31204F','#50357A'],T)).join(''))
 +(sea?cam({x:cx,y:0},.55,swell(700,T,'#2F6FA8',8,1.1)+foam(712,T,14,4,'#FFD9B0')):'');
S.s02=T=>shots(T,[
[15.2,T=>{const u=T-15.2,k=EASE.travel(seg(T,15.45,17.0)),n=Math.round(k*50000000/1000)*1000;return a_shore(T,u*40)+`<path d="M-300 830Q400 780 1000 830T2300 820V1200H-300Z" fill="#C2532E"/><path d="M-300 920Q500 880 1100 930T2300 910V1200H-300Z" fill="#8E3150"/>`+flecks(40,-100,860,2100,180,'#E8823F',5,1.3)+veil('#2A0E48',.42*(1-seg(u,2.1,2.8)))+(T<17.95?G(`translate(960 420) scale(${pop(u-.05)*(1-seg(T,17.6,17.95))})`,`<text text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="178" fill="#FFF5DC" stroke="#6A2F6E" stroke-width="26" stroke-linejoin="round" paint-order="stroke">${n.toLocaleString('en-US')}</text><text y="130" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="72" fill="#FFD27A" stroke="#4A1E55" stroke-width="14" stroke-linejoin="round" paint-order="stroke">years ago</text>`):'')}],
[17.9,T=>{const u=T-17.9,cx=u*120;const pack=[[360,960,1.55,0],[880,905,1.15,.37],[1400,885,.82,.7]];return a_shore(T,cx)
 +cam({x:cx,y:0},.85,`<path d="M-400 800Q300 750 900 815T2000 790T2900 810V1300H-400Z" fill="#C2532E"/>`+[200,760,1350,1900,2400].map((x,i)=>bush(x,830+i%3*14,.6,'#1F7A5C','#105046')).join(''))
 +cam({x:cx,y:0},1,`<path d="M-400 905Q400 870 1000 920T2100 900T3000 920V1300H-400Z" fill="#A23E3C"/>`+flecks(60,-200,930,2800,150,'#D6652F',9,1.2)+pack.slice(1).concat([pack[0]]).map(([x,y,s,p],i)=>ancestor(x+u*185,y,s,T,{walk:u*185*.62/(76*s)+p,head:Math.sin(T*1.3+p*6)*4})).join(''))
 +cam({x:cx,y:0},1.3,boulder(-180,1180,420,230,['#3A1240','#5A1E50','#7A2C58','#9A3A5E'])+boulder(1900,1190,520,200,['#3A1240','#5A1E50','#7A2C58','#9A3A5E'])+boulder(2700,1180,420,250,['#3A1240','#5A1E50','#7A2C58','#9A3A5E']))
 +lab(T,19.3,21.9,360+u*185-cx+200,590,'Whale ancestor',{fill:'#2E9C8C',z:52})},'w',.6],
[22.4,T=>{const u=T-22.4,x=640+u*205,dip=EASE.soft(seg(x,760,1300)),y=800+dip*190,wl=752;const under=seg(T,24.0,25.0);
 const beast=ancestor(x,y,1.45,T,{shadow:0,walk:u*205*.62/(76*1.45),wide:T>23.6});
 return look(lp(960,1120,under),lp(540,700,under),lp(1,1.18,under),a_shore(T,200+u*40,{sea:0})+`<rect x="-300" y="${wl}" width="2600" height="900" fill="#1F6E9E"/>`+`<path d="M-400 800Q300 780 760 815Q1050 900 1500 1120L-400 1300Z" fill="#A23E3C"/><path d="M-400 900Q300 890 700 920Q900 1000 1100 1150H-400Z" fill="#7A2C46"/>`+beast
  +`<g opacity=".5">${swell(wl,T,'#2597C8',9,2)}</g>`+(under<.5?[-100,-20,70,140].map((d,i)=>{const k=(T*1.4+i*.27)%1;return`<ellipse cx="${f1(x+d*1.3)}" cy="${wl+10}" rx="${f1(24+k*46)}" ry="${f1(6+k*9)}" fill="none" stroke="#EFFCFF" stroke-width="6" opacity="${f1((1-k)*.9)}"/>`}).join(''):'')+swell(wl+250,T,'#16588A',14,1.4,.007,2)+rays(T,{x:1500,a:.2,top:wl,len:520})+(T>24.4?bubs(x+60,y+10,T,{t0:24.4,rate:9,rise:90,r:10,sp:160,life:.9}):'')+foam(wl+8,T,12,8))},'w',.6],
[25.35,T=>{const u=T-25.35;const st=[[250,(s)=>ancestor(0,75,.92,T,{walk:T/1.1,shadow:0})],[690,(s)=>midWhale(1,0,-10,.62,T)],[1140,(s)=>midWhale(2,0,0,.62,T)],[1630,(s)=>whale('hump',0,0,.42,{t:T,amp:30})]];
 return water('sun','blue',.55)+rays(T,{x:1000,a:.2,sp:700,n:8})+snow(T,{vx:-60,vy:0,a:.35})+floorSet(960,T,{c:['#17407A','#1E5590','#2A70A6','#4A98BE']})
 +`<path d="M250 660Q940 780 1630 660" stroke="#EFFCFF" stroke-width="8" stroke-dasharray="2 34" fill="none" stroke-linecap="round" opacity="${seg(u,.3,.8)}"/>`
 +st.map(([x,f],i)=>{const a=.06+i*.42,s=pop(u-a);return s<=0?'':G(`translate(${x} ${470+Math.sin(T*1.6+i)*14}) scale(${s})`,glow2(0,0,230,'#D9FFF2',.35*seg(u,a,a+.3))+f())+`<circle cx="${x}" cy="${lp(660,720,Math.sin((x-250)/1380*Math.PI))}" r="${20*s}" fill="#FFD23F"/>`}).join('')
 +lab(T,25.45,27.55,940,230,'Millions of generations',{ptr:'none',fill:'#1B5AA8',z:56})},'w',.6],
[27.7,T=>{const u=T-27.7;return water('blue','deep',.3)+deeps(T)+rays(T,{x:960,a:.14,lean:0,sp:500})+snow(T,{a:.3,vy:-12})+whale('hump',960+u*26,780+Math.sin(T*1.4)*10,.62,{t:T,amp:34,eye:'happy'})
 +[0,1,2,3,4,5,6].map(i=>badge(i,960+(i-3)*222,400+Math.sin(T*2+i*.8)*9,86,{s:pop(u-.05-i*.11)})).join('')
 +(u>.9?banner(960,185,'The rules of a warm body',{open:EASE.whip(seg(u,.85,1.4)),fill:'#C9395C',z:52}):'')+[0,1,2,3,4,5].map(i=>{const k=seg(u,1.25+i*.05,1.45+i*.05);return k<=0?'':`<path transform="translate(${960+(i-3)*222} 400) rotate(${-18})" d="M-96 0H${-96+192*k}" stroke="#FFF0CC" stroke-width="16" stroke-linecap="round"/>`}).join('')},'i',.6]
]);
