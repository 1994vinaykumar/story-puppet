const {compile}=require('../../scripts/director.cjs')
const {layouts}=require('./station.cjs')
const plan=[1,2,3].map(i=>require('node:fs').readFileSync(__dirname+'/reuse'+i+'.txt','utf8')).join('\n')
module.exports=compile(plan,layouts)
