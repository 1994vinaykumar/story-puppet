"""Synthesize the two companion soundtracks in the chosen folder."""
from pathlib import Path
import math, wave, random, sys, array
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
sr=48000
rng=random.Random(41)
def hit(n,frequency,length,gain,noise=0,slide=0):
    start=round(n*sr/30)
    for i in range(min(int(sr*length),len(track)-start)):
        t=i/sr
        env=min(1,t*350)*math.exp(-5*t/length)
        track[start+i]+=env*gain*((1-noise)*math.sin(math.tau*t*(frequency+slide*t))+noise*rng.uniform(-1,1))
for name,seconds in [('window',5),('journey',10)]:
    track=[0.]*(seconds*sr)
    if name=='window':
        for n,h in [(1,330),(12,494),(26,659),(50,494),(71,587),(97,294),(99,440),(101,587),(134,330)]:
            hit(n,h,1.3,.073)
            hit(n,h*2,.4,.024)
        for n in (75,92,132,139):
            hit(n,160,.19,.043,.91,200)
        hit(96,110,.29,.14,.34,-110)
    else:
        rumble=0.
        for i in range(221*sr//30):
            rumble=.967*rumble+.033*rng.uniform(-1,1)
            track[i]=(.38*rumble+.017*math.sin(2*math.pi*60*i/sr))*min(1,i/2500,(221*sr//30-i)/12000)
        for n in range(0,220,13):
            hit(n,86,.19,.092,.22)
            hit(n+3,121,.12,.068,.15)
        for n in [1,6,170,175,188,196,220,225,231,237]:
            hit(n,659 if n%2 else 988,.65,.048)
        for k,h in enumerate([196,294,392,494,587,784,988]):
            hit(246+k*3,h,2.8,.068)
    with wave.open(str(out/(name+'.wav')),'wb') as w:
        w.setparams((1,2,sr,0,'NONE','NONE'))
        data=array.array('h',(int(v*31000*min(1,(len(track)-i)/4000)) for i,v in enumerate(track)))
        if sys.byteorder!='little':data.byteswap()
        w.writeframes(data.tobytes())
