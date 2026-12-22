# per-scene narration -> audio/vo/sNN.wav, real durations (ffprobe) -> timing.json. No time stretching.
import json,subprocess,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
VOICE,SPEED='af_heart',1.0
# [id, lead silence s, [text lines], tail silence s]   lines are joined with .28 s breaths
S=[('s01',1.2,["A girl in Lisbon sends her grandfather two words.","Good night."],.7),
('s02',.35,["He lives in Brazil, six thousand kilometers away.","You might think her message flies through space.","It doesn't."],.5),
('s03',.25,["It dives. Down the wall, under the street, and into the sea."],.75),
('s04',.3,["Almost everything we send between continents runs through cables on the ocean floor.","In the deep sea, they are only as thick as a garden hose."],.45),
('s05',.3,["Inside are threads of glass, thin as a hair.","Her words become flashes of light."],.6),
('s06',.3,["They race past mountains nobody has climbed, and animals nobody has named."],1.0),
('s07',.35,["About two hundred times a year, a cable breaks.","Then a ship sails out, and fishes for it in the dark, with a hook on a very long rope."],.5),
('s08',.3,["And people join the glass again, thread by thread."],.7),
('s09',.4,["All so that, faster than you can blink,","an old man can smile."],5.4)]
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
