// The curve guides define a single bent sleeve and a fixed grip.
const {g,at,path,oval,box}=require('./stage.cjs')
const ink='#2a2024',skin='#ffd6ab',trim='#ffc55a'
function sleeve(x,y,ax,ay,bx,by,hx,hy,color,hand='rest'){
 const opts=typeof hand==='object'?hand:{point:hand==='point',open:hand==='palm'?1:0,grip:hand==='grip'||hand==='hold'?1:0}
 require('./performance.cjs').modernArm([x,y],[(ax+bx)/2,(ay+by)/2],[hx,hy],color,skin,{...opts,band:trim})
}
// Simpler poses share the same curved silhouette. The guide controls the bow.
function arm(x,y,gx,gy,hx,hy,color,hand){
 const dx=hx-x,dy=hy-y
 const bowX=gx-(x+hx)/2,bowY=gy-(y+hy)/2
 sleeve(x,y,x+.32*dx+.91*bowX,y+.32*dy+.91*bowY,
 x+.68*dx+.91*bowX,y+.68*dy+.91*bowY,hx,hy,color,hand)
}
// Shape preserving interpolation avoids direction reversals between poses.
function pose(n,keys){
 if(n<=keys[0][0])return keys[0].slice(1)
 if(n>=keys.at(-1)[0])return keys.at(-1).slice(1)
 let i=0
 while(keys[i+1][0]<n)i++
 const a=keys[i],b=keys[i+1],dt=b[0]-a[0],t=(n-a[0])/dt
 return a.slice(1).map((v,k)=>{
  const j=k+1
  function tangent(h){
   if(h===0||h===keys.length-1)return 0
   const [p,q,r]=keys.slice(h-1,h+2)
   const u=(q[j]-p[j])/(q[0]-p[0]),w=(r[j]-q[j])/(r[0]-q[0])
   return u*w<=0?0:2*u*w/(u+w)
  }
  return v+(b[j]-v)*t*t*(3-2*t)+dt*t*(1-t)*((1-t)*tangent(i)-t*tangent(i+1))
 })
}
module.exports={arm,sleeve,pose}
