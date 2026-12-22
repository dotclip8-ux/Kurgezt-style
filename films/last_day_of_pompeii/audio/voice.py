# per-scene narration -> audio/vo/sNN.wav, real durations (ffprobe) -> timing.json. No time stretching.
import json,subprocess,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
VOICE,SPEED='af_heart',1.0
# [id, lead silence s, [text lines], tail silence s]   lines are joined with .28 s breaths
S=[('s01',1.6,["A baker in Pompeii puts his bread into the oven.","He will never take it out."],.9),
('s02',.35,["It is a normal day. Twelve thousand people shop, argue, and eat lunch.","The mountain above them is just a mountain."],.55),
('s03',.35,["Around one o'clock, it opens.","Ash and rock shoot thirty kilometers up. Three times higher than a passenger jet."],.5),
('s04',.25,["The wind carries the cloud southeast. Right over the city."],.45),
('s05',.35,["And then, it rains stones. Each one is light as popcorn. But they do not stop.","By midnight, they are as deep as a child is tall."],.45),
('s06',.25,["Roofs begin to break. Most people run.","Some decide to wait."],.7),
('s07',.5,["At sunrise, a wave of burning ash rolls down the mountain.","Faster than anyone can run."],2.4),
('s08',.6,["Almost eighteen hundred years later, someone opens the oven.","Eighty-one loaves, black as coal.","We don't know the baker's name.","We only know that lunch was never served."],3.0)]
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
