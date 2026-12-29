const {reaction,pressure}=require('./motion.cjs')
// Canvas coordinates in a 1280 x 720 stage. All poses evaluated in seconds.
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const ink='#30232c',gold='#ffbc36',light='#fff1a6',teal='#087977',red='#cf4144',cream='#fff3d9',hair='#312331',pi=Math.PI
const {sin,cos}=Math,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),go=(t,a,b)=>ease((t-a)/(b-a)),pop=x=>1+2.5*(cl(x)-1)**3+1.5*(cl(x)-1)**2
const c=createCanvas(1920,1080),g=c.getContext('2d')
g.scale(1.5,1.5);g.lineJoin=g.lineCap='round'
function at(x,y,r,s,fn){g.save();try{g.translate(x,y);g.rotate(r);g.scale(s,s);fn()}finally{g.restore()}}
function paint(p,f,l=ink,w=3){if(f){g.fillStyle=f;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}}
function path(d,...a){paint(new Path2D(d),...a)}
function line(x,y,X,Y,col=ink,w=3){path('M'+x+' '+y+'L'+X+' '+Y,null,col,w)}
function box(x,y,w,h,f,r=0,l=ink,b=3){let p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,f,l,b)}
function oval(x,y,w,h,...a){let p=new Path2D();p.ellipse(x,y,w,h,0,0,pi*2);paint(p,...a)}
function dot(x,y,r,...a){oval(x,y,r,r,...a)}
function sky(top,bot,h=720){let z=g.createLinearGradient(0,0,0,h);z.addColorStop(0,top);z.addColorStop(1,bot);box(-144,-84,1568,888,z,0,null)}
function shine(x,y,s,r=0){at(x,y,r,s,()=>path('M0 -19 Q2 -2 14 0 Q2 2 0 19 Q-2 2 -14 0 Q-2 -2 0 -19',light,null))}
function cloud(x,y,s){at(x,y,0,s,()=>path('M-155 0Q-167 -42 -110 -37Q-85 -89 -46 -63 C-22 -150 87 -119 90 -50Q157 -68 166 0Z','#ffffffcc',null))}
function jewel(x,y,r){dot(x,y,r,gold,ink,2);dot(x,y,.65*r,red,ink,1.6);dot(x-r*.22,y-r*.25,r*.18,'white',null)}
function crown(){path('M-80 3 L-99 -69 L-55 -42 L-41 -90 L-18 -54 L0 -110 L24 -55 L48 -90 L55 -42 L99 -69 L80 3Z',gold)
 path('M-78 -13Q0 -36 78 -13L76 6Q0 -10 -76 6Z',light)
 for(let [x,y] of [[-99,-69],[-41,-90],[0,-110],[48,-90],[99,-69]])dot(x,y,6,light,ink,2)
 for(let x of [-56,56])dot(x,-28,7,teal,ink,2)
 jewel(0,-31,19)}
function feather(){at(58,-78,.52,.92,()=>{path('M0 44Q-2 -45 -9 -100',null,ink,5);path('M0 8C-55 -15 -43 -89 -8 -112C25 -92 61 -36 0 8Z','#33ae81');oval(0,-47,23,32,gold);oval(0,-44,17,25,'#3298c4');dot(1,-40,12,'#23265a',null);dot(-4,-48,4,'white',null)})}
function face(t,o){
 let {skin,look=0,up=0,mood='happy',kind}=o
 let king=kind==='king',blue=kind==='krishna',mom=kind==='mother'
 if(mom){dot(-72,-64,44,hair);for(let i=0;i<8;i++)dot(-110+i*5,-48-i*7,8,cream,ink,1.6)}
 dot(0,-12,106,hair)
 for(let j of [-1,1]){oval(j*94,21,17,24,skin);oval(j*96,47,9,14,gold,ink,2);dot(j*96,56,6,red)}
 path('M-95 -13Q-93 -95 0 -92Q95 -89 95 -11C101 53 65 94 0 94C-68 94 -103 50 -95 -13',skin)
 path('M-96 8Q-89 -31 -61 -43Q-16 -18 38 -46Q83 -27 94 4L100 -34Q85 -111 0 -109Q-101 -104 -96 8Z',hair)
 if(blue){for(let i=0;i<7;i++)dot((i-3)*27,-61+11*cos(i*2),21,hair,hair);feather()}
 if((king||blue)&&!o.noCrown)at(0,-65-(o.rise||0),o.spin||0,blue?.85:1,crown)
 if(mom){path('M-101 -15Q-2 -163 102 -18Q103 -113 0 -123Q-96 -119 -101 -15Z',red);path('M-98 -23Q0 -168 99 -24',null,gold,9)}
 const surprised=o.wide??Number(mood==='wow'),sad=o.sorrow??Number(mood==='sad')
 const {blink,brow}=o.acting
 const joy=o.joy??Number(!!o.grin&&!sad&&!surprised)
 for(let j of [-1,1])at(j*40,13,0,1,()=>{
   oval(j*15,29,16,6,'#f5796670',null)
   if(blink>.84)path('M-14 0Q0 10 14 0',null,ink,5)
   else at(0,0,0,1,()=>{
     g.scale(1,1-blink)
     let h=16+5*surprised-3*o.effort
     oval(0,0,13,h,'#fffdf9',ink,2);oval(look*5,up*4,8,h-4,ink,null)
     dot(look*5-2,up*4-5,3,'white',null)
   })
   at(0,-26-8*surprised-(j>0?6*brow:0),j*(sad*.4-.32*o.effort),1,()=>path('M-14 1Q-2 -7 14 1',null,hair,5))
 })
 if(mom)dot(0,-20,6,red,null);else if(king||blue){path('M-7 -33L-5 -17Q0 -6 5 -17L7 -33',null,cream,5);line(0,-29,0,-18,red,3)}
 const width=18-8*surprised+6*joy-4*sad
 const curve=13-25*sad-14*surprised-10*joy-10*o.effort
 const gap=25*surprised+18*joy+5*o.effort
 at(0,king?56:51,0,1,()=>{
   if(gap<1)path('M-'+width+' 0Q0 '+curve+' '+width+' 0',null,ink,4)
   else path('M-'+width+' 0Q0 '+(curve-gap*.87)+' '+width+' 0Q0 '+(curve+gap)+' -'+width+' 0Z','#943744',ink,3)
 })
 if(king)path('M0 34C-14 21 -31 50 -47 29Q-43 56 0 43Q43 56 47 29C31 50 14 21 0 34',hair,ink,2)
}
// Parent pivot at the feet. Hands and elbow poles are local to the shoulder rig.
function person(x,y,s,t,o={}){
 const skin=o.kind==='krishna'?'#87cef4':o.skin||'#ffd09c',coat=o.coat||teal
 const effort=o.effort||0,acting=reaction(t*30,{cue:o.cue??35,delay:o.delay||0,effort,blinks:(o.blinks||[1.3,4.5,8.4]).map(k=>k*30)})
 let walk=o.walk||0,phase=o.phase??t*10,bob=-Math.abs(cos(phase))*7*walk+2*sin(t*3)
 const live=o.motion!=='2.1',motion=require('./performance.cjs')
 const p=live?motion.step(x,s,o,phase):null
 if(p){p.direction??=o.stride?.travel?.to<o.stride?.travel?.from?-1:1;bob=p.drop*.66+1.5*sin(t*3)}
 const rock=p?.lean??0
 at(x,y,0,s,()=>{
 oval(0,1,109,13,'#43314837',null)
 // Paint the leg moving against the near arm last in either direction.
 for(let j of p?[p.direction,-p.direction]:[-1,1]){
 if(p){motion.classicLeg(j,p,skin,o.bare,bob);continue}
 let dx=j*(28+walk*sin(phase)*49),lift=Math.max(0,j*cos(phase))*25*walk
 if(o.stride){const [foot,h]=o.stride.feet[j>0?1:0];dx=j*18+(foot-x)/s;lift=h}
 line(j*21,-113,dx,-15-lift,ink,36);line(j*21,-113,dx,-15-lift,skin,29)
 oval(dx+5,-10-lift,26,11,o.bare?skin:hair)
 }
 at(-109*rock,bob,(o.lean||0)+rock,1,()=>{
 function drawArm(j){
 let [ex,ey,hx,hy]=(j<0?o.left:o.right)||[j*70,-172,j*77+walk*j*sin(phase)*23,-117]
 if(live){
  if(p&&!(j<0?o.left:o.right)){
    const s=p.swing*j*p.direction
    ex=j*(77-58*p.move)+38*s-19*p.direction*p.move;ey=-162-15*s*s
    hx=j*(77-60*p.move)+86*s+5*p.lag*j*p.direction;hy=-108-31*s*s-14*s*p.direction
  }
  const sway=p?.turn??0
  motion.classicArm(j,p,[j*(44-23*(p?.move??0))+8*j*sway,-220-j*6*sway],
    [ex+2*acting.tremor,ey],[hx,hy],coat,skin,effort,o)
  return
 }
 ex+=2*acting.tremor
 const arm='M'+j*44+' -220Q'+ex+' '+ey+' '+hx+' '+hy
 for(let [col,w] of [[ink,32],[skin,25]])path(arm,null,col,w)
 const endX=.5625*j*44+.375*ex+.0625*hx,endY=-220*.5625+.375*ey+.0625*hy
 line(j*44,-220,endX,endY,ink,41);line(j*44,-220,endX,endY,coat,34)
 at(hx*.82+ex*.18,hy*.82+ey*.18,Math.atan2(hy-ey,hx-ex),1,()=>box(-5,-15,10,30,gold,4,ink,2));at(hx,hy,0,1,()=>{g.scale(...pressure(effort));dot(0,0,17,skin)})
 }
 if(p)drawArm(-p.direction)
 path('M-50 -244 Q0 -267 50 -244L70 -81Q0 -57 -70 -81Z',coat)
 path('M-43 -238L52 -120L66 -83L41 -77L-54 -202Z',o.sash||gold,ink,2)
 path('M-65 -94Q0 -78 65 -94',null,light,6)
 path('M-59 -137Q0 -127 59 -137',null,ink,14);path('M-59 -137Q0 -127 59 -137',null,gold,9);jewel(0,-132,11)
 path('M-32 -241Q0 -161 32 -241',null,gold,8)
 if(!p)drawArm(-1)
 if(!p||p.direction===1)drawArm(1)
 else drawArm(-1)
 at(0,-324+acting.pop+acting.tremor,(o.tilt||0)+.06*acting.settle+(p?.nod??0)-.52*rock,1,()=>face(t,{...o,skin,acting,effort}))
 })
 })
}
module.exports={c,g,ink,gold,light,teal,red,cream,hair,pi,sin,cos,cl,ease,go,pop,at,path,line,box,oval,dot,sky,shine,cloud,jewel,crown,person}
// Public building blocks, kept out of the scene registry.
Object.defineProperty(module.exports,"assets",{value:{crown,feather,jewel,cloud,shine,person}})
