// Pass a point between moving parents. Match both velocities at the seams.
function anchor([x,y,r,z],u,v){
  const c=Math.cos(r)*z,s=Math.sin(r)*z
  return [x+c*u-s*v,y+s*u+c*v]
}
function transfer(source,target,start,end,lift=0){
  if(!(end>start))throw Error('Invalid flight interval')
  const a=source(start),b=target(end),dt=end-start
  const before=source(start-1),after=target(end+1)
  return n=>{
    if(n<=start)return source(n)
    if(n>=end)return target(n)
    const u=(n-start)/dt,v=1-u
    return a.map((x,i)=>x+(b[i]-x)*u*u*(1+2*v)
      +dt*u*v*(v*(x-before[i])-u*(after[i]-b[i]))
      -(i===1?16*lift*u*u*v*v:0))
  }
}
module.exports={anchor,transfer}
