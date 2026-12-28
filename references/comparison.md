# Hatchling • three ways to tell the same story

[Watch the 10-second comparison](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/Hatchling-ABC.mp4) or choose a film below. All three use the same seven cuts, egg trajectory and stereo track. Each standalone film is 1920 × 1080 at 30 fps. The comparison puts three 1280 × 720 panels under one label strip.

| Edition | What changes | Watch | Download |
| --- | --- | --- | --- |
| A · Original | The stable v1.8.0 release. Simple greenhouse, direct expressions and the original chick. | [A film](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/Hatchling-A-Original.mp4) | [A skill](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/story-puppet-A-v1.8.0.zip) |
| B · Detailed | Staggered reactions, a tighter grip and a curious chick. Adds layered plants, patterned flooring, moving light, branching cracks and camera recoil. | [B film](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/Hatchling-B-Detailed.mp4) | [B skill](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/story-puppet-B-Detailed.zip) |
| C · Refined simplicity | Retains B’s expressive movement and restores A’s quieter set, simple chick and steady camera. A soft shadow follows the egg. A single warm point traces the crack. | [C film](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/Hatchling-C-Refined.mp4) | [C skill](https://github.com/1994vinaykumar/story-puppet/releases/download/hatchling-abc-preview/story-puppet-C-Refined.zip) |

## Where to look

- **0–4 seconds** — Compare the gardeners’ eyes and hands during the lift. B and C stagger the reactions by three frames.
- **4–7 seconds** — Compare the fracture and the first startled glance. B adds a flash and recoil. C keeps attention on the faces.
- **7–10 seconds** — Watch the chick turn to both sides and the gardeners exchange a glance.

## Use a skill ZIP

Choose one labeled ZIP. Extract it into its own folder. The packages share the same skill name, so keep the folders separate if trying more than one. Open the extracted story-puppet folder and read SKILL.md. Install Node.js 22+ and FFmpeg with libx264, then run these commands with fresh output names.

```sh
npm install
node --test scripts/*.test.cjs
node scripts/hatch-sound.cjs hatch.wav
npm run render -- hatch hatch.mp4 hatch.wav
```

In each labeled ZIP, scripts/hatch.cjs is the selected scene. B and C add scripts/acting.cjs for the expressions and reaction timing. B also adds scripts/garden.cjs for the detailed set. The changes are specific to Hatchling and do not restyle the other demos.

## Preview status

A is the unchanged stable release. B and C are optional studies based on v1.8.0. No v2.0 direction has been selected. GitHub’s automatic source archives contain the combined preview. Use hatch, hatch-b or hatch-c in that source tree to select A, B or C respectively.
