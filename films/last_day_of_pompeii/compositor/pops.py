# single-frame glitches: a frame that differs from both neighbours far more than they differ from each other
import subprocess,numpy as np
p=subprocess.run(['ffmpeg','-v','error','-i','out/last_day_of_pompeii.mp4','-vf','scale=320:180','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE).stdout
x=np.frombuffer(p,np.uint8).reshape(-1,180,320).astype(float);d=np.abs(np.diff(x,axis=0)).mean((1,2));d2=np.abs(x[2:]-x[:-2]).mean((1,2))
print('frames',len(x),'| identical neighbours (diff<0.01):',int((d<.01).sum()),'| one-frame flashes:',[i+1 for i in range(len(d2)) if min(d[i],d[i+1])>6 and d2[i]<.4*min(d[i],d[i+1])])
print('hard changes:',[(i+1,round((i+1)/30,2),round(v)) for i,v in enumerate(d) if v>22 and v>3*np.median(d[max(0,i-6):i+7])])
