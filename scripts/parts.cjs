const {g,at,go,pi,cos,sin,path,box,oval,line,dot}=require('./stage.cjs')
const {grad,star}=require('./signal.cjs').cast
const K='#201b24',W='#fffaf0',Y='#ffcc4f',T='#3dd9c9',P='#ffe7cf',D='#263347'
const p=(d,f,c=K,w=2.6)=>path(d,f,c,w),s=(d,c=K,w=2.6)=>p(d,null,c,w),
 b=(x,y,w,h,f,r=0,c=K,a=2.6)=>box(x,y,w,h,f,r,c,a),e=(x,y,w,h,f,c=K,a=2.6)=>oval(x,y,w,h,f,c,a),
 o=(x,y,r,f,c=K,w=2.6)=>dot(x,y,r,f,c,w),l=(x,y,u,v,c=K,w=2.6)=>line(x,y,u,v,c,w)
function clip(x,y,w,h,r,draw){g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();draw();g.restore()}
function text(value,x,y,px,color,max,align='center',font='sans-serif',outline=0){
 g.save();g.textAlign=align;g.font='bold '+px+'px '+font
 if(outline){g.strokeStyle=K;g.lineWidth=outline;g.strokeText(value,x,y,max)}
 g.fillStyle=color;g.fillText(value,x,y,max);g.restore()
}
function plaque(data,x,y,z=1){
 at(x,y,0,z,()=>{
 b(4,6,269,89,'#18273540',11,null)
 b(0,0,269,89,grad(0,89,'#fafafa','#cfd6de'),11)
 b(5,5,259,79,null,9,W,1.7)
 for(let i of [12,257])for(let j of [12,77])o(i,j,3.4,'#808994',null)
 o(40,45,25,'#657483');o(40,45,19,K);o(40,45,13,null,T,2.6)
 l(40,45,40,36,T);l(40,45,47,49,T)
 const label=data.label.split('').join(' '),w=Math.min(173,22+data.label.length*10)
 b(74,13,w,22,'#122933',4,K,1.5)
 text(label,74+w/2,29,13,T,w-8)
 text(data.headline,74,60,23,K,181,'left','Arial Black, sans-serif')
 text(data.detail,75,77,12,D,180,'left')
 })
}
function caption(value,x,y,z){
 if(z<=0)return
 at(x,y,0,z,()=>{
 e(0,18,131,6,'#2d192895',null)
 p('M-119 17L0 11L119 17L0 23Z',Y,K,1.6)
 text(value,0,2,33,W,292,'center','Arial Black, sans-serif',7)
 })
}
function cover(info,x,y,r,z,show=true){
 at(x,y,r,z,()=>{
 const gold=info.foil
 b(-157,-198,318,400,'#4a2224',8,K,4)
 b(-150,-192,320,377,'#f3e2b3',7,K,4)
 b(-164,-202,322,388,info.cover,7,K,4)
 for(let j of [0,9])b(-150+j,-184+j,288-j*2,352-j*2,null,4,gold,2)
 l(138,-197,138,183,gold,2)
 if(show){
 info.title.forEach((v,i)=>text(v,-5,-109+39*i,[37,28,21,29][i]||23,gold,238,'center','Georgia, serif'))
 for(let i=0;i<20;i++)at(-5,80,(i-9.5)*.243,1,()=>e(0,46,3.8,8,gold,K,1))
 o(-5,80,13,gold,K,1.6);text(info.author,-5,155,16,gold,203,'center','Georgia, serif')
 }else{l(-90,48,76,48,gold,5);star(-4,-24,33,gold)}
 })
}
function pageTurn(info,n){
 const shut=go(n,20,25)-go(n,61,67),width=289-131*shut
 if(shut<1)at(640,352,0,1,()=>{
 b(-width-10,-207,2*width+20,416,info.cover,7,K,4)
 for(let j of [-1,1])at(0,0,0,1,()=>{
 g.scale(j,1)
 b(0,-194,width,387,W,1,K,3)
 for(let i=0;i<14;i++)l(28,-161+i*24,width-31-((i*31+j*8+90)%76),-161+i*24,'#b8ab8e',6)
 })
 const u=n<20?go(n,4,14):n>67?go(n,67,75):0
 if(u>0&&u<1){
 let w=285*cos(pi*u),h=28*sin(pi*u)
 p('M0 -192L'+w+' '+(-192-h)+'v387L0 195Z',grad(-192,384,W,'#f7eacf'))
 }
 })
 if(shut>0)at(640,352,0,1,()=>{g.scale(shut,1);cover(info,0,0,0,1)})
 for(let j of [-1,1])at(640+j*width,511,.15*j,1,()=>{
 b(-50,7,100,304,D,5,K,4);b(-50,4,100,24,W,3,K,4)
 o(0,-5,41,P,K,4);at(j*34,-25,.5*j,1,()=>e(0,0,16,28,P,K,3.6))
 })
}
function thought(x,y,t,draw){
 if(t<0)return
 o(x-181,y+63,8,W)
 if(t<3)return
 o(x-159,y+43,11,W)
 if(t<7)return
 const z=[.28,.66,.94,1.06,1.06,1][Math.min(5,t-7)]
 at(x,y,0,z,()=>{
 p('M-132 30C-184 -6 -149 -72 -104 -79Q-82 -133 -27 -122Q21 -155 69 -109Q126 -110 132 -54Q184 -23 148 25Q144 81 82 83Q54 127 6 108Q-44 130 -81 88Q-131 89 -132 30Z','#dfe7f3')
 p('M-131 20C-176 -8 -146 -71 -102 -76Q-77 -132 -27 -117Q24 -149 67 -105Q126 -108 129 -53Q173 -23 144 23Q130 68 73 66Q50 112 4 89Q-47 110 -75 71Q-119 75 -131 20Z','white',null)
 draw(t)
 })
}
function split(x,left,right){
 clip(0,0,x,720,0,left);clip(x,0,1280-x,720,0,()=>at(x,0,0,1,right))
 b(x-5,-10,10,740,W,0,K,2)
}
module.exports={K,W,Y,T,P,D,p,s,b,e,o,l,at,g,go,pi,cos,sin,grad,star,clip,text,plaque,caption,cover,pageTurn,thought,split}
