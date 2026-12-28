# Story Puppet 2.0 release checks

Decoded all 3,450 frames at 1920 × 1080 and 30 fps. Compared each frame in order against a fresh canvas render. The error column is the largest per-frame mean absolute difference across RGB channels on a 0–255 scale after H.264 encoding. For clips with effects, decoded the audio and checked duration and peak amplitude. The four silent clips are intended for narration.

| Film | Frames | Largest mean RGB error | Audio |
| --- | ---: | ---: | --- |
| court | 300 | 1.91 | Silent |
| dice | 300 | 1.76 | Silent |
| dog | 300 | 1.28 | Silent |
| hatch | 300 | 1.44 | Effects |
| journey | 300 | 1.65 | Effects |
| locked | 300 | 1.41 | Effects |
| mountain | 300 | 1.29 | Silent |
| nightline | 300 | 1.59 | Effects |
| relay | 300 | 1.65 | Effects |
| reply | 300 | 1.59 | Effects |
| signal | 300 | 1.66 | Effects |
| window | 150 | 1.04 | Effects |

The Hatchling MP4 matched the approved C preview byte for byte. Contact sheets and selected close-ups were reviewed visually. Automated comparisons check export fidelity. They cannot judge acting quality. Run npm test for motion, contact, framing and seek checks. Use the audit instructions in SKILL.md when changing a film. Earlier reference CSVs are historical studies.
