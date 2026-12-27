const assert=require('node:assert/strict')
const coverage=require('./coverage.cjs')
const shot={name:'face',start:0,end:3,view:n=>({x:n,y:200,zoom:2,radius:50})}
assert.deepEqual(coverage([shot],3).map(v=>v.x),[0,1,2])
for(const start of [2,4])assert.throws(()=>coverage([shot,{...shot,start,end:6}],6),/gap/)
assert.throws(()=>coverage([shot],4),/length/)
assert.throws(()=>coverage([{...shot,view:n=>({...shot.view(n),screenX:150-10*n})}],3),/crops focus at 2/)
assert.throws(()=>coverage([{...shot,view:n=>({...shot.view(n),zoom:NaN})}],3),/Bad lens/)
