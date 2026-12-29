// The Missing Star. Fixed 1280 x 720 layout, drawn at export resolution.
const {g,at,go,pi,sin,cos,path,box,oval,line,dot}=require('./stage.cjs')
const {pose}=require('./sleeve.cjs')
const K='#201b25',W='#fffaf0',P='#ffdfbd',A='#e6a471',Y='#ffc74b',D='#253245',N='#146b72',T='#42d2c8',L='#b4c4db',M='#6c3940',V='#6954af'
const p=(d,f,c=K,w=2.3)=>path(d,f,c,w),s=(d,c=K,w=2.3)=>p(d,null,c,w),
 b=(x,y,w,h,f,r=0,c=K,a=2.3)=>box(x,y,w,h,f,r,c,a),e=(x,y,w,h,f,c=K,a=2.3)=>oval(x,y,w,h,f,c,a),
 o=(x,y,r,f,c=K,w=2.3)=>dot(x,y,r,f,c,w),l=(x,y,u,v,c=K,w=2.3)=>line(x,y,u,v,c,w)
function both(fn){for(let j of [-1,1])fn(j)}
function flip(j,fn){at(0,0,0,1,()=>{g.scale(j,1);fn()})}
function grad(y,h,a,b){const f=g.createLinearGradient(0,y,0,y+h);f.addColorStop(0,a);f.addColorStop(1,b);return f}
function star(x,y,r,f=W){at(x,y,0,r/10,()=>p('M0 -11L2 -2L8 0L2 2L0 11L-2 2L-8 0L-2 -2Z',f,null))}
function shard(x,y,r){
 at(x,y,0,r/36,()=>{
 p('M-33 -10L-16 -32H17L33 -10L0 34Z',T)
 p('M-32 -10H32L0 34Z','#2485b5')
 p('M-14 -10L0 -31L14 -10L0 34Z','#8af3eb',K,1.6)
 l(-14,-10,14,-10,K,1.6);star(-19,-19,12)
 })
}
function room(n){
 const early=n<36,dark=n<153&&!early
 const pad=early?156:73,top=early?57:46,floor=early?600:580
 b(-12,-10,1304,747,early?'#f9e1be':'#ffdbb9',0,null)
 b(-5,-5,1290,top+5,'#fff2db')
 b(-5,floor,1290,740-floor,early?'#9180c9':V)
 b(0,floor-18,1280,17,'#bd7156')
 both(j=>flipAt(j,()=>{p('M0 0L'+pad+' '+top+'V'+floor+'L0 '+(floor+93)+'Z','#ebbc98')}))
 if(early){
 for(let x of [197,437,677,917])b(x,97,175,455,null,4,'#caa47f',1.4)
 for(let i=-4;i<=4;i++)l(640+i*116,602,640+i*156,724,'#655ca1',1.3)
 p('M16 170L126 130V414L16 432Z','#96dcef')
 l(70,151,70,421,W,6);l(15,308,126,278,W,5)
 p('M1154 130L1265 170V432L1154 414Z','#96dcef');l(1210,151,1210,421,W,6);l(1154,278,1265,308,W,5)
 l(0,424,1280,424,K,24);l(0,424,1280,424,'#ed9b73',19)
 b(506,201,268,466,'#cdd8dd',10);b(525,220,230,446,'#ffefd1',3)
 for(let i=1;i<=4;i++)l(525+i*46,223,525+i*46,664,'#c4ad94',1.4)
 for(let y of [345,553]){p('M525 '+y+'h160l15 10l-15 10h-160Z','#564f60');for(let j=0;j<4;j++)o(544+j*41,y+10,3,L,K,1)}
 o(711,446,9,Y);o(711,465,15,null,K,6)
 at(640,273,0,.57,()=>shard(0,0,34));return
 }
 b(73,407,1134,155,'#fa926c');b(73,399,1134,9,W)
 for(let i=0;i<3;i++)l(314,433+17*i,573-46*i,433+17*i,'#ffb991',5)
 // Circular observatory over the bay.
 at(714,265,0,1,()=>{
 o(0,0,142,'#e0e7ef');o(0,0,125,grad(-125,213,dark?'#202556':'#738ee2',dark?'#a35f91':'#ffe4b0'))
 for(let i=0;i<12;i++)o(134*cos(i*pi/6),134*sin(i*pi/6),3,'#8491ad',null)
 g.save();g.beginPath();g.arc(0,0,124,0,2*pi);g.clip()
 for(let i=0;i<10;i++)star(sin(i*29)*112,cos(i*13)*57-55,1+i%4)
 o(52,-54,20,'#fff6bd',null)
 b(-125,48,252,88,'#63b9db',0,null)
 for(let i=-6;i<=6;i++){
 let y=-10+sin(i*89)*22+Math.abs(i)*5
 b(20*i-10,y,21,86-y,['#e69da0','#91a6d0','#ffcc87','#9ed6d2'][(i+8)%4],1,K,1.5)
 for(let j=0;j<4;j++)b(20*i-6,y+6+10*j,9,4,dark?Y:W,0,null)
 }
 b(-48,-29,51,117,'#e7dafa',1,K,1.6);p('M-53 -29Q-51 -64 -23 -64Q4 -64 8 -29Z','#6ebfc0',K,1.6)
 s('M-42 -29Q-41 -59 -23 -64Q-7 -58 -5 -29',K,1.5);l(-23,-64,-23,-85);o(-23,-85,4,W)
 b(-60,-31,74,6,W,1,K,1.6);b(-42,-18,39,77,'#506891',2,K,1.5)
 for(let i=0;i<5;i++)l(-38,i*13-12,-8,i*13-12,W,2)
 b(-126,84,252,46,'#8ed9ed',0,null);l(-75,100,38,100,W,3)
 g.restore()
 })
 b(345,202,152,112,'#ffd073',6);b(353,210,136,96,'#373a80',4)
 at(425,262,-.38,1,()=>{o(0,0,27,'#f9a558');e(0,0,55,8,null,'#fff1a9',3)})
 star(378,232,8);star(472,283,5)
 b(130,214,170,368,'#eff0ed',10);b(139,224,152,356,grad(230,330,'#fff6c8','#ffd98c'),4)
 const turn=go(n,153,168)
 if(dark){
 b(138,222,154,359,'#b8b9ce',6);o(215,309,30,'#89b7de')
 for(let y of [382,395,408])b(155,y,119,5,'#8591a3',2)
 o(265,490,9,Y)
 }else{
 b(140,520,150,58,'#e8b664',0,null)
 at(140,223,0,1,()=>{
 const w=50-93*turn
 p('M0 0L'+w+' -27v410L0 358Z','#fff3da')
 })
 }
 b(858,404,317,159,'#8051c4',30);b(851,475,296,61,'#aa79ef',16)
 l(871,493,1097,493,'#dbbcff',6);b(1111,406,72,158,'#7941bd',26)
 b(1049,443,107,38,W,18);b(1060,410,80,34,W,18)
 for(let x of [884,1144])b(x,562,20,15,L,2)
 e(759,666,314,45,Y);e(759,666,282,35,null,'#fff1ae',3)
 e(1014,660,30,6,W);b(1010,373,8,287,L);o(1014,346,34,dark?'#dbcc9a':'#fff9b3');b(995,372,38,10,Y,3)
 if(dark){
 b(-1,-1,1282,724,'#21183d88',0,null)
 l(640,0,640,178,K,4)
 p('M593 221L435 658Q637 704 841 658L687 221Z','#ffefaf44',null)
 e(638,658,203,31,'#fffac043',null)
 p('M593 222L614 178H666L687 222Z',N);e(640,222,47,8,'#fff5ac')
 }else{
 at(-58,0,0,1,()=>{
 e(417,580,29,5,W);b(413,465,8,114,L);e(417,468,53,9,'#b87045')
 p('M383 459V416A34 34 0 0 1 451 416V459Z','#ffcc8a')
 p('M392 457V416A25 25 0 0 1 442 416V457Z','#ffe8b8')
 b(382,452,70,10,Y,3);shard(417,430,14)})
 }
}
function flipAt(j,fn){at(j===1?0:1280,0,0,1,()=>{g.scale(j,1);fn()})}
function lock(n){
 let h=pose(n,[[0,123],[3,126],[6,182],[9,284],[12,422]])[0]
 at(640,h,0,1,()=>{
 at(0,20*go(n,12,14),0,1,()=>{
 let d='M-33 -58V-99A33 33 0 0 1 33 -99V-58'
 s(d,K,21);s(d,'#dedfe9',15)})
 b(-51,-39,102,82,Y,11);b(31,-36,15,75,'#db972e',6,null)
 o(0,-8,11,K,null);b(-5,-5,10,26,K,2,null)
 if(n>=12&&n<27)at(0,0,0,pose(n,[[12,.42],[15,1],[19,.87],[24,.47],[27,0]])[0],()=>{
 for(let k=0;k<2;k++){
 g.beginPath()
 for(let i=0;i<32;i++){let r=(i%2?49:79+10*sin(i*3))*(1-k*.31);g.lineTo(cos(i*pi/16)*r,sin(i*pi/16)*r)}
 g.closePath();g.fillStyle=k?'#fff49b':'#ff7541';g.fill();g.strokeStyle=K;g.lineWidth=2;g.stroke()
 }
 })
 })
}
const roles={
 scout:['#b94446',P,'#49302a',Y],chief:['#79533b','#e9ad82','#593628','#d88c46'],
 tech:['#465871',W,'#725b65','#68c7df'],pilot:['#a87348',P,'#542e26','#62517a'],
 lead:[D,'#ffe7cf','#77322d',T]}
function face(role,n,mood,look,acting={}){
 const [coat,skin,hair,tie]=roles[role],lead=role==='lead',kid=role==='pilot',agent=role==='chief',guard=role==='scout'
 const blink=(...a)=>a.some(v=>Math.abs(n-v)<1.7)
 const closed=acting.lid!=null?acting.lid>.84:acting.closed??(lead?blink(157,214,256):kid?blink(79,119,190,268):agent?blink(120):blink(15,100))
 if(lead){p('M-65 16Q-88 -78 -1 -77Q84 -75 69 10L76 52Q54 60 31 43H-39Q-68 62 -80 46Z',hair)}
 both(j=>{e(j*62,9,10,13,skin);if(lead)o(j*65,22,5,T)})
 e(0,0,64,64,skin)
 if(lead){
 p('M-63 12Q-86 -50 -47 -66Q-20 -86 22 -71Q76 -71 65 13Q51 2 43 -31Q25 -9 -15 -15Q5 -21 7 -33Q-42 -10 -51 -14Z',hair)
 s('M-55 -35Q-24 -72 13 -61M-34 -31Q-15 -34 0 -46M39 -54Q53 -47 56 -30','#aa5944',3)
 at(-49,-34,-.48,1,()=>b(-13,-3,26,6,T,3,K,1.6))
 }else if(kid){
 p('M-64 6Q-83 -31 -56 -49Q-71 -77 -29 -67Q-11 -92 14 -69Q48 -80 56 -54Q81 -43 64 5L52 -4L42 -31Q34 -14 13 -23Q-3 -13 -21 -31Q-29 -16 -46 -23Z',hair)
 s('M-51 -47Q-45 -56 -31 -52M-17 -56Q-7 -68 7 -56M22 -56Q35 -60 41 -47','#895043',3)
 }else if(role==='tech'){
 p('M-64 4Q-80 -35 -52 -49L-58 -60Q-14 -80 16 -62Q63 -66 64 4L49 -24Q20 -19 -13 -37L-47 -23Z',hair)
 }else{
 p('M-64 5L-68 -43Q0 -95 68 -43L64 5L51 -25H-51Z',hair)
 if(guard){
 p('M-77 -43L-62 -64L0 -86L62 -64L77 -43L55 -25H-55Z',coat)
 b(-58,-43,116,15,Y,5);p('M-53 -29H53Q47 -13 0 -15Q-47 -13 -53 -29Z',K)
 p('M0 -71L13 -63L8 -48H-8L-13 -63Z',L)
 }else{
 p('M-54 -43Q-51 -102 -29 -91Q0 -75 32 -91Q51 -96 53 -43Z','#6d4936')
 b(-56,-55,112,17,K,4);e(0,-36,83,10,'#996b45')
 }
 }
 if(acting.paint){acting.paint();return}
 const worried=mood==='worry',smirk=lead&&n>=258,tense=kid&&n<153
 at(look*5,acting.dy||0,0,1,()=>{
 both(j=>at(j*23,10,0,1,()=>{
 const half=guard||smirk
 at(0,-17-(j>0?4*(acting.brow||0):0)-(smirk&&j>0?8:0),j*(worried?.36:agent?-.37:0),1,()=>s(smirk&&j<0||guard?'M-9 0H9':'M-10 1Q-2 -5 9 1',K,3))
 if(closed)s('M-9 0Q0 7 9 0',K,2.8)
 else if(acting.focus){
   const x=look*4,y=acting.dy*.55,h=acting.wide?12:9
   e(0,0,10,h,W,K,1.4);e(x,y,5,h*.68,K,null);o(x-1.6,y-2,1.8,W,null)
 }else{e(look*2,0,4.7,(half?4:7)*(1-(acting.lid||0)),K,null);if(half)l(-10,-3,10,-3,K,3);else o(look*2-1.2,-2,1.3,W,null)}
 if(role==='tech')b(-17,-9,34,20,'#d6edfa6e',4,K,2)
 if(lead)e(8*j,11,7,2.5,'#f8ae93',null)
 if(kid)for(let i=0;i<3;i++)o(j*(6+i*5),12+i%2*3,1.25,'#9f6649',null)
 }))
 if(role==='tech')l(-6,10,6,10)
 if(mood==='effort')p('M-13 36Q-10 26 0 29Q12 26 13 36Q0 34 -13 36Z',W,K,2)
 else if(mood==='joy'){p('M-15 29Q0 34 15 29Q10 46 0 45Q-10 45 -15 29Z','#963b46',K,2);e(0,40,6,3,'#ff8983',null)}
 else if(mood==='idea')e(0,34,8,10,'#a03d49',K,2)
 else if(agent)p('M-18 36Q-8 16 8 22Q17 24 17 40L-4 35Z',W)
 else if(tense)p('M-16 38Q-13 25 -7 30Q0 23 7 30Q14 26 16 38Q7 35 0 38Q-9 35 -16 38Z',W)
 else if(kid&&n>=269&&n<=292){g.font='bold 22px sans-serif';g.fillStyle=K;g.fillText('?',-70,-65);s('M-8 36Q0 28 8 36',K,3)}
 else s(worried?'M-8 36Q0 28 8 36':guard?'M-7 32H7':smirk?'M-9 34Q4 39 14 26':'M-9 31Q0 42 10 31',K,3)
 })
 if(tense)for(let i=0;i<3;i++)at([-48,-69,50][i],[-52,-17,-40][i]+8*go(n,43+i*9,128),i===2?.7:-.6,1,()=>p('M0 -11Q-14 8 0 9Q14 8 0 -11Z','#8fdefb',K,1.4))
}
function jacket(r,turn=0){
 let [c,,,tie]=roles[r],guard=r==='scout'
 p('M-20 -205Q0 -214 20 -205Q31 -170 36 -69H-36Q-32 -174 -20 -205Z',c)
 g.save()
 g.transform(1-.055*Math.abs(turn),0,.014*turn,1,-1.45*turn,0)
 if(!guard){
 p('M-17 -202L0 -138L17 -202Z',W)
 p('M-7 -199H7L4 -189L7 -157L0 -139L-7 -157L-4 -189Z',tie,K,1.6)
 both(j=>flip(j,()=>{p('M0 -136L17 -203L27 -177L17 -175L24 -169Z',c,K,1.5);b(15,-99,16,5,c,1,K,1.4)}))
 l(0,-137,0,-70,K,1.4)
 }else b(-30,-121,60,12,D,1)
 for(let j of guard?[-10,10]:[4])for(let i=0;i<3;i++)o(j,-127+i*19,2.6,guard?Y:'#abb7cb',K,1.2)
 g.restore()
}
function shoe(x,y,dir,r=0){
 at(x,y,r,1,()=>flip(dir,()=>{
 p('M-7 -13Q-1 -15 7 -11L17 -6Q22 -1 17 0H-8Z','#352831',K,2)
 l(-8,0,18,0,K,2.6);l(5,-9,10,-7,'#87695c',1.6)
 }))
}
function leg(x,y,u,v,h,color,side,rotation=.012*h){
 require('./performance.cjs').modernLeg(x,y,u,v,h,color,side,rotation,shoe)
}
function sleeve(r,x,y,a,bx,c,d,h,k,grip){
 const [coat,skin]=roles[r]
 require('./performance.cjs').modernArm([x,y],[(a+c)/2,(bx+d)/2],[h,k],coat,skin,{grip:+!!grip,band:r==='scout'?Y:W})
}
function authority(r,x,y,n,j){
 const guard=r==='scout'
 at(x,y,0,guard?1.035:1.02,()=>flip(j,()=>{
 e(0,0,42,5,'#180e2940',null)
 both(v=>leg(v*13,-84,v*14,0,0,guard?D:'#433038',v))
 at(0,-70,guard?0:r==='tech'?.17:.24,1,()=>at(0,70,0,1,()=>{
 jacket(r)
 if(guard&&j<0){sleeve(r,-19,-185,-44,-130,-32,-127,11,-140);sleeve(r,19,-185,42,-145,26,-133,-14,-134)}
 else{
 sleeve(r,-19,-185,-32,-155,-35,-130,-38,-99)
 if(r==='tech'){
 sleeve(r,19,-185,34,-134,70,-122,91,-166,true)
 at(101,-181,.33,1,()=>{
 b(-23,-35,46,67,'#af404d',3);b(-23,20,46,9,W,2)
 l(-14,-18,15,-18,Y,3);l(-14,-11,8,-11,Y,2);o(-16,19,6,W)
 })
 }else if(guard)sleeve(r,19,-185,29,-150,33,-126,77,-139)
 else sleeve(r,19,-185,52,-156,86,-172,106,-195)
 }
 faceAt(r,n,0,-251,guard?0:-.05,guard?0:1)
 }))
 }))
}
function faceAt(r,n,x,y,a,look){
 const {reaction,beat,lids}=require('./motion.cjs')
 const pilot=r==='pilot',lead=r==='lead',late=n>=153
 const cue=lead?248:pilot?(late?255:41):r==='chief'?38:r==='tech'?66:9
 const rx=reaction(n,{cue,delay:pilot?3:0,effort:pilot&&!late?beat(n,45,56,115,141):0})
 if(pilot||lead){
   const {portrait}=require('./acting.cjs')
   const study=lead?go(n,226,231)-go(n,251,262):0
   const worry=pilot&&!late?beat(n,43,56,116,144):0
   const state=portrait(n,{cue,delay:pilot?3:0,blinks:pilot?[78,118,187,263]:[161,211,252],
     side:pilot?1:-1,freckles:pilot,look:pilot?(late?-.88:.85-1.7*rx.gaze+1.62*go(n,71,78)):look+.49*rx.gaze,
     dy:lead?4.4*study+2.1*beat(n,247,252,265,276):late?1+2*rx.gaze:2*worry,
     strain:worry*.88,wow:pilot&&late?.8*rx.gesture:0,joy:lead?.75*go(n,266,281):0,curiosity:.39})
   at(x,y+.7*rx.pop+rx.tremor,a+.09*rx.head,1,()=>{
     face(r,n,'calm',look,state)
     if(worry>.02)at(50,-12+25*worry,0,worry,()=>p('M0 -12Q-13 8 0 10Q12 8 0 -12','#8fdefb',K,1.4))
   })
 }else{
   const centers=r==='chief'?[120]:r==='tech'?[100]:[15,100]
   at(x,y+.48*rx.pop,a+.055*rx.head,1,()=>face(r,n,'calm',look*(.65+.35*rx.gaze),{lid:lids(n,centers),brow:rx.brow}))
 }
}
function witness(n){
 const night=n<153
 at(night?639:751,night?664:648,0,1,()=>{
 e(0,0,92,7,'#23182b44',null)
 if(night){
 both(j=>l(j*29,-78,j*40,-3,K,13));both(j=>l(j*29,-78,j*40,-3,'#996039',9))
 b(-52,-89,104,18,'#ae693c',6);b(-34,-40,68,8,'#ae693c')
 }else{
 b(-63,-221,157,202,Y,54);b(-99,-126,38,117,'#e9a534',17)
 b(-75,-89,155,81,Y,15);b(66,-129,42,121,Y,17);l(91,-112,91,-24,'#ffe9a0',5)
 }
 const dir=night?1:-1
 for(let i of [1,-1]){
 let u=dir*(46+i*10)
 leg(u,-85,u+dir*8,0,0,'#654737',dir)
 }
 at(0,-85,.067*dir,1,()=>at(0,85,0,1,()=>{
 jacket('pilot')
 flip(dir,()=>p('M-34 -92L48 -87Q65 -86 61 -58L-35 -70Z','#a87348'))
 both(j=>sleeve('pilot',j*17,-184,j*23,-154,j*23+dir*6,-118,dir*25+18*j,-92))
 faceAt('pilot',n,0,-231,night?-.06:-.12,night?0:-1)
 }))
 })
}
function thought(n){
 if(n<90)return
 for(let i=0;i<2;i++)if(n>=90+4*i)o(693+i*23,324-i*20,6+i*3,W)
 if(n<99)return
 at(814,223,0,pose(n,[[99,.26],[102,1.07],[104,1]])[0],()=>{
 p('M-79 45Q-119 30 -99 -11Q-105 -48 -68 -49Q-53 -85 -17 -68Q10 -91 42 -67Q79 -69 83 -41Q122 -23 97 12Q99 54 55 53Q29 83 -6 65Q-55 81 -79 45Z',W)
 shard(0,0,42);star(-51,-23,9,Y);star(52,22,11,Y)
 })
}
function badge(n){
 if(n<195)return
 at(38,32-104*(1-go(n,195,204)),0,1,()=>{
 b(2,4,252,87,'#25223150',9,null);b(0,0,252,87,grad(0,87,'#f5f9fc','#c6d0dd'),10)
 for(let x of [10,242])for(let y of [10,77])o(x,y,3,'#788396',null)
 o(36,43,24,D);o(36,36,8,T);p('M22 56Q36 32 50 56Z',T,K,1)
 b(72,11,121,20,'#11272c',4)
 function txt(text,x,y,size,col,max){g.font='bold '+size+'px sans-serif';g.fillStyle=col;g.fillText(text,x,y,max)}
 txt('C H A R A C T E R',80,26,12,T,106);txt('MIRA VALE',72,59,27,K,166);txt('Museum investigator',73,76,13,D,160)
 })
}
function beacon(x,y,r,n,i){
 const fall=go(n,267+i*6,304+i*5)
 at(x+fall*(i%2?65:-64),y+fall*135,r+fall*3,.83,()=>{
 o(0,0,23,'#ffbfa1');s('M-7 21Q-27 -5 -3 -11Q18 -12 6 9L2 24',M,2)
 b(-10,20,20,10,L,2);b(-7,30,14,5,D,1)
 if(n>=268+i*5&&n<280+i*5){l(25,-12,37,-19,Y,4);l(-24,-12,-34,-19,Y,4)}
 })
}
function investigator(n){
 const t=n-153,r='lead'
 const a=go(t,0,48),w=go(t,10,18)*(1-go(t,42,51))
 const x=212+216*go(t,9,49),y=580+70*go(t,9,49),z=.79+.23*a
 const lean=pose(t,[[0,0],[48,0],[55,.065],[61,.21],[66,.18],[75,0]])[0]
 const phase=(t-15)*pi/9
 const shift=sin(phase)*w
 const act=require('./balance.cjs').accent(n,246,1.14)
 const inspect=go(n,230,244)-go(n,245,257)
 const core=act.lean+.052*w+.022*shift+.068*inspect
 at(x,y,0,z,()=>{
 e(0,0,51,6,'#29183f44',null)
 both(j=>{
 const feet=j>0?[[10,220,580],[19,264,596],[28,264,596],[37,395,640],[46,395,640],[52,438,650]]:[[19,204,580],[28,327,619],[37,327,619],[46,418,650]]
 const [u,v]=pose(t,feet)
 const lift=(a,b)=>sin(pi*go(t,a,b))
 const h=19*(j>0?lift(10,19)+lift(28,37)+.5*lift(46,52):lift(19,28)+lift(37,46))
 leg(12*j+act.hip,-88+act.lift,(u-x)/z,(v-y)/z-h,h,D,j>0||t>14&&t<44?1:-1)
 })
 at(-4*w+act.hip-83*core,4.5*w*cos(phase*2-.65)+act.lift,lean+core,1,()=>{
 jacket(r)
 sleeve(r,-18,-184,-38,-155,-41+shift*16,-119,-45+shift*21-17*act.trail+35*go(t,45,51)*(1-go(t,66,77)),-87-13*w)
 const [a,bx,c,d,h,k,rot]=pose(n,[
 [153,37,-163,44,-125,41,-91,.19],
 [200,36,-162,56,-124,47,-90,.24],
 [212,38,-157,38,-130,37,-91,.18],
 [230,49,-158,56,-121,50,-90,.18],
 [250,49,-158,56,-121,50,-90,.18],
 [254,54,-155,62,-113,44,-92,.12],
 [256,66,-143,70,-107,31,-110,.06],
 [258,88,-159,69,-114,34,-145,.29],
 [259,36,-108,69,-118,51,-161,.24],
 [260,37,-119,62,-103,69,-174,.12],
 [263,51,-120,87,-128,93,-175,.01],
 [266,47,-125,75,-117,111,-160,.07],
 [271,42,-121,77,-132,101,-146,0],
 [278,42,-122,77,-133,102,-147,0]])
 const hx=h-17*shift+6*inspect,hy=k-9*w-9*inspect
 if(n>265)for(let j=0;j<2;j++){
 let f=(n-266-j*9)/32
 if(f>=0&&f<=1)o(hx+13,hy-12,13+f*125,'#ffffff00','rgba(220,63,63,'+(.62*(1-f))+')',2.6)
 }
 sleeve(r,18,-184,a,bx,c-shift*13,d,hx,hy,true)
 at(hx,hy,rot+.11*shift,1,()=>{
 l(23,-23,29,-59,K,5);l(23,-23,29,-59,L,2.5);o(29,-59,3.6,W,K,1.5)
 b(-4,-33,37,35,'#343e55',5);b(-2,-32,32,4,'#687890',2,null)
 for(let i=0;i<3;i++)l(16,-21+i*5,28,-21+i*5,K,1.4)
 o(7,-17,6,'#ed5363',K,1.6);o(6,-18,2,W,null)
 g.scale(...require('./motion.cjs').pressure(go(n,252,263)))
 p('M-8 -3Q-3 -10 2 -7Q10 -7 9 1Q8 8 -1 8Q-11 8 -8 -3Z',roles.lead[1],K,1.7)
 })
 faceAt(r,n,0,-251,-.36*lean-.55*core+act.nod+.16*inspect,.42)
 })
 })
}
module.exports=function signal(t){
 const n=Math.round(t*30)
 if(n<36){
 room(n);authority('scout',451,666,n,1);authority('scout',831,666,n,-1);lock(n)
 }else if(n<153){
 room(n);witness(n);authority('chief',421,663,n,1);authority('tech',873,663,n,-1);thought(n)
 }else{
 const z=1+.316*go(n,230,259)
 at(292*(1-z),584*(1-z),0,z,()=>{
 room(n)
 beacon(360,366,-.18,n,0);beacon(532,349,.29,n,1);beacon(863,341,.18,n,2);beacon(935,171,-.19,n,3)
 witness(n);investigator(n)
 })
 badge(n)
 }
}

// Original actor library shared by the other sequences.
module.exports.cast={jacket,face,faceAt,leg,sleeve,shoe,grad,star,roles}
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{room,lock,shard,authority,witness,investigator,badge,beacon,thought}})
