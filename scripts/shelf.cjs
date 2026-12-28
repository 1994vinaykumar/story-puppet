// Build a portable, offline contact sheet. Only this build step needs Canvas.
const fs=require('node:fs')
const {entries,example,snippet}=require('./library.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const {c,g}=require('./stage.cjs')
const thumb=createCanvas(448,252),out=thumb.getContext('2d')
const data=entries.map(row=>{
 g.save()
 try{
  g.fillStyle=['shine','fleck','skyline'].includes(row.id)?'#284565':'#fff6de'
  g.fillRect(0,0,1280,720)
  example(row.id)
 }finally{g.restore()}
 out.drawImage(c,0,0,448,252)
 return {...row,snippet:snippet(row.id),image:thumb.toDataURL('image/jpeg',.86)}
})
const page=fs.readFileSync(__dirname+'/shelf.html','utf8').replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
fs.writeFileSync(process.argv[2]||'Catalogue.html',page)
console.log(data.length,'entries')
