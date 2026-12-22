import json,numpy as np,subprocess
from faster_whisper import WhisperModel
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/narration.wav','-ar','16000','-ac','1','-f','f32le','-'],stdout=subprocess.PIPE).stdout,np.float32)
s,_=WhisperModel('small.en',compute_type='int8').transcribe(x,word_timestamps=True)
W=[(round(w.start,2),round(w.end,2),w.word.strip()) for y in s for w in y.words];json.dump(W,open('words.json','w'));print(' '.join(f'{a}:{w}' for a,b,w in W))
