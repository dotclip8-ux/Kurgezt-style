# use a recorded narration instead of the built-in voice. Writes the same files as voice.py: audio/narration.wav + timing.json. No time stretching.
#   one file per scene:           python audio/own_voice.py s01.wav s02.mp3 s03.m4a
#   one long file + scene starts: python audio/own_voice.py narration.mp3 0 12.5 20.1      (seconds where each scene begins)
import json,re,subprocess,sys,numpy as np,soundfile as sf
LEAD,GAP,TAIL,SR=.6,.35,1.5,24000                    # EDIT: silence before scene 1, between scenes, after the last scene (only for one file per scene)
A=sys.argv[1:];num=lambda s:re.fullmatch(r'\d+(\.\d+)?',s) is not None
F=[a for a in A if not num(a)];B=[float(a) for a in A if num(a)]
if not F or (B and len(F)>1) or B!=sorted(set(B)):sys.exit('give one file per scene, or one file followed by rising scene start times')
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ar',str(SR),'-ac','1','-f','f32le','-'],stdout=subprocess.PIPE)
    x=np.frombuffer(r.stdout,np.float32)
    if r.returncode or not len(x):sys.exit(f'cannot read {f}')
    return x
def voiced(x):                                       # first and last moment with sound
    nz=np.where(np.abs(x)>.01)[0]
    if not len(nz):sys.exit('a scene is silent: check its file or start time')
    return nz[0]/SR,(nz[-1]+1)/SR
out=[];ids=lambda i:f's{i+1:02d}'
if len(F)==1:
    x=load(F[0]);T=len(x)/SR;B=B or [0.]
    if B[0]!=0:B=[0.]+B
    if B[-1]>=T:sys.exit(f'a scene starts after the end of the audio ({T:.2f} s)')
    for i,a in enumerate(B):
        b=B[i+1] if i+1<len(B) else T;p,q=voiced(x[int(a*SR):int(b*SR)]);out.append(dict(id=ids(i),t0=round(a,4),vo=round(a+p,4),dur=round(q-p,4),t1=round(b,4),lines=[]))
else:
    P=[];t=0
    for i,f in enumerate(F):
        w=load(f);p,q=voiced(w);w=w[max(0,int((p-.03)*SR)):int((q+.09)*SR)];d=len(w)/SR;lead=LEAD if i==0 else 0;tail=TAIL if i==len(F)-1 else GAP
        out.append(dict(id=ids(i),t0=round(t,4),vo=round(t+lead,4),dur=round(d,4),t1=round(t+lead+d+tail,4),lines=[]));P+=[np.zeros(int(lead*SR),np.float32),w,np.zeros(int(tail*SR),np.float32)];t+=lead+d+tail
    x=np.concatenate(P);T=t
sf.write('audio/narration.wav',x,SR);json.dump(dict(total=round(T,3),scenes=out),open('timing.json','w'),indent=1)
for o in out:print(o['id'],o['t0'],'->',o['t1'],'vo',round(o['dur'],2))
print('total',round(T,2))
