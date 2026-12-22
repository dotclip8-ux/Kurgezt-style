S.t_bak=t=>{setMood('noon');return bakery(t,1)+dark(MX,MY,1300,.9)};
S.t_str=t=>{setMood('noon');return bg([[0,'#1E9BD6'],[.6,'#8FE0E8'],[1,'#FFF0C4']])+vesuvius(960,520,.8,t,{far:.25})+roofBand(430,9,3,['#F2C08A','#E8A07A','#F6D9A0'])+street(t)+steppers(980,850)};
S.t_ves=t=>{setMood('noon','dusk',.0);return bg([[0,'#1E9BD6'],[.7,'#A5E6E4'],[1,'#FFE7A8']])+plume(960,430,900,seg(t,0,2),900,t)+vesuvius(960,1010,1,t,{open:1})+hillsFar(940,['#6DB04A','#3E8A4E'])+cypress(300,1010,.9,t)+pineT(1600,1020,1,t)};
S.t_sur=t=>{setMood('dawn');return bg([[0,'#1A1040'],[.6,'#B23A4A'],[1,'#FF9A4A']])+vesuvius(700,800,1,t)+surge(400+t*500,930,330,t)+roofBand(980,9,3,['#F2C08A','#E8A07A','#F6D9A0'])};
S.t_ash=t=>{setMood('ash');return bg([[0,'#2A1C44'],[1,'#8A6A80']])+street(t)+pile(-300,2300,1000,120)+pumice(140,t)};
