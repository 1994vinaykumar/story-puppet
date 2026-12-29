# Directing movement in Story Puppet 2.3

Use the [shoulder, elbow and framing guide](arms-and-framing.md) to stage the full action and keep the close-ups expressive.

Start with a decision the audience can see. In *Fetch*, the dog looks up at the ball. The thrower takes the weight back. The dog runs before the ball leaves the hand. That order makes the leap feel intentional.

Run these commands from the installed skill folder with Node 22 or later and FFmpeg. Choose a new file for each export.

```sh
npm install
npm test
node scripts/render.cjs fetch fetch.mp4
node scripts/library.cjs --code present
```

The short has seven shots, 330 frames, 11 seconds of original stereo sound and no dialogue. Use `node scripts/render.cjs fetch silent.mp4 --silent` for picture alone. Supplying a separate voice track replaces the example mix. Run `node scripts/fetch-sound.cjs fetch.wav` to save the stereo effects and score separately. The included render uses a finished 48 kHz stereo mix with 1,600 sample pairs per frame. Keep an approved production soundtrack separate and check its duration before muxing.

## A gesture for an explanation

Use a fixed floor mark while the upper body turns. At 30 fps, this example starts the glance on frame 8 and starts the return on frame 54. Give it 90 frames so the weight can settle.

```js
// In a scene under scripts/. Draw the background first.
const {walk, present} = require('./performance.cjs')
function explain(seconds) {
  const n = Math.round(seconds * 30)
  return walk('pilot', 402, 402, 642, 1.64, 0, 2, present(n, 8, 54))
}
```

`present(frame, cue, release)` uses local frame numbers. Leave at least 19 frames between cue and release and allow 31 frames for the full return. Set the cue so the extended palm lands on the important word about 17 frames later. Compose the graphic in the indicated space. Mirror with `dir:-1` and move the actor to the other side. Vary the beats with a glance, a pause or a close-up of the mechanism.

For a custom performance, resolve `accent` from `scripts/library.cjs` to separate the eyes, weight, arm and follow-through. Keep shoulder, elbow and hand in the same local coordinates. Explicit targets take priority over swing. Turn the wrist with `wrist` in radians. A small `wave` from 0 to 1 and back moves the chest, elbow, palm and fingers on slightly different timing. The `hands:'none'` option simplifies a distant free arm. Keep the visible grip for an interaction.

## Walk to a mark

```js
// In a scene under scripts/. Use the same progress for position and stepping.
const {walk} = require('./performance.cjs')
const {puppy} = require('./companion.cjs')
function enter(seconds) {
  const n = Math.round(seconds * 30)
  const u = Math.min(1, n / 86)
  const actor = walk('lead', 218, 756, 643, 1.55, u, 6, {n, look: .92})
  const dog = puppy(461, 643, 1.12, seconds, {dir: 1, walk: {distance: 560, progress: u, steps: 8}})
  return {actor, dog}
}
```

- A step count is an integer of at least two. Choose it for the distance, scale and temperament. If the knees stretch, shorten the stride by adding steps or move the start nearer.
- Check the supporting foot against a mark on the ground. The leading heel arrives, both soles share the weight briefly and the other toe lifts. Let the near arm counter the near leg. Ease one progress value for the entire walk.
- The modern jacket rig returns `support` and `hand` in stage coordinates. For a classic figure, pass `stride(from, to, progress, steps)` and use its `x` for `person`. An in-place cycle uses `walk` and `phase` when no stride is supplied.
- For a dog, the first argument is the starting mark. Distance is along `dir`. Use `jump` from 0 to 1 and a local `height` for the crouch, flight, landing and recovery. Read the moving `crown`, `mouth` and `contact` values when attaching a hand or prop.

## Rehearse a throw

Use [the scene timing](../scripts/fetch.cjs), [the pose functions](../scripts/balance.cjs) and [the sound cues](../scripts/fetch-sound.cjs) together. The drawing entry is [park.cjs](../scripts/park.cjs).

| Film frames | What to inspect |
| --- | --- |
| 0–71 | The free arm swings. The other hand carries the ball. The pair finish on their marks. |
| 72–107 | The dog turns toward the raised ball. Check eye direction and the ear response. |
| 108–155 | The body loads before the arm moves. The hand owns the ball through frame 140. |
| 156–200 | A single arc arrives at the mouth on frame 172. The dog reaches forward, then absorbs the landing. |
| 201–225 | The ball stays attached while the dog's head moves. |
| 226–254 | Watch the elbow lead the wave and the wrist follow. |
| 255–329 | The free hand drops, reaches again and follows the returning dog's crown. |

`require('./performance.cjs').throwPose(n)` takes the local frame of the throw. Keep the prop inside `hold` until `attached` becomes false. Sample the actual hand position on local frame 32. Start `flight(from, to, age, duration, height)` there, with both endpoints in the same stage coordinates. At the catch, switch ownership to the moving mouth. Check for a duplicate prop, a one-frame gap, hidden eyes and a floating contact shadow. The shipped pose suits this underarm throw. Adjust the poses for a heavier object or an overhead throw.

## Review and compatibility

Run `python3 scripts/audit.py fetch.mp4 0 11 review` with NumPy to get a CSV and consecutive frame sheets. For the old classic figure drawing use `motion:'2.1'` on `person`. Retain the earlier checkout for exact reproduction of other older scenes. Previously exported movies stay unchanged. A custom character drawn outside these rigs needs its own pose and contact connections.

To reproduce the split screen, install the [2.1 reference source](https://github.com/1994vinaykumar/story-puppet/tree/8ef2c2054801f110f847b1c7ddeacb7e985df6b7) in its own folder, then run `node scripts/compare.cjs /path/to/previous-skill comparison.mp4` from this version. Only this optional comparison needs the previous source. The earlier version is on the left. The earlier puppy has no walking cycle, so its original pose travels over the same ground as the new trot. The egg demonstration samples the same sequence of source frames on both sides. The comparison has a musical backing. The story adds its own synchronized effects.

Watch at real speed and once at half speed. Check phone-size silhouettes, especially the gap between wrist and chin. A numeric test can detect a moving contact point. A person watching the sequence should still be able to tell what the character wants.
