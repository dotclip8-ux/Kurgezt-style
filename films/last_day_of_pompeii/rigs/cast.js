// ---------- cast: palettes, builds, hair, clothes. Unit D = head height ----------
const SKN={tan:['#E2743F','#B8403B'],olive:['#CC5E3C','#96323C'],deep:['#94442F','#5E2033'],pale:['#F6A274','#CC5F55']};
const CAST={
 baker:{D:1,skin:SKN.tan,hair:['#3B1737','#6A2B4C'],style:'ring',face:'moustache',cloth:['#F4E2BE','#CDA38E','#FFF8E4'],apron:['#E0512F','#A82C3B'],strap:'#5A2A33',b:{sh:.56,hip:.5,leg:1.42,tor:1.62,skirt:.5,arm:[.36,.27],lg:[.4,.27],belly:.16}},
 girl:{D:.8,skin:SKN.tan,hair:['#4A1838','#8A3352'],style:'puffs',cloth:['#FFB81F','#E07A1C','#FFDA66'],belt:'#B5344A',strap:'#7B2E45',b:{sh:.36,hip:.36,leg:.98,tor:1.06,skirt:.42,arm:[.24,.19],lg:[.27,.2],belly:.02}},
 cook:{D:.94,skin:SKN.deep,hair:['#241030','#4B2356'],style:'bun',cloth:['#17988F','#0B5C78','#4CCBB0'],belt:'#F2B233',strap:'#3A1D33',b:{sh:.46,hip:.5,leg:1.36,tor:1.5,skirt:1.05,arm:[.31,.23],lg:[.36,.24],belly:.06}},
 toga:{D:.96,skin:SKN.olive,hair:['#8D7C8F','#C6B8BE'],style:'crop',face:'beard',cloth:['#F3E9DD','#C9B3BD','#FFFFFF'],sash:['#A8325A','#7A2350'],strap:'#5A2A33',b:{sh:.52,hip:.46,leg:1.5,tor:1.6,skirt:1.1,arm:[.32,.25],lg:[.36,.24],belly:.12}},
 youth:{D:.92,skin:SKN.olive,hair:['#2A1230','#5B2A5A'],style:'crop',cloth:['#6FA32E','#2F6B45','#A6CC46'],belt:'#5A2A33',strap:'#4A2230',b:{sh:.5,hip:.42,leg:1.55,tor:1.45,skirt:.45,arm:[.31,.23],lg:[.35,.23],belly:0}},
 wife:{D:.92,skin:SKN.pale,hair:['#7A2F2C','#B4553A'],style:'bun',cloth:['#9A45C4','#5E2496','#C77FE6'],belt:'#F0C9A0',strap:'#4A2A48',b:{sh:.44,hip:.48,leg:1.36,tor:1.46,skirt:1.05,arm:[.29,.22],lg:[.34,.23],belly:.05}},
 digger0:{D:.94,skin:SKN.tan,hair:['#4A1E1A','#8A4028'],style:'crop',cloth:['#2C6FB5','#1D4486','#5FA6DC'],belt:'#F2B233',strap:'#4A2230',b:{sh:.52,hip:.44,leg:1.48,tor:1.5,skirt:.5,arm:[.33,.25],lg:[.36,.24],belly:.08}},
 smith:{D:.98,skin:SKN.deep,hair:['#241030','#4B2356'],style:'ring',face:'beard',cloth:['#D9622E','#9C3440','#F28C4A'],belt:'#4A2230',strap:'#3A1D33',b:{sh:.56,hip:.5,leg:1.42,tor:1.56,skirt:.5,arm:[.38,.29],lg:[.4,.28],belly:.14}},
 x1:{D:.9,skin:SKN.olive,hair:['#5A2A1E','#8A4A30'],style:'bun',cloth:['#F0C54A','#C98A2E','#FFE28A'],belt:'#17988F',strap:'#4A2230',b:{sh:.42,hip:.46,leg:1.36,tor:1.42,skirt:1.05,arm:[.28,.21],lg:[.33,.22],belly:.03}},
 x2:{D:1,skin:SKN.pale,hair:['#8A5A2E','#B98248'],style:'crop',face:'beard',cloth:['#C8434A','#8A2444','#E87A6A'],belt:'#F2D9A0',strap:'#4A2230',b:{sh:.58,hip:.5,leg:1.5,tor:1.55,skirt:.5,arm:[.38,.28],lg:[.4,.27],belly:.14}},
 x3:{D:.86,skin:SKN.deep,hair:['#1C0E26','#43285A'],style:'puffs',cloth:['#E98AA8','#B0527E','#FFB9C8'],belt:'#5A2A7A',strap:'#3A1D33',b:{sh:.38,hip:.44,leg:1.3,tor:1.34,skirt:1.0,arm:[.26,.2],lg:[.31,.21],belly:.03}},
 x4:{D:.95,skin:SKN.tan,hair:['#6E6478','#A79BAA'],style:'ring',cloth:['#7FA0C8','#4E6A9C','#B4CCE4'],belt:'#5A2A33',strap:'#4A2230',b:{sh:.5,hip:.54,leg:1.32,tor:1.55,skirt:.75,arm:[.34,.25],lg:[.38,.26],belly:.24}},
 x5:{D:.92,skin:SKN.deep,hair:['#241030','#4B2356'],style:'crop',cloth:['#F3E9DD','#C7ABB4','#FFFFFF'],belt:'#17988F',strap:'#3A1D33',b:{sh:.5,hip:.42,leg:1.55,tor:1.45,skirt:.45,arm:[.31,.23],lg:[.35,.23],belly:0}},
 digger:{D:1,skin:SKN.pale,hair:['#5B3A34','#8C5B44'],style:'hat',face:'burns',cloth:['#2F5E8C','#1D3766','#5A92B8'],vest:['#B98A4A','#8A5F3A'],strap:'#2E2230',b:{sh:.56,hip:.44,leg:1.6,tor:1.55,skirt:.3,arm:[.36,.28],lg:[.38,.3],belly:.04}}};
// expressions are numbers, so any two can be blended: b=[inner brow lift, height, bend], m=[curve, open, width], lid = lower lid / squint
const EM={calm:{b:[0,0,.02],m:[.1,0,1],lid:0},joy:{b:[.1,.03,.05],m:[1,.28,1.25],lid:.25},proud:{b:[-.05,.02,.04],m:[.7,0,1.1],lid:.3},worry:{b:[.9,.02,.05],m:[-.7,0,.9],lid:0},fear:{b:[1.1,.07,.06],m:[-.6,.75,1],lid:-.2},effort:{b:[-.9,-.03,.02],m:[-.35,.1,1.1],lid:.35},sad:{b:[1,-.01,.04],m:[-.85,0,.85],lid:.3},awe:{b:[.2,.09,.07],m:[0,.62,.75],lid:-.25}};
const em=(a,b,k)=>{if(!b)return EM[a];const A=EM[a],B=EM[b],q=cl(k);return{b:A.b.map((v,i)=>lp(v,B.b[i],q)),m:A.m.map((v,i)=>lp(v,B.m[i],q)),lid:lp(A.lid,B.lid,q)}};
const blink=(t,s=0)=>{let k=0;for(const p of[1.1,3.35,5.9,8.2]){const u=t-p-rnd(s)*1.2;if(u>0&&u<.17)k=Math.sin(u/.17*Math.PI)}return k};
