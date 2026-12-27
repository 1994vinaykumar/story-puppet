// All units are logical stage pixels. The focal point lands on screenX, screenY.
const {at,g,box}=require('./stage.cjs')
function camera({x=640,y=360,zoom=1,screenX=640,screenY=360,roll=0},draw){
 at(screenX,screenY,roll,zoom,()=>at(-x,-y,0,1,draw))
}
function light(x,y,r,stops){
 const f=g.createRadialGradient(x,y,0,x,y,r)
 for(const [offset,color] of stops)f.addColorStop(offset,color)
 box(x-r,y-r,r*2,r*2,f,0,null)
}
function glow(x,y,r,color='#9ffaff',alpha=1){
 g.save();g.globalAlpha*=alpha
 light(x,y,r,[[0,color+'ef'],[.25,color+'72'],[1,color+'00']])
 g.restore()
}
function vignette(strength=.27){
 const v=g.createRadialGradient(640,350,260,640,350,780)
 v.addColorStop(0,'#10133500');v.addColorStop(1,'rgba(9,10,38,'+strength+')')
 box(-2,-2,1284,724,v,0,null)
}
function fade(alpha,draw){if(alpha<=0)return;g.save();g.globalAlpha*=Math.min(1,alpha);draw();g.restore()}
module.exports={camera,glow,light,vignette,fade}
