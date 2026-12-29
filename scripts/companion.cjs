'use strict'
const {at,g,go,ink,cream,box,path,oval,dot}=require('./stage.cjs')
const {reaction}=require('./motion.cjs')
const {trot,pawContacts,spring,rotate,hinge}=require('./balance.cjs')
const {bend}=require('./limbs.cjs')
const {sin,PI}=Math
function pupPose(x,y,z,t,o={}){
 const {distance=0,progress=0,steps=6}=o.walk??{}
 const {dir=-1,tilt,settle=0,jump,height}=o
 if(!(z>0)||Math.abs(dir)!==1)throw RangeError('Expected a positive scale and signed direction')
 const p=trot(distance/z,progress,steps),j=spring(jump,height)
 const r=reaction(t*30,{cue:o.cue??241,blinks:o.blinks??[245,280]})
 const nod=go(t,8.16,8.56)-.52*go(t,9.19,9.5)
 const pitch=j.pitch+.045*p.swing
 const rot=(tilt??.32*nod)+j.pitch*.79+.05*p.move*sin(2*PI*p.phase-1)
 const hx=54+4*p.turn+9*j.flight,hy=-136+r.pop-j.up+20*j.dip+50*j.pitch+6*settle+4.2*p.move*sin(PI*2*p.phase-.8)+1.5*sin(t*4.1)
 const center=x+dir*z*p.x
 const place=(a,b)=>{
  const [u,v]=rotate([a,b],rot)
  return {x:center+dir*z*(hx+u),y:y+z*(hy+v),angle:dir*rot}
 }
 const turn=(o.turn??0)*19
 return {center,hx,hy,p,j,r,nod,pitch,rot,dir,turn,contact:pawContacts(p,j,x,dir,z,12,18),mouth:place(1.34*turn,31+5*(o.dy??0)),crown:place(0,-62)}
}
function puppy(x,y,z,t,o={}){
 const result=pupPose(x,y,z,t,o)
 const {dir,center,hx,hy,p,j,r,nod,pitch,rot}=result
 const fur=o.fur??'#de8a40',wag=o.wag??1,tongue=o.tongue??go(t,8.4,8.62)
 const chest=-68-j.up+18*j.dip+.54*p.drop
 at(center,y,0,z,()=>{
  g.scale(dir,1)
  oval(0,1,102-37*j.flight,10-4*j.flight,'#79513344',null)
  at(-59,chest+.34*p.drop,.57*sin(t*13)*wag+pitch,1,()=>path('M0 0Q-68 -13 -48 -66Q-29 -36 0 -27Z',fur))
  for(const i of [0,2,1,3]){
   const f=result.contact[i],front=i>1
   const X=dir*(f.x-center)/z,Y=-f.lift/z
   const [a,b]=rotate([[-54,-35,31,50][i],5],pitch)
   const start=[a,b+chest],end=[X,Y-10],elbow=hinge(start,end,31,front?-1:1,.8)
   const leg=bend(start,elbow,end,.44)
   path(leg,null,ink,22);path(leg,null,i%2?fur:'#b86332',16)
   at(X,Y,f.roll,1,()=>oval(3,-7,15,7,i%2?cream:'#efbc82'))
  }
  at(0,chest,pitch,1,()=>{oval(0,0,82+4*j.flight,46,fur);oval(43,5,29,39,cream,null)})
  at(hx,hy,rot,1,()=>{
   for(let k of [-1,1])at(k*46,-30,k*(.18+.19*nod)-.57*j.flight+.08*p.swing,1,()=>{
    path('M-23 0L0 -66Q8 -82 23 3Z',fur)
    path('M-12 -9L2 -52L13 -5Z','#fbb393',null)
   })
   oval(0,0,70,62,fur)
   for(let k of [-1,1]){
    const X=k*(30-Math.abs(result.turn)*.22)+result.turn+5*(o.look??-r.gaze),Y=-6+5*(o.dy??0)
    oval(X,Y,8,8-7*r.blink,ink,null)
    if(r.blink<.6)dot(X-2,Y-3,2.6,cream,null)
    oval(k*30+result.turn,-22-(k<0?6*r.brow:0),9,4,cream,null)
   }
   at(result.turn*1.34,5*(o.dy??0),0,1,()=>{
   oval(0,23,37,28,cream,null)
   if(o.jaw>.01)oval(0,34,17,14*o.jaw,'#813338',ink,2)
   if(tongue>.01)box(-9,31,18,(20+4*sin(t*11))*tongue,'#ff8480',9)
   path('M-14 13Q0 5 14 13Q12 26 0 26Q-11 24 -14 13Z',ink)
   path('M-19 30Q-11 40 0 27Q10 40 19 30',null,ink)
   })
  })
 })
 return result
}
module.exports={pupPose,puppy}
