---
name: story-puppet
description: Create original narrated 2D explainer animations using reusable vector puppets, eye-led acting, restrained lighting, planted steps, timed prop inserts and layered sets. Use for technology explainers, character stories, mythology, animation studies, short animatics, or building an episode shot by shot with frame-level checks.
---

# Story Puppet 2.3

Deliver a playable film, editable scenes and a short record of what was checked. Use original drawings. Keep reference media, private voices and production credentials outside the skill.

## Find reusable parts first

Follow [the library guide](references/library.md). Search with node scripts/library.cjs and a few words describing the action or setting. Inspect a matching ID with --show or --code. Use Catalogue.html for visual selection. Keep a short shot list of existing components and new drawings. Reuse character identities, motion and camera setups while varying the performance. Make new assets searchable after review.

Use [Pixel Post](examples/pixel-post/README.md) for a worked three-minute episode. For longer projects, separate timed shot plans from the drawings. Match shots to approved narration. Confirm technical diagrams with a worked example and preserve relevant story and cultural details. Keep all channel-specific production material separate.

## Choose the frame for the action

Read [Shoulders, elbows and framing](references/arms-and-framing.md) when staging movement. Leave room for hands, feet, ears, tails and the full path of each prop. Mark busy shots with their action and frame the whole movement once. Start with 10% more visible width and adjust for the actual choreography. Keep the original lens for reactions, inserts, portraits and other expressive close-ups. Recompose at the cut or use a motivated pan. Avoid automatic zooms that follow each gesture.

## Direct the whole body

Use the [movement guide](references/movement.md) whenever a character enters, explains, reacts, reaches or makes contact. Mark what the character notices, which foot carries the weight and the exact frame of the action. Let the gaze lead, the chest turn, the elbow travel and the wrist settle last. Vary the range and timing for the character. Allow quiet holds. Avoid constant bobbing and identical loops on every line.

Let the shoulder move on the chest. Let a free forearm follow the upper arm on a separate arc. Use a soft elbow guide for a reach and pin the elbow only for physical support or an authored joint path. When the hand touches something, match the exact point and angle of contact. Preserve the simple silhouette of a single sleeve.

Use the walking rig even for a stationary presentation so the feet stay on their marks. Try `node scripts/library.cjs --code present` for a complete gesture. Keep a carried object in the grip until release. At each transfer, match the outgoing and incoming positions on the same frame. Review the opposite arm swing, lifted heel, landing, wrist, fingers and gaze in motion and on adjacent frames. Apply the same checks to custom drawings.

After setup, run `node scripts/render.cjs fetch fetch.mp4` to study the seven-shot *Fetch* example with stereo sound. It lasts 11 seconds at 30 fps. Build new performances around their own story and timing.

## Default direction for every new scene

Start with [Refined simplicity](references/direction.md). Use Hatchling C as the visual reference. Keep the drawing easy to read at phone size and let the performance carry the detail. Use one clear light source, simple surfaces and a single contact shadow for each grounded subject. Reserve glows, particles and moving foreground elements for a specific story beat. Default to a steady camera. Preserve essential cultural details, costumes, silhouettes and props.

Lead with the eyes, turn the head a few frames later and let the body and free hand follow. Stagger different characters’ reactions. Ease brows, lids and mouth shapes through the change. Keep held objects attached and support feet planted through effort, recoil and settling. Use scripts/motion.cjs across rigs, scripts/acting.cjs for the modern face and the worked example in the guide for new scenes. Work from the closest existing example and keep each role distinct.

## Run the examples

Use Node.js 22 or newer and FFmpeg with ffprobe and libx264. Run from this folder. Supply a new output filename on every run.

```sh
npm install
npm test
node scripts/hatch-sound.cjs hatch.wav
npm run render -- hatch hatch.mp4 hatch.wav
npm run render -- court court.mp4
npm run render -- dice dice.mp4
npm run render -- dog dog.mp4
npm run render -- mountain mountain.mp4
npm run render -- dog narrated.mp4 my-voice.wav
```

Each example above runs for 300 frames at 30 fps, 1920×1080. Hatchling includes stereo effects with the supplied WAV. Court, dice, dog and mountain render silently without a track. The optional track is padded or trimmed to ten seconds with short edge fades. Cut the narration at a natural pause first. If a line needs more time, change the shot length and encoder duration together or split at a pause. Preserve voice speed and pitch. The bundled timing is specific to the demos.

## Lift a shared prop

Use [Hatchling](references/hatch.md) for a heavy lift, fixed contacts, a separating lid or synchronized chirps. Key the prop once, bind both wrists, keep shoes planted and check the moving silhouette against each head.

## Transfer a prop between moving characters

Use [Star Relay](references/relay.md) for a throw, catch or magical transfer. Attach the prop to a local point on each actor, trace one shared path across cuts and time the reaction after contact. Test for slipping and inspect silhouettes at the widest pose.

## Direct an exchange

Use [the reaction study](references/reaction.md) when a discovery changes a character. Plan the glance, its target and the response. Use scripts/coverage.cjs to check every frame for gaps, overlaps and cropped focal details before rendering. Keep the acting and soundtrack consistent when comparing framing.

## Direct the camera

Use [Nightline](references/camera.md) for a reaction close-up, a reveal or an A/B test of staging. Decide what the viewer should notice before adding motion. Review the same acting with locked framing, then check for distracting foreground overlaps and clipped subjects. Keep the narration unchanged across both versions.

## Animate text, transit and maps

Use [the journey guide](references/journey.md) for editable text windows, book turns, split screens, rail travel, thought bubbles and map transitions. Prefer edits in scripts/journey.json for new content. Use the exposed layers for new staging. The window scene lasts 150 frames. Journey lasts 300 frames.

## Stage a character entrance with The Missing Star

Use scripts/signal.cjs for a ten-second three-shot sample. Run `python3 scripts/foley.py signal.wav` and `npm run render -- signal signal.mp4 signal.wav` for the version with effects. The character name and role live in badge(). Keep the label in screen coordinates while moving the room beneath it. Set each planted shoe in world coordinates, then solve its position relative to the moving hips. Rotate the torso around the hips for the stop. Use a continuous cubic sleeve with the cuff aligned to its final tangent. Attach the prop and fingers to the same hand point. Review frames 254–266 individually to catch wrist flips and prop collisions.

The lock lands at frame 12. Cut to questioning at 36 and to the investigator at 153. Begin the card at 195 and the push at 230. The historical [motion ledger](references/signal-timing.csv) covers all 300 frames. This measures pixel changes, not visual identity.

## Use the court rig for character scenes

Start with scripts/court.cjs. Use whole-frame cues and draw only purposeful movement. Keep the set fixed through holds. Pin each shoe in world coordinates through its support interval, moving the other foot in an arc. Anchor props to the wrist, draw the object, then overlap fingers on its front edge. Give a landing a contact surface and one shadow. Define hair with a readable contour and a few directional highlights. Show fabric construction at collars, pleats, borders and fasteners. Keep these marks attached to the parent pose.

Draw each arm as a continuous curve from shoulder to grip using scripts/sleeve.cjs. For a lift, key the inward draw, upward sweep, outward reach and settle. Keep the cuff tangent to the curve. Draw fingers over the prop in grip coordinates. Inspect every in-between at the tightest bend for loops, abrupt corners and slipping fingers. Check the support foot against the hem during each stride.

Lead a reaction with an eye shift before lifting the head. Pivot the spine at the seated pelvis. During a walk, advance the hips continuously between eased stops and alternate planted shoes. Delay wrists, jewellery or cloth behind the leading movement. Let fingers overlap carried props and check contact through the full gesture. The sealed decree is a visual metaphor for the reprieve.

The court example uses a falling die on frames 0–35, a dimly lit council on 36–152 and a daylight arrival on 153–299. The camera pushes in over 230–259. Compare the two change traces in [the historical 300-frame ledger](references/court-timing.csv). The reference interval runs from 322.8 seconds inclusive to 332.8 exclusive. A matching cut frame indicates timing only. Percentage changes vary with artwork and resolution. Inspect hand and foot contacts separately at full size.

## Direct the scene

1. Listen to the real take. Mark the start of the key noun, action verb and pause in seconds. Multiply seconds by 30 and round for frame cues. Write a row for each shot with start, end, spoken cue, set, focal point, anticipation, contact and resting pose.
2. Read [the timing study](references/timing.md) for the difference between a quick change and a readable hold. Start with a wide view, cut to the thing that matters, then show the consequence on a face. Rearrange these beats for the story. Avoid permanent text panels, decorative camera drift and repeated stills.
3. Sketch at phone size. Use clear daylight, clean dark contours, flat color, large heads and small expressive features. Preserve negative space toward the gaze. Keep each set sparse but specific. Use dim lighting only when it carries meaning.
4. Reuse the drawing functions in scripts/stage.cjs and scripts/scenes.cjs. Add a named function taking time in seconds and export it in scenes.cjs. Draw back to front using the logical 1280×720 stage. Clear every frame with sky. Wrap local transforms in at(x,y,radians,scale,draw). Compute every pose from time so a seek always yields the same drawing.
5. Place person(x,y,scale,t,options) at the feet. Set kind to king, mother or krishna, or omit it for the plain rig. Set look and up from −1 to 1, positive toward screen right and down. Choose mood wow or sad, or grin for a smile. Use blinks in seconds. Set left and right to [elbowX,elbowY,handX,handY] in body coordinates. Shoulder pivots are at ±44,−220. Attach held props to the same transform including bob. Check the contact point at both extremes.
6. Stage one dominant movement at a time. Try a 3–6 frame anticipation, 6–14 frame action and a brief settle. Use go(t,start,end) for ease and pop for accents. Hold the result through the key word. Choose a hard cut for a new question. For dialogue, switch mouth poses on voiced syllables and close on pauses. The supplied scenes use offscreen narration.
7. Keep recurring characters and sets consistent across an episode. Reuse rigs with new business, framing and reactions. For longer films render shots separately, assemble to a single continuous voice master and verify sync at the last frame. Avoid a fresh audio fade at every cut.

## Cue examples

| Scene | Seconds | Staging |
|---|---|---|
|dice|0 / 2.70 / 4.60 / 7.93|Treasure leaves, dice tumble, crown returns on “second chance”, family closes in.|
|dog|0 / 2.76 / 5.25 / 7.50|Wheel rotation follows distance, gates part, traveler turns, dog cocks its head.|
|mountain|0 / 3.83 / 5.11 / 7.13|Raise the rock with the hand, follow the gaze, isolate the contact, drop to planted feet.|

## Check every frame

Use Python 3 with NumPy and a fresh output folder. The arguments are local video, start seconds, duration seconds and destination. Use zero-based media timestamps.

```sh
python3 -m pip install numpy
python3 scripts/audit.py dog.mp4 0 10 review-dog
ffprobe -v error -count_frames -show_entries stream=width,height,duration,nb_read_frames dog.mp4
```

Compare the ledger length with the expected frames. Read each sheet left to right, top to bottom, 100 consecutive frames per sheet. Inspect the original resolution around cuts, occlusions and contacts. A high pixel change can be a flash or pan. Watch at normal speed with sound to catch premature reveals, clipped words, sliding feet and ill-timed effects. Repair the scene and rerender. Report the precise interval examined and any limitations. Keep private sheets out of releases.
