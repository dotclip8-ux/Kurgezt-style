// 16  close 315.5 - 325.7
S.s16=T=>shots(T,[
[315.5,T=>{const u=T-315.5,up=EASE.soft(seg(u,.2,5.4)),wx=lp(760,1020,up),wy=lp(880,500,up);return water('gold','deep',.3*(1-up))+glow2(1180,-60,900,'#FFF6C0',.3+up*.35)+rays(T,{x:1200,a:.2+up*.18,sp:420,n:8})+lid(lp(-60,150,up),T,{a:.9})+snow(T,{a:.45,vy:30+up*30})
 +deeps(T,{a:.22})+look(960,540,1.0+u*.012,school(1500,760,18,200,120,T,{s:.55,c:['#FFD23F','#E8901C'],dir:1})+whale('hump',wx,wy+Math.sin(T*1.2)*12,.98,{t:T*.8,amp:28,rot:-22,eye:'happy',rim:'#FFF0B0'})+bubs(wx+330,wy-240,T,{rate:4,rise:140,r:9,sp:40})
 +diver(lp(230,470,up)+Math.sin(T*1.3)*10,lp(900,470,up),72,T,{view:'tq',emo:'joy',rot:28,hr:[1.3,-2.8],hl:[-.9,-1.9]}))},'x',.6],
[320.65,T=>{const u=T-320.65,z=EASE.travel(seg(u,0,2.0)),R=lp(1500,400,z),cx=960,cy=lp(1750,560,z),lon=lp(-150,-140,seg(u,0,5));
 return bg([[0,'#141A52'],[1,'#06081E']])+stars(140,T,5,.8)+glow2(cx,cy,R*1.75,'#2C7AE8',.45)+earth(cx,cy,R,L0T(lon),1,-.4,16)
 +G(`translate(${cx} ${lp(470,600,z)})`,glow2(0,0,lp(520,250,z),'#BFFFF0',.55+Math.sin(T*2.4)*.08)+whale('hump',Math.sin(T*.8)*16,Math.sin(T*1.2)*10,lp(.95,.34,z),{t:T*.8,amp:28,rot:-12,eye:'happy',rim:'#EFFFF8'}))
 +[...Array(16)].map((_,i)=>{const a=i/16*TAU+T*.12,r=R*1.14+Math.sin(T*1.5+i*2)*14;return w_cell(cx+Math.cos(a)*r,cy+Math.sin(a)*r,.42*seg(u,1.6+i*.05,2.2+i*.05),T,i,0)}).join('')},'i',.7]
]);
