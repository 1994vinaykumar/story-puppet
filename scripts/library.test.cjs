const test=require('node:test'),assert=require('node:assert/strict')
const {entries,get,resolve,example,snippet,search}=require('./library.cjs')
const {compile,parse}=require('./director.cjs')
const catalog=require('./catalog.cjs')
test('discover scenes, filter by group and resolve every published example',()=>{
 assert.deepEqual(search('KEEPER','Cast').map(x=>x.id),['keeper'])
 assert.ok(search('greenhouse egg').some(x=>x.id==='garden'))
 assert.throws(()=>get('missing-asset'),RangeError)
 assert.deepEqual(search('','Scenes').map(x=>x.id).sort(),Object.keys(catalog).sort())
 const {g}=require('./stage.cjs')
 for(const {id,command} of entries){
  assert.equal(typeof resolve(id),'function',id)
  if(command){assert.equal(snippet(id),command);continue}
  g.save()
  try{
   assert.doesNotThrow(()=>example(id),id)
   // Test only the snippets generated from the built-in catalogue.
   assert.doesNotThrow(()=>require('node:vm').runInNewContext(snippet(id),{require}),id)
  }finally{g.restore()}
 }
})
test('timeline is seekable with exclusive ends and rejects invalid shots',()=>{
 let at
 const layouts={cut:s=>{at=s}}
 const film=compile('# test\n1 cut first open | A\n0.5 cut next close | B | C',layouts)
 film(30/30)
 assert.equal(at.n,0)
 assert.equal(at.global,30)
 assert.equal(at.note,'C')
 assert.equal(film.locate(29).index,0)
 assert.equal(film.locate(44).n,14)
 for(const n of [-1,45,.25])assert.throws(()=>film.locate(n),RangeError)
 for(const plan of ['','foo','0 cut x y','-1 cut x y','1 toString x y','1 bad x y','1 cut x y | a | b | c'])assert.throws(()=>compile(plan,layouts))
})
test('three minutes of equivalent instructions and lossless eight-pixel rows',()=>{
 const film=catalog['pixel-post']
 const {encode,decode}=require('../examples/pixel-post/visuals.cjs')
 for(let n=0;n<256;n++){
  const row=n.toString(2).padStart(8,'0')
  assert.equal(decode(encode(row)),row)
 }
 assert.equal(film.frames,5400)
 for(const i of [1,2,3]){
  const prefix='../examples/pixel-post/'
  const plan=parse(require('node:fs').readFileSync(__dirname+'/'+prefix+'reuse'+i+'.txt','utf8'))
  assert.deepEqual(plan,require(prefix+'direct'+i+'.cjs'))
  assert.equal(film.locate(1800*i-1).index,8*i-1)
 }
})
