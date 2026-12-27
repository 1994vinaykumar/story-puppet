# Story Puppet

A small 2D animation toolkit for narrated stories. Generate nine original demos and a fixed-camera comparison locally or add your own narration. The artwork is drawn directly in code. No image model, API credentials or downloaded character assets are needed.

![Story Puppet demo frames](references/preview.jpg)

![Court poses](references/court.jpg)

Use the signal scene for character movement and the court scene for period costumes. See [release notes](CHANGELOG.md).

## Reply · v1.6 preview

[Render the five-shot edit](references/reaction.md) with an eye-tracking close-up, a reciprocal blink and a final reaction.

## Nightline · v1.5 preview

![Mira on the night train](references/night.jpg)

[Compare two camera treatments](references/camera.md) with identical acting and original stereo effects.

## From the page to the stars · v1.4

![Reusable layouts and components](references/journey.jpg)

[Render or customize the 5-second text and 10-second transit clips](references/journey.md). Configure the titles, book, date card and route map in scripts/journey.json.

## The Missing Star · v1.3

![Mira Vale investigates](references/signal.jpg)

Run `npm run render -- signal signal.mp4` after installation. For the original effects track, run `python3 scripts/foley.py signal.wav` followed by `npm run render -- signal sound.mp4 signal.wav`.

## Quick start

Install Node.js 22+ and FFmpeg with libx264. In this directory run

```sh
npm install
npm run render -- court court.mp4
npm run render -- dice first.mp4
```

For agent use, copy this folder as story-puppet into your agent’s skills directory. Open [SKILL.md](SKILL.md) for the full workflow, audio options and review commands. See [the editing study](references/timing.md) for the reference observations. Only numerical measurements and commentary from the study are included. The preview image shows original demo artwork.
