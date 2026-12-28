from pathlib import Path
import subprocess as sp,wave,os
import tempfile
scratch=tempfile.TemporaryDirectory()
d=Path(scratch.name)
lines=Path('pilotvoice.txt').read_text().strip().splitlines()
assert len(lines)==24
with wave.open('guide.wav','wb') as out:
 out.setparams((1,2,48000,0,'NONE','NONE'))
 for i,line in enumerate(lines):
  for rate in (160,173,187,201,218):
   path=d/f'take{i}-{rate}.aiff'
   sp.run(['say','-v','Samantha','-r',str(rate),'-o',str(path),line],check=True)
   data=sp.check_output(['ffmpeg','-v','error','-i',str(path),'-af','highpass=f=70,alimiter=limit=0.9:level_in=1.35:level=false','-ar','48000','-ac','1','-f','s16le','-'])
   if len(data)<7.16*96000: break
  print(i+1,rate,round(len(data)/96000,2))
  assert 2*96000<len(data)<7.25*96000
  out.writeframes((bytes(12000)+data).ljust(720000,b'\0'))
