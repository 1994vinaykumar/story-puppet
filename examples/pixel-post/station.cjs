const {resolve}=require('../../scripts/library.cjs')
const {g,at,p,s,b,e,o,l,grad,go,sin,cos,star,clip}=require('../../scripts/parts.cjs')
const {face,leg,sleeve}=require('../../scripts/signal.cjs').cast
const {base,matrix,lamp,board,label,encode,rows,decode,cost,layouts}=require('./visuals.cjs')
const ink='#112e49',sea='#0a827d',sun='#ffbd39',paper='#fff9ea',white='#ffffff',red='#d4533d'
function station(n){
 b(-4,-4,1288,728,'#f6dfba',0,null)
 b(0,510,1280,210,'#ce8e66',0,null)
 for(let i=0;i<6;i++)l(50+i*230,510,-95+i*285,720,'#ab7053',2)
 b(45,56,463,435,ink,38,null)
 clip(59,70,435,407,29,()=>{
   b(50,60,460,418,grad(60,380,'#76d7f2','#fff8d1'),0,null)
   o(380,167,56,'#fff7c6',null)
   resolve('cloud')(92+n*.21,163,.58)
   b(48,329,470,190,'#33b3c2',0,null)
   for(let i=0;i<18;i++){
     const x=48+(i*71+n*.38)%424,y=343+i%7*21
     l(x,y,x+34,y,'#adf1ec',4)
   }
   p('M64 378Q163 310 244 372L268 395H46Z','#475967',ink,3)
   p('M123 355L143 203H192L212 355Z',white,ink,3)
   p('M133 278L201 254L206 296L128 319Z',red,null)
   b(131,164,73,51,sun,4,ink,4);p('M119 165L168 130L216 165Z',red,ink,4)
   l(167,166,167,212,ink,4);b(119,211,97,12,ink,3,null)
   star(185,188,10+5*sin(n*.13),white)
 })
}
function keeper(n){
 const rx=resolve('reaction')(n,{cue:13})
 at(353,649,0,1.48,()=>{
   e(0,1,83,8,'#65433950',null)
   for(const k of [-1,1])leg(16*k,-92,24*k,0,0,ink,k)
   sleeve('pilot',-20,-181,-59,-143,-61,-102,-41,-99)
   const u=rx.gesture-.6*go(n,139,169)
   sleeve('pilot',20,-181,47,-137,60,-109,69+41*u,-98-68*u)
   p('M-31 -190Q0 -212 31 -190L47 -74H-47Z',sun,ink,3)
   l(0,-158,0,-75,ink,2)
   for(let i=0;i<3;i++)o(8,-127+18*i,3,ink,null)
   p('M-32 -186L0 -141L32 -186Z','#137672',ink,3)
   at(0,-245+rx.pop,.1*rx.head-.12*go(n,161,182),1,()=>{
     face('pilot',n,'calm',0,resolve('portrait')(n,{cue:13,look:.8*rx.gaze,dy:2.4-4*go(n,86,95),blinks:[69,164],joy:.35+.62*go(n,89,152),side:1,freckles:true}))
     p('M-71 -38Q-75 -110 0 -105Q76 -102 70 -36Z',ink,ink,3)
     b(-74,-51,149,21,'#14938a',8,ink,3)
     o(0,-75,14,sun,ink,2);star(0,-75,10,white)
   })
 })
}
function receive(q){
 station(q.n);keeper(q.n)
 board(598,54,617,538);label(q.title,907,123,40,ink,552)
 matrix(q.subject,729,176,354,q.n,q.action==='open'?'rows':'decode')
 b(0,632,1280,88,ink,0,null);label(q.note,640,687,31,white,1190)
}
function wire(q){
 base(q)
 const {n,subject,action}=q
 const plain=subject==='checker'
 if(action==='flag'){
  for(const [i,name] of ['Individual lamps','Groups'].entries()){
   const x=350+i*578
   board(x-252,193,504,329)
   lamp(x,312,136,String(i),false,true)
   label(name,x,460,34)
   if(n>24+i*85&&n<108+i*85)b(x-250,195,500,325,null,24,sea,7)
  }
  return
 }
 const bits=plain?'0'+rows.checker.join(''):'1'+rows.stripes.map(r=>encode(r)[0]).join('')
 const count=Math.floor(go(n,5,198)*bits.length)
 label(plain?'PLAIN':'GROUPS',267,224,24,sea)
 matrix(subject,139,263,253,n,'decode',Math.max(0,plain?count-1:8*Math.floor((count-1)/4)))
 for(let i=0;i<bits.length;i++){
  const x=534+i%13*51,y=224+Math.floor(i/13)*61
  lamp(x,y,43,i<count?bits[i]:null,i===0,true)
 }
 label(count+' / '+bits.length+' bits received',840,552,33)
}
function ledger(q){
 base(q)
 const {n}=q
 for(const [i,k] of ['stripes','checker'].entries()){
  const x=133+i*581
  matrix(k,x,211,206,n-39*i,'reveal')
  if(n>33+50*i)label(i?'65 bits':'33 bits',x+340,336,40)
 }
 b(211,481,858,85,ink,18,null)
 label(n<126?'64 + 64 = 128 bits':q.action==='sum'?'33 + 65 = 98 bits':'128 − 98 = 30 bits saved',640,538,38,sun)
}
module.exports={station,keeper,layouts:{...layouts,receive,wire,ledger}}
