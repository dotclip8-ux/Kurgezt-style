# per-scene narration -> audio/vo/sNN.wav, real durations (ffprobe) -> timing.json. No time stretching.
import json,subprocess,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
VOICE,SPEED='af_heart',1.0
# [id, lead silence s, [text lines], tail silence s]   lines are joined with .28 s breaths
# EDIT: your own script. [id, silence before (s), [sentences], silence after (s)]
S=[('s01',1.0,["Write your first sentence here.","Then a short one."],.8),
('s02',.4,["Write the next idea here."],1.5)]
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin');t=0;out=[];full=[]
for id,lead,L,tail in S:
    P=[];marks=[];n=0
    for i,x in enumerate(L):
        a,sr=k.create(x,voice=VOICE,speed=SPEED,lang='en-us');nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-int(.03*sr)):nz[-1]+int(.09*sr)]
        if i: g=np.zeros(int(.34*sr));P.append(g);n+=len(g)
        marks.append([n/sr,x]);P.append(a);n+=len(a)
    w=np.concatenate(P);sf.write(f'audio/vo/{id}.wav',w,sr)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/vo/{id}.wav']))
    out.append(dict(id=id,t0=round(t,4),vo=round(t+lead,4),dur=d,t1=round(t+lead+d+tail,4),lines=[[round(t+lead+m,3),x] for m,x in marks]))
    full+=[np.zeros(int(lead*sr)),w,np.zeros(int(tail*sr))];t+=lead+d+tail
sf.write('audio/narration.wav',np.concatenate(full),sr);json.dump(dict(total=round(t,3),scenes=out),open('timing.json','w'),indent=1)
for o in out:print(o['id'],o['t0'],'->',o['t1'],'vo',round(o['dur'],2))
print('total',round(t,2))
