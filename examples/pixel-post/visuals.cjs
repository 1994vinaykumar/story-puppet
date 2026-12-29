// Pixel Post. A two-colour, eight-pixel row code with a fresh run at each row.
const {resolve}=require('../../scripts/library.cjs')
const {g,at,p,s,b,e,o,l,grad,text,go,sin,cos,star,clip}=require('../../scripts/parts.cjs')
const {jacket,face,leg,sleeve}=require('../../scripts/signal.cjs').cast
const portrait=resolve('portrait'),rx=resolve('reaction')
const ink='#112e49',blue='#1964a4',teal='#087970',sun='#ffbd39',paper='#fff9ea',light='#fffefa',red='#bf4c36'
const label=(v,x,y,h=28,c=ink,max=1100,align='center')=>text(v,x,y,h,c,max,align,'Arial')
const board=(x,y,w,h)=>{b(x+4,y+9,w,h,'#18445920',24,null);b(x,y,w,h,light,24,ink,3)}
const rows={stripes:Array.from({length:8},(_,i)=>String(1-i%2).repeat(8)),checker:Array.from({length:8},(_,i)=>i%2?'01010101':'10101010')}
function encode(row){
 if(!/^[01]{8}$/.test(row))throw Error('Use 8 binary pixels')
 return row.match(/0+|1+/g).map(run=>run[0]+(run.length-1).toString(2).padStart(3,'0'))
}
function decode(packets){return packets.map(p=>p[0].repeat(1+parseInt(p.slice(1),2))).join('')}
const cost=name=>rows[name].reduce((sum,row)=>sum+4*encode(row).length,0)
function lamp(x,y,w,bit,focus=false,number=false){
 b(x-w/2,y-w/2,w,w,bit==='1'?sun:bit==='0'?ink:'#dbe6e8',w*.18,focus?red:null,4)
 if(bit==='1')l(x-w*.27,y-w*.27,x-w*.08,y-w*.27,'#fff2b2',Math.max(1,w*.065))
 if(number&&bit!=null)label(bit,x,y+w*.19,w*.53,bit==='0'?light:ink)
}
function matrix(pattern,x,y,z,n,mode='scan',received){
 const count=received??Math.floor(64*go(n,12,174)),u=z/8
 b(x-13,y-13,z+26,z+26,'#c8e4e5',18,ink,3)
 rows[pattern].forEach((row,j)=>[...row].forEach((v,i)=>{
  const k=j*8+i
  const blank=(mode==='reveal'||mode==='decode')&&k>=count
  lamp(x+u*(i+.5),y+u*(j+.5),u*.9,blank?null:v,k===count&&mode!=='still'&&mode!=='decode',mode==='bits'&&k<count)
 }))
 if(mode==='rows'||mode==='decode'){
  const j=Math.min(7,Math.floor(count/8))
  b(x-6,y+j*u-2,z+12,u+4,null,9,red,4)
 }
}
function base({title,note,index,n,frames}){
 b(-5,-5,1290,730,paper,0,null)
 b(0,0,1280,8,teal,0,null)
 label(['01    THE MESSAGE','02    THE TEST','03    THE RECEIVER'][Math.floor(index/8)]||'PIXEL POST',62,56,19,teal,650,'left')
 label(title,60,121,50,ink,1170,'left')
 l(62,603,1218,603,'#d3d9cc',2)
 label(note,640,662,32,ink,1140)
 for(let i=0;i<8;i++)b(939+36*i,38,28,9,i<index%8?teal:'#dae3dd',4,null)
 b(939+36*(index%8),38,28*go(n,0,frames-1),9,sun,4,null)
}
function presenter(x,y,z,n,emotion){
 const turn=rx(n,{cue:16}),act=portrait(n,{cue:16,look:.15+.72*turn.gaze-.58*go(n,165,176),
   dy:1-2*turn.gaze,joy:.55+.43*go(n,138,180),wow:emotion==='wonder'?.72*sin(Math.PI*go(n,24,150)):0,blinks:[46,141]})
 at(x,y,0,z,()=>{
  e(0,2,62,7,'#23385035',null)
  const accent=require('../../scripts/balance.cjs').accent
  const cue=accent(n,16),second=accent(n,98,.55)
  const settle=1-go(n,151,178),nod=second.nod*1.5
  const rise=cue.lift+second.lift+1.2*sin(n*.105)
  const lean=settle*(cue.lean+second.lean*.53)
  for(const j of [-1,1])leg(15*j+cue.hip*settle,-84+rise,22*j,0,0,ink,j)
  const show=turn.gesture-.74*go(n,150,177)
  at(cue.hip*settle,-83+rise,lean,1,()=>at(0,83,0,1,()=>{
   sleeve('lead',-21,-170,-46,-164,-56,-116,-39-11*cue.trail*settle,-98-13*second.trail*settle)
   jacket('lead')
   const hand=[67+37*show+8*second.arm*settle,-95-77*show-6*second.lift]
   require('../../scripts/performance.cjs').modernArm([21,-170],[45,-113],hand,ink,'#ffe7cf',{open:show})
   at(0,-247+act.pop*.69,.12*turn.head-.08*go(n,175,199)-lean*.62+nod,1,()=>face('lead',n,'calm',0,act))
  }))
 })
}
function host(q){
 const {n,subject,action}=q
 resolve('library')()
 b(0,0,1280,720,'#fff6dd36',0,null)
 presenter(291,660,1.55,n,action)
 board(515,67,688,538)
 label(q.title,859,138,40,ink,630)
 if(action==='pair'){
  for(const [i,key] of ['stripes','checker'].entries()){
   matrix(key,581+315*i,224,238,n-i*26,'reveal')
   label(i?'Checkerboard':'Stripes',700+315*i,530,25,teal)
  }
 }else matrix(subject,688,191,339,n,action==='wonder'?'rows':'reveal')
 b(0,632,1280,88,ink,0,null);label(q.note,640,688,31,light,1180)
}
function grid(q){
 base(q)
 const {n,subject,action}=q,count=Math.floor(64*go(n,12,174))
 matrix(subject,150,180,378,n,action)
 const units=action==='rows'?Math.min(8,Math.ceil(count/8)):count
 const runs=action==='rows'||action==='runs'
 const mult=runs?4:1
 label(runs?'GROUPS':'PIXELS',882,229,24,teal)
 label(units+' × '+mult,882,326,72,ink)
 b(659,368,446,114,ink,22,null)
 label(units*mult+(units*mult===1?' bit':' bits'),882,446,57,sun)
 label(runs?'4 bits per group':'1 bit per lamp',882,537,27,ink)
}
function strip(q){
 base(q)
 const {n,action,subject}=q
 const data=subject==='single'?'1':rows[subject][action==='dark'?1:0]
 const k=Math.min(data.length,Math.floor(go(n,13,150)*data.length))
 const w=112,x=640-(data.length-1)*w/2
 for(let i=0;i<data.length;i++){
  const u=x+i*w,y=294-13*sin(Math.PI*go(n,12+i*17,34+i*17))
  lamp(u,y,98,data[i],i===k,action==='raw')
  if(i<k)label(action==='raw'?data[i]:action==='change'?'1':String(action==='extra'?i:i+1),u,409,33,teal)
 }
 if(action!=='change'&&k>0){
   const end=x+(k-1)*w+46
   l(x-46,439,end,439,teal,4);l(end,429,end,439,teal,4);l(x-46,429,x-46,439,teal,4)
 }
 const str=action==='extra'?Math.max(0,k-1)+' extra':action==='change'?k+(k===1?' group':' groups'):action==='raw'?k+(k===1?' bit':' bits'):k+(k===1?' bright lamp':' bright lamps')
 label(str,640,531,45,ink)
}
function packet(q){
 base(q)
 const {subject,n,action}=q
 const bits=subject==='single'?'1000':encode(rows[subject][action==='dark'?1:0])[0]
 const k=Math.floor((action==='range'?7:8)*go(n,85,187))
 for(let i=0;i<4;i++){
   const x=326+i*196+(i?42:0)
   b(x-74,191,148,128,i?ink:teal,20,null)
   if(n>10+i*14)label(bits[i],x,283,78,light)
 }
 label('COLOR',326,366,22,teal)
 label('EXTRA LAMPS',760,366,22,ink)
 if(action==='range'){
  for(let i=0;i<8;i++){
   const x=175+i*133
   b(x-54,419,108,61,i===k?sun:'#dcece8',12,null)
   label(i.toString(2).padStart(3,'0'),x,460,30)
   label(String(i),x,534,28,teal)
  }
 }else{
  const amount=subject==='single'?1:8
  for(let i=0;i<amount;i++)lamp(640+(i-(amount-1)/2)*81,474,72,i<k?bits[0]:null)
  label(amount===1?'1 + 0 = 1':'1 + 7 = 8',640,571,32,ink)
 }
}
function compare(q){
 base(q)
 const {subject,n}=q
 const size=cost(subject)
 matrix(subject,104,207,318,n,'scan')
 const max=Math.max(size,64)
 for(const [i,len] of [64,size].entries()){
  const y=219+164*i,col=i?(size>64?red:teal):blue
  label(i?'Groups':'Individual lamps',526,y,29,ink,460,'left')
  const v=go(n,10+i*40,89+i*46)
  b(526,y+29,613,57,'#dee8e5',10,null)
  if(v)b(526,y+29,613*len/max*v,57,col,10,null)
  label(Math.round(len*v)+' bits',1165,y,31,col,190,'right')
 }
}
module.exports={presenter,base,matrix,lamp,board,label,rows,encode,decode,cost,layouts:{host,grid,strip,packet,compare}}
