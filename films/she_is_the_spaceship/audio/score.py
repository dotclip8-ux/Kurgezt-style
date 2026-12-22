# film "She Is the Spaceship": light, curious, then lonely, then warm. every effect has a visible cause
A=lambda t,seq,st,db,o=0,d=.7,br=1.:[put(mus,t+i*st,pluck(m+o,d,br),db-(2 if i%2 else 0),(-.45,.45)[i%2]) for i,m in enumerate(seq) if m]
def seq(t0,t1,P,st,db,o=0,d=.7):
    i=0;t=t0
    while t<t1-.05:
        c=P[int((t-t0)/(st*8))%len(P)];m=c[(0,2,1,3,2,0,3,1)[i%8]%len(c)]
        put(mus,t,pluck(m+o,d,1.05),db-(2 if i%2 else 0),(-.45,.45)[i%2]);i+=1;t+=st
MAJ=((60,64,67,71),(57,60,64,69),(65,69,72,76),(55,59,62,67))
# launch
chord(.2,3.3,(41,48,53,56),-3,a=1.5,b=.3,cut=800);put(mus,.6,bell(77),-8);put(mus,1.3,bell(80),-9,.3)
put(fx,1.95,fade(nm(rumble(3.2,.12,1.4,150)),.05,1.2),-5);put(fx,2.0,fade(nm(lp(nz(1.6),2400)),.05,1.2),-14)
put(fx,3.36,fade(nm(rumble(1.3,.05,.6,95)),.02,.5),-11);chord(3.36,1.9,(48,55,60,67),-8,a=.3,b=.6)
# passengers: bouncy
seq(5.5,13.4,MAJ,.18,-8,0,.6)
for j,t in enumerate((5.5,6.94,8.38,9.82,11.26,12.7)):put(mus,t,low(MAJ[j%4][0]-24,1.2,.02,.5),-7)
for t in np.arange(5.5,13.3,.36):put(mus,t+.18,hp(nz(.04)*np.exp(-T(.04)*120),3000),-27,.2)
put(fx,5.5,pp(560),-15,-.4)
for i in range(18):put(fx,7.05+i*.052,hp(nz(.018)*np.exp(-T(.018)*260),1500),-19)
put(fx,8.02,pp(720),-17)
for t in(10.88,11.88):put(fx,t,fade(nm(lp(hp(nz(.5),260),1500)),.2,.25),-24)
# ship
chord(13.5,2.5,(53,60,65,69,72),-3,a=.5,b=.7);A(13.7,(77,72,69,76,72,65,69,72),.26,-7)
put(fx,13.6,fade(nm(lp(nz(2.2),700)),.4,.4),-19)
seq(15.8,17.5,((65,69,72,77),),.2,-8);put(fx,15.8,fade(nm(lp(hp(nz(1.4),300),1200)),.3,.4),-27)
for i in range(3):
    t=17.75+i*.86;put(fx,t,nm(thud(.35,54)),-7);put(fx,t+.22,nm(thud(.3,66)),-12)
for t in np.arange(17.75,20.0,.215):put(mus,t,pluck((41,48,45,48)[int(round((t-17.75)/.215))%4],.35,.8),-7)
put(fx,17.8,fade(nm(rumble(2.2,.2,.3,240)),.2,.3),-22)
# station: floating, slow
for j,(t,ms) in enumerate(((20.1,(57,64,69,72)),(22.7,(53,60,65,69)),(25.0,(50,57,62,65)))):chord(t,3.2,ms,-5,a=.9,b=1.2,cut=1400)
for t,m in((20.6,81),(21.4,76),(22.2,84),(23.1,77),(23.9,74),(25.3,74),(26.2,70),(27.0,69)):put(mus,t,bell(m),-9,rng.uniform(-.4,.4))
put(fx,20.52,pp(500),-19,-.4);put(fx,25.94,nm(thud(.25,90)),-13)
for i in range(16):put(fx,25.5+i*.14,np.sin(2*np.pi*rng.uniform(900,1600)*T(.05))*np.exp(-T(.05)*90),-24,rng.uniform(-.5,.5))
# night watch: low, tip-toe
for j,(t,ms) in enumerate(((27.9,(38,45,50,53)),(30.1,(37,44,49,52)),(32.2,(36,42,48,51)))):chord(t,2.7,ms,-4,a=.7,b=.8,cut=700)
for i,t in enumerate(np.arange(28.1,32.2,.42)):put(mus,t,pluck((50,57,53,56)[i%4],.5,.7),-9,(-.3,.3)[i%2])
for t in(28.4,29.5):put(fx,t,fade(np.sin(2*np.pi*np.cumsum(190-60*T(.9)/.9)/SR)*.5+.1*lp(nz(.9),500),.3,.5),-21,-.3)
for t,m in((32.42,86),(32.7,89),(32.95,85),(33.15,91)):put(fx,t,bell(m,.7),-11,rng.uniform(-.4,.4))
# training
seq(34.2,38.6,((57,60,64,69),(53,57,60,65),(55,59,62,67),(60,64,67,72)),.125,-9,0,.4)
for i,t in enumerate(np.arange(34.25,38.6,.25)):put(mus,t,drum(.22,70),-9);put(fx,t,nm(lp(nz(.05)*np.exp(-T(.05)*80),900)),-17 if t<36.9 else -23)
put(fx,35.45,pp(520),-18,-.4)
for i in range(12):put(fx,37.25+i*.07,nm(thud(.08,150)),-20,.4)
put(mus,38.0,bell(84,1.2),-7,.2)
# outside: almost nothing
put(mus,38.95,low(33,9.0,2.0,1.5),-3);put(mus,40.95,bell(93,2.5),-15,-.5);put(fx,41.0,fade(nm(hp(crackle(1.0,40),2500)),.3,.4),-27,-.5);put(mus,41.75,pad(80,1.4,.6,.6,3000),-12,.5)
put(fx,43.05,fade(nm(lp(nz(1.3),300)),.2,.2),-26);put(fx,44.33,nm(thud(.4,60)),-13)
for t in(45.3,45.62,45.94):put(fx,t,nm(thud(.12,120)),-15);put(mus,t,bell(69+int((t-45)*4)*2,1.4),-9)
put(mus,47.1,bell(76),-6);put(mus,47.45,bell(81),-7,.3)
# ending: warm and wide
for t,ms in((48.6,(53,60,65,69)),(51.2,(50,57,62,65,69)),(53.6,(46,53,58,62,65)),(56.0,(41,48,53,60,65))):chord(t,3.4,ms,-1,a=1.0,b=1.5,cut=1500)
for t,m in((48.9,77),(49.7,81),(50.5,84),(51.9,81),(52.8,77),(54.4,74),(55.2,77),(56.1,81),(57.0,84),(57.9,89)):put(mus,t,bell(m),-6,rng.uniform(-.35,.35))
