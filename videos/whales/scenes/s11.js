// 11  songs 190 - 205
const r_song=(x,y,T,t0,{c=['#FFD23F','#FF8A6A','#8DF2FF'],n=7,v=330,max=900,dir=0,spread=2.2}={})=>[...Array(n)].map((_,i)=>{const u=((T*.9+i/n*2.6)%2.6),r=u*v;if(T<t0+i*.12||r>max||r<30)return'';let d='';for(let k=0;k<=24;k++){const a=dir-spread/2+spread*k/24,rr=r+Math.sin(k*1.6+T*5+i)*13;d+=(k?'L':'M')+pt([x+Math.cos(a)*rr,y+Math.sin(a)*rr])}return`<path d="${d}" stroke="${c[i%3]}" stroke-width="${f1(15*(1-r/max)+4)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(1-r/max)}"/>`}).join('');
const r_note=(x,y,s,c)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" fill="${c}"><ellipse cx="-10" cy="22" rx="17" ry="13" transform="rotate(-20 -10 22)"/><path d="M2 20V-44Q34 -36 36 -8Q26 -24 10 -26V20Z"/></g>`;
S.s11=T=>shots(T,[
[190.0,T=>{const u=T-190;return water('blue','deep',.45)+rays(T,{x:900,a:.2,lean:-60})+snow(T,{a:.35,vy:-8})
 +look(960,540,1.0+u*.015,whale('hump',760,430+Math.sin(T*1.1)*14,1.05,{t:T*.5,amp:16,rot:38,eye:'closed'})+r_song(1150,760,T,191.4,{dir:.25,spread:2.6,max:900})
 +[0,1,2,3,4,5].map(i=>{const q=((T-191.6)*.42+i/6)%1;return T<191.6+i*.3?'':`<g opacity="${f1(Math.sin(q*Math.PI))}">${r_note(1180+q*620+Math.sin(q*9+i)*40,700-i*70-q*160,1.3,['#FFD23F','#8DF2FF','#FF8A6A'][i%3])}</g>`}).join(''))
 +lab(T,191.7,194.2,1500,190,'Low, sweeping songs',{fill:'#C8861E',z:56,ptr:'none'})},'x',.5],
[194.25,T=>{const u=T-194.25,glow=seg(T,196.3,196.9),go=EASE.soft(seg(T,194.6,198.4));let d='';const x1=lp(420,1900,go);for(let x=420;x<=x1;x+=14)d+=(d?'L':'M')+x+' '+f1(620+Math.sin((x-420)*.0125)*lp(230,92,cl((x-420)/450)));
 return `<rect width="1920" height="1080" fill="#0A1240"/>`+sky('dawn',200)+`<rect x="-100" y="200" width="2120" height="260" fill="#2A8AC0"/><rect x="-100" y="460" width="2120" height="320" fill="#155A9A"/><rect x="-100" y="780" width="2120" height="400" fill="#0C2460"/>`+swell(205,T,'#2A8AC0',8,1.4)+snow(T,{a:.25,vy:4})
 +`<g opacity="${glow}"><rect x="-100" y="515" width="2120" height="210" fill="#8DF2FF" opacity=".18"/><path d="M-100 515H2020M-100 725H2020" stroke="#8DF2FF" stroke-width="6" stroke-dasharray="26 22" stroke-linecap="round"/></g>`
 +`<path d="M-100 990Q300 940 700 1010T1500 970T2100 1000V1200H-100Z" fill="#06103A"/>`+boulder(1500,1080,520,190,['#06103A','#0E1E5A','#16307A','#2A4A9A'])
 +whale('hump',270,lp(330,610,EASE.soft(seg(u,0,1.4))),.36,{t:T,amp:30,rot:lp(30,0,seg(u,0,1.6)),eye:'closed'})
 +`<path d="${d}" stroke="#FFD23F" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(x1)}" cy="${f1(620+Math.sin((x1-420)*.0125)*lp(230,92,cl((x1-420)/450)))}" r="${24+Math.sin(T*9)*5}" fill="#FFF0CC"/>`
 +lab(T,196.5,198.4,960,860,'The Sound Channel',{fill:'#1F9EB8',z:66,ptr:'none'})+note('Depth not to scale',seg(T,195,195.5))},'i',.45],
[198.45,T=>{const u=T-198.45,R=385,lon=lp(-54,-24,EASE.soft(seg(u,0,6.6))),cx=960,cy=610,g=globe(cx,cy,R,lon,22),route=[[-72,34],[-56,40],[-40,42],[-24,38],[-11,36]],k=EASE.soft(seg(T,199.0,202.4)),A=g.pj(route[0]),H=g.pj(alongLL(route,k));
 return bg([[0,'#141A52'],[1,'#080A28']])+stars(90,T,7,.6)+glow2(cx,cy,720,'#2C6AE0',.35)+G(`translate(${cx} ${cy}) scale(${pop(u)*(1+u*.01)}) translate(${-cx} ${-cy})`,earth(cx,cy,R,L0T(lon),1,-.5,22)
 +`<path d="${g.line(partLL(route,k))}" stroke="#FFD23F" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="6 20"/>`
 +[0,1,2].map(i=>{const q=(T*.8+i/3)%1;return`<circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="${f1(20+q*130)}" fill="none" stroke="#FFD23F" stroke-width="${f1(9*(1-q))}" opacity="${f1(1-q)}"/>`}).join('')+(k>.02?r_note(H[0],H[1]-40,1.3,'#FFF0CC'):'')+(k>.95?[0,1].map(i=>{const q=(T*.9+i/2)%1;return`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${f1(16+q*80)}" fill="none" stroke="#8DF2FF" stroke-width="7" opacity="${f1(1-q)}"/>`}).join(''):''))
 +[[280,0,'closed'],[1640,1,'happy']].map(([x,i,e])=>G(`translate(${x} ${f1(640+Math.sin(T*1.3+i*2)*10)}) scale(${pop(u-.3-i*.25)})`,`<circle r="222" fill="#06103A"/>`+clipShape(circ(0,0,210),water('blue','deep',.2)+whale('hump',i?14:-14,16,.3,{t:T+i,amp:36,dir:i?-1:1,eye:e}))+`<circle r="210" fill="none" stroke="${i?'#8DF2FF':'#FFD23F'}" stroke-width="15"/>`)).join('')
 +bigT(T,200.6,205.3,960,110,'Hundreds to thousands of km',{z:74,c:'#1F9EB8'})},'x',.5]
]);
