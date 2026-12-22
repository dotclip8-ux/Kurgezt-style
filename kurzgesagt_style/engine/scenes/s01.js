// EDIT: replace. T = film seconds. Get your word times from words.json
S.s01=T=>{setMood('noon');const u=T,x=300+u*150;return bg([[0,'#2B1A66'],[1,'#F2784B']])+cam({x:u*30,y:0},.3,hillsDemo(700,'#5A2A78'))+cam({x:u*30,y:0},1,hillsDemo(880,'#2A123F')+fig('youth',{x,y:960,S:150,view:'profile',...stride('youth',150,x),emo:'calm',bl:blink(T),rl:['#FFB84A',9,-3]}))};
const hillsDemo=(y,c)=>`<path d="M-300 ${y}Q300 ${y-120} 900 ${y-20}T2400 ${y-30}V1300H-300Z" fill="${tn(c)}"/>`;
