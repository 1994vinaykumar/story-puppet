// Build a portable, offline contact sheet. Only this build step needs Canvas.
const fs=require('node:fs')
const {entries,example,snippet}=require('./library.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const {c,g}=require('./stage.cjs')
const thumb=createCanvas(448,252),out=thumb.getContext('2d')
// Manual play/pause on the detail view. Keep search and the stills offline.
const previews={
 shoulderLine:n=>require('./performance.cjs').walk('lead',481,481,654,1.68,0,2,{n,wave:Math.sin(n*Math.PI/60)**2}),
 elbowTo:n=>require('./park.cjs')((108+Math.min(n,47))/30),
 reach:n=>require('./park.cjs')((270+n)/30),
 framing:n=>require('./park.cjs')((255+n)/30),
 walk:n=>require('./performance.cjs').walk('lead',339,914,650,1.61,n/60,7,{n}),
 present:n=>{const p=require('./performance.cjs');p.walk('pilot',550,550,654,1.68,0,2,p.present(n,1,32))},
 greeting:n=>require('./performance.cjs').walk('pilot',590,590,654,1.68,0,2,{n,wave:Math.sin(n*Math.PI/60)**2}),
 leap:n=>require('./companion.cjs').puppy(610,643,1.48,n/30,{dir:1,jump:n/60,height:135}),
 trot:n=>require('./companion.cjs').puppy(311,608,1.67,n/30,{dir:1,walk:{distance:624,progress:n/60,steps:7}}),
 fetch:n=>require('./park.cjs')((n+136)/30),
 presenter:n=>require('../examples/pixel-post/visuals.cjs').presenter(640,620,1.44,n,'wonder')
}
const data=entries.map(row=>{
 g.save()
 try{
  g.fillStyle=['shine','fleck','skyline'].includes(row.id)?'#284565':'#fff6de'
  g.fillRect(0,0,1280,720)
  example(row.id)
 }finally{g.restore()}
 out.drawImage(c,0,0,448,252)
 const image=thumb.toDataURL('image/jpeg',.86),motion=[]
 if(Object.hasOwn(previews,row.id)){
   for(let i=0;i<60;i+=3){
    g.save()
    try{g.fillStyle='#fff6de';g.fillRect(0,0,1280,720);previews[row.id](i)}
    finally{g.restore()}
    out.drawImage(c,0,0,448,252)
    motion.push(thumb.toDataURL('image/jpeg',.78))
   }
 }
 return {...row,snippet:snippet(row.id),image,motion}
})
const page=fs.readFileSync(__dirname+'/shelf.html','utf8').replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
fs.writeFileSync(process.argv[2]||'Catalogue.html',page)
console.log(data.length,'entries')
