'use strict'
const {film}=require('./fetch.cjs')
const {puppy,pupPose}=require('./companion.cjs')
const {walk,api}=require('./performance.cjs')
const {g}=require('./stage.cjs')
const demo=film('puppet',(x,y,z,n,o)=>pupPose(x,y,z,n/30,o))
function grad(y,h,...colors){
 const f=g.createLinearGradient(0,y,0,y+h)
 colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f
}
const art={...api,grad,rect:(x,y,w,h,f,r=0,k=null,s)=>api.rect(x,y,w,h,f,r,k,s),
 path:(d,f,k=null,w)=>api.path(d,f,k,w),ell:(x,y,w,h,f,k=null,s)=>api.ell(x,y,w,h,f,k,s),
 dot:(x,y,r,f,k=null,s)=>api.ell(x,y,r,r,f,k,s),
 walk:(...args)=>walk('lead',...args),pet:({x,y,z,o},n)=>puppy(x,y,z,n/30,o)}
function draw(t){demo.draw(art,Math.round(t*30))}
draw.frames=330
draw.stereo=()=>require('./fetch-sound.cjs').build()
module.exports=draw
