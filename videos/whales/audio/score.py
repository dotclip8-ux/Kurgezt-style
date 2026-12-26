# Music and effects for "How Whales Live in the Ocean". Everything is synthesised here from sines and noise; no samples.
# exec()'d inside mix.py. times are film seconds. every effect has a cause on screen.
import re,glob
R=np.random.default_rng(5)
# ---------- instruments of this film ----------
def song(d,m0,m1,m2=None,vib=5.2,depth=.012):               # synthesised whale call: a sliding, wavering voice
    t=T(d);k=t/d;m2=m1 if m2 is None else m2
    m=np.where(k<.45,m0+(m1-m0)*np.sin(np.pi/2*np.clip(k/.45,0,1)),m1+(m2-m1)*np.clip((k-.45)/.55,0,1)**1.4)
    f=440*2**((m-69)/12)*(1+depth*np.sin(2*np.pi*vib*t)*np.clip(k*3,0,1));ph=2*np.pi*np.cumsum(f)/SR
    o=np.sin(ph)+.45*np.sin(2*ph+.6)+.18*np.sin(3*ph)+.07*np.sin(5*ph)
    return fade(o,d*.28,d*.45)*.16
def bub(f=380,d=.07):t=T(d);return fade(np.sin(2*np.pi*(f*t+3600*t*t)),.008,.03)*.22
def bubbles(t0,t1,rate,db=-12,f=340):
    for i in range(int((t1-t0)*rate)):
        t=t0+(i+R.random()*.7)/rate;put(fx,t,bub(f*R.uniform(.7,1.8),R.uniform(.04,.09)),db-R.uniform(0,8),R.uniform(-.5,.5))
def whoosh(d=.55,f=1500):x=lp(hp(nz(d),220),f);e=np.sin(np.pi*np.linspace(0,1,len(x)))**2;return x*e*.5
def spout(d=1.3):x=lp(hp(nz(d),700),4200);return fade(x,.04,d*.8)*np.exp(-T(d)*1.3)*.5
def splash(d=.9):return fade(lp(hp(nz(d),500),3800),.01,d*.7)*np.exp(-T(d)*3.5)*.6+patter(d,70,2400)*.7
def rush(d,f=900):x=lp(hp(nz(d),120),f);return fade(x,d*.35,d*.4)*(.8+.2*np.sin(2*np.pi*7*T(d)))*.45
def click():t=T(.02);return np.sin(2*np.pi*2300*t)*np.exp(-t*420)*.5
def ping(f=1500,d=.7):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*6)*(1-np.exp(-t*600))*.2
# ---------- music: one mood per stretch of the film ----------
def section(t0,t1,chords,beat,pad_db=-9,arp=None,arp_db=-14,pattern=(0,1,2,3,2,1),step=1,bass_db=-9,cut=1100,bar=8):
    L=beat*bar;n=max(1,int(round((t1-t0)/L)));L=(t1-t0)/n
    for i in range(n):
        ch=chords[i%len(chords)];t=t0+i*L
        chord(max(0,t-.35),L+1.1,ch,pad_db,a=.9,b=1.2,cut=cut)
        put(mus,t,low(ch[0]-12,L+.3,.25,.6),bass_db)
        if arp:
            k=0;tt=t
            while tt<t+L-.05:
                note=sorted(ch)[pattern[k%len(pattern)]%len(ch)]+12
                put(mus,tt,arp(note),arp_db-(0 if k%len(pattern)==0 else 3),(.35 if k%2 else -.35));k+=1;tt+=beat*step
Dm=(50,57,62,65);Bb=(46,53,58,62);F=(53,57,60,65);C=(48,55,60,64);Gm=(43,55,58,62);A=(45,52,57,61);Eb=(51,55,58,63);Am=(45,52,57,60);G=(43,50,55,59);Cm=(48,55,60,63);Ab=(44,51,56,60)
section(0.0,15.2,[Dm,Bb,Gm,A],.62,pad_db=-8,arp=bell,arp_db=-22,step=3,cut=800)                      # black water
section(15.2,29.6,[F,C,Bb,C],.45,arp=lambda m:pluck(m,.9),arp_db=-13,step=1,pattern=(0,2,1,3))        # the shore
section(29.6,38.4,[Dm,Bb,F,C],.55,pad_db=-7,arp=bell,arp_db=-19,step=2)                                # size and title
section(38.4,81.2,[Dm,F,Bb,C],.5,arp=lambda m:pluck(m,.8,.9),arp_db=-16,step=1,pattern=(0,2,3,2,1,2))  # air
section(81.2,120.4,[Cm,Ab,Eb,Gm],.56,pad_db=-8,arp=bell,arp_db=-21,step=2,cut=750)                    # cold and pressure
section(120.4,162.4,[G,C,Am,C],.42,arp=lambda m:pluck(m,.7),arp_db=-13,step=1,pattern=(0,1,2,1,3,2))  # feeding
section(162.4,190.0,[Dm,Gm,Bb,A],.7,pad_db=-9,arp=bell,arp_db=-24,step=3,cut=700)                     # the dark
section(190.0,205.4,[Bb,F,Gm,Eb],.66,pad_db=-8,cut=950)                                                # song
section(205.4,241.2,[F,Am,Dm,Bb],.75,pad_db=-9,arp=bell,arp_db=-19,step=1,pattern=(2,1,0,1),cut=800)   # sleep
section(241.2,281.6,[F,C,Dm,Bb],.5,arp=lambda m:pluck(m,1.0),arp_db=-15,step=1,pattern=(0,1,2,3,1,2))  # family and journeys
section(282.5,300.4,[Dm,Bb,F,C],.6,pad_db=-8,arp=bell,arp_db=-21,step=2)                               # the quiet miracle
section(300.4,320.6,[Bb,C,Dm,F],.45,pad_db=-7,arp=lambda m:pluck(m,1.0,1.1),arp_db=-13,step=1,pattern=(0,1,2,3))  # bloom
chord(320.5,5.2,(41,53,57,60,65),-4,a=.5,b=2.6,cut=1500);put(mus,320.6,low(29,5.0,.3,2.4),-7)
for i,m in enumerate((65,69,72,77,81)):put(mus,320.7+i*.28,bell(m,3.4),-11,(i-2)*.2)
# ---------- cues read from the scene files: joins, labels, numbers, chapter badges ----------
src=''.join(open(f).read() for f in sorted(glob.glob('scenes/s*.js')))
joins=sorted(float(m) for m in re.findall(r"^\[([\d.]+),T=>",src,re.M))
# whooshes only for the changes of chapter; pops only for numbers, chapters and a few key names
for i,t in enumerate(json.load(open('timing.json'))['scenes'][1:]):put(fx,t['t0']-.28,whoosh(.55,1100+(i%3)*350),-18,(-.3,.3)[i%2])
for t in(14.0,19.3,43.6,44.85,54.0,68.0,95.0,102.65,144.0,145.8,178.0,196.5,220.2,247.45,299.0):put(fx,t,pp(540+R.uniform(-60,90)),-18,R.uniform(-.3,.3))
for m in re.findall(r"bigT\(T,([\d.]+),",src):put(fx,float(m),pp(330,.16),-14);put(fx,float(m)+.02,bell(81,1.4),-18)
for t,n in re.findall(r"chapter\(T,([\d.]+),(\d)",src):
    t=float(t);put(fx,t,pp(300,.16),-13);put(fx,t+.05,bell((74,76,77,79,81,83,86)[int(n)],2.2),-10);put(fx,t+1.45,whoosh(.7,2000),-19)
# ---------- effects by scene ----------
put(fx,0.0,rumble(15.0,1.2,1.5,110),-19);bubbles(.4,3.0,6,-12);bubbles(3.2,7.0,2.5,-18,280)
for t in(7.25,8.5):put(fx,t,pp(620,.14),-12)
for t in(8.55,9.6):bubbles(t,t+.45,26,-10,520)
put(fx,9.95,whoosh(1.0,700),-9);put(fx,10.4,thud(.7,48),-8);put(fx,10.7,rumble(1.9,.3,.5,70),-10);bubbles(13.3,15.0,7,-14,260)
for i in range(22):put(fx,15.45+1.55*(i/22)**.8,click(),-16)          # years counter
for i in range(16):put(fx,17.9+i*(76*1.55/.62/185/4),thud(.16,70),-21,-.4+i*.05)     # walking
for t in(23.0,23.35,23.8):put(fx,t,splash(.8),-13)
put(fx,24.0,rush(1.3,600),-17)
for i in range(4):put(fx,25.41+i*.42,pp(420+i*110,.13),-14,-.6+i*.4)
for i in range(7):put(fx,27.75+i*.11,pp(500+i*70,.09),-18,-.6+i*.2)
for i in range(6):put(fx,28.95+i*.05,click(),-12)
for t,f in((29.65,90),(30.35,70),(31.9,55)):put(fx,t,thud(.7,f),-12)
put(fx,34.0,song(3.2,58,65,55),-9)
put(fx,39.6,song(2.0,62,67,64),-17);bubbles(40.2,42.4,6,-15)
put(fx,44.1,pp(240,.2),-11);bubbles(43.1,46.4,4,-20,600)
for i in range(14):put(fx,50.45+i*.25,click(),-21)
bubbles(54.5,55.4,16,-12,420)
put(fx,55.4,rush(1.6,700),-15);put(fx,56.55,spout(1.5),-6,.25)
put(fx,58.0,whoosh(.7,900),-12);put(fx,59.0,whoosh(1.6,800),-13);put(fx,63.2,whoosh(.6,900),-17)
for i in range(12):put(fx,66.7+i*.14,pp(760+i*40,.07),-20,R.uniform(-.5,.5))
put(fx,74.6,rush(2.0,500),-16);bubbles(75.0,79.0,3,-19,300)
for i in range(16):put(fx,75.0+i*.33,click(),-23,.6)
put(fx,83.45,crackle(1.0,40),-9);put(fx,84.0,thud(.6,52),-12)
for i in range(3):put(fx,86.3+i*1.2,whoosh(1.0,1300),-22)
put(fx,92.1,patter(1.1,60,2600),-9)
put(fx,97.6,rush(1.0,400),-19)
for i in range(4):put(fx,99.1+i*.18,ping(700+i*160,.3),-13,.4)
for i in range(9):put(fx,104.8+i*.7,pp(380+(i%3)*60,.06),-24)
put(fx,113.9,rumble(2.0,.5,.7,65),-9);put(fx,114.4,thud(.5,44),-13)
bubbles(116.9,118.6,6,-20,700)
for i in range(5):put(fx,117.4+i*.28,click(),-14,-.6+i*.3)
put(fx,123.3,rush(1.0,1100),-12,-.5)
for t in(128.9,130.6,131.4):put(fx,t,whoosh(.8,900),-14)
put(fx,133.4,song(1.8,50,57,52),-18,-.4)
for i in range(7):put(fx,134.2+i*.16,click(),-18,-.4)
put(fx,142.0,pp(230,.22),-12);put(fx,143.3,patter(1.4,45,1800),-13)
put(fx,148.9,rush(3.0,700),-15);put(fx,152.5,rush(1.5,1200),-8);put(fx,152.6,low(31,1.4,.4,.5),-6);put(fx,154.15,pp(200,.25),-9)
put(fx,156.2,rush(3.0,2200),-13);bubbles(156.5,159.0,5,-19,520)
put(fx,165.0,rumble(2.8,1.2,.8,90),-17)
put(fx,169.5,thud(.3,90),-18)
for i in range(6):put(fx,170.5+i/3.4,ping(900,.6),-15,.2)
for i in range(int((179.8-173.4)*4.2)):put(fx,173.4+i/4.2,click(),-10,.15)
for i in range(8):put(fx,180.1+i/2.2,click(),-12,-.5)
for t,f,p in((180.9,1900,.1),(182.0,1350,.7),(182.7,900,.1),(183.6,1500,.3)):put(fx,t,ping(f,.9),-11,p)
for i in range(20):put(fx,185.3+i*.14,ping(600+i*55,.25),-22,-.3+i*.03)
put(fx,191.4,song(2.6,50,60,53),-7,-.2);put(fx,193.4,song(2.2,64,57,62),-11,.3);put(fx,195.0,song(3.0,46,55,49),-10);put(fx,199.0,song(3.2,55,62,57),-13,-.3);put(fx,202.4,song(2.2,59,52,54),-18,.4)
put(fx,210.3,thud(.15,180),-12,.4);put(fx,210.32,click(),-9,.4);bubbles(210.4,210.9,16,-13)
for i in range(6):put(fx,212.0+i*.75,ping(440-i*34,.3),-18,.6)        # air gauge draining
put(fx,219.6,low(50,1.0,.3,.5),-12);put(fx,222.6,low(45,1.1,.4,.5),-12)
for i in range(6):put(fx,224.0+i*.42,ping(2100+R.uniform(-300,300),.4),-26,-.5)
put(fx,227.4,low(32,2.2,.6,.9),-7);put(fx,227.5,whoosh(1.6,500),-13,.7);put(fx,229.6,whoosh(1.2,800),-14,.5)
put(fx,231.6,spout(1.3),-9,.2)
for i in range(12):put(fx,233.4+i*.22,click(),-17)
put(fx,234.6,whoosh(.8,1200),-13)
for t in(236.1,238.0,240.0):put(fx,t,rush(1.8,420),-20)
put(fx,238.6,ping(1700,.12),-22,.5);put(fx,238.78,ping(1500,.14),-23,.5)
put(fx,242.4,song(2.4,60,65,62),-16,-.2)
for t in(244.4,244.6,244.8):put(fx,t,pp(700,.1),-17)
bubbles(249.4,250.1,14,-16);put(fx,250.9,thud(.3,110),-20);put(fx,251.0,whoosh(1.4,600),-18);put(fx,252.95,spout(.9),-13,.3)
put(fx,254.8,rush(1.6,380),-13,-.3)
for i,t in enumerate((260.45,261.25,262.05)):put(fx,t,pp(420+i*120,.14),-13,-.5+i*.5)
put(fx,264.45,song(1.1,67,72,69,vib=8),-17,-.6);put(fx,265.65,song(1.1,55,52,58,vib=3),-17,.6)
bubbles(268.4,270.2,22,-13,330)
put(fx,272.2,rush(3.0,1500),-22);put(fx,275.5,pp(300,.2),-12,-.5);put(fx,278.2,pp(360,.2),-12,.5)
put(fx,282.9,song(3.6,53,60,57),-10)
for i in range(24):put(fx,286.9+R.uniform(0,2.6),pp(600+R.uniform(0,900),.07),-23,R.uniform(-.8,.8))
put(fx,292.5,rush(.8,900),-13);put(fx,294.55,spout(1.0),-11,.3);bubbles(295.2,296.8,10,-18,240)
for i in range(30):put(fx,303.7+R.uniform(0,2.2),pp(700+R.uniform(0,900),.06),-23,R.uniform(-.8,.8))
put(fx,308.3,whoosh(1.4,1600),-13)
bubbles(312.0,315.3,9,-17,620)
put(fx,313.0,rush(1.2,500),-21);put(fx,316.0,song(4.4,57,64,69),-10);bubbles(316.0,319.5,3,-19,420)
put(fx,322.2,song(3.2,62,57,53),-13)
SILENCE.append((281.75,282.4))
