"""Create a disposable control in a clean export of 2.0. Run from the 2.1 root."""
import sys,shutil
from pathlib import Path
target=Path(sys.argv[1])
catalog=target/'scripts/catalog.cjs'
text=catalog.read_text()
assert 'pixel-post' not in text and 'module.exports={' in text
src=Path('examples/pixel-post')
out=target/src
out.mkdir(exist_ok=True,parents=True)
for f in ['control.cjs','direct1.cjs','direct2.cjs','direct3.cjs']:
 shutil.copy(src/f,out/f)
for f in ['visuals.cjs','station.cjs']:
 s=(src/f).read_text().replace("const {resolve}=require('../../scripts/library.cjs')\n","")
 for key,module in [('reaction','motion'),('portrait','acting'),('cloud','stage'),('library','journey')]:
  s=s.replace("resolve('"+key+"')","require('../../scripts/"+module+".cjs')"+('.layers' if key=='library' else '')+'.'+key)
 assert 'resolve(' not in s
 (out/f).write_text(s)
catalog.write_text(text.replace("module.exports={","module.exports={\n 'pixel-post':require('../examples/pixel-post/control.cjs'),",1))
