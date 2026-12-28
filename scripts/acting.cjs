const {g,at,p,s,e,o,go,sin,K,W}=require('./parts.cjs')
const {pose}=require('./sleeve.cjs')
const {beat,lids,reaction}=require('./motion.cjs')
function performance(n,j){
 const t=n-(j>0?3:0)
 const strain=beat(t,22,35,46,56)+beat(t,69,81,93,105)
 const wow=beat(t,165,172,188,207)
 const joy=go(t,j>0?196:190,j>0?208:202)
 const blink=lids(t,[17,34,87,111,166,201,267])
 const glance=beat(t,3,6,12,15)+beat(t,272,276,284,289)
 const up=beat(t,165,168,176,182)
 const pop=pose(t,[[166,0],[169,4],[174,-9],[179,3],[186,0]])[0]
 const nod=pose(t,[[2,0],[10,.14],[14,.09],[21,0],[168,0],[173,.35],[176,.26],[185,-.04],[194,0],[270,0],[279,.13],[285,.09],[295,0]])[0]
 return {strain,wow,joy,blink,glance,up,pop,nod,
  tremor:strain*sin(n*1.36+j),squeeze:beat(n,19,28,55,70)+beat(n,71,82,102,117),
  arm:pose(t,[[168,0],[177,1.2],[183,.87],[188,1],[206,0],[262,0],[275,j<0?.7:.33],[289,j<0?.48:.17],[299,.22]])[0],
  dy:3.8-2.4*go(t,94,115)-8*up-3*glance-2*go(t,188,200),
  curiosity:beat(t,0,6,17,28)+beat(t,104,113,151,166)+glance*.64}
}
function expression(a,j){
 const {blink,strain,wow,joy,dy,up,glance,curiosity}=a
 const look=a.look??(-j*(.93-.53*up))
 p('M-61 17Q-44 65 15 61Q-44 77 -61 17','#6750923d',null)
 at(look*8,dy*.56,0,1,()=>{
  for(const k of [-1,1]){
   const h=(10+wow*4-5*strain-joy*2)*(1-blink)
   at(23*k,11,0,1,()=>{
    const lift=wow*5+(k===j?curiosity*6:0)
    at(0,-17-lift+strain*5,k*(.42*curiosity-.41*strain),1,()=>s('M-10 0Q-2 -5 9 0',K,3.2))
    if(h<2)s('M-10 0Q0 7 10 0',K,3)
    else{
     e(0,0,11,h,W,K,1.7)
     const x=look*4,y=dy*.36*h/10
     e(x,y,5.7,h*.72,K,null);o(x-1.4,y-h*.25,Math.min(2,h*.28),W,null)
    }
    e(k*7,13,8+joy*2,3+joy,'#f2866f88',null)
    if(a.freckles??(j>0))for(let i=0;i<3;i++)o(k*(3+5*i),12+2*(i%2),1.25,'#a05842',null)
   })
  }
  const w=10+strain*3+joy*8-wow*2
  const bend=-6+joy*11+curiosity*2+wow*2
  const gap=1+strain*8+wow*22+joy*(11-6*glance)
  at(0,34-wow*3-joy*3,0,1,()=>{
    g.scale(w/12,1)
    p('M-12 0Q0 '+(bend-gap*.53)+' 12 0Q0 '+(bend+gap*1.35)+' -12 0Z',strain>.5?W:'#84343e',K,2)
    if(joy>.6)e(0,(bend+gap)*.41,4,1.35,'#f88776',null)
  })
 })
}
// Modern head rig. look and dy are in screen coordinates. Ease mood channels independently.
function portrait(n,options={}){
 const {look=.8,dy=0,wow=0,joy=0,strain=0,curiosity=0,glance=0,side=-1,freckles=false}=options
 const r=reaction(n,options)
 const state={blink:r.blink,look,dy,wow,joy,strain,curiosity:Math.max(curiosity,r.brow),glance,freckles}
 return {...r,paint:()=>expression(state,side)}
}
module.exports={performance,expression,portrait,beat}
