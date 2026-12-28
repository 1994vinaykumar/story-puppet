const {spawn}=require('node:child_process'),{once}=require('node:events')
const {c}=require('./stage.cjs'),scenes={'hatch-b':require('./hatch-b.cjs'),'hatch-c':require('./hatch-c.cjs'),hatch:require('./hatch.cjs'),relay:require("./relay.cjs"),...require('./nightline.cjs'),...require('./journey.cjs'),signal:require('./signal.cjs'),...require('./scenes.cjs'),court:require('./court.cjs')}
const [key,out,voice]=process.argv.slice(2)
if(!Object.hasOwn(scenes,key)||!out)throw Error('Use node scripts/render.cjs hatch|hatch-b|hatch-c|relay|reply|nightline|locked|journey|window|signal|court|dice|dog|mountain output.mp4 [voice.wav]')
const frames=scenes[key].frames||300, duration=String(frames/30)
async function run(){
 const ff=spawn('ffmpeg',['-v','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','-',...(voice?['-i',voice,'-af','apad,atrim=duration='+duration+',afade=t=in:d=0.012,afade=t=out:st='+(duration-.05)+':d=0.05','-c:a','aac','-b:a','192k']:[]),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']})
 const done=once(ff,'close')
 for(let i=0;i<frames;i++){
  scenes[key](i/30)
  if(!ff.stdin.write(Buffer.from(c.data())))await once(ff.stdin,'drain')
 }
 ff.stdin.end()
 if((await done)[0])throw Error('Encoder failed')
}
run().catch(e=>{console.error(e);process.exitCode=1})
