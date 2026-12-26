// 3  size and the question 29.6 - 38
const z_elephant=(x,y,s,T)=>G(`translate(${x} ${y}) scale(${s})`,
 `<rect x="-86" y="-112" width="44" height="112" rx="18" fill="#6E5A8E"/><rect x="62" y="-112" width="44" height="112" rx="18" fill="#6E5A8E"/><path d="M-118 -150q-34 20 -28 74" stroke="#6E5A8E" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cy="-150" rx="128" ry="86" fill="#A58FC0"/><rect x="-108" y="-116" width="48" height="116" rx="20" fill="#8C76AC"/><rect x="34" y="-116" width="48" height="116" rx="20" fill="#8C76AC"/><circle cx="118" cy="-188" r="62" fill="#A58FC0"/><path d="M152 -196Q188 -150 176 -76Q172 -36 ${200+Math.sin(T*2)*10} -34" stroke="#A58FC0" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M140 -156Q158 -128 190 -132" stroke="#FFF2DA" stroke-width="11" fill="none" stroke-linecap="round"/><ellipse cx="${88+Math.sin(T*3)*3}" cy="-184" rx="34" ry="50" fill="#7C66A0"/><circle cx="134" cy="-206" r="7" fill="#1E0A2E"/>`);
const z_dino=(x,y,s,T)=>G(`translate(${x} ${y}) scale(${s})`,
 `<rect x="-90" y="-150" width="52" height="150" rx="22" fill="#2F7A6A"/><rect x="80" y="-150" width="52" height="150" rx="22" fill="#2F7A6A"/><path d="M-100 -200Q-260 -170 -440 ${-60+Math.sin(T*1.6)*16}Q-250 -100 -90 -110Z" fill="#45A88A"/><path d="M90 -220Q180 -300 214 -470Q224 -530 280 -524Q320 -516 312 -494Q306 -478 270 -478Q248 -360 190 -180Z" fill="#45A88A"/><ellipse cy="-168" rx="170" ry="96" fill="#45A88A"/><path d="M-160 -140Q0 -40 160 -140Q80 -76 0 -76Q-90 -76 -160 -140Z" fill="#2F7A6A"/><rect x="-128" y="-140" width="58" height="140" rx="24" fill="#3A917A"/><rect x="36" y="-140" width="58" height="140" rx="24" fill="#3A917A"/><circle cx="282" cy="-508" r="6.5" fill="#12261F"/>${[[-40,-210],[30,-230],[70,-180],[-90,-170]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="11" fill="#8FE0BC" opacity=".6"/>`).join('')}`);
S.s03=T=>shots(T,[
[29.6,T=>{const u=T-29.6,bk=EASE.out(seg(T,29.55,30.9));return water('sun','blue',.45)+rays(T,{x:1100,a:.18,sp:600,n:8})+snow(T,{vx:-40,vy:0,a:.3})+floorSet(960,T,{c:['#17407A','#1E5590','#2A70A6','#4A98BE']})
 +look(960,540,1.04-u*.008,whale('blue',lp(2700,985,bk),305+Math.sin(T*1.3)*8,1.6,{t:T,amp:22})
 +z_elephant(lp(-300,430,EASE.out(seg(u,1.3,2.1))),985,1.02,T)+z_dino(lp(2300,1220,EASE.out(seg(u,2.0,2.8))),985,1.0,T)
 +diver(1730+Math.sin(T)*10,700,40*pop(u-.6),T,{view:'profile',flip:1,emo:'awe',rot:-20}))
 +lab(T,31.6,33.9,430,615,'Elephant',{fill:'#7C66A0',z:44})+lab(T,32.3,33.9,1150,722,'Dinosaur',{fill:'#2F8A72',z:44})+lab(T,30.7,33.9,830,172,'Blue whale',{fill:'#1B5AA8',z:52})+note('Sizes not to exact scale',seg(T,30.4,30.9))}],
[34.0,T=>{const u=T-34;return water('blue','abyss',.3)+glow2(960,-60,900,'#7FE6F2',.45)+rays(T,{x:960,a:.22,lean:0,sp:520,n:8})+snow(T,{a:.35,vy:-16})
 +cam({x:u*40,y:0},.5,school(500,830,26,330,90,T,{s:.5,c:['#7FD8E8','#3A9CC4'],dir:1}))
 +deeps(T)+look(960,620,1+u*.018,whale('hump',615+u*18,735+Math.sin(T*1.3)*12,2.4,{t:T,amp:9,eye:u>2.4?'happy':'open'})+bubs(1520,700,T,{t0:35.4,rate:3,rise:110,r:11,sp:40}))
 +bigT(T,34.15,38.1,960,190,'How do whales',{z:92})+bigT(T,35.9,38.1,960,330,'LIVE IN THE OCEAN?',{z:126,c:'#FFD23F'})},'i',.6]
]);
