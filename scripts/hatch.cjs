const {pressure}=require('./motion.cjs')
const {g,at,p,s,b,l,e,o,star,grad,go,sin,cos,K,W,Y,D}=require('./parts.cjs')
const {pose,arm}=require('./sleeve.cjs')
const {face,jacket,leg}=require('./signal.cjs').cast
const {camera,glow,vignette,fade}=require('./camera.cjs')
const {anchor}=require('./transfer.cjs')
const {grip,toss}=require('./shared.cjs')
const green='#195451',edge='#17363d',shell='#ddffed'
function egg(n){
 return pose(n,[[0,640,520,0,1],[22,640,520,0,1],[35,640,520,-.035,1],
 [57,635,484,-.06,1],[74,640,508,.02,1],[92,648,451,.08,1],
 [111,640,407,0,1],[119,640,414,0,1],[129,636,408,-.06,1],
 [136,645,414,.09,1],[144,640,412,0,1],[164,640,420,0,1],
 [170,640,446,0,1],[186,640,418,0,1],[214,640,433,0,1],[300,640,429,0,1]])
}
// Solve the load first. Both shoulders turn with the coat, both soles stay planted.
function actor(n,j){
 const transform=egg(n),[x,y]=transform
 const strain=go(n,18,41)-go(n,89,112)
 const recoil=go(n,163,173)-go(n,178,210)
 const lean=go(n,1,26)-.78*go(n,71,111)-.55*go(n,118,141)+.55*go(n,164,185)-.36*recoil+.12*go(n,201,236)
 const brace=go(n,25,35)-go(n,36,54)+.65*(go(n,65,75)-go(n,77,93))
 const follow=go(n,83,105)-go(n,107,119)
 const hip=[640+j*(251+11*strain+8*recoil-8*brace+8*follow),507+6*brace-4*follow+.49*(y-410)+15*strain-28*(1-go(n,0,23))]
 const tilt=-j*(.21*lean-.105*(go(n,32,53)-go(n,65,88))+.025*strain-.025*recoil)
 const body=[...hip,tilt,1.07]
 const act=performance(n,j)
 const head=anchor(body,act.tremor*1.6,-161+act.pop+2*act.tremor+1.6*sin(n*.108+j)),shoulder=anchor(body,-j*23,-85+act.tremor*2)
 const wrist=grip(transform,[j*105,68],anchor(body,-j*49,1),go(n,5+2*j,24+2*j))
 const feet=[-1,1].map(k=>[640+245*j+k*50,641])
 return {hip,wrist,head,tilt,strain,recoil,shoulder,feet,body,act}
}
function person(n,j){
 const {hip:[x,y],wrist:[u,v],head:[hx,hy],tilt,strain,recoil,shoulder:[sx,sy],feet,body,act}=actor(n,j)
 const role=j<0?'lead':'pilot',coat=j<0?'#253245':'#a87348'
 e(640+245*j,643,94,11,'#442c2c48',null)
 feet.forEach(([fx,fy],i)=>{
   const k=i*2-1
   leg(x+17*k,y-6,fx,fy,k*(10+.92*(y-507)),D,k,0)
 })
 const [ax,ay]=anchor(body,23*j,-91)
 const cheer=act.arm
 arm(ax,ay,x+j*(75+40*cheer),y-48,x+j*(47+61*cheer),y-6-105*cheer,coat,{open:Math.max(0,Math.min(1,cheer))})
 const sag=go(n,26,52)-go(n,77,110)
 arm(sx,sy,(sx+u)/2+j*(30-15*sag),(sy+v)/2+42-27*sag+3*act.tremor,u,v,coat,{hidden:true})
 at(...body,()=>{
   at(0,77,0,1,()=>jacket(role))
   b(-10,-113,20,25,j<0?'#ffe7cf':'#ffdfbd',6,K,2)
 })
 at(hx,hy,tilt*.46-j*(.09-act.nod-.14*act.joy),1.22,()=>{
   face(role,174,'calm',0,{paint:()=>expression(act,j)})
   fade(act.strain,()=>at(55*j,-17+22*go(n,37,99),0,1,()=>p('M0 -13Q-15 9 0 10Q13 8 0 -13','#7ce6ff',K,1.6)))
 })
}
// The cap leaves the stage before its apex. Never bind a released prop to the moving base.
function cap(n){
 const [x,y]=egg(164)
 return [...toss(n,164,184,[x,y],[x+48,-238],62),-.018*(n-164),1]
}
const chirps=[202,218,226,246,278,285]
function garden(n){
 b(-200,-180,1700,1140,grad(0,590,'#85dbe7','#fff0af'),0,null)
 o(906,147,75,'#fffbdc',null)
 for(let i=-1;i<10;i++){
   e(i*169,500,180,104+54*cos(i*3),'#7dcba6',null)
   l(i*208-72,0,i*208-72,585,'#438e86',9)
 }
 for(let r of [700,720])o(640,701,r,null,'#317674',11)
 l(-30,225,1350,225,'#468e88',9)
 b(-100,547,1500,340,grad(547,210,'#f7ba70','#c77459'),0,null)
 for(let i=-3;i<5;i++)l(640+i*136,548,640+i*211,820,'#99473955',3)
 for(const j of [-1,1])at(640+552*j,580,0,1,()=>{
   for(let i=-3;i<=3;i++)at(0,0,i*.32,1,()=>{
     const h=180+51*cos(i*5)
     e(0,-h*.65,31,h*.65,i%2?'#25765e':'#3c9c6b',green)
     l(0,0,0,-h,green,2)
   })
   p('M-62 -82H62L46 24H-46Z','#d6784a');b(-72,-91,144,25,'#f49c5e',6)
 })
 p('M722 0H1050L558 560H223Z','#fffbd81a',null)
 for(let i=0;i<14;i++)o((i*137+n*.24)%1300,40+(i*47+13*sin(n*.027+i))%475,2,'#fffad18a',null)
}
const {performance,expression,beat}=require('./acting.cjs')
const lip='M-119 0L-83 14L-52 -15L-20 16L14 -12L48 12L85 -15L119 0'
function chick(n){
 const rise=go(n,168,195),flap=sin((n-190)*.42)*(.6-.48*go(n,222,245))
 at(0,46-118*rise-9*sin((n-195)*.18)*rise,0,.55+.45*rise,()=>{
   for(const j of [-1,1])at(j*40,51,j*flap,.92,()=>{
     g.scale(j,1)
     p('M0 8Q39 -3 85 -45Q94 -27 76 -10Q101 -15 74 9Q90 17 63 27Q32 39 0 22','#ff9742',K,3)
     s('M28 16Q48 14 66 0','#ffe280',6)
   })
   e(0,62,59,68,'#ed772f');e(0,69,44,50,'#ffdd76',null)
   const watch=beat(n,208,212,227,232)-beat(n,234,238,250,255)
   const tilt=beat(n,211,218,229,235)-beat(n,237,243,252,260)
   at(0,0,-.2*tilt+.045*sin(n*.18),1,()=>{
     p('M-24 -41Q-64 -99 -19 -70Q-16 -120 9 -69Q56 -93 25 -36','#ea5840')
     e(0,0,68,57,'#ffb328')
     at(-6*watch,1,0,1,()=>{
     for(let j of [-1,1]){
       e(j*39,16,11,6,'#f67b44',null)
       if(n<201||Math.abs(n-258)<3||Math.abs(n-232)<2)s('M'+(j*30-10)+' 2q10 9 20 0',K,5)
       else {const x=j*30-2*watch
        e(x,-3,11,14,K);o(x-3,-8,4,W,null)}
     }
     const sing=Math.max(...chirps.map(k=>go(n,k-2,k+1)-go(n,k+1,k+5)))
     p('M-14 10L0 '+(23+9*sing)+'L14 10Z','#eb6336')
     e(0,11,12,6*sing+.1,'#782d34',null)
     p('M-14 10Q0 -4 14 10L0 '+(17-8*sing)+'Z','#ff9138')
     })
   })
 })
}
function drawEgg(n){
 const [x,y,a,z]=egg(n),sealed=n<164
 const lift=go(520-y,0,113)
 fade(1-.38*lift,()=>e(x-9*lift,644,130-34*lift,14+3*lift,'#6f343958',null))
 at(x,y,a,z,()=>{
   e(0,0,118,49,'#177b81',edge)
   if(n>=164)chick(n)
   p(lip+'C122 164 -122 164 -119 0Z',grad(0,125,shell,'#53c8b6'),edge,4)
   for(let j of [-1,1]){e(j*67,49,15,24,'#54cdbc',null);o(j*40,84,10,'#49acaa',null)}
   star(0,54,27,'#fffbcb')
   if(n<184){
     const [cx,cy,r]=cap(n)
     const dx=cx-x,dy=cy-y
     const flight=n<164?[0,0,0,1]:[dx*cos(a)+dy*sin(a),dy*cos(a)-dx*sin(a),r-a,1]
     at(...flight,()=>{
       p(lip+'C104 -211 -104 -211 -119 0Z',grad(-145,155,'#fffbe0',shell),edge,3)
       e(-41,-90,13,25,'#fff',null);o(49,-55,20,'#95e1cc',null)
       if(sealed){
         g.save();g.beginPath();g.rect(-118,-23,236,46);g.clip();s(lip,shell,8);g.restore()
         g.save()
         g.beginPath();g.rect(-120,-24,240*go(n,124,147),48);g.clip()
         s(lip,edge,4);g.restore()
         // Keep a single warm tip on the advancing fracture.
         const tip=-120+240*go(n,124,147)
         const line=[[-120,0],[-83,14],[-52,-15],[-20,16],[14,-12],[48,12],[85,-15],[120,0]]
         for(let i=1;i<line.length;i++){
           const [u,v]=line[i-1],[w,h]=line[i]
           if(tip>u&&tip<=w)fade(1-go(n,146,149),()=>o(tip,v+(h-v)*(tip-u)/(w-u),4,'#ffb536',null))
         }
       }
       fade(go(n,146,160),()=>s(lip,'#ffbd44',5))
     })
   }
   glow(0,0,174,'#ffdc51',.4*(go(n,132,164)-go(n,167,185)))
   for(let i=0;i<8;i++){
     const t=n-165-i%4
     if(t>=0&&t<52)fade(1-go(t,26,52),()=>star((i%2?1:-1)*t*(2+i%8),-t*(7+i%9)+.24*t*t,5+i%6,Y))
   }
 })
 for(const j of [-1,1]){
   const {wrist:[u,v],act}=actor(n,j)
   at(u,v,j*(.43+.1*act.squeeze)+a,1,()=>{
     g.scale(...pressure(act.squeeze))
     g.scale(-j,1)
     p('M-10 -7Q-6 -17 3 -16Q9 -14 4 -9L15 -10Q21 -9 19 -3Q23 2 17 6Q15 12 6 12L-5 10Q-13 6 -10 -7Z',j<0?'#ffe7cf':'#ffdfbd',K,2)
     s('M4 -9L-1 -7M19 -3L9 -2M17 6L8 5','#b66a47',1.6)
   })
 }
}
const shots=require('./coverage.cjs')([
 {name:'discovery',start:0,end:42,view:n=>({x:640,y:360,zoom:1+.08*go(n,3,39)})},
 {name:'grip',start:42,end:75,view:n=>({x:egg(n)[0],y:egg(n)[1]+77,zoom:3.84+.18*go(n,42,74),radius:78})},
 {name:'effort',start:75,end:122,view:n=>({x:640,y:418-44*go(n,75,112),zoom:1.22})},
 {name:'crack',start:122,end:164,view:n=>({x:640,y:egg(n)[1]+29,zoom:4.28+.15*go(n,130,164),radius:70})},
 {name:'surprise',start:164,end:211,view:n=>({x:640,y:360,zoom:1.08+.18*go(n,175,210)})},
 {name:'hello',start:211,end:259,view:n=>({x:640,y:egg(n)[1]-96-9*sin((n-195)*.18),zoom:4.75-.14*go(n,219,254),radius:68})},
 {name:'friends',start:259,end:300,view:n=>({x:640,y:375,zoom:1.28-.22*go(n,260,295)})}
],300)
function hatch(t){
 const n=Math.round(t*30)
 camera(shots[n],()=>{garden(n);person(n,-1);person(n,1);drawEgg(n)})
 vignette(.09)
}
module.exports=Object.assign(hatch,{egg,actor,shots,cap,chirps})
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{garden,chick,drawEgg,person}})
