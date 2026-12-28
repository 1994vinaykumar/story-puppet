const test=require('node:test')
const assert=require('node:assert/strict')
const {grip,toss}=require('./shared.cjs')
for(const key of ['hatch','hatch-b','hatch-c'])test.describe(key,()=>{
const {actor,egg,shots,cap,chirps}=require('./'+key+'.cjs')
const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b)
test('free wrist, partial blend, scaled and rotated contact, arc endpoints',()=>{
 const wrist=w=>grip([30,20,Math.PI/2,2],[3,0],[0,0],w)
 assert.deepEqual(wrist(0),[0,0])
 assert.deepEqual(wrist(.5),[15,13])
 assert.deepEqual(wrist(1),[30,26])
 for(const w of [NaN,-1,1.1])assert.throws(()=>wrist(w),RangeError)
 assert.throws(()=>toss(2,2,2,[0,0],[1,1],2),RangeError)
 assert.deepEqual(toss(3,1,5,[2,12],[6,8],4),[4,6])
})
test('hands lock to both sides of the rotating load and soles stay planted',()=>{
 assert.equal(shots.length,300)
 for(let n=0;n<300;n++)for(const j of [-1,1]){
   const {wrist,feet,shoulder}=actor(n,j)
   assert.deepEqual(feet,actor(0,j).feet)
   assert.ok(distance(shoulder,wrist)<164,'overreach '+n)
   if(n)assert.ok(distance(actor(n-1,j).wrist,wrist)<10,'jump '+n)
   if(n<24+2*j)continue
   const [x,y,a,z]=egg(n),dx=(wrist[0]-x)/z,dy=(wrist[1]-y)/z
   const c=Math.cos(a),s=Math.sin(a)
   assert.ok(distance([c*dx+s*dy,c*dy-s*dx],[105*j,68])<1e-8,'slide '+n)
   const shot=shots[n]
   if(shot.shot==='grip'||shot.shot==='crack'){
     assert.ok((Math.abs(wrist[0]-shot.x)+22)*shot.zoom<640)
     assert.ok((Math.abs(wrist[1]-shot.y)+20)*shot.zoom<360)
   }
 }
})
test('cap separates once, clears both heads and is outside the lens at removal',()=>{
 assert.deepEqual(cap(164).slice(0,2),egg(164).slice(0,2))
 for(let n=164;n<=184;n++){
   const [x,y,r]=cap(n)
   // Enclose the shell around local (0,-75), including the toothed edge.
   const centre=[x+75*Math.sin(r),y-75*Math.cos(r)]
   for(const j of [-1,1])assert.ok(distance(centre,actor(n,j).head)>144+100,'face '+n)
   if(n>164)assert.ok(y<cap(n-1)[1])
   if(n>=183)assert.ok(centre[1]+144<shots[n].y-360/shots[n].zoom)
 }
 assert.ok(chirps.every(n=>n>=201&&n+5<300))
})
})
