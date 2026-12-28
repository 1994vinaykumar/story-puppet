# Refined simplicity

Start with one question. What should the audience notice in the next second? Let a glance answer it before a hand or camera moves. In Hatchling the gardeners see a crack, flinch at different times and look back toward the chick. A steady background makes those small changes visible.

![Examples from the three classic scenes](classic.jpg)

## Stage a new scene

1. Draw a clear silhouette at 320 × 180. Use broad areas of flat colour, one dominant light, a restrained contact shadow and enough set detail to identify the place. Keep seams, poles, captions and glare away from eyes and hands. For a night scene preserve local contrast on faces.
2. Mark the cause, gaze, head turn, gesture, contact and release on a 30 fps timeline. Give each actor a reason to move. Delay the second reaction a few frames if they notice the same event. Use a short hold for the result.
3. Pick a rig. Use the shared timing channels with its own proportions and palette. Keep the far background still unless the train, weather or camera needs motion. Remove decorative shakes, foreground leaves and extra sparks when the same event already reads.
4. Lock the supporting hand or foot first. Let effort affect a shoulder, the bow of a sleeve, a brow or the shape of the palm. Keep the prop anchor fixed. For a shared load, animate the load once and derive both contacts from its transform.
5. Review the action with sound off and the image at phone size. Check the open and closed eyelids, mouth, hand silhouette and contact frame at export size. Confirm that a new viewer can follow the gaze and name what changed.

## Build a reaction

The shared controls in scripts/motion.cjs take frame numbers. The example below is a complete scene. Save it as scripts/notice.cjs, add `notice:require('./notice.cjs'),` inside the export in scripts/catalog.cjs, then run `npm run render -- notice notice.mp4`. Include the new scene in your catalogue tests.

```js
const {sky,box,dot,person,go}=require('./stage.cjs')
const {reaction}=require('./motion.cjs')
module.exports=function notice(t){
 const n=Math.round(30*t)
 sky('#92dfef','#fff0bc')
 box(-4,560,1288,180,'#efbb84',0,null)
 const cue=22
 dot(635,410-175*go(n,cue-4,cue+9),32,'#f6ae32')
 for(const side of [-1,1]){
   const delay=side>0?3:0
   const r=reaction(n,{cue,delay})
   const smile=go(n-delay,48,65)
   person(640+side*250,639,1,t,{
     cue,delay,blinks:[1.42,4.8,8.1],
     coat:side<0?'#156459':'#ae5352',
     look:-side*r.gaze,up:.6-1.45*r.gaze,tilt:.13*side*r.head,
     wide:r.head*(1-smile),joy:smile,
     [side<0?'right':'left']:[-side*91,-187,-side*139,-136-107*r.gesture]
   })
 }
}
```

The default scene length is 300 frames. Set a function's `frames` property for a different duration. For the classic person rig the time argument and blink list use seconds. Cue and delay use frames. For a longer story add actions to the example after the first reaction.

## Motion controls

| Control | How to use it |
| --- | --- |
| reaction(n, options) | Set cue, delay, blinks and effort. The eyes move over frames 0–3 after the cue, the head over 3–10 and the gesture over 6–15. Use pop for a short vertical response and settle for a rotation accent. |
| lids(n, centers) | Returns a closure fraction including the half-lidded frames. Centers use frames. |
| beat(n, a, b, c, d) | Rise from a to b, hold until c and return by d. Useful for a passing glance or brief exertion. |
| pressure(amount) | Two scale factors for a palm. Translate to the wrist first, then apply the scale to the fingers only. |
| stride(from, to, progress, steps) | Returns the hip x and two support points. Pass the result as the stride option and use its x as the character position. Use the same eased progress for both. |
| portrait(n, options) | For modern leads, pass the result as the fifth argument of face from signal.cjs. Set look from −1 to 1, dy in face units, and wow, strain, joy and curiosity from 0 to 1. Use a negative dy for an upward glance. Animate look and dy explicitly. |

Choose the pose that fits the scene. The modern face painter in scripts/acting.cjs uses independent eyelids, brows and mouth curves. The classic and court rigs keep their own facial features and use the shared timing functions. The paired lift in scripts/hatch.cjs uses its own key times in performance. Use it as a worked example of coordinating two actors.

## Where to edit

| Film | Details to inspect |
| --- | --- |
| Hatchling | scripts/hatch.cjs and acting.cjs. Shared fingers, staggered release, one advancing crack and a chick that looks both ways. |
| Star Relay | scripts/relay.cjs. Follow the hand, then the star. The receiving point and flight timing stay fixed. |
| Nightline, Locked and Reply | scripts/nightline.cjs. One passenger performance for two camera treatments. Reply adds a returning smile and an answering whale blink. |
| Window and Journey | scripts/journey.cjs. Track the reader's eyes from the book to the thought. The editor looks toward the pencil. |
| The Missing Star | scripts/signal.cjs. A nervous witness, a delayed response to the scanner and a restrained pulse. |
| Court | scripts/court.cjs. Different reactions for the seated king and the approaching queen, with finger pressure on the decree. |
| Dice, Dog and Mountain | scripts/scenes.cjs and stage.cjs. Foot plants, a dog's glance before the ear tilt, a mother looking up and a steady hand supporting the rock. |

Run `npm test` after modifying the rig. The historical comparison CSVs describe earlier timing studies. Generate fresh ledgers with scripts/audit.py for your own edits.
