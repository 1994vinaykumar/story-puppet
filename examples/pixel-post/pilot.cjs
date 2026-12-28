const fs=require('node:fs'),assert=require('node:assert/strict')
const {compile,parse}=require('../../scripts/director.cjs')
const {layouts}=require('./station.cjs')
const {encode,decode}=require('./visuals.cjs')
const cues=[1,2,3].flatMap(i=>parse(fs.readFileSync(__dirname+'/reuse'+i+'.txt','utf8')))
const film=require('./episode.cjs')
module.exports=film
if(require.main===module){
 const baseline=[1,2,3].flatMap(i=>require('./direct'+i+'.cjs'))
 assert.deepEqual(cues,baseline)
 const other=compile(baseline,layouts)
 assert.equal(film.frames,5400)
 for(let i=0;i<5400;i++)assert.deepEqual(film.locate(i),other.locate(i))
 for(let i=0;i<256;i++){
   const row=i.toString(2).padStart(8,'0')
   assert.equal(decode(encode(row)),row)
 }
 const {c}=require('../../scripts/stage.cjs')
 const {createCanvas}=require('@napi-rs/canvas')
 const sheet=createCanvas(4*360,6*203),ctx=sheet.getContext('2d')
 for(let i=0;i<24;i++){
   const t=(i*225+Number(process.argv[2]||163))/30
   film(t)
   const a=Buffer.from(c.data())
   other(t)
   assert.ok(a.equals(c.data()))
   ctx.drawImage(c,i%4*360,Math.floor(i/4)*203,360,202.5)
 }
 fs.writeFileSync(require('node:path').join(require('node:os').tmpdir(),'story-puppet-pixel-post-shots.jpg'),sheet.toBuffer('image/jpeg',94))
 console.log('24 shots • 5400 matched cue frames • 24 identical sampled frames • 256 row round trips')
}
