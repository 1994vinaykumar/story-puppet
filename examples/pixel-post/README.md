# Pixel Post • Story Puppet 2.1

A three-minute technology story about when run-length encoding makes a picture smaller and when it makes it larger. Mira sends two patterns to Leo at a lighthouse. Each of the 24 shots lasts 7.5 seconds. The review film uses a temporary English computer voice. The skill includes the script and artwork source. The voice track is separate.

## What the experiment found

With drawings ready, assembling this film took **12 fewer seconds of AI writing** and **427 fewer source tokens**. Including both drawing modules, the source reduction was **436 tokens, or 8.8%**. The larger savings apply to assembly work on familiar layouts. A fresh cast, mechanism or location still takes original work.

| Work counted | 2.0 JavaScript | 2.1 cues | Reduction |
|---|---:|---:|---:|
| 24 shot descriptions | 891 tokens | 512 tokens | 42.5% |
| Episode playback code | 115 tokens | 67 tokens | 41.7% |
| Combined assembly | 1,006 tokens | 579 tokens | 42.4% |
| Assembly writing intervals | 33 s | 21 s | 36.4% |
| Artwork and layout modules | 3,924 tokens | 3,915 tokens | 0.2% |
| Assembly plus artwork | 4,930 tokens | 4,494 tokens | 8.8% |

| Minute | What changes | 2.0 plan | 2.1 plan |
|---|---|---:|---:|
| 1 | Introduce Mira, a reading room, a grid and the code | 302 tokens / 9 s | 175 tokens / 6 s |
| 2 | Reuse the diagrams and introduce the comparison view | 291 tokens / 9 s | 164 tokens / 5 s |
| 3 | Add Leo, the lighthouse and the receiving display | 298 tokens / 9 s | 173 tokens / 6 s |

Initial writing of the two shared visual modules took 52 and 33 seconds. The comparison layout was built in the first module. Those 85 seconds were measured once. Adding them to each assembly gives an illustrative writing subtotal of 118 versus 106 seconds, about 10% less. These are **partial** times. They exclude planning, reading, setup, library development, narration, debugging, visual review, rendering and waiting for approvals. No full-production speedup or 15-minute deadline can be inferred from one trial.

## How to interpret the numbers

- Control used Story Puppet 2.0.0 at 9cd19a3 with ordinary JavaScript shot objects and a short playback function. The new version used text cues and the shared director. Both used the same story, layout design and existing rigs. For 2.0 the artwork imports were automatically mapped to the earlier modules. The art was only designed once. Another author could write more compact JavaScript.
- The AI wrote each plan with the wording already determined. The JavaScript plan came first for minutes one and three. Cues came first for minute two. Playback functions were timed separately, control first. The UTC clock has one-second resolution and the intervals include tool overhead. Familiarity and order can affect short timings.
- Source counts use tiktoken o200k_base on saved files individually. They exclude prompts, intermediate attempts, tool output, the 499-token narration, tests, shared engine and catalogue. They measure the amount of code an author needs to supply. They cannot establish a reduction in billed tokens. The 2.1 technology search returned 303 tokens. Retrieve only relevant cards to limit context.
- Both complete renders matched byte for byte with the same narration and encoder. The review MP4 is 1920 × 1080, 30 fps, 5,400 frames and 180 seconds, with 48 kHz mono AAC. All frames decoded. All 24 sound intervals contained signal. The test checks every possible eight-pixel binary row, 24 sampled images and the timeline at all 5,400 frames.
- The toy format resets each row. One bit gives the color and three count the extra pixels. Stripes cost 32 bits in groups, the checkerboard costs 256. Selecting the shorter format per picture costs 33 + 65 = 98 bits with both selection flags, compared with 128 raw bits without flags. The example assumes agreed dimensions and ignores file headers.

## Use this for a series

Keep the presenter, room, diagram templates and transitions available across stories. For a different subject, first check which panels encode topic-specific rules. Replace their data and behavior together. Give each new character or set its own entry. For scheduling, time several new scripts through their last corrections and track the number of new drawings and layouts per minute. A conversation with an established cast can be cheaper than a new technical cutaway in any genre.

## Reproduce from the skill folder

Run npm install and npm test. Run npm run pilot to write a contact sheet named story-puppet-pixel-post-shots.jpg in your temporary directory. Python 3 with tiktoken is optional for recounting source tokens. Its first run may download the encoding.

```sh
python3 examples/pixel-post/measure.py
node scripts/render.cjs pixel-post preview.mp4
```

For guide narration on macOS with the Samantha voice and FFmpeg, run the following from the skill folder. The speech helper writes guide.wav in the example directory. Use a fresh directory or preserve any existing guide first.

```sh
(cd examples/pixel-post && python3 speech.py)
node scripts/render.cjs pixel-post narrated.mp4 examples/pixel-post/guide.wav
```

For the historical control, set ORIGINAL to a checkout of Story Puppet with commit 9cd19a3 and CONTROL to a new empty directory. Export only the old scripts. The helper adds the trial to that disposable copy. Run both renders on the same machine with identical dependencies and guide. The ZIP itself has no Git history.

```sh
git -C "$ORIGINAL" archive 9cd19a3 scripts | tar -xf - -C "$CONTROL"
python3 examples/pixel-post/control.py "$CONTROL"
python3 examples/pixel-post/measure.py "$CONTROL"
NODE_PATH="$PWD/node_modules" node "$CONTROL/scripts/render.cjs" pixel-post control.mp4 examples/pixel-post/guide.wav
cmp control.mp4 narrated.mp4
```

Files direct1–3 and reuse1–3 are the paired source plans. Times are recorded in times.json and counts in results.json. A recount reuses the recorded times.
