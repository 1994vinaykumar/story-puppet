# Nightline · Directing the viewer’s eye

Render both cuts using the same sound and art. The locked version omits the foreground wipes and holds the interior wide. Both versions cut outside on frame 135.

```sh
python3 scripts/night_sound.py night.wav
npm run render -- nightline nightline.mp4 night.wav
npm run render -- locked locked.mp4 night.wav
```

| Frames | Focal action | Camera and sound |
|---|---|---|
| 0–83 | A glint approaches. Mira shifts her gaze and lowers the book. | Push in 9.2% around her face. Keep the skyline slower than the passing supports. |
| 84–134 | Her eyes catch the light before the source is revealed. | Cut close. Reduce train noise and begin the low call seven frames before the exterior. |
| 135–229 | The whale crosses above the train in the opposite direction. | Pull back from 1.32× to show scale. Keep the moon and city on separate planes. |
| 230–299 | Let the whale clear the last support. | Hold the frame through the tail movement and fade out the cue. |

Use scripts/camera.cjs to map a scene point (x, y) to (screenX, screenY) under zoom and roll. Apply camera once to the whole set, then draw overlays in screen space. Keep important props clear of foreground wipes. Use glow, fade and vignette sparingly. The animated cast and world layers are in scripts/nightline.cjs.

## Why revisit the train shot?

The [reference](https://www.youtube.com/watch?v=IJTMrUZgiV0&t=309s) and the v1.4 subway interior share the first 93 frames in the journey comparison. At 1280 pixels wide the distance between the pole centres grows from approximately 586 to 634 pixels in the reference, about 8%. The v1.4 camera scales the room 1.6% over the same interval. In the [ledger](journey-timing.csv), the median changed area over frames 1–92 is 7.05% versus 1.17%. Changed area includes moving props and compression. It is a diagnostic, not a target. The split-screen shot already comes close in that measure. Choose movement based on what the viewer needs to notice.

To test a new scene, render it again without the push, foreground wipe and close-up. Keep all acting, sound and cut-to-exterior timing unchanged. If the subject becomes harder to follow in the directed cut, simplify the camera move.
