const {portrait}=require('./acting.cjs')
// Star Relay. Stage coordinates, 30 fps.
const {at,go,p,s,b,o,e,l,star,grad,sin,cos,K,W,Y,D}=require('./parts.cjs')
const {bay,bridge,whale}=require('./nightline.cjs').layers
const {jacket,leg,sleeve,face}=require('./signal.cjs').cast
const {camera,fade,glow,vignette}=require('./camera.cjs')
const {pose}=require('./sleeve.cjs')
const {anchor,transfer}=require('./transfer.cjs')
const body=n=>pose(n,[[0,1640,260,-.10,1],[60,1160,315,-.12,1],[108,1010,308,.05,1],
 [142,930,295,.12,1],[170,918,311,.04,1],[200,864,259,.28,.94],[242,710,170,.09,.82],[300,340,169,-.16,.70]])
const reach=n=>pose(n,[[0,65,-139],[38,65,-139],[62,56,-126],[88,104,-181],[96,105,-183],[118,91,-163],[161,79,-158],[199,43,-106],[300,34,-91]])
const actor=[305,676,0,1.42]
const palm=n=>anchor(actor,...reach(n))
const hand=n=>{let [x,y]=palm(n);return [x+2,y-30-4*sin(n*.11)]}
const socket=n=>anchor(body(n),-279,-29)
const spark=transfer(hand,socket,90,144,86)
const follow=(f,z,r,screenX=640)=>n=>{
 const [x,y]=f(n)
 return {x,y,zoom:z(n),screenX,radius:r}
}
const shots=require('./coverage.cjs')([
 {name:'arrival',start:0,end:48,view:n=>({x:640,y:360,zoom:1+.09*go(n,0,48),radius:150})},
 {name:'offer',start:48,end:95,view:n=>({x:370,y:392-50*go(n,59,89),zoom:1.78+.16*go(n,48,95),radius:130})},
 {name:'flight',start:95,end:132,view:follow(spark,n=>1.8-.34*go(n,95,131),40,490)},
 {name:'contact',start:132,end:182,view:follow(n=>anchor(body(n),-224,-11),n=>3.1-.34*go(n,145,180),79)},
 {name:'thank you',start:182,end:215,view:follow(n=>anchor(actor,8,-249),n=>2.18-.24*go(n,182,215),125,420)},
 {name:'family',start:215,end:300,view:n=>({x:640,y:360,zoom:1.12-.12*go(n,215,277),radius:201})}
],300)
function mira(n){
 const lift=go(n,61,88)-go(n,102,181),nod=go(n,181,191)-go(n,191,207)
 at(...actor,()=>{
   for(const j of [-1,1])leg(j*15,-83,j*22,0,0,D,j)
   const [x,y]=reach(n)
   sleeve('lead',18,-178,48,-145+lift*5,x-27,y+16,x,y,false)
   at(0,-77,.07*lift,1,()=>at(0,77,0,1,()=>{
     jacket('lead')
     sleeve('lead',-21,-176,-42,-115,-41,-121,-34-10*lift,-95-29*lift,false)
     const answer=go(n,176,191)
     const state=portrait(n,{cue:20,blinks:[40,91,190],look:.91,
       dy:3.7-6.3*go(n,19,32)+3.6*lift-3*go(n,91,100)+2*answer,
       wow:go(n,29,40)*(1-answer),joy:answer,curiosity:.45*(1-answer)})
     at(3,-247+nod*7+.6*state.pop,.16-.36*go(n,24,67)+.18*nod,1,()=>{
       face('lead',n,'calm',0,state)
       s('M45 -60Q77 -34 67 10L73 42','#8cf4ff',2)
       if(n<176)glow(40,30,60,'#ffce74',.23)
     })
   }))
 })
}
function draw(t){
 const n=Math.round(t*30),[x,y]=spark(n)
 camera(shots[n],()=>{
   bay(n,.68);bridge(n)
   for(let i=0;i<2;i++){
     const u=n-205-17*i
     if(u>=0)at(1490-u*9,318+92*i-57*sin(u*.037),.15,.38-.09*i,()=>whale(n+37*i))
   }
   at(...body(n),()=>whale(n-6,true))
   // A short platform ends just beyond the passenger.
   p('M-130 670H494L428 790H-130Z','#273461',null)
   l(-120,674,490,674,'#ffa875',7)
   for(let i=-1;i<5;i++){
     b(i*103,526,11,143,'#172142',3)
     o(i*103+5,525,9,Y)
   }
   l(-125,538,443,538,'#141d40',14);l(-125,533,443,533,'#ee9d76',3)
   if(n<215)mira(n)
   else at(305,676,0,.71,()=>at(-305,-676,0,1,()=>mira(n)))
   fade(Math.max(0,go(n,90,104)-go(n,143,167)),()=>{
     for(let j=Math.min(n-90,23);j>0;j--){
       const [a,c]=spark(Math.max(90,n-j))
       o(a,c,(24-j)*.17,'#ffde85',null)
       if(j%8===0)star(a,c+13*sin(n*.2+j),5,'#fffcd6')
     }
   })
   const burst=go(n,139,146)-go(n,146,162)
   glow(x,y,86+burst*115,'#ffbf42',.71)
   at(x,y,.12*sin(n*.08),1,()=>{
     star(0,0,25+burst*24,Y);star(0,0,16+burst*16,W)
   })
   fade(go(n,143,147)-go(n,158,181),()=>{
     for(let j=0;j<8;j++){
       const r=(30+j%4*21)*go(n,143,180)
       star(x+r*cos(j*2.4),y+r*sin(j*2.4),3+j%5,Y)
     }
   })
   // Carry light from the impact along the whale's markings.
   const marks=[[-225,-64],[-161,-49],[-112,-79],[-30,-48],[28,-59],[81,-19],[143,-6]]
   at(...body(n),()=>marks.forEach(([a,c],i)=>{
     const u=n-i*5
     fade(go(u,146,150)-go(u,160,184),()=>{glow(a,c,44,'#ffbd56');star(a,c,14,Y)})
   }))
 })
 vignette(.13)
}
module.exports=Object.assign(draw,{shots,hand,spark,socket})
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{mira}})
