'use strict'
const stage=require('./stage.cjs')
const {at,g,line,oval,box,path}=stage
const {hinge,unit,mix,rotate,travel,sole,smooth,waveMotion}=require('./balance.cjs')
const {arm,bend}=require('./limbs.cjs')
const arms=require('./arms.cjs')
const {sin}=Math
const ink='#201b25',white='#fffaf0'
// Keep each drawing on the Puppet stage, including flipped and scaled shots.
const api={
 at(x,y,z,r,draw){at(x,y,r,z,draw)},line,path,ell:oval,rect:box,
 pen(d,c,w){path(d,null,c,w)},
 fade(v,draw){if(v<=0)return;g.save();try{g.globalAlpha*=unit(v);draw()}finally{g.restore()}}
}
function step(x,z,o,phase=0){
 const st=o.stride
 if(st?.travel){
  const {from,to,progress,steps}=st.travel
  const p=travel((to-from)/z,progress,steps,{stance:25,clearance:23,tempo:1.2})
  return {...p,feet:p.feet.map(f=>({...f,x:f.x+(from-x)/z}))}
 }
 if(st)return {...travel(0,0),feet:st.feet.map(([u,h],i)=>({x:(u-x)/z+(i?18:-18),lift:h,roll:0}))}
 if(o.walk){
  // A walk on a moving background. Use the middle two steps of a longer
  // pass so the loop matches at the seam, including the support feet.
  const w=unit(o.walk),u=2+(phase/Math.PI%2+2)%2
  const d=o.dir===-1?-1:1
  const p=travel(d*360,u/6,6,{stance:25,clearance:23,tempo:1.08})
  for(const key of ['move','turn','swing','drop','lean','nod','shift','lag'])p[key]*=w
  p.feet=p.feet.map((f,i)=>({...f,x:mix(d*(i?25:-25),f.x-p.x,w),lift:f.lift*w,roll:f.roll*w}))
  return {...p,direction:d}
 }
 return null
}
function classicLeg(j,p,skin,bare,bob){
 const f=p.feet[j*p.direction>0?1:0],y=-sole({...f,roll:f.roll*p.direction},19,30)
 const hip=[j*(23-12*p.move)-j*6*p.turn,-113+bob*.45]
 const offset=rotate([0,-13],f.roll)
 const solePoint=[f.x+offset[0],y+offset[1]]
 const knee=hinge(hip,solePoint,51,p.direction,.82)
 const d=bend(hip,knee,solePoint,.36)
 path(d,null,stage.ink,34);path(d,null,skin,27)
 at(f.x,y,f.roll,1,()=>{
  g.scale(p.direction,1)
  path('M-18 -18Q-6 -24 7 -17Q29 -17 30 -5Q30 -1 21 -1H-17Q-22 -2 -18 -18Z',bare?skin:stage.hair)
  if(!bare)path('M-14 -15L0 -9L10 -14',null,stage.gold,3)
 })
}
function classicArm(j,p,root,guide,end,coat,skin,effort,o){
 const pose=arms.guided(root,guide,end,{upper:61,lower:72,lift:5,
  flex:o.flex??(.29+.1*(p?.move??0))})
 const point=j>0&&o.point
 arm(api,{...pose,coat,skin,short:true,band:stage.gold,ink:stage.ink,
  handScale:1.02-.08*effort,point:!!point,open:o.open??unit((o.wide??0)*.85),grip:effort,width:25,
  hidden:o.hands==='none'&&!point&&!effort})
}
function modernLeg(x,y,u,v,h,color,side,angle,shoe){
 const off=rotate([0,-9],angle)
 const a=[x,y],b=[u+off[0],v+off[1]]
 const knee=hinge(a,b,Math.max(40,Math.abs(v-y)*.454),side,.58)
 knee[0]+=.43*h
 const d=bend(a,knee,b,.4)
 path(d,null,ink,17);path(d,null,color,13);shoe(u,v,side,angle)
}
function modernArm(root,elbow,end,coat,skin,opts={}){
 const pose=opts.solved?{root,elbow,end}:arms.guided(root,elbow,end,{
  upper:44,lower:48,flex:opts.flex??.35,lift:3,lock:opts.lock})
 const angle=opts.angle??pose.angle??arms.tangent(root,elbow,end)
 arm(api,{...pose,angle,skin,ink,coat,band:opts.band??white,handScale:.64,width:14,
  grip:opts.grip??0,open:opts.open??0,point:opts.point??0,hidden:opts.hidden,hold:opts.hold,bend:opts.wrist??0,contact:opts.contact})
}
// One public entry for all modern jacket characters. Hand coordinates are
// relative to the travelling root, independent of coat rotation and head lag.
function walk(role,from,to,floor,z,progress,steps=6,o={}){
 const {roles,jacket,face,shoe}=require('./signal.cjs').cast
 const {portrait}=require('./acting.cjs')
 const [coat,skin]=roles[role]??[]
 const dir=o.dir??(to<from?-1:1)
 if(!coat||!(z>0)||Math.abs(dir)!==1)throw RangeError('Expected a modern role, positive scale and signed direction')
 const p=travel((to-from)*dir/z,progress,steps,{stance:17,clearance:20,tempo:1.12})
 const x=from+dir*z*(p.x+.55*p.shift+(o.weight??0))
 const y=floor+z*(p.drop*.67+(o.drop??0))
 const n=o.n??Math.round(steps*15*unit(progress)),wave=waveMotion(o.wave,n/30)
 const angle=p.lean+(o.lean??0)+wave.chest
 const line=arms.shoulderLine(o,p,n/30)
 const point=(u,v)=>{const [X,Y]=rotate([u+line.shear*(v+83),v+83+line.roll*u],angle);return [X,Y-83]}
 const world=([u,v])=>[x+dir*z*u,y+z*v]
 const support=p.feet.map(f=>({x:from+dir*z*f.x,y:floor-sole(f,8,19)*z,roll:f.roll}))
 let hand
 at(x,y,0,z,()=>{
  g.scale(dir,1)
  oval(0,(floor-y)/z+1,55,7,'#39263842',null)
  for(const k of [1,0]){
   const f=support[k],side=k?1:-1
   const a=[side*(15-9*p.move)-side*4*p.turn,-85]
   const bx=dir*(f.x-x)/z,by=(f.y-y)/z,off=rotate([0,-9],f.roll),b=[bx+off[0],by+off[1]]
   const knee=hinge(a,b,39,1,.32+.62*p.move+.62*unit((o.drop??0)/20))
   const trace=bend(a,knee,b,.36)
   path(trace,null,ink,17.5);path(trace,null,k?'#222636':'#344462',13.5)
   shoe(bx,by,1,f.roll)
  }
  function limb(back){
   const swing=arms.freeArm('puppet',o,p,n/30,point,back)
   let {root,elbow,end,angle:rot,wave:w,wrist}=swing
   if(!back&&o.shoulder)root=o.shoulder
   if((back&&o.far)||(!back&&o.hand)){
    end=back?o.far:o.hand
    const guide=back?[(root[0]+end[0])*.5-12,(root[1]+end[1])*.5+13]:o.guide
    const joint=arms.reach(root,end,{upper:46,lower:55,guide,flex:back?.35:o.flex??.88,
     pole:back?-1:o.pole??1,lift:3,lock:!back&&!!o.shoulder,pin:back?undefined:o.elbow})
    root=joint.root;elbow=joint.elbow;rot=joint.angle
   }
   const hold=!back&&o.hold?()=>at(...end,o.angle??0,1,()=>o.hold(stage)):null
   modernArm(root,elbow,end,coat,skin,{solved:true,angle:rot,grip:back?0:o.grip??Number(!!hold),hold,contact:back?undefined:o.contact,wrist:back?wrist:o.wrist??wrist,
    open:back?0:o.open??w*wave.fingers,point:!back&&o.point,hidden:o.hands==='none'&&!hold&&!o.point})
   if(!back)hand=world(end)
  }
  limb(true)
  at(0,-83,angle,1,()=>at(0,83,0,1,()=>{
   g.transform(1,line.roll,line.shear,1,83*line.shear,0)
   box(-9,-218,18,23,skin,6,ink,2)
   jacket(role,line.turn)
  }))
  limb(false)
  // The forearm passes over the jacket while the face stays in front.
  at(0,-83,angle,1,()=>at(0,83,0,1,()=>{
   at(2+2*p.lag,-249+.92*sin(n*.115)-2*p.nod,(o.tilt??0)+p.nod-.57*angle+wave.head,1,()=>{
    face(role,n,'calm',o.look??.85,portrait(n,{cue:o.cue??13,joy:o.joy??.78,look:o.look??.85,
     wow:o.wow??0,dy:o.dy??0,blinks:o.blinks??[23,92,171],curiosity:o.curiosity??.24,freckles:role==='pilot'}))
   })
  }))
 })
 return {x,y,hand,support,p}
}
const throwPose=n=>require('./balance.cjs').throwPose(n,'puppet')
const present=(n,cue,release)=>require('./balance.cjs').present(n,cue,release,'puppet')
module.exports={present,throwPose,step,classicLeg,classicArm,modernLeg,modernArm,walk,api}
