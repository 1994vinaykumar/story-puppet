// Search only metadata. Scene code is loaded on first use.
const entries=[],byId=new Map()
function add(group,file,rows){
 for(const [id,name,tags,args=[],frame,member=id] of rows){
   if(byId.has(id))throw Error('Duplicate asset '+id)
   const entry={id,name,group,tags,file,member,args,frame}
   byId.set(id,entry);entries.push(entry)
 }
}
const set=(f,r)=>add('Sets',f,r),prop=(f,r)=>add('Props',f,r),cast=(f,r)=>add('Cast',f,r)
set('scenes',[
 ['palace','Sunlit palace','court royal india story arches'],
 ['heavens','Cloud road','sky chariot journey hills',[1]]])
set('hatch',[['garden','Greenhouse','plant daylight glass egg garden',[16]]])
set('court',[['hall','Council hall','mythology palace day court',[false]],['council','Night council','court night palace light',[true],null,'hall']])
set('signal',[
 ['room','Observatory','museum space technology planet office night',[62]],
 ['lobby','Day lobby','investigation museum space technology window',[203],null,'room'],
 ['vault','Vault entry','door guard lock museum',[4],null,'room']])
set('journey',[
 ['library','Reading room','books office shelves window daylight'],
 ['carriage','Subway interior','train transport travel seated reader combined',[38]],
 ['tracks','Viaduct','split train traffic transport city',[132],[380,360,1]],
 ['office','Illustrator desk','artist work split drawing combined',[112],[264,360,.96]],
 ['atlas','Paper map','geography city route diagram',[230]],
 ['galaxy','Spiral galaxy','space science stars universe',[265]],
 ['network','Route network','map diagram connections technology',[240]]])
set('nightline',[
 ['sky','Moonlit sky','night sky stars',[40]],['bay','City by water','skyline night train city',[84,.6]],
 ['bridge','Rail bridge','train night travel moving',[202],[640,535,1.35]],
 ['interior','Night carriage','train passenger book combined',[55,true]],
 ['exterior','Flying whale','city train encounter combined',[195,true]]])
cast('stage',[
 ['king','Crowned king','classic mythology royal',[640,642,1.12,1,{kind:'king'}],null,'person'],
 ['mother','Mother','classic woman sari mythology',[640,642,1.16,1,{kind:'mother',coat:'#ca4947'}],null,'person'],
 ['krishna','Krishna','mythology feather mountain classic',[640,653,1.08,1,{kind:'krishna',coat:'#ffbc38'}],null,'person'],
 ['person','Classic figure','actor child character configurable',[640,645,1.2,1,{}]]])
cast('scenes',[['pup','Puppy','dog animal tail tilt ear',[662,600,2.25,8.65]]])
cast('hatch',[
 ['chick','Hatchling','bird animal wing chirp',[226],[0,-49,2.3]],
 ['gardener','Left gardener','woman grip hold egg paired',[93,-1],[395,460,1.44],'person'],
 ['helper','Right gardener','boy grip hold egg paired',[93,1],[888,460,1.44],'person']])
cast('court',[
 ['seated','Seated king','council throne seated reaction mythology',[640,620,129],[640,476,1.85]],
 ['queen','Draupadi','queen walking decree mythology',[269],[526,433,1.48]],
 ['uncle','Court elder','rival uncle speech mythology',[640,1,63],[640,410,1.65],'rival'],
 ['guard','Court guard','rival guard mythology',[640,-1,80],[640,410,1.65],'rival']])
cast('signal',[
 ['investigator','Mira with scanner','lead technology scanner detective walk',[273],[438,465,1.55]],
 ['witness','Witness','pilot chair seated worried',[87],[640,488,1.65]],
 ...['scout','chief','tech'].map((r,i)=>[r,['Museum scout','Chief','Lab technician'][i],'authority '+r+' technology museum',[r,640,609,78,1],[640,431,1.65],'authority'])])
cast('journey',[['reader','Mira reading','woman book standing passenger library',[35,false,false],[0,-176,1.7]]])
cast('nightline',[['whale','Sky whale','whale animal tail blink night',[145,true],[25,0,1.29]],['passenger','Mira by the window','night train book seated reaction',[112,false],[407,405,1.1]]])
cast('relay',[['mira','Mira offering a star','woman hand offer handoff',[82],[346,430,1.13]]])
prop('scenes',[
 ['die','Ivory die','dice game chance',[640,360,.15,2.8,5]],
 ['cart','Royal chariot','vehicle wheel transport',[640,566,.78,1,.8]],
 ['rock','Lifted mountain','rain trees stone',[640,552,.69]]])
prop('stage',[['crown','Gold crown','king jewel royal',[],[0,-55,2.5]],['feather','Peacock feather','plume crown',[],[61,-147,3.6]],['jewel','Jewel','gem gold',[640,360,92]],['cloud','Cloud','sky weather',[640,360,2]],['shine','Glint','sparkle light',[640,360,7]]])
prop('court',[['lotus','Lotus flower','floral court',[0,0],[0,0,4]],['lamp','Oil lamp','flame ritual light',[],[0,75,2.5]],['windowArch','Palace arch','window moon',[true],[0,0,1.8]],['courtDie','Court die','dice game',[143],[0,0,1.25],'die'],['gem','Gold setting','gem stone',[640,360,78]]])
prop('signal',[['shard','Blue crystal','diamond jewel gem',[640,360,160]],['lock','Gold padlock','door key security',[30],[640,396,2.3]],['beacon','Beacon','bulb signal light sensor',[640,360,0,211,1],[640,360,5]]])
prop('journey',[['rocket','Rocket','space travel science',[],[0,0,5]],['sash','Window','daylight wall',[380,135,520,450]]])
prop('hatch',[['drawEgg','Shared egg','lift hatch hands grip',[111],[640,410,1.78]]])
prop('parts',[['cover','Book cover','print literature reading',[require('./journey.json').book,640,360,0,1.3]],['star','Four-point star','magic sparkle',[640,360,172,'#ec9e23']]])
add('Layouts','parts',[
 ['caption','Name caption','text title label',['MIRA VALE',640,360,2]],
 ['plaque','Date card','timeline text time date badge',[require('./journey.json').card,368,272,2]],
 ['pageTurn','Turn a page','book hand action transition',[require('./journey.json').book,40]],
 ['thought','Thought bubble','callout idea callback',[640,360,24,'$star'],[640,360,1.6]],
 ['split','Split screen','compare panels callbacks',[640,'$library','$garden']]])
add('Layouts','signal',[['badge','Investigator ID','name card text label',[211],[165,76,3]]])
add('Layouts','court',[['royalThought','Crown thought','idea bubble imagination',[114],[729,220,2],'thought']])
add('Layouts','signal',[['gemThought','Crystal thought','idea bubble imagination',[112],[748,228,2],'thought']])
cast('../examples/pixel-post/visuals',[['presenter','Mira presenting','teacher technology explain diagram woman',[640,620,1.44,86,'wonder']]])
cast('../examples/pixel-post/station',[['keeper','Leo the keeper','lighthouse operator technology station hat',[91],[365,397,1.21]]])
set('../examples/pixel-post/station',[['station','Lighthouse station','sea ocean technology window coast',[35]]])
prop('../examples/pixel-post/visuals',[['matrix','Pixel display','technology compression data grid bits checkerboard',['checker',415,135,450,188,'bits']],['lampPixel','Pixel lamp','binary technology diagram',[640,360,205,'1',false,true],null,'lamp']])
for(const [id,n,tags] of [
 ['fetch',172,'dog running leap catch ball movement'],['pixel-post',139,'technology explainer data compression lighthouse binary coding'],
 ['dice',201,'crown loss return'],['dog',267,'animal chariot journey'],['mountain',80,'rain lift mythology'],['court',265,'royal decree entrance'],['signal',272,'scanner mystery technology'],
 ['window',41,'reader book daylight'],['journey',190,'subway space map'],['nightline',190,'train whale moving'],['locked',190,'train whale fixed'],['reply',112,'reaction blink'],['relay',83,'star handoff'],['hatch',281,'chick egg lift greenhouse']
])add('Scenes','catalog',[[id,id[0].toUpperCase()+id.slice(1),tags,[n/30]]])
function tool(file,items){
 for(const [id,tags,scene,n] of items)add('Tools',file,[[id,id,tags,[],[scene,n]]])
}
tool('arms',[
 ['shoulderLine','shoulder rotation roll wave sleeve turn wrist lead','fetch',243],
 ['reach','shoulder elbow flexibility guide grip contact palm','fetch',313],
 ['elbowTo','elbow bend forearm throw follow through grip','fetch',129]])
tool('framing',[['framing','camera wide action lens framing busy pan margin tail','fetch',255]])
tool('motion',[['reaction','delayed acting gaze turn','signal',272],['stride','walk planted feet','dog',178],['pressure','squeeze fingers grip','hatch',53],['lids','blink eyes','reply',154],['ramp','ease timing','journey',183],['beat','ease hold release','court',77]])
tool('acting',[['portrait','brows mouth expression','reply',113],['performance','two actors timing','hatch',175],['expression','face smile','hatch',278]])
tool('sleeve',[['arm','curved sleeve reach','hatch',83],['sleeve','smooth arm hand cuff','court',253],['pose','keyframes interpolation','signal',254]])
tool('transfer',[['anchor','transform world point','relay',84],['transfer','pass arc catch','relay',115]])
tool('shared',[['grip','lock wrist contact','hatch',57],['toss','throw arc gravity','hatch',171]])
tool('camera',[['camera','zoom pan lens','nightline',103],['fade','alpha opacity','journey',248],['glow','light shine','relay',146],['vignette','shade edges','reply',129]])
tool('coverage',[['coverage','shots duration framing validation','hatch',43]])
set('nightline',[['skyline','Skyline','city background',[87,1.2,500,1,'#31506e',true]]])
prop('nightline',[['fleck','Comet','sky spark star light',[640,360,61]]])
prop('journey',[['floor','Floor boards','ground perspective',[1280,260]]])
tool('parts',[['clip','mask crop region','journey',38],['text','label type','window',34]])
tool('camera',[['light','radial illumination','hatch',160]])
tool('relay',[['hand','offer palm attachment point','relay',84],['socket','whale receiving position','relay',144],['spark','star transfer position','relay',107]])
tool('hatch',[['egg','load transform','hatch',54],['cap','shell trajectory','hatch',170],['actor','shared grip pose','hatch',280]])

add('Movement','performance',[
 ['walk','Walk and settle','actor modern stride heel feet planted arms weight',['lead',339,914,650,1.61,.41,7,{n:24}],null,'walk'],
 ['greeting','Wave from the shoulder','arm wave hand wrist',['pilot',590,590,654,1.68,0,2,{n:34,wave:1}],null,'walk']])
add('Movement','companion',[
 ['leap','Crouch and land','jump dog paws spring stretch',[610,643,1.48,1,{dir:1,jump:.52,height:135}],null,'puppy'],
 ['trot','Puppy on the move','dog run planted paw animal',[311,608,1.67,1,{dir:1,walk:{distance:624,progress:.48,steps:7}}],null,'puppy']])
tool('balance',[
 ['travel','stance hips walk support','fetch',24],
 ['accent','eyes glance acting cue anticipation settle','signal',261],
 ['spring','takeoff jump arc compression','fetch',169],
 ['flight','throw catch contact gravity','fetch',151]])
tool('performance',[['present','presenter talking gesture explain palm settle','pixel-post',98],['throwPose','hand wind up release follow through','fetch',127]])
tool('companion',[['pupPose','mouth crown contact head','fetch',175]])

// Standalone cues are commands, never executed by discovery or thumbnail generation.
for(const [id,name,file,command,scene,n,tags] of [
 ['fetchSound','On the shore','fetch-sound.cjs','node scripts/fetch-sound.cjs fetch.wav','fetch',172,'stereo dog bark steps ball music'],
 ['hatchSound','Shell, effort and chirps','hatch-sound.cjs','node scripts/hatch-sound.cjs hatch.wav','hatch',219,'stereo greenhouse chick'],
 ['relaySound','Star handoff','night_sound.py','python3 scripts/night_sound.py relay.wav relay','relay',145,'stereo magic'],
 ['trainSound','Night encounter','night_sound.py','python3 scripts/night_sound.py night.wav','nightline',181,'nightline locked reply whale train stereo'],
 ['transitSound','Book and transit','transit_sound.py','python3 scripts/transit_sound.py audio','journey',43,'window journey movement'],
 ['signalSound','Museum effects','foley.py','python3 scripts/foley.py signal.wav','signal',268,'scanner lock signal']
]){
 add('Sound',file,[[id,name,'audio effects '+tags,[],[scene,n]]])
 byId.get(id).command=command
}
for(const [layout,title,idx] of [['host','Presenter and board',0],['grid','Counting grid',1],['strip','Row inspection',5],['packet','Binary group',10],['compare','Cost comparison',15],['receive','Receiver and display',19],['wire','Bit stream',18],['ledger','Two-picture total',22]]){
 const id='panel'+layout[0].toUpperCase()+layout.slice(1)
 add('Layouts','../examples/pixel-post/station',[[id,title,'technology explainer '+layout,[{layout,n:191,frames:225,index:idx,subject:idx===15?'checker':'stripes',action:['pair','bits','','','','count','','','','','encode','','','','','score','','','send','decode','','','sum'][idx],title,note:'Pixel Post'}],null,layout]])
}
tool('director',[['parse','shot plan cues','pixel-post',317],['compile','timeline editing sequence','pixel-post',92]])
tool('signal',[['face','modern character head','signal',265],['jacket','coat outfit uniform','signal',209],['leg','walking foot','signal',184],['shoe','planted foot','signal',193],['faceAt','witness reaction','signal',73]])
tool('stage',[['at','rotate position scale','dice',167],['path','vector stroke silhouette','mountain',124],['box','rounded rect panel','journey',175],['line','ink stroke','dog',203],['dot','circle spot','dice',102],['oval','ellipse shadow','dog',257]])
function get(id){
 const v=byId.get(id)
 if(!v)throw RangeError('Unknown asset '+id)
 return v
}
function resolve(id){
 const {file,member,command}=get(id)
 if(command)return ()=>command
 const mod=require('./'+file+'.cjs')
 const fn=mod.assets?.[member]??mod.layers?.[member]??mod.layouts?.[member]??mod.cast?.[member]??mod[member]??(file==='coverage'?mod:null)
 if(typeof fn!=='function')throw Error('Missing asset '+id)
 return fn
}
function search(query='',group=''){
 const terms=query.toLowerCase().trim().split(/\s+/)
 return entries.filter(row=>(!group||row.group===group)&&terms.every(term=>[row.name,row.tags,row.id,row.group,row.file].join(' ').toLowerCase().includes(term)))
}
function example(id){
 const e=get(id)
 if(id==='present')return resolve('walk')('pilot',550,550,654,1.68,0,2,resolve('present')(25,1,32))
 if(e.group==='Tools'||e.command)return resolve(e.frame[0])(e.frame[1]/30)
 const {at}=require('./stage.cjs')
 const args=e.args.map(x=>x==='$star'?()=>resolve('star')(0,0,58,'#ffaa25'):x==='$library'?resolve('library'):x==='$garden'?()=>resolve('garden')(10):x)
 at(640,360,0,e.frame?.[2]||1,()=>at(-(e.frame?.[0]??640),-(e.frame?.[1]??360),0,1,()=>resolve(id)(...args)))
}
function snippet(id){
 const e=get(id)
 if(e.command)return e.command
 const name=id.replace(/-([a-z])/g,(_,c)=>c.toUpperCase())
 const load="const "+name+" = require('./library.cjs').resolve('"+id+"')"
 if(id==='shoulderLine')return load+"\nconst step = require('./balance.cjs').travel(0,0,2)\nconst line = shoulderLine({wave:1},step,0.8)\nrequire('./performance.cjs').walk('lead',530,530,655,1.72,0,2,{n:24,wave:1,chestTurn:line.turn,shoulderLift:line.lift})"
 if(id==='reach')return load+"\nconst pose = reach([22,-176],[96,-155],{upper:46,lower:55,guide:[56,-133],flex:.6,lift:4})\nrequire('./performance.cjs').walk('lead',540,540,650,1.73,0,2,{hand:pose.end,shoulder:pose.root,elbow:pose.elbow,open:1})"
 if(id==='elbowTo')return load+"\nconst hand=[87,-151], shoulder=[23,-175]\nconst elbow=elbowTo(shoulder,hand,46,55,1)\nrequire('./performance.cjs').walk('pilot',540,540,650,1.73,0,2,{hand,elbow,shoulder,grip:1})"
 if(id==='framing')return load+"\nconst samples=[{camera:[640,360,1],focus:[[95,565,40],[1185,587,37]]}]\nconst lens=framing(samples,'return').cameras[0]"
 if(id==='present')return load+"\nconst walk = require('./library.cjs').resolve('walk')\nwalk('pilot', 550, 550, 654, 1.68, 0, 2, present(25, 1, 32))"
 if(e.group==='Tools')return load+'\n// '+resolve(id).toString().split('\n')[0].split('=>')[0].slice(0,116)
 if(e.args.some(x=>typeof x==='string'&&x.startsWith('$')))return "require('./library.cjs').example('"+id+"')"
 const call=name+'('+e.args.map(x=>JSON.stringify(x)).join(', ')+')'
 if(!e.frame)return load+'\n'+call
 const [x,y,z]=e.frame
 return load+"\nrequire('./stage.cjs').at(640,360,0,"+z+",()=>require('./stage.cjs').at("+(-x)+","+(-y)+",0,1,()=>"+call+"))"
}
module.exports={entries,get,resolve,example,search,snippet}
if(require.main===module){
 const [first,...args]=process.argv.slice(2)
 if(first==='--code')console.log(snippet(args[0]))
 else if(first==='--show')console.log(JSON.stringify(get(args[0])))
 else for(const row of search(process.argv.slice(2).join(' ')))console.log(row.id+' • '+row.group+' • '+row.name+' • '+row.file)
}
