"""Generate original sound cues for signal using Python 3, no external samples."""
import wave,math,random,sys,array
rate=48000
audio=[0.0]*(10*rate)
rng=random.Random(13)
def tone(frame,hz,secs,amp,noise=0,bend=0):
    start=round(frame*rate/30)
    for j in range(min(int(rate*secs),len(audio)-start)):
        t=j/rate
        env=min(1,t*900)*math.exp(-6*t/secs)
        audio[start+j]+=amp*env*((1-noise)*math.sin(math.tau*(hz*t+bend*t*t))+noise*rng.uniform(-1,1))
for n,h in [(0,330),(36,247),(99,294),(153,392),(196,440),(260,494)]:
    for k in (1,1.5,2,2.5):
        tone(n,k*h,2.3,.037/k)
tone(6,960,.24,.07,.17,-1600)
for n in [12,15]:
    tone(n,176,.3,.28,.62)
    tone(n,1760,.31,.076)
tone(36,85,1.3,.12,.22)
for n,h in [(91,495),(95,580),(99,740)]:
    tone(n,h,.23,.11,0,840)
tone(154,245,.48,.066,.15,180)
for n in [172,181,190,199,205]:
    tone(n,136,.16,.16,.42,-130)
    tone(n+1,81,.11,.12,.28)
tone(196,895,.15,.06)
tone(257,240,.21,.09,.87,550)
for n in [266,274,282]:
    tone(n,940,.22,.1,0,180)
    tone(n,1880,.24,.04)
for n in [285,291,297]:
    tone(n,426,.2,.11,.18,-540)
with wave.open(sys.argv[1],'wb') as out:
    out.setparams((1,2,rate,0,'NONE','NONE'))
    data=array.array('h',(int(32000*x*min(1,(len(audio)-i)/900)) for i,x in enumerate(audio)))
    if sys.byteorder!='little':data.byteswap()
    out.writeframes(data.tobytes())
