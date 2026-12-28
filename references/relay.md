# Star Relay

Run from the skill directory after npm install. Use fresh output paths.

```sh
node --test scripts/*.test.cjs
python3 scripts/night_sound.py relay.wav relay
npm run render -- relay relay.mp4 relay.wav
```

![Six moments in the transfer](relay.jpg)

## Moving a prop between actors

Choose a point in each actor’s local drawing. Use anchor([x,y,rotation,scale],u,v) in scripts/transfer.cjs to transform that point into stage coordinates. Rotation is in radians. Apply the camera after the transfer. For nested poses, transform the inner point first.

```js
const {anchor,transfer}=require('./scripts/transfer.cjs')
const sender=n=>anchor([200+n,420,0,1],30,-20)
const receiver=n=>anchor([920-n,360,n/90,1],-50,10)
const prop=transfer(sender,receiver,90,144,86)
```

The last three numbers give release frame, landing frame and upward lift in stage pixels. Both poses must be evaluable one frame outside the flight. The curve uses those samples to match the moving endpoints. For a physical throw use a ballistic path and adjust the catch pose to absorb its velocity. This star floats.

| Frames | What to check |
|---|---|
| 0–47 | The first glance anticipates the approaching whale. |
| 48–94 | The hand dips and rises. The star leaves on 90 before the cut. |
| 95–131 | Follow the star. Draw its trail from earlier samples of the same path. |
| 132–181 | On 144 the star joins the moving forehead. The blink and ripple follow. |
| 182–214 | Give the smile a shot of its own. The departing star can leave frame. |
| 215–299 | Widen the foreground staging so the smaller whales read against open sky. |

When adapting scripts/relay.cjs, change the hand pose, receiving point, lens and sound cues together. Update scripts/relay.test.cjs for the new timing and speed budget. Watch both sides of each cut muted to catch silhouette overlaps. Coordinate tests cannot detect them.
