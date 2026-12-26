# instruments, effects, ducking, master. Your music and cues live in audio/score.py. output: audio/mix.wav (48 kHz stereo, -15 LUFS)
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
# room: short diffuse tail on music and effects
def verb(b,d=1.6,m=.22):
    L=int(d*SR);o=b.copy()
    for c in(0,1):
        ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*4.2);ir=lp(ir,3200);ir/=np.sqrt((ir**2).sum());n=1<<int(np.ceil(np.log2(N+L)));o[:,c]+=m*np.fft.irfft(np.fft.rfft(b[:,c],n)*np.fft.rfft(ir,n),n)[:N]
    return o
SILENCE=[]                                                       # score.py may fill this: [(start,end),...] music and effects fully off
exec(open('audio/score.py').read())
mus=verb(mus);fx=verb(fx,1.1,.14);g=np.ones(N);k=int(.05*SR)
for a,b in SILENCE:
    a,b=int(a*SR),min(N,int(b*SR));g[a:a+k]=np.linspace(1,0,k);g[a+k:b]=0;e=min(N-b,k*4)
    if e>0:g[b:b+e]=np.linspace(0,1,e)
mus*=g[:,None];fx*=g[:,None]
w=int(.04*SR);env=np.sqrt(np.convolve(vo**2,np.ones(w)/w,'same'));sp=env>.012;ref=np.sqrt((vo[sp]**2).mean())
hold=np.convolve(sp.astype(float),np.ones(int(.5*SR))/int(.5*SR),'same');dk=np.clip(hold*1.7,0,1)
mr=np.sqrt((mus[np.abs(mus).sum(1)>1e-4]**2).mean())
M=mus*(ref/mr)*(10**((-7.5-1.5*dk)/20))[:,None];F=fx*ref*1.6*(10**(-4.0*dk/20))[:,None]
out=vo[:,None]+M+F;out/=np.abs(out).max()/.85;sf.write('audio/premix.wav',out,SR)
print('voice/music under speech dB',round(20*np.log10(ref/(np.sqrt((M[dk>.95]**2).mean())+1e-9)),1),'| voice/fx',round(20*np.log10(ref/(np.sqrt((F[dk>.95]**2).mean())+1e-9)),1))
L=float([l for l in subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','audio/premix.wav','-af','ebur128','-f','null','-'],stderr=subprocess.PIPE,text=True).stderr.splitlines() if 'I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-y','-v','error','-i','audio/premix.wav','-af',f'volume={-15-L:.2f}dB,alimiter=limit=0.78:attack=3:release=60:level=disabled','-ar','48000','audio/mix.wav'],check=True)   # fixed gain keeps real silence silent
