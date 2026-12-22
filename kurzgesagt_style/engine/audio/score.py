# EDIT: your own music and effects. times are film seconds. every effect needs a visible cause.
# put(bus, time, sound, gain_dB, pan)   buses: mus, fx
# music: chord(t,length,(midi notes),dB) pad pluck bell low drum     effects: crackle rumble patter thud scrape pp (label pop) lp/hp noise
chord(.2,3.5,(50,57,62,65),-4)
put(mus,1.0,pluck(74,1.4),-6)
put(mus,2.2,bell(69),-6,.3)
# SILENCE.append((10.0,11.5))
