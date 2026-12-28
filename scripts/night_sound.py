"""Original 10-second stereo cue sheet. Usage: python3 scripts/night_sound.py night.wav"""
import math,random,sys,array,wave
sr=48000
length=sr*10
channels=[[0.0]*length for _ in range(2)]
rng=random.Random(105)
def cue(frame,freq,seconds,level,attack=.01,release=.15,pan=0,travel=0,bend=0,noise=0):
    first=int(sr*frame/30)
    phase=0
    smooth=0
    for i in range(min(int(sr*seconds),length-first)):
        t=i/sr
        u=t/seconds
        phase+=math.tau*(freq+bend*math.sin(u*math.pi))/sr
        smooth=.78*smooth+.22*rng.uniform(-1,1)
        sample=(math.sin(phase)+.18*math.sin(phase*2.002))*(1-noise)+smooth*noise
        signal=sample*level*min(1,t/attack,(seconds-t)/release)
        direction=pan+travel*u
        channels[0][i+first]+=signal*(1-direction)
        channels[1][i+first]+=signal*(1+direction)
if sys.argv[2:]==['relay']:
    cue(0,73.42,10,.036,.5,1.4,noise=.42)
    for f in range(60,290,13):
        cue(f,98,.18,.048,.009,.16,-.7+f/220,noise=.72)
    for f,h in [(4,587.33),(19,880),(64,739.99),(84,880)]:
        cue(f,h,1.6,.034,.012,1.56,-.4)
    cue(90,293.66,1.78,.053,.34,.6,-.4,.81,130,.24)
    cue(110,110,2.15,.054,.62,.94,.54,-.22,40)
    for j,h in enumerate([587.33,880,1174.66,1318.51,1479.98,1760]):
        cue(144+5*j,h,1.92,.062/(1+j*.3),.008,1.89,.15+.11*j)
    for j,h in enumerate([73.42,146.83,220,293.66,369.99,440]):
        cue(178+6*j,h,4.1,.043/(1+j*.2),.48,1.75,.3*(-1)**j)
    for f,h in [(215,220),(238,440),(255,587.33)]:
        cue(f,h,1.43,.042,.32,.9,.7,-.9,46)
else:
    cue(0,59,4.52,.046,.25,.42,bend=4,noise=.62)
    for f in range(1,129,13):
        cue(f,78,.16,.098,.006,.15,noise=.58)
        cue(f+3,120,.11,.056,.004,.102,noise=.65)
    for f in [9,33,57,81,105]:
        cue(f,148,.28,.067,.09,.19,.85,-1.7,noise=.96)
    for f in [43,51,61]:
        cue(f,880*(1 if f==43 else 1.5 if f==51 else 2),1.36,.024,.004,1.35,.54,-.18)
    cue(62,295,.33,.074,.09,.23,-.4,noise=.92)
    cue(85,220,1.49,.023,.44,1,0,0,5)
    cue(112,494,.63,.025,.01,.62,.33)
    cue(128,67,2.7,.082,.6,2,.62,-.94,22,.29)
    cue(140,182,3.66,.045,.65,1.8,.56,-1.25,42)
    for j,h in enumerate([98,147,196,246.94,293.66,369.99,440]):
        cue(136+3*j,h,6-j*.14,.058/(1+j*.14),.36+.08*j,1.8,.3*(-1)**j)
    for j,h in enumerate([587.33,739.99,880,1174.66,1479.98]):
        cue(171+j*15,h,1.94,.028,.018,1.9,.54-.24*j)
    for f in [141,248]:
        cue(f,123,.65,.076,.25,.4,.8,-1.6,noise=.94)
peak=max(max(map(abs,c)) for c in channels)
buf=array.array('h')
for i in range(length):
    for c in channels:buf.append(round(25500*c[i]/peak*min(1,(length-i)/22000)))
if sys.byteorder!='little':buf.byteswap()
with wave.open(sys.argv[1],'wb') as w:
    w.setparams((2,2,sr,0,'NONE','NONE'))
    w.writeframes(buf.tobytes())
