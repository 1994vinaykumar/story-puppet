# Cutting on eye contact

Run these commands from the skill folder with fresh output names.

```sh
python3 scripts/night_sound.py cue.wav
npm run render -- reply reply.mp4 cue.wav
npm run render -- nightline wide.mp4 cue.wav
```

Watch once muted. Where did you look when the call began? What changed for the passenger? Then listen with sound. The call begins on frame 128, seven frames before its source appears. Leave this lead intact when comparing cuts.

|Frames at 30 fps|Point of attention|Editorial decision|
|---|---|---|
|0–83|Book, glint, gaze|Let the eyes turn before the book drops. Stop pushing before the cut.|
|84–134|Passenger looking right|Leave space on her right. Hold for the sound cue.|
|135–174|Whale facing left|Follow the eye through body rotation. Its blink suggests recognition.|
|175–248|Train beneath the whale|Widen only when the relative size matters.|
|249–299|Passenger|She closes her eyes and smiles. Let the last expression settle.|

For a different scene, write the question each cut answers. If the subject is a letter, track the moving seal through the wrist transform, hold through the spoken name, then show the reader's decision. Omit the reverse angle when it adds no information.

Use scripts/coverage.cjs with an ordered array of shots and the total frame count. Each shot has name, start (inclusive), end (exclusive), optional margin and a view(frame) function. Return world x and y, zoom, optional screenX and screenY and a radius in world units around the important detail. Pass the resulting array entry to camera() using the absolute frame number. See lenses and eye in scripts/nightline.cjs.

Check every cut on both sides at phone size. The guard checks timing and declared focus circles only. It cannot see an occluding pole, an incorrect eye coordinate, a sliding grip or a confusing cut. Inspect the actual rendered poses for these errors.
