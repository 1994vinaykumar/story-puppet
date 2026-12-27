// Absolute frame ranges, inclusive start and exclusive end. Coordinates are stage pixels.
function coverage(shots,frames){
 let cursor=0
 for(const s of shots){
  if(!s.name||s.start!==cursor||!Number.isInteger(s.end)||s.end<=cursor||typeof s.view!=='function')
   throw Error('Invalid shot or gap at '+cursor)
  cursor=s.end
 }
 if(cursor!==frames)throw Error('Cut length mismatch')
 return Array.from({length:frames},(_,n)=>{
  const shot=shots.find(s=>n<s.end)
  const {x,y,zoom,screenX=640,screenY=360,radius=0}=shot.view(n)
  if(![x,y,zoom,screenX,screenY,radius].every(Number.isFinite)||zoom<=0||radius<0)
   throw Error('Bad lens at '+n)
  const clearance=Math.min(screenX,1280-screenX,screenY,720-screenY)-radius*zoom
  if(clearance<(shot.margin??32))throw Error(shot.name+' crops focus at '+n)
  return {shot:shot.name,x,y,zoom,screenX,screenY,clearance}
 })
}
module.exports=coverage
