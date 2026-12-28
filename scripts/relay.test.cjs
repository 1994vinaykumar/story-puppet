const assert=require('node:assert/strict')
const {anchor,transfer}=require('./transfer.cjs')
const {shots,spark,hand,socket}=require('./relay.cjs')
assert.throws(()=>transfer(hand,socket,9,9))
assert.ok(Math.abs(anchor([3,5,Math.PI/2,2],3,0)[1]-11)<1e-8)
assert.equal(shots.length,300)
for(let n=0;n<300;n++){
  const a=spark(n)
  if(n<=90)assert.deepEqual(a,hand(n))
  if(n>=144)assert.deepEqual(a,socket(n))
  if(n>0)assert.ok(Math.hypot(...a.map((x,i)=>x-spark(n-1)[i]))<12,'jump '+n)
  if(n<182||n>=215){
    const {x,y,screenX,screenY,zoom}=shots[n]
    const cx=screenX+(a[0]-x)*zoom,cy=screenY+(a[1]-y)*zoom
    assert.ok(Math.min(cx,1280-cx,cy,720-cy)>27*zoom,'cropped star '+n)
  }
}
