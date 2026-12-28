const {anchor}=require('./transfer.cjs')
// Solve world contacts before the camera. Interpolate from a free wrist to a rigid grip.
function grip(transform,local,free,weight=1){
 if(!Number.isFinite(weight)||weight<0||weight>1)throw RangeError('Grip weight')
 return anchor(transform,...local).map((x,i)=>free[i]*(1-weight)+x*weight)
}
// Ballistic arc with a known landing, in stage units and frames.
function toss(n,start,end,from,to,height){
 if(end<=start)throw RangeError('Empty arc')
 const u=Math.min(1,Math.max(0,(n-start)/(end-start)))
 return from.map((v,i)=>v+(to[i]-v)*u-(i===1?4*height*u*(1-u):0))
}
module.exports={grip,toss}
