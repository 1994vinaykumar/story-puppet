# Hatchling · Refined simplicity

This is the C edition from the A/B/C preview. The shared motion helpers handle eyelids and finger pressure. Edit performance in scripts/acting.cjs for the gardeners and scripts/hatch.cjs for the chick, grip, light and camera.

![The lift, crack and first chirp](hatch.jpg)

Use Node 22+, FFmpeg with libx264 and fresh output names. Run from the skill folder.

```sh
npm install
node --test scripts/*.test.cjs
node scripts/hatch-sound.cjs hatch.wav
npm run render -- hatch hatch.mp4 hatch.wav
```

## Animate a shared load

In scripts/hatch.cjs, key the object once with [frame, x, y, angle in radians, scale]. A positive y moves down. Define each wrist in prop coordinates. For a new prop, draw a temporary dot at each anchor and seat the fingers over the contour. Solve the wrists before applying the camera.

```js
const {grip,toss}=require('./scripts/shared.cjs')
const {go}=require('./scripts/stage.cjs')
const wrist=grip([640,520,0,1],[-105,68],[438,555],go(frame,3,22))
const lid=toss(frame,164,184,[640,420],[688,-238],62)
```

Grip weight zero keeps the free pose. One locks the contact to the moving object. Reverse the blend to release. For a lid, sample the transform once at separation and animate in stage space. The final argument lifts the midpoint above the straight path. Keep drawing until the entire rotating silhouette clears the camera.

| Frames | Direction |
| --- | --- |
| 0–41 | Land the left hand on 22 and the right on 26. Bend knees over fixed shoes before moving the load. Hide the start of each continuous sleeve behind the jacket. |
| 42–74 | Hold both grips and the floor shadow in view. Let the first lift sag back. |
| 75–121 | Extend the legs, open the eyes and settle after the second lift. |
| 122–163 | Reveal the fracture left to right. Pan dry ticks with it. |
| 164–210 | Launch the cap, dip the base, glance up, then look back at the chick. |
| 211–258 | Follow the chick. Change the chirps array to retime both beak and stereo calls. |
| 259–299 | Pull back to the two smiles and the last answering chirps. |

Update scripts/hatch.test.cjs with new contact points, timing, head bounds and reach. Check the grip insert at maximum tilt. Watch the release at speed and step through the last visible frame of the lid. The tests cover geometry. Inspect hair, fingers and wing silhouettes on the rendered frames too. See SKILL.md for the full frame scan.
