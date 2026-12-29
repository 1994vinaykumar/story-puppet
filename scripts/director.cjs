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
 const {framing,shotSpec,needsRoom}=require('./framing.cjs')
 const tracks=new Map()
 for(const shot of shots){
  const spec=shotSpec(shot)
  if(!needsRoom(spec)&&!shot.camera)continue
  const data=Array.from({length:shot.frames},(_,i)=>{
   const q=locate(shot.start+i)
   const evalAt=value=>typeof value==='function'?value(q):value
   return {camera:evalAt(shot.camera),focus:evalAt(shot.focus)??[]}
  })
  tracks.set(shot.index,framing(data,spec).cameras)
 }
 function lens(n){
  const q=locate(n)
  return tracks.get(q.index)?.[q.n]??[640,360,1]
 }
 function draw(t){
   const s=locate(Math.round(t*30))
   if(!tracks.has(s.index)){
    const result=layouts[s.layout](s)
    if(s.overlay)s.overlay(s)
    return result
   }
   const {at,g}=require('./stage.cjs')
   const [x,y,z]=lens(s.global)
   // Never leave pixels from the previous shot in newly exposed margins.
   g.save()
   try{
    g.fillStyle=s.paper??'#fff6de'
    g.fillRect(0,0,1280,720)
    at(640,360,0,z,()=>at(-x,-y,0,1,()=>layouts[s.layout](s)))
   }finally{g.restore()}
   if(s.overlay)s.overlay(s)
 }
 return Object.assign(draw,{frames,shots,locate,lens})
}
module.exports={parse,compile}
