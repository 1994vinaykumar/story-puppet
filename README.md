# Story Puppet

A small 2D animation toolkit for narrated stories. Generate four original silent demos locally or add your own narration. The artwork is drawn directly in code. No image model, API credentials or downloaded character assets are needed.

![Story Puppet demo frames](references/preview.jpg)

![Court poses](references/court.jpg)

The v1.2.1 court scene is the preferred example for character work. See [release notes](CHANGELOG.md).

## Quick start

Install Node.js 22+ and FFmpeg with libx264. In this directory run

```sh
npm install
npm run render -- court court.mp4
npm run render -- dice first.mp4
```

For agent use, copy this folder as story-puppet into your agent’s skills directory. Open [SKILL.md](SKILL.md) for the full workflow, audio options and review commands. See [the editing study](references/timing.md) for the reference observations. Only numerical measurements and commentary from the study are included. The preview image shows original demo artwork.
