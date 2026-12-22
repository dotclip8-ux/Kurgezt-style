// film time -> frame. scene borders come from timing.json (measured narration), never typed by hand
const T0=Object.fromEntries(TIMING.scenes.map(s=>[s.id,s.t0])),TOTAL=TIMING.total;
const doorsOpen=(T,p)=>{const w=960*p,leaf=(x,f)=>G(`translate(${x} 0) scale(${f} 1)`,rr(-960,-10,960,1100,0,'#4A1A2C')+[0,1,2].map(i=>rr(-930+i*300,30,280,480,10,'#7A3A2A')+rr(-906+i*300,54,232,432,6,'#5B2233')+rr(-930+i*300,560,280,490,10,'#7A3A2A')+rr(-906+i*300,584,232,442,6,'#5B2233')).join('')+rr(-14,-10,14,1100,0,'#FFE3A0',`opacity=".8"`));return clipShape(`M${960-w} 0H${960+w}V1080H${960-w}Z`,S.s02(T))+leaf(960-w,1)+leaf(960+w,-1)};
const FILM=T=>{const a=T0.s02,b=T0.s04;
 if(T<a-.12)return S.s01(T)+(T>a-.62?'<g opacity="'+EASE.soft(seg(T,a-.62,a-.2))+'">'+doorsOpen(a,0.0012)+'</g>':'');
 if(T<a+.62)return doorsOpen(T,EASE.whip(seg(T,a-.12,a+.62)));
 if(T<T0.s03)return S.s02(T);
 if(T<b-.4)return S.s03(T);
 if(T<b+.25){const p=EASE.travel(seg(T,b-.4,b+.25));return S.s03(T)+clipShape(circ(lp(960,960,p),lp(150,540,p),lp(0,1180,p)),S.s04(T))+`<circle cx="960" cy="${lp(150,540,p)}" r="${lp(0,1180,p)}" fill="none" stroke="#FFF0CC" stroke-width="14"/>`}
 for(const id of['s04','s05','s06','s07'])if(T<T0['s0'+(+id[2]+1)])return S[id](T);
 return S.s08(T)};
