const {portrait}=require('./acting.cjs')
// Nightline • one story, two camera treatments. Timed in 30 fps exposures.
const {K,W,Y,T,P,D,p,s,b,e,o,l,at,g,go,pi,cos,sin,grad,star,clip,cover}=require('./parts.cjs')
const {camera,glow,vignette,fade}=require('./camera.cjs')
const {jacket,leg,sleeve,face}=require('./signal.cjs').cast
const {pose}=require('./sleeve.cjs')
const book=require('./journey.json').book
const deep='#10183b',blue='#213666',rim='#96efff',gold='#ffca73',pale='#fff2bf'
function wrap(x,w){return x-Math.floor(x/w)*w}
function sky(n){
 const tone=grad(-70,650,'#111947','#fc9e87')
 tone.addColorStop(.45,'#394794');tone.addColorStop(.76,'#ab76bb')
 b(-200,-180,1760,1050,tone,0,null)
 for(let i=0;i<70;i++){
 let x=wrap(41+i*437,1517)-88,y=wrap(i*239,380)-36
 if(i%15===0)star(x,y,4+sin(n*.087+i)*1.6)
 else o(x,y,.65+i%3*.31,'#e4e8ffb0',null)
 }
 glow(1033,135,130,'#ffcba3',.51)
 o(1033,135,53,pale,null)
 for(let j=0;j<5;j++){
 const x=wrap(156+j*349-n*.22,1780)-215,y=143+j*58
 e(x,y,125,3,'#ffd5df55',null);e(x+72,y+7,93,2,'#ffd5df58',null)
 }
}
function skyline(n,pace,y,scale,color,windows){
 at(0,y,0,scale,()=>{
 const d=n*pace
 for(let i=Math.floor(d/64)-2;i<Math.floor(d/64)+40;i++){
 const x=i*64-d,h=47+108*(.5+.5*sin(i*121.71+scale))+22*cos(i*7)
 b(x,-h,65,h+65,color,0,null)
 if(i%3===0){
 b(x+10,-h-15,45,22,color,0,null)
 p('M'+(x+10)+' '+(-h-14)+'l22 -69l23 69Z',color,null)
 l(x+32,-h-72,x+32,-h-93,color,2)
 o(x+32,-h-94,2,'#ff7871',null)
 }
 if(i%4===0)e(x+33,-h,31,22,color,null)
 if(windows)for(let j=0;j<4;j++)for(let k=0;k<5;k++)if(sin(i*36+j*4+k*9)>.08)b(x+7+13*j,-h+10+16*k,6,8,k%3?'#ffca77':'#ffe8b0',1,null)
 }
 })
}
function bay(n,pace){
 sky(n);skyline(n,.51*pace,486,.66,'#62579a',false);skyline(n,1.6*pace,538,.91,'#323665',true)
 b(-130,536,1570,319,grad(535,220,'#995c91','#152f5a'),0,null)
 for(let i=0;i<42;i++){
 const x=wrap(i*571-pace*n*.83,1510)-112,y=542+wrap(i*47,182)
 l(x,y,x+9+32*(1+sin(i+n*.045)),y,i%3?'#fed6b541':'#ffd47796',i%2?1.75:3)
 }
}
function fleck(x,y,size){
 glow(x,y,size*2.4,'#84feff',.55);star(x,y,size,'#f4ffff')
 l(x-size*1.6,y,x+size*1.6,y,'#ddffffb0',1.5)
}
function passenger(n,reply=false){
 const turn=go(n,43,59),lift=go(n,56,79),open=go(n,87,106),rest=go(n,114,131)
 at(385,687,0,1.62,()=>{
 for(let j of [-1,1])leg(32+11*j,-87,45+11*j,0,0,deep,1)
 p('M-28 -93L47 -85L59 -65L-29 -68Z',D)
 at(0,-78,.036+.045*lift,1,()=>at(0,78,0,1,()=>{
 jacket('lead')
 const x=49+18*lift,y=-149+37*lift
 sleeve('lead',18,-179,46,-167,63,-144,x+16,y+13,true)
 cover(book,x,y,-.48-.37*lift,.24,false)
 sleeve('lead',-18,-179,-56,-139,-16,-112+lift*24,x-39,y+13,true)
 e(x-34,y+9,5,7,P,K,1.8)
 const smile=reply?go(n,261,275):0
 const state=portrait(n,{cue:43,blinks:reply?[52,92,264]:[52,92],
   look:-.09+1.04*go(n,43,49)-.21*smile,dy:3.7-6*turn+1.8*smile,
   wow:open*(1-smile),joy:.34*(1-turn)+smile,curiosity:turn*.62*(1-open)})
 const a=.13-.23*lift+.068*rest-.08*state.settle+.085*smile
 at(3+6*lift,-248-5*lift+.52*state.pop,a,1,()=>{
 face('lead',n,'calm',0,state)
 fade(.16+.65*turn,()=>s('M44 -60Q78 -33 67 10L73 42',rim,2))
 fade(.42*turn,()=>s('M57 29Q48 52 20 60',rim,2.7))
 })
 }))
 })
}
function interior(n,fixed,lens){
 const drift=go(n,0,83),close=!fixed&&n>=84
 const z=fixed?1:close?2.44+.12*go(n,84,133):1+.092*drift
 const fx=close?404:400,fy=close?282:302
 camera(lens||{x:fx,y:fy,screenX:close?473:400,screenY:close?340:302,zoom:z},()=>{
 b(-140,-120,1710,995,grad(0,690,'#4c6393','#283d68'),0,null)
 b(73,68,1129,454,'#0c1936',58,deep,6);b(84,80,1107,430,'#89b1bf',52,deep,4)
 clip(99,94,1077,400,42,()=>{
 at(0,-72,0,1,()=>bay(n,2.2))
 for(let j=0;j<3;j++)at(wrap(1811+j*672-n*28,2016)-362,0,0,1,()=>{
 b(-18,0,36,505,'#141a40',1,null);l(0,402,186,490,'#141a40',16)
 b(-145,356,159,6,'#f8be69',3,null)
 })
 for(let x of [182,777,968])p('M'+x+' 94h115l-243 401h-115Z','#e3ffff0c',null)
 const a=go(n,31,50)*(1-go(n,111,134))
 fade(a,()=>{
 const x=1058-4.86*(n-32),y=287-67*sin((n-33)*.026)
 for(let j=0;j<22;j++)o(x+j*6,y+j*1.55,3-j*.121,'#c9ffffc4',null)
 fleck(x,y,9+5*sin(n*.21))
 })
 })
 b(0,510,1310,25,'#16264d');b(0,542,1310,81,'#287687',8,deep,4)
 for(let x=25;x<1290;x+=116)l(x,547,x,607,'#18566d',2)
 l(0,550,1280,550,'#46a0a4',4)
 b(-4,595,1292,34,'#4da2a4',8,deep,4)
 for(let x of [188,629,1081]){
 at(x,42,.05*sin(n*.125+x),1,()=>{b(-6,0,12,77,'#c5946e',4,deep);o(0,94,20,null,deep,11);o(0,94,20,null,W,6)})
 }
 b(-1,0,1300,57,'#1a2b50');b(187,15,900,23,'#ffd689',10,deep,4)
 glow(338,30,318,'#ffd281',.32)
 passenger(n,!!lens&&n>=249)
 glow(681,259,330,'#5afaff',go(n,55,112)*.27)
 for(let x of [59,1219]){b(x-17,-8,34,770,'#18233f',6,deep,3);l(x-7,0,x-7,720,'#7d96b4',4)}
 })
 if(!fixed&&!lens) {
 const x=1089+80*drift
 b(x,-8,41,748,'#111f3f',8,deep,4);l(x+4,0,x+4,720,'#adbcc3',5)
 }
 vignette(.18)
}
function whale(n,reply=false){
 const phase=(n-160)/24
 const tail=sin(phase)*49
 const curve='M-334 0C-307 -112 -128 -144 23 -83Q58 -91 87 -116Q83 -76 62 -66C165 -28 226 '+(tail+4)+' 288 '+(tail-20)+'L293 '+(tail+5)+'C182 '+(tail+57)+' 104 38 -54 78Q-272 142 -334 38Z'
 glow(-63,0,320,'#53e8ff',.36)
 at(282,tail,-.27+.35*cos(phase),1,()=>{
 p('M-9 10Q-5 -94 116 -98Q104 -36 44 1Q96 0 141 57Q42 85 -9 10Z',grad(-87,152,'#8efffb','#5272df'),rim,4)
 s('M8 0Q38 -59 93 -82M12 10Q75 20 115 48','#c6ffff',3)
 })
 p(curve,grad(-109,202,'#52cedc','#203885'),rim,4)
 p('M-332 20Q-275 72 -153 30Q-15 -7 115 23Q-125 143 -264 86Q-328 63 -332 20Z',grad(19,85,'#ddffff','#66badc'),rim,2.6)
 for(let i=0;i<7;i++){
 const x=-293+i*20
 s('M'+x+' '+(42-i*1.4)+'q26 '+(24+i*6)+' '+(77+i*4)+' '+(50-i*.62),'#509dc1',1.9)
 }
 s('M-332 20Q-279 69 -156 29','#15335c',4)
 at(-42,34,.16*cos(phase),1,()=>{
 p('M-27 0Q42 22 160 109Q56 117 -26 38Q-47 17 -27 0Z',grad(0,108,'#3266b9','#84eef9'),rim,3.5)
 s('M-19 23Q35 66 115 97','#b7f9ff',2.6)
 })
 const lid=reply?go(n,149,154)-go(n,156,163):0
 g.save()
 g.translate(-167,6)
 g.scale(1,1-.94*lid)
 g.translate(167,-6)
 o(-167,6,12,'#1b2555','#a7faff',2.6);o(-170,2,4,W,null)
 g.restore()
 at(0,-4*lid,0,1,()=>s('M-189 -11Q-177 -24 -157 -16','#175382',4))
 let points=[[-279,-29],[-225,-64],[-161,-49],[-112,-79],[-30,-48],[28,-59],[81,-19],[143,-6],[203,tail*.56+7]]
 points.forEach(([x,y],i)=>{
 if(i)l(...points[i-1],x,y,'#b3fbffa8',1.6)
 o(x,y,3.5,W,null);star(x,y,8+3*cos(phase+i))
 })
 for(let j=0;j<43;j++)o(-250+7*j, -30+19*sin(j*17),1.8,'#b3f7ff',null)
}
function bridge(n){
 for(let i=0;i<10;i++){
 const x=wrap(i*200-n*4.2,2000)-350
 l(x,589,x+198,774,deep,17);l(x,774,x+198,589,deep,17);b(x,576,21,212,deep,0,null)
 }
 b(-228,569,1760,26,deep,0,null);l(-90,575,1536,575,'#5975a3',3)
 const x=710+(n-213)*4.36
 for(let i=0;i<6;i++)at(x-285*i,474,0,1,()=>{
 b(-303,39,35,20,deep)
 b(-280,0,280,85,'#14616b',i===0?26:8,deep,4)
 b(-280,17,276,45,'#ecb677',7,deep)
 b(-135,7,37,72,'#204e60',3,deep)
 for(let j of [-265,-224,-183,-87,-46]){
 b(j,23,32,29,'#fff5af',6,deep,3)
 if(j===-224||j===-87){o(j+15,42,7,'#915f61',null);l(j+6,49,j+24,49,'#915f61',4)}
 }
 for(let j of [-245,-215,-65,-35])o(j,86,10,deep)
 if(i===0){
 p('M-2 60L277 39L275 95L-2 72Z','#fff3ac3d',null)
 glow(0,65,68,'#ffdc82',.75);o(-2,65,6,W,null)
 }
 })
}
function exterior(n,fixed,lens){
 const reveal=go(n,135,229),z=fixed?1:1.32-.32*reveal
 camera(lens||{x:640,y:360,zoom:z,screenY:fixed?360:310+50*reveal},()=>{
 bay(n-135,.39)
 for(let i=0;i<30;i++){
 const x=wrap(619+i*71-(n-135)*1.98,1450)-70
 const y=263+89*sin(i*12.77+(n-135)*.022)+cos(i*18)*41
 fade(go(n,135,194),()=>star(x,y,3+2*sin(n*.14+i),rim))
 }
 const [x,y,a]=track(n)
 at(x,y,a,.84,()=>whale(n,!!lens))
 bridge(n)
 })
 if(!fixed){
 for(let t of [135,242]){
 const x=wrap((n-t)*-57+1550,9600)-240
 if(x>-200&&x<1550)at(x,0,0,1,()=>{
 p('M-40 -14H39L-63 745H-143Z','#101735',null)
 l(0,197,320,704,'#101735',30);l(0,0,-460,69,'#101735',4)
 })
 }
 }
 vignette(.16)
}
function render(t,fixed){
 const n=Math.round(t*30)
 if(n<135)interior(n,fixed)
 else exterior(n,fixed)
}
module.exports={nightline:t=>render(t,false),locked:t=>render(t,true)}

function track(n){return pose(n,[[135,1150,364,.23],[168,919,280,.21],[225,630,200,.02],[267,448,213,-.14],[300,325,243,-.16]])}

// The eye is a child of the moving whale. Track that point through its rotation.
function eye(n){
 const [x,y,a]=track(n)
 return {x:x+.84*(-167*cos(a)-6*sin(a)),y:y+.84*(-167*sin(a)+6*cos(a))}
}
const lenses=require('./coverage.cjs')([
 {name:'notice',start:0,end:84,view:n=>({x:400,y:302,screenX:400,screenY:302,zoom:1+.12*go(n,3,77),radius:135})},
 {name:'listen',start:84,end:135,view:n=>({x:402,y:281,screenX:465,screenY:346,zoom:2.12+.13*go(n,84,122),radius:132})},
 {name:'answer',start:135,end:175,view:n=>({...eye(n),screenX:831-98*go(n,135,174),screenY:339,zoom:2.95-.35*go(n,143,174),radius:46})},
 {name:'scale',start:175,end:249,view:n=>({x:640,y:360,zoom:1.12-.12*go(n,175,232),radius:220})},
 {name:'recognition',start:249,end:300,view:n=>({x:402,y:281,screenX:472,screenY:345,zoom:2.19-.16*go(n,257,294),radius:132})}
],300)
function reply(t){
 const n=Math.round(t*30),lens=lenses[n]
 if(n<135||n>=249)interior(n,false,lens)
 else exterior(n,true,lens)
}
module.exports.reply=reply
Object.defineProperty(module.exports,"layers",{value:{bay,bridge,whale}})
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{sky,skyline,passenger,interior,exterior,fleck}})
