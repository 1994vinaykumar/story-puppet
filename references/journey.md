# From the page to the stars

The two scenes can play independently. Read the 5-second window clip first to see the book that the passenger carries in the 10-second journey. Each frame is a fresh 1920 × 1080 drawing. These samples use the original investigator designed for The Missing Star.

## Render

From the skill folder after npm install, use fresh output names. Omit the WAV argument to render silently. Python needs only the standard library for the effects.

```sh
python3 scripts/transit_sound.py audio
npm run render -- window window.mp4 audio/window.wav
npm run render -- journey journey.mp4 audio/journey.wav
```

## Change the story

Edit scripts/journey.json before rendering. Change the name and card detail together. The four book title lines, author, cover colour, foil, poster title, date card label, headline, subtitle, coordinates and scale are independent. The plate stays fixed to the screen while the carriage moves. Route pairs are offsets in stage pixels from (640,360). Each route retains its endpoint across the dissolve. Keep the labels brief and test at phone size.

The cut fields count from zero in each clip. The desk cut belongs to window. The remaining cuts belong to journey. If you move a cut, update the related action and audio cues in journey.cjs and transit_sound.py. The fixture is timed to these two clips.

| Clip | Frames inclusive | Action |
|---|---|---|
| window | 0–70 | Name caption, reader with book in library |
| window | 71–149 | Page, cover, readable hold and reopening |
| journey | 0–92 | Train interior and date window |
| journey | 93–155 | Moving train and office in independent clipped regions |
| journey | 156–220 | Return to passenger, bulb, thought bubble and rocket |
| journey | 221–243 | Map and routes |
| journey | 244–251 | Crossfade to the galaxy |
| journey | 252–299 | Hold the route pattern while the spiral moves |

## Reuse a component

Call the drawing functions during a render on the shared 1280 × 720 logical stage. For example, use the moving carriage with a different date card.

```js
const {layers} = require('./journey.cjs')
const {plaque} = require('./parts.cjs')
function arrival(t) {
  layers.carriage(Math.round(t * 30))
  plaque({label:'STOP', headline:'North Pier', detail:'Last train of the night'}, 44, 38, 1.1)
}
arrival.frames = 90
module.exports = arrival
```

Save the example in scripts/arrival.cjs and register arrival in the scenes object of scripts/render.cjs. The renderer reads the frame count and trims or pads the audio to fit. Default duration is 300 frames.

| Module | Interface |
|---|---|
| parts.cjs | caption(value,x,y,scale), plaque(data,x,y,scale), cover(info,x,y,radians,scale), pageTurn(info,frame) |
| parts.cjs | thought(x,y,frame,drawContent), split(dividerX,drawLeft,drawRight), clip(x,y,width,height,radius,draw) |
| journey.cjs via layers | library(), reader(frame,seated,idea), carriage(frame), tracks(frame), office(frame), rocket(), atlas(frame), galaxy(frame), network(frame) |
| signal.cjs via cast | jacket, face, faceAt, leg, shoe, sleeve, roles, grad, star |

The right split panel has a local origin at the divider. Thought content draws around its centre. Anchor a held prop to the hand before animating the camera. Use the local seconds and frame columns in [the ledger](journey-timing.csv) to review animation against the [reference](https://www.youtube.com/watch?v=IJTMrUZgiV0&t=304s). Changed area measures motion and cannot establish visual identity. Ignore the first comparison of each clip because it has no preceding local frame.
