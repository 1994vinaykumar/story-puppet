const test=require('node:test')
const assert=require('node:assert/strict')
const {lids,reaction,pressure,stride}=require('./motion.cjs')
const {c}=require('./stage.cjs')
const scenes=require('./catalog.cjs')
test('eyes lead head and gesture, with a delayed second actor',()=>{
 const at=n=>reaction(n,{cue:20})
 assert.equal(at(23).gaze,1)
 assert.equal(at(23).head,0)
 assert.ok(at(26).head>0)
 assert.equal(at(26).gesture,0)
 assert.equal(at(30).head,1)
 assert.equal(at(35).gesture,1)
 assert.ok(at(30).pop<0)
 assert.equal(at(42).pop,0)
 assert.deepEqual(at(26),reaction(29,{cue:20,delay:3}))
 assert.deepEqual([8,9,10,11,12,13].map(n=>lids(n,[10])),[0,.5,1,1,.5,0])
 assert.deepEqual(pressure(2),pressure(1))
 assert.deepEqual(pressure(0),[1,1])
})
test('walks hold each support in both directions, including eased stops',()=>{
 for(const [from,to,count] of [[137,463,8],[1130,798,10],[152,487,8]]){
   let last=stride(from,to,0,count)
   for(let n=1;n<=600;n++){
     const u=n/600,now=stride(from,to,u*u*(3-2*u),count)
     assert.ok(now.feet.some(([x,h])=>h<1e-6))
     now.feet.forEach(([x,h],k)=>{
       const [prev,lift]=last.feet[k]
       if(h<1e-6&&lift<1e-6)assert.ok(Math.abs(x-prev)<1e-6)
       assert.ok(Math.abs(x-prev)<6)
     })
     last=now
   }
   assert.ok(last.feet.every(([x])=>x===to))
 }
})
test('mountain close-up keeps visible mouth ink through the turn',()=>{
 for(const n of [116,130,136,151]){
   scenes.mountain(n/30)
   const pixels=c.data()
   let ink=0
   for(let y=710;y<838;y++)for(let x=804;x<1040;x++){
     const i=(y*1920+x)*4
     if(pixels[i]<175&&pixels[i+1]<110)ink++
   }
   assert.ok(ink>180,'missing mouth at '+n)
 }
})
test('all catalogue outputs redraw consistently after seeking',()=>{
 for(const key of "court dice dog mountain signal journey window nightline locked reply relay hatch pixel-post".split(" "))assert.equal(typeof scenes[key],"function",key)
 for(const [name,draw] of Object.entries(scenes)){
  const frames=draw.frames||300
  assert.ok(Number.isInteger(frames)&&frames>0)
  draw(0)
  const first=Buffer.from(c.data())
  draw((frames-1)/30)
  assert.ok(!first.equals(c.data()),name+' is static')
  draw(0)
  assert.ok(first.equals(c.data()),name+' depends on the previous frame')
 }
})
