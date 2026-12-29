const {stride,reaction,beat}=require('./motion.cjs')
const {c,g,ink,gold,light,teal,red,cream,hair,pi,sin,cos,cl,ease,go,pop,at,path,line,box,oval,dot,sky,shine,cloud,jewel,crown,person}=require('./stage.cjs')
function palace(){
 sky('#ffd796','#fff1c8')
 for(let x of [160,640,1120])at(x,0,0,1,()=>{
 path('M-158 508V220Q-164 119 0 60Q164 119 158 220V508Z','#97dbeb','#9b5742',16)
 cloud(-27,302,.8)
 for(let i=-3;i<4;i++){let h=96-15*Math.abs(i);box(i*43-21,504-h,42,h,'#58b5b2',18,null)}
 box(-172,470,344,40,cream)
 for(let j of [-1,1]){box(j*201-23,-5,46,560,cream);box(j*201-35,461,70,94,'#ef9966');box(j*201-40,455,80,15,gold);box(j*201-38,35,76,32,gold)}
 })
 box(-10,545,1300,190,'#ebb57e')
 for(let x=-160;x<1600;x+=160)line(x,545,640+(x-640)*1.5,728,'#c99067',2)
 box(-12,593,1304,95,red);for(let y of [606,674])line(0,y,1280,y,light,5)
 for(let x of [130,1150]){line(x,0,x,179);oval(x,178,38,14,gold);path('M'+x+' 173q-23 -10 0 -45q23 35 0 45',light)}
}
function die(x,y,r,s,n){
 at(x,y,r,s,()=>{
 box(-72,-48,156,145,'#ce905d',20)
 box(-77,-77,154,154,cream,18)
 box(-66,-66,132,132,null,12,'#e5ba80',3)
 for(let j of [-1,1]){dot(38*j,38*j,12,hair,null);if(n>3)dot(-38*j,38*j,12,hair,null);if(n===6)dot(38*j,0,12,hair,null)}
 if(n%2)dot(0,0,13,red,null)
 })
}
function dice(t){
 if(t<2.7){
 palace()
 let a=go(t,.85,1.28),b=go(t,1.05,1.65),d=go(t,1.52,2.22)
 person(640,646,1.09,t,{kind:'king',cue:22,wide:beat(t,.85,1.05,1.72,1.92),sorrow:go(t,1.72,1.92),rise:b*400,spin:b*.9,tilt:-.09*a,mood:t<.9?'happy':t<1.85?'wow':'sad',up:-go(t,.73,.86)+2*d,left:[-97,-185,-145,-125-144*a+100*d],right:[97,-185,145,-125-144*a+100*d]})
 for(let j of [-1,1])at(640+j*(245+460*go(t,1.2,2.3)),576-108*sin(pi*go(t,1.2,2.3)),j*a*.15,.79,()=>{
 box(-95,-91,190,110,'#aa5935',10);box(-99,-111,198,37,'#d47642',10);box(-10,-83,20,44,gold);for(let x of [-70,70])box(x-8,-110,16,130,gold)
 for(let i=0;i<7;i++)dot(i*26-78,-123-22*sin(pi*i/6),18,gold)
 })
 }else if(t<4.6){
 sky('#108e82','#035351')
 box(46,52,1188,616,null,28,light,3)
 for(let j of [-1,1]){
 let u=cl((t-2.7-(j+1)*.082)/.88),v=1-(1-u)**2,x=640+j*(170+568*(1-v)),y=396-236*Math.abs(sin(2*pi*u))*(1-u)-240*(1-v)
 oval(x,510,150,23,'#00283866',null)
 die(x,y,j*(.18+6*(1-v)),1.52,u===1?(j<0?3:6):2+Math.floor(u*10)%5)
 if(u>.83&&u<1)shine(x+135*j,y-100,2*sin(pi*(u-.83)/.17))
 }
 }else if(t<7.93){
 palace()
 let a=go(t,5.12,5.47),b=go(t,6.47,7.1)
 person(640,1000,1.82,t,{kind:'king',cue:151,wide:beat(t,5.09,5.32,7.04,7.23),sorrow:1-go(t,5.09,5.32),joy:go(t,7.04,7.23),rise:(1-b)*355,spin:(1-b)*-.5,mood:t<5.19?'sad':t<7.1?'wow':'happy',grin:true,up:-a+go(t,7.2,7.4),tilt:.09*(1-a),blinks:[5.09,7.14],left:[-104,-171,-138,-135-a*121],right:[104,-171,138,-135-a*121]})
 for(let j of [-1,1])shine(640+j*231,204,2*sin(pi*cl((t-7)/.81)))
 }else{
 palace()
 let a=go(t,7.94,9.25),w=1-go(t,9,9.25)
 person(640,626,1,t,{kind:'king',cue:245,look:-go(t,8,8.2)+2*go(t,8.76,8.99),grin:true,left:[-95,-221,-175,-205],right:[95,-221,175,-170]})
 person(137+326*a,650,1,t,{stride:stride(137,463,a,8),cue:250,delay:3,kind:'mother',coat:red,walk:w,look:1,grin:true,tilt:.12})
 person(1130-332*a,662,.71,t,{stride:stride(1130,798,a,10),cue:250,delay:6,coat:'#9265bd',walk:w,look:-1,grin:true,tilt:-.12})
 }
}
function heavens(t){
 sky('#54bdec','#fff4c9')
 for(let i=0;i<6;i++)cloud(((i*375+2100-38*t)%1800)-240,143+i%3*99,.85+i%2*.5)
 for(let i=0;i<9;i++)oval(i*200-110,656,199,161+59*cos(i*5),'#b8d9db',null)
 box(-10,549,1300,181,'#f5dca8',0,'#b9805a')
 for(let i=0;i<10;i++){let x=(i*97)%1290,y=569+i%5*33;line(x,y,x+24,y,'#dfbb82',4)}
}
function cart(x,y,s,t,r){
 at(x,y,0,s,()=>{
 for(let j of [-1,1]){
 box(j*224-10,-398,20,313,gold)
 at(j*165,0,r,1,()=>{
 dot(0,0,90,gold);dot(0,0,74,'#fce1af')
 for(let i=0;i<12;i++)at(0,0,i*pi/6,1,()=>{line(0,0,0,70,ink,11);line(0,0,0,70,gold,6)})
 jewel(0,0,23)
 })
 }
 box(-130,-279,260,146,red,48);box(-151,-179,302,47,'#f77b4f',18)
 for(let i=-2;i<=2;i++)dot(i*49,-223,5,light)
 box(-266,-136,532,87,gold,22);box(-265,-119,530,51,teal,15)
 for(let i=-4;i<=4;i++)jewel(i*55,-94,13)
 line(0,-454,0,-574,ink,8)
 path('M0 -574Q48 '+(-596+9*sin(9*t))+' 128 -551L86 -533L116 -509Q61 '+(-539+9*cos(9*t))+' 0 -521Z',red)
 path('M-275 -397Q-185 -501 0 -501Q185 -501 275 -397Z',red)
 for(let i=-4;i<=4;i++)oval(i*60,-393,30,29,i%2?gold:light)
 box(-278,-413,556,23,gold,9);jewel(0,-503,20)
 })
}
function pup(x,y,s,t,o={}){
 if(o.motion!=='2.1')return require('./companion.cjs').puppy(x,y,s,t,o)
 const rx=reaction(t*30,{cue:241,blinks:[245,280]})
 let nod=go(t,8.16,8.56)-.52*go(t,9.19,9.5)
 at(x,y,0,s,()=>{
 let fur='#de8a40'
 oval(2,0,110,11,'#79513344',null)
 at(56,-58,.62*sin(t*13),1,()=>path('M0 0Q68 -13 48 -66Q29 -36 0 -27Z',fur))
 for(let x of [-60,-30,32,59]){box(x-9,-55,18,53,fur,8);oval(x-5,-6,15,7,cream)}
 oval(0,-68,82,46,fur);oval(-43,-63,29,39,cream,null)
 at(-54,-136+rx.pop,-.32*nod,1,()=>{
 for(let j of [-1,1])at(j*46,-30,j*(.18+.19*nod),1,()=>{path('M-23 0L0 -66Q8 -82 23 3Z',fur);path('M-12 -9L2 -52L13 -5Z','#fbb393',null)})
 oval(0,0,70,62,fur)
 for(let j of [-1,1]){const x=j*30+5*rx.gaze
 oval(x,-6,8,8-7*rx.blink,ink,null);if(rx.blink<.6)dot(x-2,-9,2.6,cream,null)
 oval(j*32,-22-(j>0?6*rx.brow:0),9,4,cream,null)}
 oval(0,23,37,28,cream,null)
 if(t>8.4)box(-9,31,18,(20+4*sin(t*11))*go(t,8.4,8.62),'#ff8480',9)
 path('M-14 13Q0 5 14 13Q12 26 0 26Q-11 24 -14 13Z',ink)
 path('M-19 30Q-11 40 0 27Q10 40 19 30',null,ink)
 })
 })
}
function dog(t){
 heavens(t)
 if(t<2.76){
 let x=1360-727*(1-(1-cl(t/1.59))**2)
 cart(x,555,.82,t,x/74)
 for(let j of [-1,1])shine(x+j*81,366,1.2*sin(pi*cl((t-1.6)/1.1)))
 }else if(t<5.25){
 let u=go(t,3.65,4.67)
 for(let j of [-1,1])at(640,0,0,1,()=>{
 g.scale(j,1)
 for(let i=0;i<8;i++)box(0,464+i*37,240+i*66,38,cream,2,'#bc9568')
 box(0,92,260,374,'#fffbe4',0,null)
 at(260,460,0,1,()=>{
 g.scale(1-.96*u,1)
 box(-260,-373,260,375,gold,4)
 for(let i=0;i<2;i++)box(-238,-351+i*176,216,151,light,10,'#c17f3c')
 jewel(-213,-177,20)
 })
 box(247,72,81,392,cream);box(234,445,109,32,gold);box(231,54,115,40,gold)
 cloud(486,509,1.48);cloud(525,691,1.98)
 })
 box(285,12,710,49,gold);jewel(640,46,41)
 for(let i=0;i<7;i++)shine(640+212*sin(i*27),440-((t*77+i*53)%335),u*(1+sin(t*6+i)*.7))
 }else if(t<7.5){
 let a=cl((t-5.25)/1.6),b=go(t,6.68,7.07)
 cart(1051,554,.7,t,0)
 person(152+a*335,633,1,t,{kind:'king',cue:196,stride:stride(152,487,a,8),walk:1-b,wide:b,look:1-2*go(t,6.53,6.68),tilt:-.18*b,up:b,mood:b>.4?'wow':'happy',blinks:[6.72]})
 }else{
 let u=go(t,7.5,7.93)
 at(640+482*(1-u),80*(1-u),0,1,()=>{
 pup(32,645,2.3,t)
 for(let i=-1;i<=1;i++)at(-103,252,i*.57,1,()=>line(0,-165,0,-165-43*sin(pi*cl((t-7.92)/.64)),gold,9))
 })
 }
}
function rock(x,y,s){
 at(x,y,0,s,()=>{
 path('M-699 -117L-539 -201L-280 -240L-62 -411L190 -294L383 -241L735 -98L664 -24L396 -4L308 -23L142 0L-128 0L-291 -21L-512 -5Z','#986551')
 path('M-634 -105L-218 -199L193 -211L665 -88L398 -28L216 -62L99 -19L-92 -18L-307 -55L-491 -22Z','#6f4850',null)
 for(let x of [-497,-355,-144,64,245,455])path('M'+x+' -98l42 23l-15 19',null,'#553745',5)
 path('M-697 -117Q-618 -207 -409 -221L-173 -337L-59 -419L32 -363L228 -320L415 -214Q582 -208 735 -98Q604 -46 472 -119Q316 -97 232 -159Q66 -119 -94 -164Q-285 -102 -480 -126Q-586 -73 -697 -117Z','#8ec951')
 for(let x of [-472,-295,185,329,492])at(x,-308+.33*Math.abs(x),0,.9,()=>{box(-8,-67,16,83,'#875240');dot(0,-76,42,'#39865c');dot(-28,-59,23,'#51a762');dot(26,-61,27,'#51a762')})
 })
}
function mountain(t){
 sky('#87bdce','#d6eee1')
 for(let x=-100;x<1600;x+=217){cloud(x-9*t,180+68*cos(x),1.54);oval(x,587,191,173+52*sin(x),'#61a58a',null)}
 box(-10,578,1300,250,'#a6c99f',0,null)
 for(let i=0;i<76;i++){let x=(i*157+1500-157*t)%1500,y=(i*139+680*t)%720;line(x,y,x-6,y+27,'#eeffffaa',2)}
 if(t<3.83){
 let a=go(t,.48,2.85),h=500+115*a
 person(310,642,.78,t,{kind:'mother',coat:red,cue:12,wide:go(t,.5,.81),look:1,up:-go(t,.4,.55),tilt:.09*go(t,.51,.8)})
 person(1030,656,.8,t,{coat:teal,cue:12,delay:4,look:-1,up:-go(t,.53,.69),joy:go(a,.64,.9)})
 person(441,661,.52,t,{coat:'#9c63ad',cue:12,delay:7,look:1,up:-go(t,.63,.8)})
 person(640,652,.82,t,{kind:'krishna',bare:true,coat:gold,sash:red,cue:9,effort:beat(t,.4,.85,2.6,3.13),joy:go(a,.75,1),right:[148,-310,173,-h],left:[-100,-177,-136,-210],look:1,up:-1,grin:a>.75})
 let hand=652+.82*(2*sin(t*3)-h)
 box(777,hand-32,10,26,'#87cef4',5,ink,2)
 rock(782,hand-31,1.19)
 }else if(t<5.11){
 person(640,1187,2.54,t,{kind:'mother',coat:red,cue:120,look:-1+2*go(t,4,4.25),up:-go(t,4.45,4.67),mood:'wow',tilt:.13*go(t,4.25,4.71),blinks:[4.39]})
 }else if(t<7.13){
 let y=418-94*go(t,5.16,5.83)+2*beat(t,5.2,5.45,5.9,6.25)*sin(t*35)
 at(644,y,0,3.24,()=>{
 line(20,151,0,46,ink,34);line(20,151,0,46,'#87cef4',27)
 box(-9,61,32,11,gold,3);box(-6,0,12,38,'#87cef4',6,ink,2)
 dot(0,42,17,'#87cef4')
 for(let j=0;j<3;j++)box(-19+j*10,30+j*2,11,16,'#87cef4',5,ink,1.8)
 })
 rock(644,y,1.71)
 }else{
 let y=1150-642*go(t,7.13,7.66)
 for(let j of [-1,1]){
 oval(640+j*145,y,197,38,'#71bdb8',null)
 for(let i=0;i<2;i++){let u=(t*1.8+i*.5)%1;oval(640+j*145,y,96+99*u,10+30*u,null,'#ffffff99',3)}
 }
 person(640,y,4.6,t,{kind:'krishna',bare:true,coat:gold,sash:red})
 for(let j of [-1,1])at(640+j*124,y-132,0,1,()=>{box(-78,-16,156,37,gold,11);for(let i=-2;i<=2;i++)dot(i*29,18,13,light)})
 }
}
module.exports={dice,dog,mountain}
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{palace,heavens,pup,rock,cart,die}})
