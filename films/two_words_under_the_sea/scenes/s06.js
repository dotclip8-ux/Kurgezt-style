// 32.5-38.2 "They race past mountains nobody has climbed, and animals nobody has named."
S.s06=T=>{setMood('noon');const u=T-32.5,sp=lp(1,.55,EASE.soft(seg(T,34.8,35.6))),D=u<2.6?u*1500:3900+(u-2.6)*760,z=lp(1.14,1,EASE.soft(seg(T,32.5,33.4))),dp=seg(T,34.9,35.7);
 const row=(k,y,w,h,a,b,sd,n=9)=>{let o='';const per=w*.72;for(let i=-1;i<n;i++){const idx=i-Math.floor(D*k/per),x=((D*k)%per)+i*per;o+=peak(x,y,w*(1+rnd(idx+sd)*.3),h*(.62+rnd(idx*3+sd)*.6),a,b,idx+sd)}return o};
 const wx=(x0,k)=>D*k-x0;                                          // world to screen, everything drifts to the right
 const bx=lp(1330,1120,EASE.soft(seg(T,32.5,34)))+Math.sin(T*2)*14,by=x=>866+Math.sin((x-D)/300)*16+Math.sin((x-D)/130)*6;
 const floorD=y=>{let d='M-200 1300';for(let x=-200;x<=2150;x+=50)d+=`L${x} ${f1(y+Math.sin((x-D)/300)*16+Math.sin((x-D)/130)*6)}`;return d+'L2150 1300Z'};let cab='M-200 '+f1(by(-200));for(let x=-150;x<=2150;x+=50)cab+=`L${x} ${f1(by(x))}`;
 const tag=(x,y,t,c)=>label(x,y,'?',{s:pop(T-t),fill:c,z:52,fam:'Montserrat'});
 const cr=[[2800,.8,320,(x,y)=>lampFish(x,y,1.55,T,1),36.45,-128,'#5A48B0'],[3330,.8,500,(x,y)=>jelly(x,y,1.05,T,['#FF8AC0','#C84A9A','#FFE4F2'],1),36.55,-120,'#C84A9A'],[3830,.8,330,(x,y)=>dumbo(x,y,1.05,T,3),36.7,-150,'#D9605E'],[4330,.8,600,(x,y)=>ribbon(x,y,1.15,T,2),37.0,-70,'#1A8A90'],[4640,.8,330,(x,y)=>jelly(x,y,1.3,T,['#8FF0B0','#2F9E7A','#F4FFD0'],6),37.5,-140,'#2F9E7A']];
 return bg([[0,mix('#0E2A62','#050A26',dp)],[1,mix('#1A5A8E','#0E1E4E',dp)]])+look(960,540,z,
  row(.12,900,1150,640,mix('#184A82','#0C1A44',dp),mix('#1E5690','#10204E',dp),3,6)+`<rect x="-200" y="-200" width="2400" height="1500" fill="${mix('#1A5A8E','#0A163E',dp)}" opacity=".25"/>`+row(.34,960,980,620,mix('#123C70','#0A1640',dp),mix('#2A6AA0','#16285E',dp),17,6)+snow(50,T,3,.6,D*.5/Math.max(T,1)*1)
  +pth(floorD(810),mix('#123A66','#0A1840',dp))
  +cr.map(([x0,k,y,f])=>{const x=wx(x0,k)*1+ -0;return x>-500&&x<2500?f(f1(x),y):''}).join('')
  +pth(floorD(850),mix('#1E5078','#122456',dp))+[...Array(16)].map((_,i)=>{const x=wx(i*520+rnd(i)*200-1200,1);return x>-300&&x<2200?(i%3==0?tubeworm(f1(x),f1(by(x)+4),.9+rnd(i)*.5,T,i):rock(f1(x),f1(by(x)+16),.6+rnd(i)*.9,mix('#2A6088','#1A2E66',dp),mix('#174870','#101E4C',dp))):''}).join('')
  +cablePath(cab,34,.75)+boat(bx,by(bx)-34,1.25,T,{rot:-4})
  +[...Array(5)].map((_,i)=>{const x=wx(i*1500-700+rnd(i)*300,1.7);return x>-600&&x<2600?rock(f1(x),1130,2.6+rnd(i),mix('#0E2E56','#070E2E',dp),mix('#0A2244','#050A24',dp)):''}).join(''))
  +dark(bx,by(bx)-100,1500,.25+.35*dp,'#02061C',.3)+cr.map(([x0,k,y,f,t,oy,c])=>{const x=wx(x0,k);return x>60&&x<1860?tag(f1(x),y+oy,t,c):''}).join('')+veil('#061438',.9*(1-seg(T,32.5,32.8)))};
