const {g,at,p,s,b,l,e,o,star,grad,go,sin,cos,K,W,Y,D}=require('./parts.cjs')
const {glow}=require('./camera.cjs')
function leaf(x,y,r,z,color){
 at(x,y,r,z,()=>{
  p('M0 0Q-52 -41 1 -111Q46 -54 0 0',color,'#125958',2)
  p('M0 -4L1 -107Q39 -55 0 -4','#ffe97632',null)
  s('M0 0Q-6 -56 1 -95M-3 -34L-16 -55M-3 -52L10 -71','#174e5066',2)
 })
}
function flower(x,y,z,r){
 at(x,y,r,z,()=>{
  for(let i=0;i<6;i++)at(0,0,i*Math.PI/3,1,()=>e(0,-15,9,14,'#fff8d3','#954b3522',1))
  o(0,0,10,'#ff9b32',null);o(2,-2,6,'#ffd750',null)
 })
}
function garden(n,zoom){
 const drift=22*go(n,0,41)-17*go(n,75,121)+12*go(n,164,210)-17*go(n,259,299),rush=go(n,164,170)-go(n,171,199)
 b(-400,-400,2100,1500,grad(0,520,'#65cee9','#fff8c4'),0,null)
 at(640+drift,350,0,.65+.35/zoom,()=>at(-640,-350,0,1,()=>{
  glow(948,136,335,'#ffed88',1)
  o(948,136,78,'#fffde8',null)
  for(let i=-4;i<17;i++){
   let x=i*118,y=358+55*cos(i*4)
   e(x,y+105,155,172,'#a2dfc2',null)
   e(x+23,y+154,118,150,'#73caa6',null)
  }
  b(-400,0,2100,600,'#fff6cf47',0,null)
 }))
 // Greenhouse ribs and a low row of framed vents
 for(let i=-2;i<9;i++){
  let x=640+192*(i+.5)-drift*.34
  l(x,-60,x,548,'#498c89',9);l(x+4,-60,x+4,548,'#cfefcb',3)
  p('M'+(x+8)+' 8h35l-34 88Z','#ffffff46',null)
 }
 for(let y of [207,472,531]){
  l(-200,y,1500,y,'#337875',11);l(-200,y-4,1500,y-4,'#b3d7ac',3)
 }
 for(let r of [682,704]){
  o(640,698,r,null,'#266562',10);o(640,698,r-4,null,'#cceec5',3)
 }
 for(let i=-1;i<=1;i++){
   const x=790+105*i
   p('M'+x+' -10h'+(i===0?30:85)+'l-544 555h-'+(i===0?68:130)+'Z','#fffde42d',null)
 }
 b(-120,543,1500,380,grad(543,240,'#ffe4a1','#de9260'),0,null)
 for(let y of [569,608,664,747])l(-100,y,1400,y,'#ab634659',2)
 for(let i=-7;i<=7;i++)l(640+117*i,543,640+240*i,823,'#ae624965',3)
 for(let i=-4;i<8;i++)p('M'+(i*191)+' 543h17l-298 275h-29Z','#6761932a',null)
 for(let j of [-1,1]){
  at(640+j*535-drift*.65,582,0,1,()=>{
   e(-36,30,116,16,'#66435342',null)
   for(let k=-4;k<=4;k++)leaf(0,-61,k*.32+.055*sin(n*.044+k)+j*.18*rush,1.46+.64*cos(k*2.7),['#1b8563','#65b750','#299868'][Math.abs(k)%3])
   for(let k=-1;k<=1;k++){
    let x=k*65+7*sin(n*.05+k)+rush*j*16,y=-184-34*cos(k*3+j)
    l(0,-62,x,y,'#396f46',4);flower(x,y,.76+.17*k,k+n*.004)
   }
   p('M-65 -77H65L46 27H-46Z','#db6945','#613d32')
   p('M-63 -70H-23L-12 25H-45Z','#aa4740',null)
   b(-74,-89,148,26,'#fa9960',6,'#693b2e')
   l(-42,6,45,6,'#ffa978',4)
  })
 }
 for(let i=0;i<53;i++)o((i*137+n*.33)%1320,36+(i*47+14*sin(n*.037+i))%465,1+i%3,'#fffddbaf',null)
}
function foreground(n,zoom){
 if(zoom>2)return
 for(let j of [-1,1])at(640+j*(592+90*(zoom-1))-26*sin(n*.027),751,0,1,()=>{
   for(let k=-3;k<=3;k++)leaf(0,0,.47*k+.04*sin(n*.056+k),1.37+.48*cos(k*4),'#116359')
   flower(-j*89,-81,.71,.2)
 })
}
module.exports={garden,foreground}
