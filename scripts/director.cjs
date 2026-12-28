// Each line is "seconds layout subject action | heading | detail".
// A layout receives a zero-based frame in its own shot and the global frame.
function parse(text){
 return text.split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#')).map((s,i)=>{
   const [command,title='',note='',...extra]=s.split('|').map(x=>x.trim())
   const fields=command.split(/\s+/)
   if(fields.length!==4||extra.length)throw Error('Expected four fields and up to two labels at shot '+(i+1))
   const [sec,layout,subject,action]=fields
   return {frames:Math.round(Number(sec)*30),layout,subject,action,title,note}
 })
}
function compile(plan,layouts){
 let frames=0
 if(typeof plan==='string')plan=parse(plan)
 if(!plan.length)throw Error('Empty timeline')
 const shots=plan.map((shot,i)=>{
   if(!Number.isSafeInteger(shot.frames)||shot.frames<1||!Object.hasOwn(layouts,shot.layout)||typeof layouts[shot.layout]!=='function')throw Error('Invalid length or layout at shot '+(i+1))
   const start=frames
   frames+=shot.frames
   return Object.freeze({...shot,start,end:frames,index:i})
 })
 function locate(n){
   if(!Number.isInteger(n)||n<0||n>=frames)throw RangeError('Frame outside timeline')
   const shot=shots.find(s=>n<s.end)
   return {...shot,n:n-shot.start,global:n}
 }
 function draw(t){
   const s=locate(Math.round(t*30))
   layouts[s.layout](s)
 }
 return Object.assign(draw,{frames,shots,locate})
}
module.exports={parse,compile}
