// Original procedural stereo cues. No samples or external synthesis tools.
const fs=require('node:fs')
const {chirps}=require('./hatch.cjs')
const rate=48000,frames=300,samples=rate*frames/30
const mix=new Float64Array(samples*2)
let seed=831
const random=()=> (seed=seed*16807%2147483647)/1073741824-1
const {PI,sin,exp}=Math
function cue(frame,duration,pan,level,voice){
 let phase=0,air=0
 for(let i=0;i<duration*rate;i++){
   const t=i/rate,u=t/duration,index=2*(Math.round(frame*rate/30)+i)
   if(index>=mix.length)break
   const noise=random()
   air+=.12*(noise-air)
   function osc(hz){return phase+=2*PI*hz/rate}
   const v=level*voice(t,u,osc,noise,air)*Math.min(1,i/32,(duration-t)*500)
   mix[index]+=v*Math.sqrt(1-pan)
   mix[index+1]+=v*Math.sqrt(1+pan)
 }
}
function bell(f,hz,pan,gain){
 cue(f,1.25,pan,gain,(t,u,osc)=>{
   const a=osc(hz)
   return (sin(a)+.32*sin(2.01*a)*exp(-6*t)+.12*sin(4.13*a))*exp(-4*t)*Math.min(1,t*140)
 })
}
for(const side of [-1,1]){
 cue(0,10,side*.85,.024,(t,u,o,r,a)=>a*(.65+.25*sin(t*3+side))*Math.min(1,t*4,(10-t)*4))
 cue(10+2*side,.39,.58*side,.15,(t,u,o,r,a)=>sin(PI*u)**2*a)
 for(const [f,d] of [[24+2*side,.13],[73,.27],[170,.22]]){
   cue(f,d,.46*side,.22,(t,u,osc,r,a)=>(sin(osc(139-85*u))+a)*exp(-6*u))
 }
 // Breath and a pitched effort with a changing vowel.
 for(const [f,d] of [[31,.72],[76,1.02],[168,.29]]){
   cue(f+side*1.5,d,.48*side,.118,(t,u,osc,r,a)=>{
     const hz=(side<0?238:170)*(1+.2*sin(PI*u)-.14*u+.018*sin(34*t)+(f===168?.48:0))
     const v=osc(hz)
     return sin(PI*u)**1.4*(sin(v)+.52*sin(v*2)+(.14+.24*u)*sin(3*v)+.19*sin(5*v)+a*(.7+u))
   })
 }
}
for(const [f,h] of [[1,392],[9,493.88],[17,587.33],[54,246.94],[70,196],[105,392],[111,587.33],[116,784],[151,880],[155,1174.66],[159,1479.98],[165,1567.98],[186,523.25],[190,659.26],[195,784],[260,659.26],[266,784],[271,1046.5],[287,523.25]]){
 bell(f,h,.36*sin(f),.085)
}
for(const [f,pan] of [[125,-.5],[131,-.34],[136,-.12],[140,.18],[146,.48],[164,0]]){
 for(let k=0;k<(f===164?16:4);k++){
   const hz=650+1600*(1+random())
   cue(f+k*.28,.085,k?random()*.55:pan,k?.088:.33,(t,u,osc,r,a)=>
     exp(-8*u)*(.65*sin(osc(hz))+.87*(r-a)))
 }
}
cue(164,.36,0,.46,(t,u,osc,r,a)=>exp(-7*u)*(sin(osc(380*exp(-7*u)+68))+a))
cue(164,.51,.12,.35,(t,u,osc,r,a)=>sin(PI*u)**2*(a+.28*sin(osc(320+820*u))))
chirps.forEach((f,k)=>{
 const dur=[.18,.14,.17,.19,.12,.17][k]
 for(const echo of [0,1]){
   cue(f+2.7*echo,dur,(echo?-.3:.12)*cosine(k),echo?.026:.141,(t,u,osc)=>{
     const v=osc(1420+130*k%410+720*sin(PI*u)+220*u+33*sin(t*113))
     return sin(PI*u)**1.45*(sin(v)+.18*sin(2*v))
   })
 }
})
function cosine(k){return Math.cos(k*2)}
const out=Buffer.alloc(44+mix.length*2)
out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8)
out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(2,22)
out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*4,28)
out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(out.length-44,40)
mix.forEach((v,i)=>out.writeInt16LE(Math.round(27200*Math.tanh(1.67*v)),44+i*2))
fs.writeFileSync(process.argv[2],out,{flag:'wx'})
