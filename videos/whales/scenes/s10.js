// 10  seeing with sound 162.4 - 190
const q_arc=(x,y,r,a0,a1,c,w,o=1)=>{const p=a=>[x+Math.cos(a)*r,y+Math.sin(a)*r];return`<path d="M${pt(p(a0))}A${f1(r)} ${f1(r)} 0 0 1 ${pt(p(a1))}" stroke="${c}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round" opacity="${f1(o*100)/100}"/>`};
// expanding arcs from (x,y) toward angle dir
const q_ping=(x,y,T,{t0=0,dir=0,spread=.7,n=5,rate=1.6,v=520,c='#8DF2FF',max=900,w=12,t1=1e9}={})=>{let o='';const i1=Math.floor((Math.min(T,t1)-t0)*rate);for(let i=Math.max(0,i1-n);i<=i1;i++){const u=T-t0-i/rate,r=u*v;if(u<0||r>max)continue;o+=q_arc(x,y,r+10,dir-spread/2,dir+spread/2,c,w,1-r/max)}return o};
const q_brain=(x,y,s,c='#E4709A',c2='#B8437A')=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M-250 30Q-300 -90 -180 -130Q-160 -220 -40 -200Q40 -250 130 -190Q250 -180 250 -70Q310 20 220 90Q210 170 100 150Q30 200 -60 150Q-180 180 -200 100Q-260 90 -250 30Z" fill="${c}"/><path d="M-200 100Q-180 180 -60 150Q30 200 100 150Q210 170 220 90Q120 130 40 116Q-60 150 -200 100Z" fill="${c2}"/><g stroke="${c2}" stroke-width="15" fill="none" stroke-linecap="round"><path d="M-190 -40Q-130 -90 -80 -50T30 -70M-120 40Q-60 0 0 40T130 20M60 -140Q100 -90 170 -110M-50 -150Q-10 -110 40 -140M110 80Q160 40 220 40M-220 20Q-180 10 -160 50"/></g>`);
S.s10=T=>shots(T,[
[162.4,T=>{const u=T-162.4,d=EASE.soft(seg(T,164.3,166.8)),m=Math.round(d*200/5)*5;return water('sun','abyss',d)+rays(T,{x:1100,a:.32*(1-d),sp:560,n:8})+lid(90-d*520,T,{a:.85})+snow(T,{a:.4,vy:-20-d*90})
 +deeps(T,{a:.34*(1-d),near:0})+look(960,540,1.0+u*.028,whale('sperm',860+u*42,lp(520,660,d),.8,{t:T,amp:28,rot:lp(4,18,d),k:c=>mix(c,'#0A0E2A',d*.55),rim:mix('#E3A8FF','#2A3A7A',d*.6)}))
 +chapter(T,162.9,4,{hold:3.0})+(T>164.4?bigT(T,164.4,168,1660,880,`${m} m`,{z:96,c:'#1A2A7A'}):'')+lab(T,166.2,167.9,520,880,'Sunlight is gone',{fill:'#1A2A7A',z:54,ptr:'none'})},'i',.5],
[167.75,T=>{const u=T-167.75,shut=EASE.travel(seg(T,168.9,169.8));
 // the eye set in the side of the head, with the mouth line below, so it reads as a whale
 return water('abyss','abyss',0)+deeps(T,{floor:0,fishes:0})+snow(T,{a:.2,vy:-14})+look(960,500,1.0+u*.025,
 `<path d="M-200 230Q500 60 1200 180Q1800 300 2060 640Q1500 980 700 960Q100 940 -200 860Z" fill="#2E2856"/><path d="M-200 230Q500 60 1200 180Q1800 300 2060 640" stroke="#6E58A0" stroke-width="20" fill="none"/><path d="M-100 720Q700 640 1300 720Q1700 770 2060 640" stroke="#141036" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-100 736Q700 660 1300 736Q1700 786 2040 660Q1500 980 700 960Q100 940 -200 860Z" fill="#8C7CB4"/>`
 +[0,1,2].map(i=>`<path d="M${200+i*40} ${800+i*48}Q900 ${770+i*52} ${1560-i*120} ${790+i*40}" stroke="#6E5E9A" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')
 +`<ellipse cx="900" cy="450" rx="250" ry="180" fill="#4A3E78"/><ellipse cx="900" cy="456" rx="150" ry="104" fill="#C9B8E0"/><circle cx="${f1(900+Math.sin(T*2.6)*26*(1-shut))}" cy="456" r="80" fill="#1E0A2E"/><circle cx="${f1(924+Math.sin(T*2.6)*26*(1-shut))}" cy="428" r="20" fill="#fff" opacity="${1-shut}"/><clipPath id="q_eye"><ellipse cx="900" cy="456" rx="152" ry="106"/></clipPath><g clip-path="url(#q_eye)"><path d="M740 330H1060V${f1(352+shut*150)}Q900 ${f1(372+shut*230)} 740 ${f1(352+shut*150)}Z" fill="#564890"/></g><path d="M756 392Q900 300 1044 392" stroke="#7A66B0" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M762 470Q900 ${f1(lp(470,556,shut))} 1038 470" stroke="#C9B8E0" stroke-width="13" fill="none" stroke-linecap="round" opacity="${f1(seg(shut,.8,1))}"/>`)
 +lab(T,168.8,170.45,900,160,'Eyes: not much use',{fill:'#5A4684',z:58,ptr:'none'})},'x',.45],
[170.45,T=>{const u=T-170.45;return water('abyss','deep',.3)+snow(T,{a:.3,vx:-30,vy:0})+deeps(T,{near:0})
 +look(960,540,1.0+u*.02,whale('orca',600,600+Math.sin(T*1.6)*8,1.05,{t:T,amp:16})+q_ping(1095,548,T,{t0:170.5,spread:1.3,rate:3.4,v:700,max:820,w:17}))
 +bigT(T,170.75,172.9,960,190,'Sound → Sight',{z:112,c:'#1F9EB8'})},'i',.45],
[172.8,T=>{const u=T-172.8,mel=seg(T,176.5,177.1),clk=((T*4.2)%1);return water('deep','abyss',.45)+deeps(T,{c:'#05041A'})+snow(T,{a:.3,vx:-40,vy:0})
 +look(lp(960,1180,EASE.soft(seg(T,176.2,177.6))),lp(540,500,seg(T,176.2,177.6)),lp(1,1.22,EASE.soft(seg(T,176.2,177.6))),whale('orca',720,560+Math.sin(T*1.6)*8,1.32,{t:T,amp:14,over:`<g opacity="${mel}"><ellipse cx="386" cy="-42" rx="54" ry="27" transform="rotate(10 386 -42)" fill="#FFC44A" stroke="#C8861E" stroke-width="5"/><ellipse cx="394" cy="-48" rx="28" ry="12" transform="rotate(10 394 -48)" fill="#FFE9A0"/></g>`})
 +q_ping(1232,508,T,{t0:173.4,spread:.75,rate:4.2,v:760,max:720,w:13})+(mel>0?`<circle cx="1230" cy="507" r="${f1(30+clk*60)}" fill="none" stroke="#FFF0CC" stroke-width="7" opacity="${f1((1-clk)*mel)}"/>`:''))
 +lab(T,174.0,176.4,960,190,'Click, click, click',{fill:'#1F9EB8',z:58,ptr:'none'})+lab(T,178.0,180.2,1380,150,'Melon',{fill:'#C8861E',z:72,ptr:'none'})},'w',.5],
[180.05,T=>{const u=T-180.05;const tg=[[1120,330,180.9],[1640,500,182.0],[1150,930,182.7]];
 let echo='';tg.forEach(([x,y,t0],i)=>{const a=Math.atan2(560-y,520-x);echo+=q_ping(x,y,T,{t0,dir:a,spread:.7,rate:2.2,v:560,max:Math.hypot(x-520,y-560),w:10,c:'#FFD23F'})});
 const lit=(i)=>seg(T,tg[i][2]-.1,tg[i][2]+.3),gl=(i,d)=>`<path d="${d}" fill="none" stroke="#8DF2FF" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" opacity="${lit(i)}"/>`;
 return water('abyss','deep',.35)+snow(T,{a:.3,vx:-40,vy:0})
 +`<path d="M2100 80L1740 180L1620 380L1660 520L1590 700L1700 900L1660 1200H2100Z" fill="#1A2460"/>`+gl(1,'M1740 180L1620 380L1660 520L1590 700L1700 900')
 +`<path d="M-100 1010Q200 940 520 1000Q760 1060 960 960Q1160 860 1340 970Q1500 1040 1700 990V1200H-100Z" fill="#1A2460"/>`+gl(2,'M300 972Q760 1060 960 960Q1160 860 1340 970Q1500 1040 1700 990')
 +school(1150,310,20,150,90,T,{s:.9,c:['#3A6AA8','#2A4A80']})+(lit(0)>0?G('',school(1150,310,20,150,90,T,{s:.9,c:['#8DF2FF','#4AC0E0']}),`opacity="${lit(0)}"`):'')
 +whale('orca',320,560+Math.sin(T*1.6)*10,.66,{t:T,amp:20})+q_ping(660,540,T,{t0:180.1,spread:1.5,rate:2.2,v:720,max:1100,w:10,t1:183.6})+echo
 +lab(T,181.2,183.4,1150,140,'Fish',{fill:'#1F9EB8',z:52,ptr:'none'})+lab(T,182.1,184.2,1640,120,'Cliffs',{fill:'#2A3A8A',z:52,ptr:'none'})+lab(T,182.7,184.4,850,850,'Seafloor',{fill:'#2A3A8A',z:52,ptr:'none'})+lab(T,184.45,186.0,880,430,'Echoes',{fill:'#C8861E',z:64,ptr:'none'})},'x',.45],
[186.0,T=>{const u=T-186.0,b=EASE.soft(seg(T,186.3,188.6));const P=(i,j)=>{const fx=i/14,fz=j/9,h=(Math.sin(fx*7+1)*.5+Math.sin(fz*5+fx*4)*.5+(fx>.78?1.6*(fx-.78)*5:0))*(60+40*fz)*b;return[960+(fx-.5)*(520+360*fz),470+fz*240-h]};
 let grid='';for(let j=0;j<=9;j++){if(j/9>b*1.25)continue;let d='';for(let i=0;i<=14;i++)d+=(i?'L':'M')+pt(P(i,j));grid+=`<path d="${d}" stroke="${mix('#3A8AE0','#8DF2FF',j/9)}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`}
 for(let i=0;i<=14;i++){let d='';for(let j=0;j<=9;j++){if(j/9>b*1.25)break;d+=(j?'L':'M')+pt(P(i,j))}if(d)grid+=`<path d="${d}" stroke="#5AB8F0" stroke-width="3" fill="none" opacity=".7"/>`}
 return water('deep','abyss',.5)+deeps(T,{c:'#05041A',fishes:0})+snow(T,{a:.3,vy:-10})+glow2(1220,520,700,'#3A6AE0',.35)
 +G(`translate(370 620) scale(${pop(u)})`,q_brain(0,0,1.15))
 +[[660,520,20],[730,485,30]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r*pop(u-.25-i*.12)}" fill="#8DF2FF"/>`).join('')
 +G(`translate(1310 510) scale(${pop(u-.45)*(1+u*.01)}) translate(-1310 -510)`,`<ellipse cx="1310" cy="510" rx="520" ry="360" fill="#0A1240" stroke="#8DF2FF" stroke-width="12"/>`+G('translate(350 -40)',grid+(b>.7?school(760,400,9,90,40,T,{s:.6,c:['#FFD23F','#E8901C']}):'')))+lab(T,187.2,190.3,960,980,'A 3D map made of sound',{fill:'#1F9EB8',z:60,ptr:'none'})},'i',.45]
]);
