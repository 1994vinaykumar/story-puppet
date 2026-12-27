// Each pose is a shoulder, two curve handles and a grip. There is no elbow joint.
const {g,at,path,oval,box}=require('./stage.cjs')
const ink='#2a2024',skin='#ffd6ab',trim='#ffc55a'
function sleeve(x,y,ax,ay,bx,by,hx,hy,color,hand='rest'){
 const theta=Math.atan2(hy-by,hx-bx)
 const curve='M'+x+' '+y+'C'+[ax,ay,bx,by,hx,hy].join(' ')
 // One outline from the shoulder to the hand. No cap inside the bend.
 path(curve,null,ink,17.5)
 path(curve,null,color,13.6)
 at(hx,hy,theta,1,()=>{
   box(-15,-8.6,5,17.2,trim,1.2,ink,1.45)
   if(hand==='point'){
    path('M-9 -6Q-2 -12 5 -8L22 -7Q27 -4 22 -1L10 -1Q10 9 0 8L-9 6Z',skin,ink,1.9)
    path('M9 -1L3 -1',null,ink,1.4)
   }else if(hand==='rest'){
    path('M-9 -6Q-5 -10 2 -9C12 -9 14 3 7 7Q2 11 -9 6Z',skin,ink,1.9)
    path('M-4 -7Q1 -3 3 -6',null,ink,1.4)
   }else if(hand==='palm'){
    path('M-9 -6Q1 -16 4 -11L2 -6Q15 -9 14 -3Q14 7 2 8L-9 6Z',skin,ink,1.9)
    path('M5 -2L13 -4M6 2L12 0',null,ink,1.25)
   }else oval(0,0,11,8.8,skin,ink,1.9)
 })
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
