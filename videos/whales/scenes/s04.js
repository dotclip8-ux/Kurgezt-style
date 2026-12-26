// 4  air 38 - 55.4
const k_lung=(x,y,s,T,c='#FF8FA3',c2='#D8567A')=>G(`translate(${x} ${y}) scale(${s*(1+Math.sin(T*2.2)*.03)})`,`<path d="M-4 -100V-30M4 -100V-30M0 -40L-24 -8M0 -40L24 -8" stroke="#F4D6FF" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M-16 -44Q-96 -40 -104 50Q-108 110 -58 96Q-14 86 -14 40Z" fill="${c}"/><path d="M16 -44Q96 -40 104 50Q108 110 58 96Q14 86 14 40Z" fill="${c}"/><path d="M-104 50Q-108 110 -58 96Q-14 86 -14 40Q-40 82 -104 50ZM104 50Q108 110 58 96Q14 86 14 40Q40 82 104 50Z" fill="${c2}"/>`);
// cut-away whale head with its skull: round brain case at the back, long upper jaw, curved lower jaw. k = 0 nostril at the snout tip, 1 on top
const k_skull=(x,y,s,k,T)=>{const nx=lp(548,-150,k),ny=lp(-6,-196,k);const head=`M-640 -150Q-470 -215 -200 -200Q60 -188 250 -130Q470 -70 600 -22Q642 6 598 30Q330 110 40 140Q-300 170 -640 140Z`;
 const cran=`M-452 12Q-486 -108 -372 -146Q-262 -168 -214 -96Q-176 -52 -80 -44Q180 -30 540 -2Q556 10 534 16Q300 30 80 34Q-80 38 -150 46Q-176 52 -186 40Q-200 -14 -258 -14Q-318 -14 -328 46Q-340 70 -392 56Q-442 46 -452 12Z`;
 return G(`translate(${x} ${y}) scale(${s})`,`<path d="${head}" transform="translate(4 -10)" fill="#9CC4FF"/><path d="${head}" fill="#3E6AA8"/><path d="M-640 46Q-120 84 600 14Q330 110 40 140Q-300 170 -640 140Z" fill="#2C4A84"/><path d="M606 8Q300 34 -40 56Q-180 70 -260 50" stroke="#1C3060" stroke-width="12" fill="none" stroke-linecap="round"/>`
 +`<circle cx="-258" cy="36" r="24" fill="#14204A"/><circle cx="-250" cy="28" r="8" fill="#fff"/>`
 +`<path d="${cran}" fill="#F4E6C8"/><path d="M-452 12Q-442 46 -392 56Q-340 70 -328 46Q-318 -14 -258 -14Q-200 -14 -186 40Q-176 52 -150 46Q-80 38 80 34Q300 30 534 16Q300 8 80 12Q-80 14 -168 18Q-200 -34 -262 -34Q-330 -34 -344 30Q-400 50 -452 12Z" fill="#D6BE96"/><path d="M-420 -60Q-400 -130 -330 -136M-214 -96Q-250 -76 -240 -50" stroke="#D6BE96" stroke-width="11" fill="none" stroke-linecap="round"/>`
 +`<path d="M-404 76Q-440 96 -410 110Q-220 150 60 116Q330 82 556 34Q566 24 546 26Q330 60 60 86Q-180 110 -340 84Q-372 64 -404 76Z" fill="#E8D4B0"/><circle cx="-396" cy="84" r="15" fill="#B89A70"/>`
 +`<path d="M${nx} ${ny}Q${f1(lp(400,-170,k))} ${f1(lp(2,-120,k))} ${f1(lp(150,-196,k))} ${f1(lp(4,-70,k))}Q-300 -8 -520 4" stroke="#8DF2FF" stroke-width="24" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="${nx}" cy="${ny}" rx="36" ry="${f1(lp(24,17,k))}" fill="#12204A" stroke="#8DF2FF" stroke-width="11"/>`
 +[0,1,2].map(i=>{const p=(T*.8+i/3)%1;return`<circle cx="${f1(lp(nx,-520,p))}" cy="${f1(lp(ny,4,p)-Math.sin(p*Math.PI)*lp(8,-20,k))}" r="10" fill="#FFFFFF" opacity="${f1(Math.sin(p*Math.PI))}"/>`}).join(''))};
S.s04=T=>shots(T,[
[38.0,T=>{const u=T-38;return water('sun','deep',.25)+rays(T,{x:1200,a:.22,sp:600,n:8})+deeps(T)+school(1500,860,16,170,70,T,{s:.6,c:['#8FD0F0','#5AA8D8'],seed:5})+reef(T,{a:.95})+lid(175,T,{a:.85})+snow(T,{a:.3,vy:-20})
 +look(960,540,1.0+u*.012,whale('hump',900+u*30,lp(800,610,EASE.soft(seg(u,.4,4.4))),.96,{t:T,amp:30,rot:-9,eye:T>40.6?'wide':'open'})+bubs(1330+u*30,lp(740,560,seg(u,.4,4.4)),T,{t0:40.2,rate:5,rise:200,r:13,sp:40}))
 +chapter(T,38.55,0)},'w',.5],
[42.7,T=>{const half=(x0,c1,c2,inner)=>clipShape(`M${x0} 0h960v1080h-960z`,water(c1,c2,.3)+inner);
 const gill=`<g transform="translate(520 560)">${fish(0,0,6.2,T*.5,['#FFB23F','#E8662E'],1,3)}<g stroke="#B8335A" stroke-width="15" fill="none" stroke-linecap="round">${[0,1,2,3].map(i=>`<path d="M${40-i*34} -58Q${4-i*34} 0 ${40-i*34} 58"/>`).join('')}</g></g>`+[0,1,2,3,4,5,6,7].map(i=>{const p=(T*.75+i/8)%1;return`<circle cx="${lp(930,500,p)}" cy="${560+Math.sin(p*5+i)*14+(i%3-1)*42*p}" r="9" fill="#9FF4FF" opacity="${Math.sin(p*Math.PI)}"/>`}).join('');
 return half(0,'sun','blue',snow(T,{a:.3,vx:-50,vy:0})+gill+(T>44.05?G(`translate(540 850) scale(${pop(T-44.1)})`,`<circle r="78" fill="#2A1450"/><path d="M-36 -36L36 36M36 -36L-36 36" stroke="#FF4A6E" stroke-width="24" stroke-linecap="round"/>`):''))
 +half(960,'blue','deep',snow(T,{a:.3,vy:-14})+whale('hump',1400+Math.sin(T)*14,620,.95,{t:T,amp:20})+G(`translate(1510 590) scale(${pop(T-44.5)})`,lens(0,0,150,`<rect x="-150" y="-150" width="300" height="300" fill="#5A2250"/>`+k_lung(0,6,1.12,T),{ring:'#FFF0CC',w:13})))
 +`<rect x="952" y="0" width="16" height="1080" fill="#EFFCFF"/>`+lab(T,43.6,46.7,480,300,'Gills',{fill:'#E8662E',ptr:'none',z:70})+lab(T,44.85,46.7,1440,300,'Lungs',{fill:'#D8567A',ptr:'none',z:70})},'p',.5],
[46.75,T=>{const u=T-46.75,k=EASE.soft(seg(T,50.0,53.4));return water('deep','abyss',.3)+glow2(960,540,800,'#2C7AC0',.35)+snow(T,{a:.3,vy:-10})
 +look(lp(1010,900,k),540-k*20,1.0+u*.02,k_skull(960,620,1.34*(1+.05*(1-EASE.out(seg(u,0,1.2)))),k,T))
 +(u>.5?G(`translate(960 185)`,`<path d="M-450 0H450" stroke="#2A4A8A" stroke-width="16" stroke-linecap="round"/><path d="M-450 0H${-450+900*k}" stroke="#8DF2FF" stroke-width="16" stroke-linecap="round"/><circle cx="${-450+900*k}" r="${22+Math.sin(T*6)*3}" fill="#FFD23F"/>`):'')
 +bigT(T,47.3,54.2,960,110,'Over millions of years',{z:52})
 +lab(T,47.3,49.9,1700,585,'Nostril',{fill:'#1F9EB8',z:56})+lab(T,47.6,50.3,520,900,'Skull',{fill:'#8A6A44',z:56,ptr:'none'})},'x',.45],
[53.95,T=>{const u=T-53.95,open=EASE.soft(.5+.5*Math.sin((u-.2)*5.2));return water('sun','blue',.4)+rays(T,{x:960,a:.25,lean:0})+snow(T,{a:.3,vy:-20})
 +look(960,620,1.0+u*.05,whaleTop('hump',960,1430,2300,T,{rot:0,amp:4,w:1.15})
 +`<path d="M960 430Q1020 520 1070 640Q1100 760 960 790Q820 760 850 640Q900 520 960 430Z" fill="#5C6CA6"/><path d="M960 430Q1020 520 1070 640Q1100 760 960 790Q1040 700 960 430Z" fill="#2A3468"/>`
 +[-1,1].map(d=>`<path d="M${960+d*14} 588Q${f1(960+d*(40+open*26))} 650 ${960+d*52} 728Q${f1(960+d*(22-open*14))} 660 ${960+d*14} 588Z" fill="#070A24" stroke="#070A24" stroke-width="12" stroke-linejoin="round"/>`).join('')
 +bubs(960,600,T,{t0:54.2,rate:18,rise:330,r:15,sp:110,life:1}))
 +lab(T,53.95,55.5,960,360,'Blowhole',{fill:'#1F9EB8',z:76})},'i',.4]
]);
