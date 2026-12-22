# original score + effects, synthesised. narration first, everything else is placed around it. output: audio/mix.wav (48 kHz stereo, -15 LUFS)
import numpy as np,json,subprocess,soundfile as sf
SR=48000;rng=np.random.default_rng(79);TM=json.load(open('timing.json'));TOT=TM['total'];N=int(TOT*SR)
v,r0=sf.read('audio/narration.wav');vo=np.interp(np.arange(N)/SR,np.arange(len(v))/r0,v,right=0)
def lp(x,f,o=1):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**2)**o,len(x))
hp=lambda x,f,o=1:x-lp(x,f,o)
T=lambda d:np.arange(int(d*SR))/SR;nz=lambda d:rng.standard_normal(int(d*SR));nm=lambda x:x/(np.abs(x).max()+1e-9)
mus=np.zeros((N,2));fx=np.zeros((N,2))
def put(b,t,x,db=0,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)]
    if i<0 or not len(x):return
    g=10**(db/20);b[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.41;b[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.41
hz=lambda m:440*2**((m-69)/12)
def fade(x,a,b):
    n=len(x);e=np.ones(n);A,B=min(n,int(a*SR)),min(n,int(b*SR));e[:A]*=np.sin(np.linspace(0,np.pi/2,A))**2;e[n-B:]*=np.cos(np.linspace(0,np.pi/2,B))**2;return x*e
def pad(m,d,a=1.2,b=1.4,cut=1100):
    t=T(d);o=sum(k*np.sin(2*np.pi*hz(m)*h*dt*t+p) for h,k in((1,1),(2,.32),(3,.12)) for dt,p in((1,0),(1.0035,1.3),(.9967,2.1)));return fade(lp(o,cut),a,b)*.12
def pluck(m,d=1.1,br=1.):                                       # lyre-like string
    t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t*(1+.0004*h*h))*np.exp(-t*(2.6+h*1.7))/h**(1.25/br) for h in range(1,9))*(1-np.exp(-t*900))*.22
def bell(m,d=3.2):
    t=T(d);f=hz(m);return sum(k*np.sin(2*np.pi*f*h*t)*np.exp(-t*q) for h,k,q in((1,1,1.3),(2.01,.35,2.2),(3.02,.16,3.4),(4.9,.06,5)))*(1-np.exp(-t*300))*.2
def low(m,d,a=.4,b=.8):
    t=T(d);return fade(np.sin(2*np.pi*hz(m)*t)+.35*np.sin(4*np.pi*hz(m)*t),a,b)*.24
def drum(d=.5,f=62):
    t=T(d);return np.sin(2*np.pi*(f*t+26*(1-np.exp(-t*22))/22*2))*np.exp(-t*8)*.7
def chord(t,d,ms,db,**k):
    for i,m in enumerate(ms):put(mus,t,pad(m,d,**k),db,(-.5,.5,-.2,.3)[i%4])
# 1 oven: warm, close
chord(.2,7.2,(50,57,62,65),-4,a=1.8);put(mus,.4,low(38,6.6,1.5,.8),-6)
for t,m in((1.0,74),(2.2,77),(3.3,76),(4.3,69),(5.2,74)):put(mus,t,pluck(m,1.6),-6,.3)
put(mus,5.86,low(33,1.6,.01,1.2),-1)
# 2 street: light 3+3+2 lyre pattern, major with raised fourth
bt=.2;t=7.15;P=((62,69,74,78),(60,67,72,76),(57,64,69,73),(62,69,74,80));i=0
while t<14.9:
    c=P[int((t-7.15)/1.6)%4];k=i%8
    if k in(0,3,6,2,5):put(mus,t,pluck(c[(i*3)%4]+(12 if k in(2,5) else 0),.9,1.1),-6-(2 if k in(2,5) else 0),(-.4,.4)[i%2])
    if k==0:put(mus,t,low(c[0]-24,1.5,.02,.6),-8)
    if k in(0,3,6) and t<13:put(fx,t,lp(nz(.05)*np.exp(-T(.05)*90),2600),-21,.2)
    i+=1;t+=bt
for j,t in enumerate((7.15,8.75,10.35,11.95,13.55)):chord(t,2.2,P[j%4][:3],-13,a=.5,b=.8)
# 3 eruption: floor drops, slow pulse
put(mus,15.2,low(26,1.6,1.2,.15),-2)
for j,(t,ms) in enumerate(((16.55,(38,45,50,53)),(18.7,(36,43,48,51)),(20.9,(34,41,46,53)))):chord(t,2.9,ms,1,a=.05 if j==0 else .7,b=1.2,cut=800)
for t in np.arange(17.4,26.6,.72):put(mus,t,drum(),-5)
# 4 map, 5 stones: minor ostinato
for j,(t,ms) in enumerate(((22.8,(43,50,55,58)),(25.0,(41,48,53,56)),(27.0,(38,45,50,57)),(29.2,(36,43,48,55)),(31.4,(34,41,46,53)),(33.5,(33,40,45,52)))):chord(t,2.8,ms,-3,a=.7,b=1.1,cut=900)
t=22.9;i=0
while t<35.2:
    put(mus,t,pluck((62,65,69,65,60,65,69,72)[i%8]-(12 if t>31 else 0),.8,.8),-11,(-.5,.5)[i%2]);i+=1;t+=.36
# 6 roofs: tight pulse, then two held notes for the couple who stay
for t in np.arange(37.05,40.0,.26):put(mus,t,drum(.24,74),-8)
chord(37.05,3.3,(38,45,50,53),-1,a=.1,b=.6,cut=900);put(mus,38.5,pad(69,2.0,.5,.9,1600),-3,.3);put(mus,39.1,pad(65,1.5,.4,.8,1600),-4,-.2)
# 7 sunrise: one long rise, cut dead
chord(40.4,5.75,(26,38,45,51),2,a=2.4,b=.04,cut=700);x=T(4.4);put(mus,41.7,fade(np.sin(2*np.pi*np.cumsum(hz(50)*2**(x/4.4*.58))/SR)*.13,3.2,.03),-1)
# 8 after: single bells, much air
for t,m in((49.2,62),(51.95,69),(52.35,74),(55.2,65),(56.6,69),(57.6,72),(58.75,64),(59.75,74),(60.3,77),(60.9,81)):put(mus,t,bell(m),-5,rng.uniform(-.35,.35))
chord(51.3,3.8,(50,57,62),-8,a=1.5,b=1.4);chord(55.0,4.6,(46,53,58,62),-7,a=1.6,b=1.6);chord(59.0,3.2,(50,57,62,66),-5,a=1.2,b=2.0)
# ---------- effects: only for visible events ----------
def crackle(d,r=13):
    o=np.zeros(int(d*SR))
    for _ in range(int(d*r)):
        a=int(rng.random()*(d-.03)*SR);k=int(rng.uniform(.003,.014)*SR);o[a:a+k]+=rng.standard_normal(k)*np.exp(-np.arange(k)/k*5)*rng.random()
    return lp(hp(o,500),5200)
def rumble(d,a,b,f=85):return fade(lp(nz(d),f,2),a,b)
def patter(d,r,f=3000):
    o=np.zeros(int(d*SR));k=int(.02*SR);e=np.exp(-np.arange(k)/SR*260)
    for _ in range(int(d*r)):
        a=int(rng.random()*(len(o)-k));o[a:a+k]+=np.sin(2*np.pi*rng.uniform(700,f)*np.arange(k)/SR)*e*rng.random()**2
    return o
def thud(d=.6,f=58):t=T(d);return np.sin(2*np.pi*f*t*np.exp(-t*1.4))*np.exp(-t*9)+.4*lp(nz(d),900)*np.exp(-t*24)
def scrape(d):return fade(lp(hp(nz(d),260),1500)*(.55+.45*np.abs(np.sin(2*np.pi*9*T(d)+3*np.sin(T(d)*5)))),.08,.12)
pp=lambda f=520,d=.11:np.sin(2*np.pi*(f*T(d)+900*T(d)**2))*np.exp(-T(d)*36)
put(fx,.25,fade(nm(crackle(5.7)),.6,.3),-13,.25);put(fx,2.75,nm(scrape(1.15)),-25);put(fx,5.02,nm(scrape(.82)),-17);put(fx,5.84,nm(thud()),-6);put(fx,7.02,nm(scrape(.55)),-25)
crowd=lp(hp(nz(5.6),220),900)*(.6+.4*np.sin(2*np.pi*1.7*T(5.6))*np.sin(2*np.pi*.61*T(5.6)));put(fx,7.25,fade(nm(crowd),.5,1.6),-25)
for t in np.arange(7.3,11.9,.3):put(fx,t,lp(nz(.05)*np.exp(-T(.05)*80),1100),-22,.1)
for t in(12.6,13.3,14.2):put(fx,t,fade(np.sin(2*np.pi*np.cumsum(2700+500*np.sin(2*np.pi*13*T(.16)))/SR),.02,.06),-32,.5)
put(fx,15.7,nm(rumble(1.0,.7,.05)),-11);put(fx,16.5,nm(thud(1.5,40)),-1);put(fx,16.5,nm(rumble(6.2,.01,4.0,110)),-7);put(fx,16.5,nm(lp(nz(1.4),1600)*np.exp(-T(1.4)*4)),-10)
put(fx,17.35,fade(nm(lp(hp(nz(1.2),200),1400)),.75,.4),-21)
put(fx,18.95,pp(),-19);put(fx,29.62,pp(600),-20,.4);put(fx,28.55,nm(patter(.03,60,1300)),-15,-.4);put(fx,23.4,pp(440),-20);put(fx,20.6,fade(nm(lp(hp(nz(2.0),300),1100)),1.0,.9),-29,.4)
put(fx,22.95,fade(nm(lp(hp(nz(3.4),180),760)*(.6+.4*np.sin(2*np.pi*.55*T(3.4)))),.8,.5),-22)
put(fx,26.95,fade(nm(patter(3.85,38)),.3,.1),-19);put(fx,27.95,nm(patter(.03,60,1500))+0,-13,.3);put(fx,30.58,nm(patter(.03,60,1500)),-16,.3)
put(fx,30.78,fade(nm(patter(4.7,95)),.1,.25),-16);put(fx,30.78,fade(nm(lp(nz(4.7),420)),.4,.4),-24)
put(fx,35.8,nm(scrape(.5))*np.linspace(.2,1,int(.5*SR)),-19);put(fx,36.3,nm(hp(nz(.12),900)*np.exp(-T(.12)*40)),-8);put(fx,36.34,nm(thud(.9,48)),-4);put(fx,36.45,fade(nm(patter(.75,170,1800)),.05,.35),-9);put(fx,36.6,nm(thud(.7,64)),-8)
put(fx,37.05,fade(nm(patter(2.95,70)),.05,.4),-20);put(fx,37.05,fade(nm(crackle(1.7,16)),.05,.4),-20,.5)
for i,t in enumerate(np.arange(37.08,39.9,.13)):put(fx,t,lp(nz(.045)*np.exp(-T(.045)*85),700),-15-(4 if t>38.6 else 0),(-.4,.1,.4)[i%3])
s=T(4.55);put(fx,41.6,nm(rumble(4.55,3.4,.02,190)*(s/4.55)**1.3),-4);put(fx,43.2,nm(lp(nz(2.95),900)*(T(2.95)/2.95)**2.2),-13)
put(fx,46.6,fade(nm(lp(nz(1.7),260)),.8,.8),-38)
put(fx,50.7,nm(scrape(.5)),-22);put(fx,51.32,nm(scrape(.72)),-14);put(fx,52.02,nm(thud(.5,70)),-14)
for i in range(16):put(fx,52.9+i*.053,lp(nz(.03)*np.exp(-T(.03)*150),2400),-22+i*.2)
put(fx,56.6,fade(nm(hp(crackle(1.2,60),3000)),.4,.6),-33);put(fx,59.0,fade(nm(hp(crackle(1.1,60),3000)),.3,.6),-34)
# room: short diffuse tail on music and effects
def verb(b,d=1.6,m=.22):
    L=int(d*SR);o=b.copy()
    for c in(0,1):
        ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*4.2);ir=lp(ir,3200);ir/=np.sqrt((ir**2).sum());n=1<<int(np.ceil(np.log2(N+L)));o[:,c]+=m*np.fft.irfft(np.fft.rfft(b[:,c],n)*np.fft.rfft(ir,n),n)[:N]
    return o
mus=verb(mus);fx=verb(fx,1.1,.14);a,b=int(46.16*SR),int(48.9*SR);k=int(.05*SR)      # hard cut to silence after the wave
g=np.ones(N);g[a:a+k]=np.linspace(1,0,k);g[a+k:b]=0;g[b:b+k*4]=np.linspace(0,1,k*4);mus*=g[:,None];g2=np.ones(N);g2[a:a+k]=np.linspace(1,0,k);g2[a+k:int(46.55*SR)]=0;fx*=g2[:,None]
w=int(.04*SR);env=np.sqrt(np.convolve(vo**2,np.ones(w)/w,'same'));sp=env>.012;ref=np.sqrt((vo[sp]**2).mean())
hold=np.convolve(sp.astype(float),np.ones(int(.5*SR))/int(.5*SR),'same');dk=np.clip(hold*1.7,0,1)
mr=np.sqrt((mus[np.abs(mus).sum(1)>1e-4]**2).mean())
M=mus*(ref/mr)*(10**((-5.5-5.0*dk)/20))[:,None];F=fx*ref*2.6*(10**(-4.0*dk/20))[:,None]
out=vo[:,None]+M+F;out/=np.abs(out).max()/.85;sf.write('audio/premix.wav',out,SR)
a0,a1=int(46.7*SR),int(48.4*SR);print('silence window dBFS',round(20*np.log10(np.sqrt((out[a0:a1]**2).mean())+1e-9),1),'| voice/music under speech dB',round(20*np.log10(ref/np.sqrt((M[dk>.95]**2).mean())),1),'| voice/fx',round(20*np.log10(ref/np.sqrt((F[dk>.95]**2).mean())),1))
L=float([l for l in subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','audio/premix.wav','-af','ebur128','-f','null','-'],stderr=subprocess.PIPE,text=True).stderr.splitlines() if 'I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-y','-v','error','-i','audio/premix.wav','-af',f'volume={-15-L:.2f}dB,alimiter=limit=0.82:attack=3:release=60:level=disabled','-ar','48000','audio/mix.wav'],check=True)   # fixed gain keeps real silence silent
