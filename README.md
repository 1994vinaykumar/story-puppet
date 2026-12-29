# Story Puppet 2.3

Make a short animated story or explainer with simple vector characters, editable scenes and timed gestures. Story Puppet is an MIT-licensed skill that renders locally. Start with a scene such as *Fetch* or *Hatchling* and adapt its action.

**[Download the 2.3 skill ZIP](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/story-puppet-v2.3.0.zip)** · **[Watch the comparison](https://1994vinaykumar.github.io/story-puppet/#fetch-comparison)** · **[Search the library](https://1994vinaykumar.github.io/story-puppet/Catalogue.html)** · [Install](#start-here) · [Release notes](https://github.com/1994vinaykumar/story-puppet/releases/tag/v2.3.0)

## What changed from 2.2

[![Fetch before and after. Story Puppet 2.2 on the left and 2.3 on the right. Compare the raised hand and the space around the face.](demos/Fetch-Before-After.jpg)](https://1994vinaykumar.github.io/story-puppet/#fetch-comparison)

[Watch both versions](https://1994vinaykumar.github.io/story-puppet/#fetch-comparison) or [save the comparison MP4](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/Fetch-Before-After.mp4). Both play the same 11 seconds at 30 fps with the same cuts and stereo soundtrack. **2.2 is on the left and 2.3 is on the right.**

| Moment in *Fetch* | What to look for |
| --- | --- |
| 3.6 s · Throw | The chest turns, the shoulder leads and the elbow unfolds. The free arm balances the throw. The ball leaves the moving palm on frame 140. |
| 5.2 s · Catch | The wider view leaves space for the leap. The ball reaches the dog’s mouth on frame 172. |
| 7.5 s · Wave | The original close-up stays in place. The elbow and wrist move at different times and the hand clears the face. |
| 8.5 s · Return | The dog enters with its tail in view. At the end, the palm follows the tilt of the dog’s head. |

The updated motion is available to the modern walking rig, classic characters and reusable sleeves. Existing render keys and audio arguments still work. Timed layouts can use the new camera framing and put labels in a separate overlay.

In *Fetch*, the walk, throw, catch and return show 8.5% to 12.7% more width. All three expressive close-ups retain their original framing. The director uses the action labels and focus points you provide. It chooses one adjustment for the whole shot, so a passing hand cannot trigger a zoom. Supply set limits to check that the wider view has enough background.

## Try the new controls

The [searchable library](https://1994vinaykumar.github.io/story-puppet/Catalogue.html) contains **164 entries** with **11 motion previews**. Open [shoulderLine](https://1994vinaykumar.github.io/story-puppet/Catalogue.html?q=shoulderLine), [reach](https://1994vinaykumar.github.io/story-puppet/Catalogue.html?q=reach), [elbowTo](https://1994vinaykumar.github.io/story-puppet/Catalogue.html?q=elbowTo) and [framing](https://1994vinaykumar.github.io/story-puppet/Catalogue.html?q=framing) for working examples. [Download the self-contained HTML](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/Catalogue.html) to search and preview offline. It is also included in the ZIP.

Read the [shoulder, elbow and framing guide](references/arms-and-framing.md) for a runnable shot. Use `guide` and `flex` to shape the elbow while the grip stays on its mark. Mark a wide action with `action: 'throw'`. Set `framing: 'reaction'` for an expressive close-up or `locked: true` to preserve an existing camera.

[![The throw on a sunny seaside path](demos/Fetch.jpg)](https://1994vinaykumar.github.io/story-puppet/#fetch)

[Watch the 2.3 film](https://1994vinaykumar.github.io/story-puppet/#fetch) · [Save the 1080p MP4](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/Fetch.mp4) · [Edit the scene](scripts/park.cjs) · [Study the motion](references/movement.md) · [See the tests](scripts/arm-motion.test.cjs)

After [setup](#start-here), use `node scripts/render.cjs fetch fetch.mp4` to render *Fetch*. Keep custom projects separate when upgrading. Rerendering with the new rigs changes poses, so keep [2.2 available](https://github.com/1994vinaykumar/story-puppet/releases/tag/v2.2.0) for an exact match to an earlier project.

## Movement in 2.2

[![Earlier movement comparison](demos/Motion-Comparison.jpg)](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.2.0/Motion-Comparison.mp4)

[Watch the 2.1 and 2.2 comparison](https://1994vinaykumar.github.io/story-puppet/#movement) to see the walk, the shared lift, the investigator’s scanner and the puppy’s steps. The left panel uses the [2.1 development build](https://github.com/1994vinaykumar/story-puppet/tree/8ef2c2054801f110f847b1c7ddeacb7e985df6b7). [Download the 2.2 film](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.2.0/Fetch.mp4).

[Use the library](references/library.md) · [Edit the timing](scripts/fetch.cjs) · [Three-minute Pixel Post experiment](examples/pixel-post/README.md) · [SHA-256 checksums](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/SHA256SUMS.txt)

## Previously published 2.0

[Download the 2.0 skill](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/story-puppet-v2.0.0.zip) · [Watch Hatchling](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/Hatchling-v2.0.mp4) · [Download all 12 MP4s](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/Story-Puppet-Demos-v2.0.0.zip)

![Scenes from Story Puppet 2.0](references/preview.jpg)

## Start here

Extract the [2.3 skill ZIP](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.3.0/story-puppet-v2.3.0.zip) and open the story-puppet folder. Use Node.js 22 or newer, FFmpeg with libx264 and ffprobe. Choose fresh output names. The artwork and sound cues are generated locally.

```sh
npm install
npm test
node scripts/render.cjs fetch fetch.mp4
node scripts/hatch-sound.cjs hatch.wav
npm run render -- hatch hatch.mp4 hatch.wav
```

For agent use, place the extracted story-puppet folder in your skills directory. [SKILL.md](SKILL.md) covers narration and review. [Refined simplicity](references/direction.md) includes a complete scene to adapt. Existing scene names, custom audio arguments and journey.json are supported. Expect visual changes when rerendering older scenes.

## Pick a scene

| Render key | What to study |
| --- | --- |
| fetch | [Throw, leap, catch and return](references/movement.md) |
| hatch | [Two hands on one load, a hatching egg and a curious chick](references/hatch.md) |
| dice, dog, mountain | [Planted steps, a delayed head tilt and a sustained lift](references/direction.md) |
| court | [A seated reaction, walking entrance and decree](SKILL.md#use-the-court-rig-for-character-scenes) |
| signal | [A witness and an investigator](SKILL.md#stage-a-character-entrance-with-the-missing-star) |
| window, journey | [A book, a train ride, a split screen and a map](references/journey.md) |
| nightline, locked | [One encounter through two camera treatments](references/camera.md) |
| reply | [An exchange of glances](references/reaction.md) |
| relay | [A moving handoff to a whale](references/relay.md) |

The 12 earlier examples are 1080p at 30 fps. Window lasts five seconds. The other eleven outputs last ten seconds. Court, dice, dog and mountain leave room for your narration. The eight remaining MP4s include companion effects. You can supply your own audio as the last argument to any render.

```sh
npm run render -- dog story.mp4 narration.wav
python3 scripts/foley.py signal.wav
npm run render -- signal signal.mp4 signal.wav
```

## More examples

![Court](references/court.jpg)
![The Missing Star](references/signal.jpg)
![Journey](references/journey.jpg)
![Nightline and Reply](references/night.jpg)

[Release notes](CHANGELOG.md) · [Frame checks](references/checks.md) · [Earlier A/B/C comparison](https://github.com/1994vinaykumar/story-puppet/releases/tag/hatchling-abc-preview) · [MIT license](LICENSE)
