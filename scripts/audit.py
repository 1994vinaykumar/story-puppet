"""Scan every presented frame. Requires ffmpeg, ffprobe, Python 3 and numpy."""
import sys,json,subprocess as sp,numpy as np,csv,pathlib
file,start,length,out=sys.argv[1:]
start=float(start);end=start+float(length);out=pathlib.Path(out);out.mkdir(exist_ok=True,parents=True)
probe=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height:frame=best_effort_timestamp_time','-of','json',file]))
w,h=[probe['streams'][0][k] for k in ('width','height')]
ts=[float(f['best_effort_timestamp_time']) for f in probe['frames'] if start<=float(f['best_effort_timestamp_time'])<end]
with sp.Popen(['ffmpeg','-v','error','-i',file,'-vf',f'trim=start={start}:end={end}','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE) as proc,open(out/'frames.csv','w') as f:
 writer=csv.writer(f);writer.writerow(['frame','seconds','changed_percent','left','top','right','bottom'])
 prev=None;events=[]
 for i,t in enumerate(ts):
  a=np.frombuffer(proc.stdout.read(w*h*3),np.uint8).reshape(h,w,3)
  if prev is None:prev=a
  mask=np.any(np.abs(a.astype(np.int16)-prev)>30,axis=2)
  x=np.flatnonzero(mask.sum(0)>=3);y=np.flatnonzero(mask.sum(1)>=3)
  p=round(mask.mean()*100,4)
  writer.writerow([i,t,p,*([x[0],y[0],x[-1],y[-1]] if len(x)*len(y) else ['']*4)])
  if p>12:events.append(i)
  prev=a
 assert not proc.stdout.read(1) and proc.wait()==0
print(len(ts),'frames',ts[0],ts[-1],'large changes',events)
# Consecutive frames, row-major. The last sheet may include empty cells.
sp.run(['ffmpeg','-v','error','-n','-i',file,'-vf',f'trim=start={start}:end={end},scale=192:-2,tile=10x10:padding=1:margin=1','-fps_mode','passthrough','-q:v','2',str(out/'sheet-%04d.jpg')],check=True)
