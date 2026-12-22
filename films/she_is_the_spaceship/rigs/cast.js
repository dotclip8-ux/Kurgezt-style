// ---------- cast: palettes, builds, hair, clothes. Unit D = head height ----------
const SKN={tan:['#E2743F','#B8403B'],olive:['#CC5E3C','#96323C'],deep:['#94442F','#5E2033'],pale:['#F6A274','#CC5F55']};
const B0={sh:.5,hip:.42,leg:1.5,tor:1.46,skirt:.16,arm:[.34,.27],lg:[.38,.29],belly:.02};
const CAST={
 inesL:{D:1,skin:['#B5653A','#83392F'],hair:['#2A1428','#54264A'],style:'curl',cloth:['#F2702A','#B83E2E','#FFA45C'],suit:{trim:'#2C2350',patch:'#FFD23F',boot:['#2C2350','#1B1538']},strap:'#1B1538',b:B0},
 ines:{D:1,skin:['#B5653A','#83392F'],hair:['#2A1428','#54264A'],style:'curl',cloth:['#1C9C9A','#0D6076','#5AD0BE'],suit:{trim:'#F6E7C8',patch:'#FFD23F',boot:['#F6E7C8','#C9A99A']},strap:'#C9A99A',b:B0},
 inesZ:{D:1,skin:['#B5653A','#83392F'],hair:['#2A1428','#54264A'],style:'curl',big:1.16,cloth:['#1C9C9A','#0D6076','#5AD0BE'],suit:{trim:'#F6E7C8',patch:'#FFD23F',boot:['#F6E7C8','#C9A99A']},strap:'#C9A99A',b:B0}};
// expressions are numbers, so any two can be blended: b=[inner brow lift, height, bend], m=[curve, open, width], lid = lower lid / squint
const EM={calm:{b:[0,0,.02],m:[.1,0,1],lid:0},joy:{b:[.1,.03,.05],m:[1,.28,1.25],lid:.25},proud:{b:[-.05,.02,.04],m:[.7,0,1.1],lid:.3},worry:{b:[.9,.02,.05],m:[-.7,0,.9],lid:0},fear:{b:[1.1,.07,.06],m:[-.6,.75,1],lid:-.2},effort:{b:[-.9,-.03,.02],m:[-.35,.1,1.1],lid:.35},sad:{b:[1,-.01,.04],m:[-.85,0,.85],lid:.3},awe:{b:[.2,.09,.07],m:[0,.62,.75],lid:-.25}};
const em=(a,b,k)=>{if(!b)return EM[a];const A=EM[a],B=EM[b],q=cl(k);return{b:A.b.map((v,i)=>lp(v,B.b[i],q)),m:A.m.map((v,i)=>lp(v,B.m[i],q)),lid:lp(A.lid,B.lid,q)}};
const blink=(t,s=0)=>{let k=0;for(const p of[1.1,3.35,5.9,8.2]){const u=t-p-rnd(s)*1.2;if(u>0&&u<.17)k=Math.sin(u/.17*Math.PI)}return k};
