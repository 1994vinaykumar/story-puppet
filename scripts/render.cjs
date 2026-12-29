'use strict'
const {spawn}=require('node:child_process'),{once}=require('node:events')
const {existsSync}=require('node:fs')
const {c}=require('./stage.cjs'),scenes=require('./catalog.cjs')
const [key,out,voice]=process.argv.slice(2)
if(!Object.hasOwn(scenes,key)||!out)throw Error('Use node scripts/render.cjs '+Object.keys(scenes).join('|')+' output.mp4 [voice.wav|--silent]')
const draw=scenes[key],frames=draw.frames||300,duration=String(frames/30)
async function run(){
 if(existsSync(out))throw Error('Provide a fresh output filename')
 const mix=!voice&&draw.stereo?require('./stereo.cjs').stereo(draw.stereo,frames):null
 const sound=mix?['-f','wav','-i','pipe:3','-c:a','aac','-b:a','256k']:
   voice&&voice!=='--silent'?['-i',voice,'-af','apad,atrim=duration='+duration+',afade=t=in:d=0.012,afade=t=out:st='+(duration-.05)+':d=0.05','-c:a','aac','-b:a','192k']:[]
 const ff=spawn('ffmpeg',['-nostdin','-v','error','-n','-f','rawvideo','-pixel_format','rgba',
  '-video_size','1920x1080','-framerate','30','-i','pipe:0',...sound,
  '-c:v','libx264','-preset',key==='fetch'?'fast':'veryfast','-crf',key==='fetch'?'15':'16',
  '-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit',mix?'pipe':'ignore']})
 let failure
 const done=once(ff,'close').catch(e=>{failure=e;return [-1]})
 ff.stdin.on('error',e=>{failure=e})
 try{
  if(mix){
   ff.stdio[3].on('error',e=>{failure=e})
   ff.stdio[3].end(mix)
  }
  for(let i=0;i<frames;i++){
   if(ff.stdin.destroyed||failure)throw failure||Error('Video pipe closed')
   draw(i/30)
   if(!ff.stdin.write(Buffer.from(c.data())))await once(ff.stdin,'drain')
  }
  ff.stdin.end()
  if((await done)[0]||failure)throw failure||Error('Encoder failed')
 }finally{
  if(ff.exitCode===null)ff.kill()
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
