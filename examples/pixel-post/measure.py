from pathlib import Path
import json,datetime,subprocess,sys,tiktoken
base=Path('examples/pixel-post')
enc=tiktoken.get_encoding('o200k_base')
def tokens(t):return len(enc.encode_ordinary(t))
def count(name):return tokens((base/name).read_text())
def elapsed(pair):
 a,b=[datetime.datetime.strptime(v,'%Y-%m-%d %H:%M:%S UTC') for v in pair]
 return (b-a).seconds
times=json.loads((base/'times.json').read_text())
rows=[]
for i in range(1,4):
 raw,compact=f'direct{i}.cjs',f'reuse{i}.txt'
 rows.append(dict(minute=i,object_tokens=count(raw),cue_tokens=count(compact),object_seconds=elapsed(times[raw]),cue_seconds=elapsed(times[compact])))
tech=['visuals.cjs','station.cjs']
print(rows)
print('totals',[sum(r[k] for r in rows) for k in rows[0] if k!='minute'])
wrappers={name:dict(tokens=count(name),seconds=elapsed(times[name])) for name in ['control.cjs','episode.cjs']}
print('wrappers',wrappers)
if len(sys.argv)>1: print('2.0 adapted art',[tokens((Path(sys.argv[1])/base/f).read_text()) for f in tech])
print('art',[count(f) for f in tech])
print('engine',[(k,tokens(Path('scripts/'+k+'.cjs').read_text())) for k in ['library','director','shelf']])
print('script',count('pilotvoice.txt'))
print('table',tokens(subprocess.check_output(['node','scripts/library.cjs','technology']).decode()))
print('manifest',tokens(Path('scripts/library.cjs').read_text()))
print('full sources',sum(tokens(p.read_text()) for p in Path('scripts').glob('[a-z]*.cjs') if not p.name.endswith('.test.cjs')))
print('rows',subprocess.check_output(['node','-e','const {entries}=require("./scripts/library.cjs");console.log(JSON.stringify(Object.fromEntries([...new Set(entries.map(x=>x.group))].map(g=>[g,entries.filter(r=>r.group===g).length]))))']).decode())
(base/'results.json').write_text(json.dumps({'tokenizer':'o200k_base','timing':'UTC whole seconds','passes':rows,'wrappers':wrappers,'visual_modules':{f:count(f) for f in tech}},indent=2)+'\n')
