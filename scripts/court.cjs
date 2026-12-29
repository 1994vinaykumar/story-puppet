const {reaction,lids,pressure}=require('./motion.cjs')
// A second chance. All times are integer exposure numbers at 30 fps.
const {g,at,go,pi,sin,cos,path,box,oval,dot,line,sky,cloud}=require('./stage.cjs')
const K='#2a2024',F='#ffd6ab',H='#2d2024',Y='#ffbf43',W='#fff4d7',R='#ae2944',T='#177779',B='#514080',U='#814541',G='#e19343'
const p=(d,f,l=K,w=2.1)=>path(d,f,l,w),s=(d,l=K,w=2.2)=>p(d,null,l,w),
b=(x,y,w,h,f,r=0,l=K,v=2)=>box(x,y,w,h,f,r,l,v),e=(x,y,w,h,f,l=K,v=2)=>oval(x,y,w,h,f,l,v),
o=(x,y,r,f,l=K,w=2)=>dot(x,y,r,f,l,w),l=(x,y,X,Y,col=K,w=2)=>line(x,y,X,Y,col,w),
pair=fn=>{for(let j of [-1,1])fn(j)},mirror=(j,fn)=>at(0,0,0,1,()=>{g.scale(j,1);fn()})
function gem(x,y,r){o(x,y,r,Y);o(x,y,r*.62,R,K,1.4);o(x-r*.22,y-r*.23,r*.19,W,null)}
function windowArch(night){
 const shape='M-151 134V-27Q-151 -79 -96 -84Q-95 -111 -53 -118L0 -154L53 -118Q95 -111 96 -84Q151 -79 151 -27V134Z'
 p(shape,night?'#2c326c':'#85d5ee',K,22);p(shape,night?'#30346b':'#91d7ed','#ffcd78',18);p(shape,null,K)
 if(night){o(71,-51,21,W,null);o(80,-59,20,'#30346b',null);for(let i=0;i<7;i++)o(109*sin(i*57),-23-48*cos(i*43),1.6,W,null)}
 else{cloud(69,16,.42);cloud(-82,-22,.34)}
 for(let i=-3;i<=3;i++)at(i*41,64+17*sin(5*i),0,.83,()=>{
 let f=night?'#797198':'#ebaa88'
 b(-24,-9,48,110,f,0,K,1.6);l(0,-50,0,-74);o(0,-62,4,Y)
 p('M-24 -10Q-29 -34 0 -54Q29 -34 24 -10Z',night?'#565184':'#e67168',K,1.5)
 b(-26,-13,52,7,W,1,K,1.5)
 for(let x of [-12,0,12])b(x-3,3,6,19,night?Y:'#656290',3,K,1)
 })
 b(-165,109,330,30,'#f8c486');b(-171,133,342,10,W)
 for(let i=-6;i<=6;i+=2)p('M'+i*21+' 113l7 11l-7 10l-7 -10Z',T,K,1)
}
function hall(night){
 sky('#ffdfb3','#fff0c9')
 b(84,44,1112,501,'#ffd5ad');b(84,345,1112,200,'#e68765')
 b(84,341,1112,9,W);b(84,506,1112,26,'#c75e4d')
 p('M-8 -8L84 44V545L-8 601Z','#e9ae80');p('M1288 -8L1196 44V545L1288 601Z','#e9ae80')
 p('M-8 600L84 532H1196L1288 600V730H-8Z','#8873b5')
 for(let i=-5;i<=5;i++)l(640+i*121,534,640+i*187,724,'#7063a0',1.4)
 for(let y of [577,645])l(y===577?16:0,y,y===577?1264:1280,y,'#7063a0',1.3)
 b(79,33,1122,14,W);b(79,48,1122,12,Y)
 for(let x=96;x<1196;x+=64)p('M'+x+' 61q14 23 28 0',R,K,1.6)
 at(736,209,0,1,()=>windowArch(night))
 for(let x of [124,1129]){b(x,77,39,448,'#ffedbf');b(x-7,62,53,31,Y);b(x-10,467,59,61,'#fcbc7b');b(x-14,518,67,16,W);l(x+10,97,x+10,457,'#eab77a',5)}
 b(186,157,187,375,U,5);b(196,168,167,364,night?'#563645':'#fff4ca')
 if(night){for(let x of [199,280]){b(x,169,79,361,'#a25742');b(x+9,182,61,328,null,3,Y);gem(x+40,335,12)}}
 else{b(196,457,165,74,'#ffce83',0,null);p('M196 168L156 143V560L196 532Z','#f8b570');gem(166,350,7)}
 b(423,146,119,90,Y,3);b(431,153,103,76,T)
 at(482,193,0,.68,()=>lotus(0,0))
 b(918,449,191,55,R,17);b(906,430,213,34,'#f3945f',11)
 for(let x of [930,1085])b(x,502,17,29,Y)
 b(957,390,143,40,W,16);b(1073,390,9,40,Y,4)
 at(1047,364,0,1,()=>lamp())
 e(692,613,365,66,'#cb544b');e(692,613,348,58,Y,null);e(692,613,337,53,'#fa9572',W,3)
 if(night){b(-5,-4,1290,730,'#27204986',0,null);p('M616 61H667L858 606H427Z','#ffe59912',null);e(643,605,214,40,'#ffe49625',null)}
}
function lotus(x,y){at(x,y,0,1,()=>{pair(j=>mirror(j,()=>{p('M0 34Q-54 37 -64 -12Q-12 -11 0 34Z','#ffaba0');p('M0 34Q-45 18 -36 -37Q4 -11 0 34Z','#fa686a')}));p('M0 34Q-38 5 0 -49Q38 5 0 34Z',W)})}
function lamp(){e(0,176,35,6,G);b(-5,-6,10,180,Y);o(0,44,11,Y);p('M-45 0H45Q0 54 -45 0Z',Y);for(let x of [-29,0,29])at(x,-1,0,1,()=>p('M0 0Q-14 -8 0 -30Q14 -6 0 0Z','#ffed88'))}
function face(x,y,z,a,role,mood,gaze,blink,speak,expression={}){
 const lady=role==='queen',lord=role==='king',soldier=role==='guard',f=lady?'#ffdbb7':soldier?'#c88254':F
 at(x,y,a,z,()=>{
 if(lady){o(-57,-34,31,H);for(let i=0;i<8;i++)o(-76+3*i,-25-5*i,5,W,K,1.3)}
 e(0,-9,72,74,H)
 pair(j=>{e(66*j,9,10,14,f);o(68*j,22,6,Y);if(lady)gem(68*j,35,8)})
 e(0,2,65,62,f)
 p('M-66 1Q-68 -47 -36 -58Q14 -93 60 -47L67 3Q51 -11 44 -39Q12 -15 -38 -31Q-43 -13 -66 1Z',H)
 if(lord){
 // swept locks, sideburns and small warm highlights
 p('M-66 -5Q-78 -12 -75 -36L-79 -33Q-76 -55 -51 -65Q-39 -86 -6 -81Q21 -94 45 -72Q67 -68 73 -48L65 -51Q77 -36 66 -5Q57 -8 52 -29L44 -20L39 -36Q17 -18 -3 -20L6 -27Q-21 -21 -38 -31Q-44 -9 -60 -6L-57 -15Z',H)
 s('M-63 -35Q-53 -65 -17 -65M-49 -44Q-33 -65 2 -58Q27 -51 40 -62M-29 -40Q-7 -32 19 -45M46 -57Q62 -49 61 -33','#664338',3)
 s('M-58 -46Q-47 -60 -31 -60M-21 -50Q-5 -45 6 -48','#94614a',1.6)
 }else if(lady){
 p('M-64 -5Q-70 -65 0 -63Q61 -62 65 -6Q33 -9 0 -49Q-24 -14 -64 -5Z',H)
 pair(j=>mirror(j,()=>{s('M8 -53Q21 -36 54 -24M21 -51Q35 -40 47 -36','#704634',2.4);s('M61 -19Q53 -3 61 9Q67 15 58 22',H,4)}))
 }
 if(lady){
 p('M-71 -14Q-83 -89 0 -93Q78 -86 71 -14Q34 -57 0 -65Q-39 -56 -71 -14Z',R)
 s('M-68 -23Q-31 -65 0 -71Q37 -63 68 -23',Y,6)
 for(let i=-4;i<=4;i++)o(i*14,-78+0.014*(i*14)**2,2.7,W,null);l(0,-69,0,-40,Y,5);gem(0,-39,9);o(0,-13,4,R,null)
 }else if(lord){s('M-5 -24V-15Q0 -6 5 -15V-24',W,4);l(0,-22,0,-13,R,2)}
 else{
 p('M-72 -27Q-94 -70 -43 -85Q0 -111 59 -76Q92 -64 70 -28Q0 -57 -72 -27Z',soldier?T:R)
 s('M-68 -39Q-11 -42 54 -78',Y,6);s('M-55 -78Q-15 -50 64 -38',Y,4);s('M-63 -62Q-42 -72 -9 -66M-54 -83Q-19 -68 11 -63M13 -77Q31 -77 42 -82M20 -49Q48 -57 66 -69',soldier?'#084c55':'#6d1933',2.6);gem(2,-55,13)
 }
 // Lead a change of attitude with the eyes, then the brows and jaw.
 const {down=0,wide=0,stress=0,soft=0,turn=0,drop=0}=expression
 const brow=expression.brow||0
 const hurt=mood==='sad',angry=mood==='stern'
 at(turn,0,0,1,()=>{
 pair(j=>at(j*25,6,0,1,()=>{
 const angle=j*(hurt?.38*(1-soft):angry?-.36:stress*.28)
 at(0,-15-(j>0?4*brow:0)-6*wide-3*stress+j*stress*2,angle,1,()=>s('M-11 1Q-1 -4 10 1',K,3.5))
 const lid=1-Number(blink)
 if(lid<.18)s('M-9 0Q0 7 9 0',K,3)
 else at(gaze*5,down*5,0,1,()=>{
 const radius=(7+3.5*wide-1.4*soft)*lid
 e(0,0,5.1,radius,K,null)
 if(lid>.6)o(-1.6,-radius*.43,1.6,'white',null)
 if(lady)at(0,-radius+1,0,1,()=>s('M-6 0Q0 -3 7 0',K,2))
 })
 if(lady||soft>.4)e(j*10,13,9,3,'#ed957d',null)
 }))
 if(!lord&&!lady)p('M0 21Q-13 13 -33 27Q-18 32 0 26Q17 32 33 27Q13 13 0 21Z',H)
 if(speak>1){
 at(0,35,0,1,()=>{g.scale(.72+stress*.46,speak/9)
 p('M-14 4Q-11 -12 0 -10Q14 -9 14 4Q5 10 -14 4Z','#74313a')
 if(stress>.4)p('M-10 -3Q-2 -13 10 -4L9 -1L-10 -1Z',W,null)
 else e(0,3,6,2,'#e57a71',null)
 })
 }else if(hurt&&stress>.62)p('M-14 38Q-12 26 -5 30Q1 24 6 30Q15 29 14 38Q6 35 1 38Q-4 35 -14 38Z',W)
 else{
 let bend=hurt?(-15+31*soft):angry?-8:(12-18*stress)
 g.beginPath();g.moveTo(-11,34-bend*.24);g.quadraticCurveTo(0,34+bend*.76,11,34-bend*.24);g.strokeStyle=K;g.lineWidth=3;g.stroke()
 }
 })
 if(drop>0)at(49,-18+30*drop,0,Math.min(1,drop*4),()=>{p('M0 -14Q-15 9 0 10Q14 9 0 -14Z','#90dcf9',K,1.5);o(-3,4,2,W,null)})
 })
}
function blinkAt(n,...centers){
 return lids(n,centers)
}
const {arm,sleeve,pose}=require('./sleeve.cjs')
function robe(c,sash){
 p('M-29 -200Q0 -214 29 -200L46 -72Q0 -60 -46 -72Z',c)
 p('M-28 -199L41 -104L42 -79L28 -74L-33 -171Z',sash)
 s('M-41 -87Q0 -78 40 -87',Y,4)
 s('M-17 -195Q0 -129 17 -195',Y,4);gem(0,-161,6)
 s('M-21 -115L-27 -88M-12 -115L-14 -88M11 -115L12 -88M21 -115L25 -88','#30162b66',2)
 for(let i=-2;i<=2;i++)o(i*14,-78+Math.abs(i),2.5,W,null)
 b(-38,-132,76,13,Y,4);gem(0,-125,8)
 for(let i of [-27,-17,17,27])o(i,-125,2.7,T,null)
}
function seated(x,y,n){
 const dark=n<153,look=go(n,166,176),lift=go(n,181,208),breath=go(n,241,259),ease=go(n,261,286)
 const recoil=go(n,47,55)-go(n,59,80),bow=go(n,104,132),nod=go(n,271,279)-go(n,279,294)
 const rx=reaction(n,{cue:dark?41:166,effort:dark?recoil:0})
 const weight=dark?recoil*.1-.12*bow:.12*lift+.05*breath
 at(x,y,0,1.035,()=>{
 e(0,1,94,8,'#3b21374f',null)
 b(-47,-229,121,201,Y,45);b(-39,-217,105,173,R,43);gem(14,-225,10)
 for(let i of [-48,55])b(i,-63,17,65,G,4)
 b(-59,-79,137,36,Y,10);b(-67,-123,24,84,Y,12)
 for(let j of [-1,1]){
 const u=j*13-36
 at(u,-80,0,1,()=>{
 p('M-12 0Q-17 33 -12 71L7 71L12 0Z',W)
 s('M-11 57L8 57',G,4)
 e(-6,72,16,8,'#6b3430')
 })
 }
 // Pelvis stays on the cushion even at the deepest slump.
 b(-58,-88,87,14,T,6)
 at(-2,-79,-.17+weight,1,()=>at(0,79,0,1,()=>{
 p('M-24 -190H29L39 -75L-59 -75Q-76 -103 -30 -111Z',T)
 s('M-18 -176Q-4 -100 21 -174',Y,4);gem(0,-141,7)
 p('M-30 -175L38 -98L40 -75L24 -75L-32 -149Z','#f4903d')
 s('M-27 -159L28 -80M-33 -88Q-12 -99 14 -88M-28 -83L-9 -82','#f6d492',2.6)
 s('M-25 -167Q-26 -117 6 -120Q22 -121 24 -150',W,2.4)
 arm(-26,-156,-42,-112,-45-18*weight,-88-7*weight,T)
 const rise=dark?0:go(n,262,282)
 sleeve(26,-155,34+20*rise,-112,28-2*rise,-87-6*rise,-14+14*rise,-87-49*rise,T,'palm')
 let gaze=dark?1-2*go(n,41,46)+2*go(n,71,75)-go(n,107,116):-look
 const surprise=dark?recoil:.49*(look-lift)+breath-ease
 face(-10+9*lift,-217+rx.pop+rx.tremor-11*lift+10*bow+7*nod-4*recoil,.94,-.09+.13*lift+.12*recoil-.14*nod,'king','sad',gaze,blinkAt(n,67,123,169,225,276),6*surprise,
 {brow:rx.brow,turn:4*gaze,down:dark?.8*bow-.6*recoil:1-1.42*look+.6*ease+.53*(go(n,242,252)-go(n,267,280)),wide:surprise,soft:ease,stress:dark?go(n,54,64)-go(n,115,125):0,drop:dark?go(n,49,108)*(1-go(n,125,142)):0})
 }))
 b(53,-123,29,87,Y,13);gem(67,-108,8)
 })
}
function rival(x,j,n){
 at(x,592,0,1.02,()=>mirror(j,()=>{
 const c=j===1?'#803056':'#286678'
 e(0,1,68,7,'#31132e48',null)
 for(let i of [-1,1]){b(i*19-10,-92,21,87,W,6);e(i*19+4,-7,18,8,H)}
 const point=go(n,39,54)-.7*go(n,72,94)
 const offer=go(n,63,84)-.32*go(n,105,127),lead=j===1?point:offer
 at(0,-74,.055+.13*lead,1,()=>at(0,71,0,1,()=>{
 robe(c,'#ee874d')
 arm(-26,-183,-44,-136,-45,-99,c)
 const hx=91+18*lead,hy=-137-40*lead
 sleeve(25,-180,44,-145-9*lead,52,-126-14*lead,hx,hy,c,j>0?'point':'hold')

 if(j<0)at(hx,hy-22,.29-.52*offer,1,()=>{
 die(23)
 p('M-13 22Q-15 10 -23 12Q-32 16 -19 29Q-7 39 8 33L14 24Z',F)
 for(let i=0;i<3;i++)e(3+i*6,24-i,3.8,6,F,K,1.5)
 })
 const talk=j>0?go(n,40,44)-go(n,75,80):0
 face(0,-252,.93,.04+.06*lead,j>0?'uncle':'guard','stern',1,blinkAt(n,j>0?98:60),talk*(5+4*cos(n*.55)),{stress:lead,turn:4,down:.6})
 }))
 }))
}
function queen(n){
 // Even stride speed between eased starts and stops. A stance foot has
 // a constant ground coordinate while the other leg passes through.
 const t=n-153
 const stride=(a,b)=>go(t,a,b)
 const left=249+81*stride(2,16)+96*stride(30,44)+72*stride(58,72)
 const right=279+99*stride(16,30)+96*stride(44,58)+55*stride(72,83)
 const arc=(a,b)=>sin(pi*stride(a,b))
 const L=arc(2,16)+arc(30,44)+arc(58,72),Rstep=arc(16,30)+arc(44,58)+arc(72,83)
 const phase=(t-2)*pi/14,amount=stride(0,9)*(1-stride(65,82))
 const swing=cos(phase)*amount
 const x=t<9?264+t*t*.18:t<72?278.58+(t-9)*3.44:495.3+18.2*(1-(1-Math.min(1,(t-72)/11))**2)
 const y=533+88*go(x,279,498)-10*amount,size=.92+.13*go(t,0,74)
 const settle=stride(119,141),lean=stride(93,102)-stride(104,116)
 at(x,y,0,size,()=>{
 e(0,10*amount,60,6,'#49254044',null)
 for(let [foot,h] of [[left,L],[right,Rstep]]){
 const u=(foot-x)/size,v=(533+88*go(foot,279,498)-y)/size
 const ankle=v-9-21*h,knee=u*.56+22*h
 e(u,v,15,3,'#31142f33',null)
 for(let [col,w] of [[K,19],[F,15]]){l(u*.25,-87,knee,-46,col,w);l(knee,-46,u,ankle,col,w)}
 at(u,ankle,-.34*h*Math.tanh(u/19),1,()=>{e(3,2,15,7,F);l(-8,-6,7,-6,Y,3)})
 }
 at(0,-103-7*(L+Rstep)+3*lean+1.8*amount*cos(phase*2-.7),.048*swing+.045*amount+.073*lean,1,()=>at(0,104,0,1,()=>{
 at(-45,-196,.09*amount+.067*amount*cos(phase-.69),1,()=>at(45,196,0,1,()=>{
 p('M-56 -263Q-78 -233 -70 -89L-100 -40Q-71 -11 -19 -42L18 -169Z',R)
 s('M-61 -164Q-54 -73 -89 -41',Y,5)
 }))
 p('M-30 -149L-59 -30Q0 -11 59 -30L33 -149Z',R)
 s('M-53 -39Q0 -25 53 -39',Y,6)
 for(let i=-2;i<=2;i++)l(i*9,-98,i*16,-44,'#742239',2)
 for(let i=-3;i<=3;i++)at(i*14,-50+i*i*.54,0,1,()=>p('M0 -6L4 0L0 6L-4 0Z',Y,null))
 s('M-48 -31Q0 -20 48 -31',W,2.4)
 robe('#b12a47','#f38b51')
 s('M-31 -180L33 -94',Y,3)
 for(let i=0;i<6;i++)o(-19+i*8,-181+i*11,2.5,W,null)
 s('M-20 -189Q-21 -150 3 -148Q22 -151 22 -187',W,2.8)
 const follow=amount*cos(phase-.42)
 arm(-25,-183,-45-11*swing,-134,-34-29*follow+21*settle,-93-23*settle,T)
 // Hand passes inward, clears the chest, reaches and settles.
 // The cuff follows the final tangent. The seal stays locked to the palm.
 const [ax,ay,bx,by,hx,hy,roll]=pose(n,[
 [244,56,-154,60,-119,52,-91,-.12],
 [250,57,-153,62,-115,53,-91,-.12],
 [254,61,-152,66,-116,48,-94,-.17],
 [256,74,-146,74,-116,34,-112,-.22],
 [258,78,-153,77,-95,31,-128,-.14],
 [259,22,-112,88,-96,51,-145,-.06],
 [260,31,-121,77,-103,67,-162,.06],
 [263,53,-114,82,-124,96,-178,.29],
 [266,50,-116,73,-121,111,-167,.40],
 [271,48,-116,74,-121,103,-158,.28],
 [276,48,-115,73,-122,104,-159,.29]])
 sleeve(26,-179,ax+10*swing,ay,bx+24*follow,by-8*amount,hx+30*follow,hy-9*amount,T,'hold')
 at(hx+30*follow,hy-9*amount,roll+.20*follow,.89,()=>{
 b(-10,-48,21,76,W,5);b(-12,-49,25,9,'#efbb6d',4)
 b(-11,19,23,7,'#efbb6d',3)
 b(-11,-24,23,8,R,2);gem(1,-19,8)
 g.scale(...pressure(stride(70,86)))
 for(let k=0;k<3;k++)b(-14,k*5-5,17,6,F,3,K,1.3)
 e(8,-5,5,8,F)
 })
 const offer=reaction(t,{cue:83})
 const warm=stride(76,97),nod=stride(112,119)-stride(119,130)
 face(0,-253+.5*offer.pop,.935,-.045*amount+.055*settle+.1*nod-.02*swing,'queen','calm',1,blinkAt(t,36,81,118),0,
 {brow:offer.brow,turn:5,down:.44+.26*nod+.7*offer.gaze-.6*stride(101,111),stress:.85*(1-warm),soft:warm})
 }))
 })
}
function die(r){
 b(-r,-r*.7,2*r,1.88*r,'#d88c45',r*.2)
 b(-r,-r,2*r,2*r,W,r*.2)
 b(-r*.89,-r*.89,r*1.78,r*1.78,null,r*.14,'#d09452',r*.038)
 s('M'+(-r*.65)+' '+(-r*.76)+'h'+r*.78,'white',r*.065)
 for(let j of [-1,0,1])e(j*r*.53,r*1.083,r*.088,r*.045,'#713d2b',null)
 for(let i of [-1,0,1])o(i*r*.51,i*r*.51,r*.146,i===0?R:K,null)
}
function thought(n){
 for(let i=0;i<2;i++)if(n>=90+3*i)o(679+20*i,267-i*22,5+3*i,W)
 if(n<99)return
 at(765,169,0,[.23,.58,.92,1.05,1.05,1][Math.min(5,n-99)],()=>{
 p('M-78 40C-122 21 -105 -31 -76 -36Q-70 -75 -22 -69Q10 -96 45 -69Q91 -73 90 -26C123 -5 99 44 74 42Q46 79 18 64Q-25 85 -49 59Q-71 66 -78 40Z','white')
 at(0,0,0,.63,()=>{p('M-83 45L-106 -50L-46 -4L0 -73L46 -4L106 -50L83 45Z',Y);b(-86,26,172,23,W,6);gem(0,5,23)})
 })
}
module.exports=function court(t){
 const n=Math.round(t*30)
 if(n<36){
 hall(false)
 // A single impact, followed by held exposure.
 for(let j of [-1,1])at(640+j*191,628,0,1.069,()=>{
 pair(i=>{b(i*17-11,-87,22,84,W,5);e(i*17,-6,18,7,H)})
 robe(T,R);sleeve(-26,-177,-47,-133,-26,-126,13,-133,T);sleeve(26,-177,47,-145,29,-132,-20,-125,T);face(0,-250,.94,j*.07*(go(n,9,14)-go(n,16,24)),'guard','stern',-j,blinkAt(n,j>0?14:16),0,{down:go(n,2,12)*1.6-.6,turn:-3*j})
 })
 b(504,498,272,75,'#ae543d',6)
 for(let x of [525,730]){b(x,570,25,63,'#934229',5);b(x-4,610,33,13,Y,2)}
 p('M518 465H762L789 534H491Z',T)
 p('M529 475H751L769 524H511Z',null,Y,3)
 b(491,534,298,15,Y,4)
 for(let i=-3;i<=3;i++)gem(640+i*37,560,8)
 let q=Math.min(n/12,1)
 e(640,507,44+28*q,7+3*q,'#13293970',null)
 at(640,109+322*q*q-12*(go(n,12,15)-go(n,15,19)),.35*(q-1),1,()=>die(64))
 if(n>=12&&n<20)pair(j=>mirrorAt(j,n))
 }else if(n<153){
 hall(true);seated(641,606,n);rival(381,1,n);rival(886,-1,n);thought(n)
 }else{
 const z=1+.294*go(n,230,259)
 at(640-640*z,441-441*z,0,z,()=>{
 hall(false);seated(812,621,n);queen(n)
 })
 if(n>=194){
 at(36,23-100*(1-go(n,194,204)),0,1,()=>{
 b(2,5,253,71,'#412c394c',10,null);b(0,0,253,71,W,10)
 at(40,36,0,.42,()=>lotus(0,0))
 g.fillStyle=T;g.font='bold 12px sans-serif';g.fillText('QUEEN OF INDRAPRASTHA',77,24,164)
 g.fillStyle=K;g.font='bold 27px sans-serif';g.fillText('Draupadi',77,54)
 })
 }
 }
}
function mirrorAt(j,n){
 at(640,465,0,1,()=>mirror(j,()=>{
 const q=go(n,12,20)
 for(let i=-1;i<=1;i++)at(0,0,i*.42,1,()=>l(78+45*q,0,124+4*q,0,W,6*(1-q)))
 }))
}
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{hall,windowArch,lotus,lamp,gem,seated,rival,queen,die,thought}})
