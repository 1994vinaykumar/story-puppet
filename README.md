# Story Puppet 2.1 · Local preview

Draw original 2D stories with simple shapes, expressive faces and grounded movement. A glance leads the turn, a hand stays attached to the prop and the second character reacts a beat later. Version 2.0 brings the direction of Hatchling C to the classic, court and modern rigs.

[Browse the offline catalogue](Catalogue.html) · [Use the library](references/library.md) · [Three-minute experiment](examples/pixel-post/README.md)

Open the downloaded HTML in a browser. Search 147 entries by name, purpose or source, then open a card to copy an example. After installation, try `npm run search -- technology` or `npm run pilot`. Run `npm run catalogue` to refresh the HTML.

### Previously published 2.0

[Download the 2.0 skill](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/story-puppet-v2.0.0.zip) · [Watch Hatchling](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/Hatchling-v2.0.mp4) · [Download all 12 MP4s](https://github.com/1994vinaykumar/story-puppet/releases/download/v2.0.0/Story-Puppet-Demos-v2.0.0.zip)

![Scenes from Story Puppet 2.0](references/preview.jpg)

## Start here

Extract the skill ZIP and open the story-puppet folder. Use Node.js 22 or newer, FFmpeg with libx264 and ffprobe. Choose fresh output names. The artwork and sound cues are generated locally.

```sh
npm install
npm test
node scripts/hatch-sound.cjs hatch.wav
npm run render -- hatch hatch.mp4 hatch.wav
```

For agent use, place the extracted story-puppet folder in your skills directory. [SKILL.md](SKILL.md) covers narration and review. [Refined simplicity](references/direction.md) includes a complete scene to adapt. Existing scene names, custom audio arguments and journey.json are supported. Expect visual changes when rerendering older scenes.

## Pick a scene

| Render key | What to study |
| --- | --- |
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
