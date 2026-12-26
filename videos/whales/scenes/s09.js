// 9  baleen and the big gulp 136.8 - 162.4
const g_bus=(x,y,s)=>G(`translate(${f1(x)} ${f1(y)}) scale(${s})`,`<rect x="-170" y="-62" width="340" height="112" rx="26" fill="#FFC928"/><path d="M-170 14H170V24Q170 50 144 50H-144Q-170 50 -170 24Z" fill="#E89A14"/>${[0,1,2,3,4].map(i=>`<rect x="${-148+i*56}" y="-44" width="42" height="40" rx="8" fill="#9FE8FF"/>`).join('')}<rect x="132" y="-44" width="28" height="70" rx="8" fill="#9FE8FF"/><path d="M-166 8H128" stroke="#4A2A10" stroke-width="7"/>${[-108,104].map(i=>`<circle cx="${i}" cy="52" r="30" fill="#26204A"/><circle cx="${i}" cy="52" r="11" fill="#C8D0F0"/>`).join('')}`);
// baleen curtain hanging from a curved upper jaw
const g_curtain=(T,x0,x1,y,h,n,{sag=110,c=['#FFE9B0','#EFC878'],w=1}={})=>[...Array(n)].map((_,i)=>{const k=(i+.5)/n,x=lp(x0,x1,k),yy=y-Math.sin(k*Math.PI)*sag,len=h*(.62+.38*Math.sin(k*Math.PI)),sw=Math.sin(T*2.6+i*.55)*12*w,q=(x1-x0)/n*.36;return`<path d="M${f1(x-q)} ${f1(yy)}H${f1(x+q)}L${f1(x+q*.55+sw)} ${f1(yy+len)}Q${f1(x+sw)} ${f1(yy+len+26)} ${f1(x-q*.55+sw)} ${f1(yy+len)}Z" fill="${c[i%2]}"/>`+[0,1,2,3].map(j=>`<path d="M${f1(x+q*.5+sw*j/4)} ${f1(yy+len*(.3+j*.18))}q${f1(q*1.1)} 14 ${f1(q*.6)} 44" stroke="${c[0]}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}).join('');
// back of a hand with four fingers, a thumb and their nails
const g_hand=(T)=>{const fing=(x,y,len,a,w=62)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w/2}" y="${-len}" width="${w}" height="${len+40}" rx="${w/2}" fill="#C9764A"/><path d="M${w*.12} ${-len+w*.3}V20" stroke="#A45240" stroke-width="${w*.2}" stroke-linecap="round"/><rect x="${-w*.3}" y="${-len+9}" width="${w*.6}" height="${w*.82}" rx="${w*.28}" fill="#FFD9D0"/><path d="M${-w*.14} ${-len+22}v${w*.34}" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
 return`<rect x="-320" y="-320" width="640" height="640" fill="#2A4A98"/>`+G(`translate(0 ${f1(Math.sin(T*2)*6)})`,fing(-86,20,190,-8)+fing(-20,0,226,-2)+fing(48,4,214,4)+fing(112,30,160,11,56)+fing(-120,150,130,-50,70)+`<path d="M-124 10Q10 -40 146 20Q156 150 112 220V420H-86V230Q-140 160 -124 10Z" fill="#C9764A"/><path d="M60 0Q156 30 146 20Q156 150 112 220V420H60Z" fill="#A45240"/>`)};
S.s09=T=>shots(T,[
[136.8,T=>{const u=T-136.8;return water('gold','blue',.25)+rays(T,{x:1200,a:.3,sp:600,n:8})+lid(90,T,{a:.8})+deeps(T)+snow(T,{a:.35,vx:-70,vy:0})
 +look(960,540,1.0+u*.014,whale('blue',lp(300,800,EASE.out(seg(u,0,4.4))),420+Math.sin(T*1.2)*14,.94,{t:T,amp:24,eye:'happy'})+whale('hump',lp(1900,1180,EASE.out(seg(u,.1,4.4))),780+Math.sin(T*1.2+2)*14,.82,{t:T+1,amp:30,eye:'happy'}))
 +lab(T,137.3,141.5,960,190,'Baleen whales',{fill:'#1B5AA8',z:66,ptr:'none'})},'w',.5],
[141.6,T=>{const u=T-141.6,teeth=seg(T,142.0,142.4)*(1-seg(T,142.9,143.2)),cur=EASE.out(seg(T,143.3,144.6)),drop=EASE.out(seg(u,.05,.8));
 // one head in side view: eye, upper jaw with the baleen, lower jaw joined at the corner of the mouth
 const up=k=>{const a=1-k;return[a*a*560+2*a*k*900+k*k*1800,a*a*640+2*a*k*400+k*k*470]};
 let cur_=cur>0?[...Array(22)].map((_,i)=>{const k=.05+i/23,[x,y]=up(k),len=(250+Math.sin(k*Math.PI)*90-k*k*150)*cur,sw=Math.sin(T*2.6+i*.5)*9;return`<path d="M${f1(x-21)} ${f1(y-14)}h42L${f1(x+9+sw)} ${f1(y+len)}q-10 24 -22 0Z" fill="${i%2?'#FFE9B0':'#EFC878'}"/>`+[0,1,2].map(j=>`<path d="M${f1(x+8+sw*j/3)} ${f1(y+len*(.35+j*.2))}q22 12 13 40" stroke="#FFE9B0" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}).join(''):'';
 return water('blue','deep',.3)+deeps(T)+snow(T,{a:.35,vy:-12})+look(960,560,1.0+u*.018,
 `<path d="M560 640Q900 400 1800 470Q1760 ${f1(lp(640,900,drop))} 1400 ${f1(lp(700,960,drop))}Q800 ${f1(lp(760,1000,drop))} 560 640Z" fill="#3A0F3E"/><path d="M780 ${f1(lp(690,860,drop))}Q1200 ${f1(lp(640,780,drop))} 1640 ${f1(lp(690,840,drop))}Q1300 ${f1(lp(720,940,drop))} 780 ${f1(lp(690,860,drop))}Z" fill="#C2587E"/>`
 +cur_
 +`<path d="M-200 330Q300 90 900 190Q1500 270 1810 440Q1850 470 1790 486Q900 400 560 640Q300 700 -200 690Z" fill="#3A4A7E"/><path d="M-200 318Q300 78 900 178Q1500 258 1806 428" stroke="#8FB8FF" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-200 620Q200 640 560 640Q300 700 -200 690Z" fill="#252A5C"/>`
 +[0,1,2,3,4,5].map(i=>`<circle cx="${1150+i*110}" cy="${f1(262+i*i*5+i*14)}" r="17" fill="#5C6CA6"/>`).join('')
 +`<ellipse cx="640" cy="486" rx="58" ry="48" fill="#5C6CA6"/><circle cx="642" cy="488" r="27" fill="#0E0A26"/><circle cx="652" cy="478" r="9" fill="#fff"/>`
 +`<path d="M-200 680Q300 690 560 640Q800 ${f1(lp(780,1010,drop))} 1400 ${f1(lp(710,975,drop))}Q1700 ${f1(lp(660,930,drop))} 1830 ${f1(lp(560,880,drop))}Q1820 ${f1(lp(700,1080,drop))} 1500 ${f1(lp(760,1150,drop))}Q800 1300 -200 1120Z" fill="#DCE4F6"/>`
 +[0,1,2,3].map(i=>`<path d="M${-100+i*30} ${790+i*80}Q500 ${f1(lp(800,900,drop)+i*76)} ${1250-i*80} ${f1(lp(770,1040,drop)+i*30)}" stroke="#AAB6DC" stroke-width="13" fill="none" stroke-linecap="round"/>`).join('')
 +`<circle cx="560" cy="640" r="24" fill="#252A5C"/>`)
 +(teeth>0?G(`translate(1190 690) scale(${pop(T-142.0)})`,`<g opacity="${teeth}"><circle r="160" fill="#FFF6DC" opacity=".16"/><path d="M-56 -76Q0 -102 56 -76Q66 10 32 84Q18 94 12 56Q0 22 -12 56Q-18 94 -32 84Q-66 10 -56 -76Z" fill="#FFF6DC"/><path d="M-110 -110L110 110M110 -110L-110 110" stroke="#FF4A6E" stroke-width="32" stroke-linecap="round"/></g>`):'')
 +lab(T,144.0,145.75,1230,160,'Baleen',{fill:'#C8861E',z:76,ptr:'none'})},'i',.45],
[145.6,T=>{const u=T-145.6,nail=seg(T,146.5,146.9),sx=lp(960,640,EASE.travel(seg(T,146.4,147.0)));
 return water('deep','abyss',.2)+snow(T,{a:.3,vy:-10})+lens(sx,590,380,`<rect x="-380" y="-380" width="760" height="760" fill="#6A1F4A"/>`+G(`scale(${1.02+u*.03})`,`<rect x="-400" y="-420" width="800" height="120" fill="#2C3A70"/>`+g_curtain(T,-330,330,-305,640,7,{sag:0,w:1.6})),{ring:'#FFF0CC',w:18,s:pop(u)})
 +(nail>0?G(`translate(1410 600) scale(${pop(T-146.55)})`,lens(0,0,290,g_hand(T),{ring:'#FFF0CC',w:18})):'')
 +(T>147.4?`<text x="1070" y="560" font-family="Montserrat" font-weight="700" font-size="150" fill="#FFD23F" text-anchor="middle">=</text>`:'')
 +lab(T,145.8,148.9,sx,140,'Keratin',{fill:'#C8861E',z:72,ptr:'none'})+lab(T,147.25,148.9,1410,960,'Fingernails',{fill:'#C9764A',z:56,ptr:'none'})},'x',.4],
[148.8,T=>{const u=T-148.8,a=EASE.in?EASE.in(seg(u,0,3.4)):Math.pow(seg(u,0,3.4),2),wx=lp(-350,900,a),open=EASE.travel(seg(T,151.2,152.2));return water('blue','deep',.35)+rays(T,{x:1300,a:.2,sp:500})+deeps(T,{fishes:0})+snow(T,{a:.4,vx:-60-a*900,vy:0})
 +(a>.15?[...Array(9)].map((_,i)=>{const x=wx-560-rnd(i)*400,y=300+i*68;return`<path d="M${f1(x)} ${y}h${f1(-120-rnd(i*3)*260*a)}" stroke="#CFF4FF" stroke-width="9" stroke-linecap="round" opacity="${f1(a*.6)}"/>`}).join(''):'')
 +swarm(1500,540,170,330,250,T,1.5)+whale('blue',wx,600+Math.sin(T*2)*10,1.02,{t:T*1.6,amp:34,gulp:open*.45})
 +lab(T,150.8,152.4,1520,200,'Krill',{fill:'#E8526A',z:60,ptr:'none'})},'p',.45],
[152.3,T=>{const u=T-152.3,g=EASE.travel(seg(T,152.5,153.8)),bus=seg(T,154.15,154.5),mg=lp(.45,1,g);return water('blue','abyss',.35)+snow(T,{a:.35,vy:-10,vx:-30})
 +swarm(1760,620,Math.round(70*(1-g)),170,210,T,1.5)
 +look(960,540,1.0+u*.008,whale('blue',lp(830,880,g),lp(560,470,g)+Math.sin(T*1.4)*8,1.55,{t:T,amp:10,gulp:mg,over:bus>0?`<g transform="translate(110 ${f1(132+Math.sin(T*2)*5)}) scale(${f1(pop(T-154.15)*100)/100})"><g opacity=".95">${g_bus(0,0,.86)}</g></g>`:''})+(g>.6?swarm(lp(830,880,g)+540,lp(560,470,g)+180,34,130,120,T,1.0,31):''))
 +lab(T,154.3,156.2,700,985,'More water than a school bus',{fill:'#C8861E',z:58,ptr:'none'})},'x',.4],
[156.1,T=>{const u=T-156.1,sq=EASE.soft(seg(u,.1,3.2)),g=1-sq*.92,wx=600,wy=520,cnt=seg(T,158.9,159.6);
 return water('deep','abyss',.3)+snow(T,{a:.35,vy:-10})
 +whale('blue',wx,wy+Math.sin(T*1.4)*8,.86,{t:T,amp:14,gulp:g,eye:'happy'})
 +(sq<.98?[...Array(34)].map((_,i)=>{const q=(T*1.5+rnd(i))%1,x=wx+180+rnd(i*3)*200-q*(260+rnd(i*5)*200),y=wy+70+rnd(i*7)*60+q*(120+rnd(i*9)*240);return`<path d="M${f1(x)} ${f1(y)}l${f1(-18)} ${f1(24)}" stroke="#AEEFFF" stroke-width="11" stroke-linecap="round" opacity="${f1(Math.sin(q*Math.PI)*(1-sq*.7))}"/>`}).join(''):'')
 +G(`translate(1400 530) scale(${pop(u-.5)})`,lens(0,0,350,`<rect x="-350" y="-350" width="700" height="700" fill="#5A2250"/><rect x="-360" y="-360" width="720" height="110" fill="#2C3A70"/>`+g_curtain(T,-300,300,-260,520,12,{sag:0})+[...Array(26)].map((_,i)=>{const x0=-260+rnd(i*3)*520,y=-180+rnd(i*7)*420,k=EASE.out(seg(T,156.9+rnd(i)*1.6,157.7+rnd(i)*1.6));return krill(lp(x0-330,x0,k),y,1.7,T*(1-k*.7),i,1)}).join('')+[0,1,2,3,4].map(i=>{const q=(T*.8+i/5)%1;return`<path d="M${-330+q*640} ${-150+i*100}h70l-18 -18m18 18l-18 18" stroke="#AEEFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity="${f1(Math.sin(q*Math.PI)*.75)}"/>`}).join(''),{ring:'#FFF0CC',w:18}))
 +lab(T,156.9,158.95,1400,140,'Water out, krill stay in',{fill:'#1F9EB8',z:54,ptr:'none'})+bigT(T,159.15,163,1400,130,'Thousands of calories',{z:70,c:'#E0702E'})+lab(T,160.8,163,600,930,'In a single gulp',{fill:'#C9395C',z:66,ptr:'none'})},'i',.45]
]);
