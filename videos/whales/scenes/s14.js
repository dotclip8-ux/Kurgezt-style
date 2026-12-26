// 14  culture 264 - 282.4
const d_bubble=(x,y,s,kind,T,c)=>{let g='';for(let i=0;i<4;i++){const xx=-120+i*80,a=Math.sin(T*5+i*1.4)*8;g+=kind==0?`<circle cx="${xx}" cy="${a}" r="${20+(i%2)*9}" fill="none" stroke="${c}" stroke-width="12"/>`:`<path d="M${xx-24} ${26+a}L${xx} ${-30+a*(i%2?1:-1)}L${xx+24} ${26+a}Z" fill="none" stroke="${c}" stroke-width="12" stroke-linejoin="round"/>`}
 return G(`translate(${x} ${y}) scale(${s})`,`<ellipse rx="210" ry="105" fill="#FFF8EA"/><path d="M${kind?60:-60} 80L${kind?150:-150} 168L${kind?-10:10} 100Z" fill="#FFF8EA"/>${g}`)};
const d_fluke=(x,y,s,T,i)=>whale('hump',x,y,s,{t:T+i,amp:26,eye:'happy'});
S.s14=T=>shots(T,[
[264.0,T=>{const u=T-264;return water('blue','deep',.3)+rays(T,{x:960,a:.18,lean:0,sp:600,n:8})+snow(T,{a:.3,vy:-8})
 +clipShape('M0 0h960v1080H0z',`<rect width="960" height="1080" fill="#5A2A78" opacity=".45"/>`)
 +d_fluke(500,620+Math.sin(T)*12,.55,T,0)+whale('hump',330,850+Math.sin(T+1)*10,.4,{t:T+1,amp:26})+whale('hump',1420,620+Math.sin(T+2)*12,.55,{t:T+2,amp:26,dir:-1,eye:'happy',k:c=>mix(c,'#1F7A6A',.35),rim:'#8DFFD0'})+whale('hump',1610,850+Math.sin(T+3)*10,.4,{t:T+3,amp:26,dir:-1,k:c=>mix(c,'#1F7A6A',.35),rim:'#8DFFD0'})
 +d_bubble(520,300,pop(u-.4),0,T,'#8A3AB0')+(T>265.6?d_bubble(1400,300,pop(T-265.6),1,T,'#1F8A6A'):'')+`<path d="M960 0V1080" stroke="#EFFCFF" stroke-width="12" stroke-dasharray="4 30" stroke-linecap="round"/>`
 +lab(T,266.75,268.4,960,940,'Distinct dialects',{fill:'#2A2A5E',z:66,ptr:'none'})},'i',.5],
[268.3,T=>{const u=T-268.3,cx=960,cy=570,sweep=EASE.soft(seg(u,.1,2.6)),a0=-1.5+u*.35+sweep*TAU*.75;let b='';
 const N=58,head=a0,len=Math.min(TAU,.6+sweep*6);for(let i=0;i<N;i++){const k=i/N*len,a=head-.45-k,r=292+Math.sin(i*3)*10;b+=`<circle cx="${f1(cx+Math.cos(a)*r)}" cy="${f1(cy+Math.sin(a)*r*.9)}" r="${f1(17+rnd(i)*14+Math.sin(T*6+i)*4)}" fill="#DFFBFF" fill-opacity=".35" stroke="#EFFFFF" stroke-width="5"/>`}
 return water('sun','blue',.55)+snow(T,{a:.3,vx:10,vy:-6})+rays(T,{x:960,a:.14,lean:0,sp:500})
 +look(cx,cy,1.0+u*.03,b+school(cx,cy,34,lp(280,140,sweep),lp(240,120,sweep),T,{s:.62,c:['#FFD23F','#E8901C']})
 +[0,1].map(i=>{const a=a0+i*Math.PI,x=cx+Math.cos(a)*372,y=cy+Math.sin(a)*372*.9;return whaleTop('hump',x,y,430,T+i,{rot:f1(a*57.3+180),amp:40,w:5})}).join(''))
 +lab(T,269.0,271.4,310,170,'Bubble netting',{fill:'#1F9EB8',z:68,ptr:'none'})},'x',.45],
[271.45,T=>{const u=T-271.45,R=410,lon=-163+u*2,lat=38,cx=960,cy=590;const pj=d3.geoOrthographic().rotate([-lon,-lat]).scale(R).translate([cx,cy]).clipAngle(90).precision(.5),pa=d3.geoPath(pj).digits(1);
 const route=[[-150,57],[-158,48],[-163,38],[-161,28],[-156,21]],k=EASE.soft(seg(T,272.2,275.4)),N0=pj(route[0]),S0=pj(route[4]),W=pj(alongLL(route,k));
 const summer=seg(T,275.5,276.0),winter=seg(T,278.2,278.7);
 const inset=(x,y,s,inner,ring)=>G(`translate(${x} ${y}) scale(${s})`,`<circle r="262" fill="#06103A"/>`+clipShape(circ(0,0,248),inner)+`<circle r="248" fill="none" stroke="${ring}" stroke-width="18"/>`);
 const cold=`<rect x="-260" y="-260" width="520" height="520" fill="#1A5A98"/><rect x="-260" y="-260" width="520" height="150" fill="#BFE8FF"/><path d="M-200 -110L-130 -220L-60 -110ZM40 -110L130 -200L220 -110Z" fill="#FFFFFF"/>`+swarm(120,60,34,90,110,T,1.2)+whale('hump',-70,60+Math.sin(T*2)*8,.3,{t:T,amp:30,gulp:.35+Math.sin(T*2)*.2});
 const warm=`<rect x="-260" y="-260" width="520" height="520" fill="#2AB8C4"/><rect x="-260" y="-260" width="520" height="140" fill="#FFD29A"/><circle cx="110" cy="-180" r="44" fill="#FFF2A8"/><path d="M-200 210Q-60 150 80 200T300 190V300H-260Z" fill="#FFCF7A"/>`+whale('hump',-30,30+Math.sin(T*1.6)*8,.32,{t:T,amp:24,eye:'happy'})+whale('calf',70,110+Math.sin(T*2)*9,.16,{t:T*1.5,amp:34,eye:'happy'});
 return bg([[0,'#141A52'],[1,'#080A28']])+stars(90,T,11,.6)+glow2(cx,cy,700,'#2C6AE0',.32)+G(`translate(${cx} ${cy}) scale(${pop(u)*(1+u*.008)}) translate(${-cx} ${-cy})`,earth(cx,cy,R,L0T(lon),1,-.3,lat)
 +`<path d="${pa({type:'LineString',coordinates:partLL(route,k)})||'M0 0'}" stroke="#FFD23F" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="2 26"/><circle cx="${f1(N0[0])}" cy="${f1(N0[1])}" r="17" fill="#BFE8FF"/><circle cx="${f1(S0[0])}" cy="${f1(S0[1])}" r="${k>.95?17:0}" fill="#FFB84A"/>`+[[0,0,26,13],[-46,-16,13,9],[36,16,11,8],[-78,-26,8,6]].map(([dx,dy,rx,ry])=>`<ellipse cx="${f1(S0[0]+dx)}" cy="${f1(S0[1]+34+dy)}" rx="${rx+7}" ry="${ry+6}" fill="#7FE0E8"/><ellipse cx="${f1(S0[0]+dx)}" cy="${f1(S0[1]+34+dy)}" rx="${rx}" ry="${ry}" fill="#5DB85E"/>`).join('')+whale('hump',W[0],W[1],.18,{t:T*1.6,amp:40,rot:k<.98?38:0}))
 +(summer>0?inset(320,420,pop(T-275.5),cold,'#BFE8FF')+`<path d="M560 340L${f1(N0[0]-24)} ${f1(N0[1])}" stroke="#BFE8FF" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 22" opacity="${summer}"/>`:'')
 +(winter>0?inset(1600,660,pop(T-278.2),warm,'#FFB84A')+`<path d="M1345 690L${f1(S0[0]+26)} ${f1(S0[1])}" stroke="#FFB84A" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 22" opacity="${winter}"/>`:'')
 +lab(T,273.7,276.0,960,110,'Thousands of kilometres',{fill:'#C8861E',z:58,ptr:'none'})+lab(T,275.8,282.6,320,760,'Summer: feeding',{fill:'#1B5AA8',z:52,ptr:'none'})+lab(T,278.5,282.6,1600,990,'Winter: nursery',{fill:'#E0702E',z:52,ptr:'none'})},'i',.5]
]);
