const shots=[1,2,3].flatMap(i=>require('./direct'+i+'.cjs'))
const {layouts}=require('./station.cjs')
function draw(t){
 const global=Math.round(30*t)
 let n=global
 for(const [index,shot] of shots.entries()){
  if(n<shot.frames)return layouts[shot.layout]({...shot,index,n,global})
  n-=shot.frames
 }
 throw RangeError('Frame outside timeline')
}
draw.frames=shots.reduce((total,s)=>total+s.frames,0)
module.exports=draw
