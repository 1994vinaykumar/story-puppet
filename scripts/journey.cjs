const {portrait}=require('./acting.cjs')
// From the page to the stars. Both clips share a continuous 450-frame timeline.
const {K,W,Y,T,P,D,p,s,b,e,o,l,at,g,go,pi,cos,sin,grad,star,clip,text,plaque,caption,cover,pageTurn,thought,split}=require('./parts.cjs')
const {jacket,face,faceAt,leg,sleeve,shoe}=require('./signal.cjs').cast
const cfg=require('./journey.json'),cut=cfg.cuts
const ink='#603322',timber='#97573b'
function sash(x,y,w,h){
 b(x,y,w,h,'#b3e5ff',6,K,4)
 l(x+w/2,y,x+w/2,y+h,K,4);l(x,y+h/2,x+w,y+h/2,K,4)
}
function floor(width,y){
 b(-2,y,width+4,730-y,'#93684d',0,K,2)
 for(let i=-6;i<=6;i++)l(width/2+i*121,y,width/2+i*174,724,'#694738',1.4)
 l(0,y+61,width,y+61,'#714936',1.3)
}
function library(){
 b(-2,-2,1284,724,'#fae1b3',0,null)
 floor(1280,600)
 for(let i=0;i<3;i++)b(204+340*i,110,297,444,null,2,'#c6a875',2)
 b(153,580,977,20,W,1,'#b28f62',1.7)
 for(let j of [-1,1])at(j===1?0:1280,0,0,1,()=>{
 g.scale(j,1);p('M0 0L158 55V600L0 703Z','#e5c695','#b9966a',2)
 })
 b(158,-4,964,60,'#ffebca',0,'#bd9a70',2)
 b(849,241,215,210,W,8,K,4);sash(866,258,181,175);b(832,433,248,20,W,3,K,4)
 b(130,201,300,447,'#513627',4,K,4)
 for(let x of [130,411])b(x,201,18,447,timber)
 const palette=['#70bba1','#d27257','#e3b450','#6085b8','#9c97c8']
 for(let i=0;i<4;i++){
 const y=323+104*i
 for(let j=0;j<9;j++)if((j+2*i)%8!==4&&(j+2*i)%8!==5)at(166+j*28,y,((i+j)%7===3?.18:0),1,()=>{
 const h=54+(i*11+j*19)%38
 b(-11,-h,21,h,palette[(i+j)%5],1,K,2);l(-9,10-h,8,10-h,W,1.6)
 })
 if(i===0||i===1)for(let j=0;j<3;j++)b(266-55*i,y-18*(j+1),61,18,palette[j+1],2,K,2)
 b(140,y,280,11,timber,2)
 }
 for(let y of [194,647])b(117,y,325,20,timber,4,K,4)
 p('M1145 169L1268 124V468L1145 431Z','#8ed6ef')
 p('M1140 163L1174 153L1167 447L1140 439Z','#d97a65')
 p('M1236 127L1272 113V479L1244 464Z','#d97a65')
 l(1168,302,1241,300);l(1204,147,1204,447)
}
function reader(n,sitting,idea){
 if(sitting){
 for(let i of [-1,1])leg(35+i*9,-84,46+i*9,0,0,D,1)
 p('M-28 -93L47 -85L59 -65L-29 -68Z',D)
 }else{
 e(0,0,50,5,'#54332471',null)
 for(let j of [-1,1])leg(14*j,-82,18*j,0,0,D,j)
 }
 const turn=go(n,13,38)-go(n,39,59)
 const nod=sitting?go(n,162,178):0
 at(0,-75,.07*turn-.04*nod,1,()=>at(0,75,0,1,()=>{
 jacket('lead')
 const x=46+14*turn+3*nod,y=-143-20*turn
 sleeve('lead',18,-179,43,-166,51,-144,x+13,y+18,true)
 cover(cfg.book,x,y,-.62+.19*turn,.231,false)
 sleeve('lead',-18,-179,-49,-143,-31,-114,x-42,y+12,true)
 at(x-31,y+9,-.5,1,()=>e(0,0,5,8,P,K,1.4))
 const notice=idea?1:sitting?go(n,157,163):0
 const surprise=sitting?go(n,166,177):Number(!!idea)
 const state=portrait(n,{cue:sitting?157:10,blinks:[21,65,147,169],
   look:.22+.35*turn+.68*notice,dy:3.8-1.4*turn-5*notice,
   joy:.35*(1-notice),wow:surprise,curiosity:.4*turn})
 at(0,-245+.64*state.pop,.12*turn-.09*nod,1,()=>face('lead',n,'calm',0,state))
 }))
}
function windowScene(t){
 let n=Math.round(t*30)
 if(n<cut.desk){
 library();at(646,667,0,1.04,()=>reader(n,false,false));caption(cfg.name,642,628,1)
 }else{
 b(-3,-3,1286,728,'#f6d7a5',0,null);sash(885,81,282,305)
 b(-5,574,1290,150,'#714a31',0,K,4);pageTurn(cfg.book,n-cut.desk)
 }
}
windowScene.frames=150
function carriage(n){
 const shift=n<cut.return?go(n,0,91):go(n,156,220)
 at(640,357,0,1+.016*shift,()=>at(-640,-357,0,1,()=>{
 b(-25,-22,1330,775,'#b7e1c8',0,null)
 b(-20,0,1320,118,'#fff2bd');b(-20,97,1320,13,'#ece2ad')
 b(-20,401,1320,105,'#e9b456')
 for(let i=0;i<30;i++)l(i*46,403,i*46,506,'#ba833c',1.3)
 for(let y=418;y<510;y+=21)l(0,y,1280,y,'#ba833c',1.3)
 b(-24,498,1332,64,'#e3aa42');b(-24,548,1332,44,'#3e8364')
 for(let x=0;x<1300;x+=57)l(x,555,x,588,'#235140',2.4)
 b(-20,590,1320,170,'#a4b6a8')
 for(let i=-6;i<=6;i++)l(640+i*140,591,640+i*214,750,'#81948b',1.7)
 for(let y of [622,669,731])l(0,y,1280,y,'#81948b',1.7)
 for(let i=0;i<4;i++)at(155+320*i,0,0,1,()=>{
 b(-138,139,276,54,[Y,'#fb9588','#93cbe9','#c5a8ed'][i],3)
 p('M-103 178L-95 149H-52L-44 178Z',W)
 for(let j of [0,1])l(-9,158+15*j,103-24*j,158+15*j,W,6)
 b(-133,205,266,200,W,22,K,4)
 b(-124,214,248,182,grad(214,182,'#17283a','#344854'),16,K,4)
 clip(-122,216,244,178,16,()=>{
 for(let j=0;j<4;j++){
 let x=((n*(j%2?42:56)+i*139+97*j)%610)-300
 l(x,241+38*j,x+86+12*j,241+38*j,j%2?'#8fcbdd':'#f3d69d',8)
 }
 })
 b(-11,-5,22,35,'#ad8937');o(0,51,21,'#fffbd6')
 for(let j of [-1,0,1]){l(105*j,122,105*j,202,K,7);l(105*j,122,105*j,202,W,3);o(j*105,209,17,W);o(j*105,209,10,null,K,2.5)}
 })
 b(-20,117,1320,10,W)
 at(548,591,0,1.37,()=>reader(n,true,n>=171))
 for(let x of [337,932]){b(x,96,15,680,'#e7e7ee',7,K,3);l(x+4,102,x+4,728,W,3)}
 if(n>=156){
 let on=go(n,166,172)
 at(548,87,0,1,()=>{
 if(on>0){o(0,0,75,'#fff3a14d',null);for(let i=0;i<8;i++)at(0,0,i*pi/4,1,()=>l(0,47,0,47+22*on,'#fabc21',5))}
 p('M-17 34C-18 20 -38 12 -38 -12A38 38 0 0 1 38 -12C38 11 19 20 17 34Z',on>.45?'#ffdf68':'#efeeed')
 s('M-6 34L-10 7L0 16L10 7L6 34','#ca762f',2.5)
 b(-17,32,34,15,'#8f97a1',3);l(-16,40,16,40)
 })
 thought(865,158,n-182,u=>{
 b(-86,42,172,15,'#e6dcbf')
 for(let x=-70;x<=70;x+=28)b(x-6,-26,12,68,'#fff2cd',0,K,2)
 p('M-86 -26L0 -72L86 -26Z','#fff6df')
 at(-85+55*go(u,18,30),-49-45*go(u,18,30),.93,1,rocket)
 })
 }
 }))
}
function rocket(){
 p('M0 -47Q21 -20 12 22L-12 22Q-21 -20 0 -47Z',W)
 p('M0 -47Q10 -35 13 -20H-13Q-10 -35 0 -47Z','#f95849')
 o(0,-5,8,'#63cdea')
 p('M-12 22L0 44L12 22Z',Y)
}
function tracks(n){
 b(0,0,768,720,grad(0,720,'#5c53c1','#ffb790'),0,null)
 for(let j=0;j<2;j++)for(let i=0;i<18;i++){
 const x=(i*86-n*(1+j*.7)+880)%1000-90,h=90+90*(1+sin(i*23+j))
 b(x,374-h,79,h+22,j?'#60529d':'#a98dd3',0,null)
 if(i%2===1)p('M'+(x+20)+' '+(375-h)+'l19 -88l20 88Z',j?'#60529d':'#a98dd3',null)
 if(j)for(let k=0;k<3;k++)b(x+9+22*k,389-h,10,15,'#fdde99',0,null)
 }
 b(0,531,760,17,'#473251')
 for(let x=-47;x<800;x+=204){
 l(x,546,x+204,720,'#573960',10);l(x,720,x+204,546,'#573960',10)
 b(x,540,14,192,'#422f4b')
 }
 for(let i=-1;i<=2;i++)at(((n*24)%640)+640*i,331,0,1,()=>{
 b(-7,0,652,172,'#248462',11,K,4)
 b(-4,28,648,93,'#fff2cd',1,K,3)
 b(265,24,107,151,'#1b5945',4,K,4)
 b(-4,-8,648,15,'#494755')
 for(let j of [0,1,2,3,4,5]){
 let x=14+j*84+(j>=3?115:0)
 b(x,48,72,52,'#ffe29e',9,K,3)
 if((j+i)%2===0){e(x+35,86,12,13,'#957474',null);b(x+18,95,34,4,'#957474',1,null)}
 }
 for(let x of [56,132,495,571])o(x,182,18,'#37344a',K,4)
 })
}
function office(n){
 b(0,-1,550,724,'#fae2b9',0,null);floor(550,599)
 for(let i=0;i<3;i++)b(21+i*169,58,149,500,null,3,'#c0a578',1.6)
 for(let j of [-1,1])at(265+j*176,218,j*.089,1,()=>{
 b(-57,-85,114,170,grad(-85,170,'#43269a','#e3698c'),2)
 b(-57,-85,114,25,Y);text(cfg.poster,0,-68,14,'#822033',109)
 o(19,-24,24,'#56dad3');e(19,-24,34,8,null,W)
 at(-13,13,.8,.95,rocket);b(-56,65,111,19,D);text('THE LAST ORBIT',0,79,10,W,95)
 })
 at(256,657,0,1,()=>{
 leg(-17,-80,-23,0,0,D,-1);leg(17,-80,23,0,0,D,1)
 jacket('tech');faceAt('tech',n,0,-245,.1*go(n,110,120),-1+1.7*go(n,106,112))
 const a=12*sin(n*.19)
 sleeve('tech',-19,-175,-61,-150,-90,-186,-47,-206+a*.2,true)
 sleeve('tech',18,-171,41,-149,46,-187,71,-155+a,true)
 at(70,-154+a,-.4,1,()=>{b(-3,-18,6,34,D);p('M-3 16L0 24L3 16Z',W)})
 })
 for(let x of [148,355])b(x,528,17,135,timber)
 b(125,524,271,42,timber);b(116,512,288,15,'#ca844f')
 for(let x of [139,223,307]){b(x,533,73,25,'#be8455',2,K,2);o(x+36,546,3,Y)}
}
function atlas(n){
 b(0,0,1280,720,'#f3dfb7',0,null);b(34,28,1212,664,'#f9eac6',14,'#794f31',3)
 for(let x of [48,1232])for(let y of [39,682])at(x,y,pi/4,1,()=>b(-7,-7,14,14,'#bd4937',0,K,2))
 p('M-10 285Q81 310 164 298Q281 335 441 294L574 310L650 401L693 317L810 303L882 418Q919 326 968 327L1290 285V576Q881 561 775 525Q568 490 333 561L-10 545Z','#90cbdc','#705747',3)
 p('M569 269Q632 304 670 315L715 444Q654 438 635 370L590 349Z','#f9eac6','#765338',3)
 e(647,487,24,9,'#f9eac6','#70513e')
 text(cfg.map.city,638,315,35,'#664222',165,'center','Georgia, serif')
}
function galaxy(n){
 const a=(n-245)*.002
 b(0,0,1280,720,grad(0,720,'#110e4b','#482897'),0,null)
 for(let i=0;i<122;i++)o((i*571)%1280,(i*379)%720,i%3===0?1.4:.8,'#eeeaffbf',null)
 at(640,360,-.24,1,()=>{
 g.scale(1,.62)
 for(let j=0;j<4;j++)for(let k=0;k<6;k++){
 g.beginPath()
 for(let i=0;i<=130;i++){
 const phi=i*.035+j*pi/2+a+.014*k,r=25+i*5.15
 g.lineTo(r*cos(phi),r*sin(phi))
 }
 g.strokeStyle=['#6859ed44','#8171fa77','#a384f288','#c6a2fe88','#dbcdffb0','#efe6ffc4'][k]
 g.lineWidth=[196,149,100,61,30,9][k];g.stroke()
 }
 for(let i=0;i<148;i++){
 let phi=i*.105+(i%4)*pi/2+a,r=25+(i%43)*15
 o(r*cos(phi),r*sin(phi),i%5+1,i%4?'#ffffffae':'#ff9c95',null)
 }
 })
 at(640,360,-.24,1,()=>{
 g.scale(1,.62)
 for(let i=0;i<64;i++){
 const r=205+i*4.12,phi=(i%3)*pi*.66+i*.042+a
 const x=r*cos(phi),y=r*sin(phi),col=['#ff879e','#9ff6fc','#fff1bc'][i%3]
 o(x,y,9,col+'55',null);o(x,y,3+i%4,col,null)
 }
 })
 const halo=g.createRadialGradient(640,360,0,640,360,400)
 for(let [v,c] of [[0,'#fffde7'],[.22,'#ffe091'],[.6,'#ff9c7a7c'],[1,'#f697e000']])halo.addColorStop(v,c)
 b(0,0,1280,720,halo,0,null)
}
function network(n){
 const a=go(n,cut.dissolve,cut.stars)
 if(a<1)atlas(n)
 if(a>0){g.save();g.globalAlpha=a;galaxy(n);g.restore()}
 at(640,360,0,1,()=>{
 cfg.map.routes.forEach(([x,y],i)=>{
 const q=go(n,221+2*i,231+2*i)
 if(!q)return
 g.save();g.setLineDash([12,9]);l(0,0,x*q,y*q,a>.44?'#fff1aa':'#794028',4);g.restore()
 o(x*q,y*q,9,a>.44?'#ffef77':'#ba4939')
 })
 o(0,0,21,a>.44?'#fff4c8':'#b75537')
 star(0,0,17,a>.44?D:Y)
 if(a>.4){
 for(let j of [-1,1])for(let k=0;k<8;k++){
 at(0,0,j*(k*.21+.22),1,()=>at(0,46,j*.64,1,()=>e(0,0,4,9,Y,K,1.6)))
 }
 b(-58,30,116,31,Y,10);text(cfg.map.star,0,53,21,K,105)}
 })
}
function journey(t){
 const n=Math.round(t*30)
 if(n<cut.split)carriage(n)
 else if(n<cut.return)split(750,()=>tracks(n),()=>office(n))
 else if(n<cut.atlas)carriage(n)
 else network(n)
 if(n<cut.split+13){g.save();g.globalAlpha=1-go(n,cut.split,cut.split+13);plaque(cfg.card,cfg.card.x,cfg.card.y,cfg.card.scale);g.restore()}
}
module.exports={window:windowScene,journey}
// Named layers for other episodes, kept separate from the CLI scene list.
Object.defineProperty(module.exports,'layers',{value:{
 library,reader,carriage,rocket,tracks,office,atlas,galaxy,network
}})
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{sash,floor}})
