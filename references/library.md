# Building episodes with the library

For acting, try the Movement cards in the offline catalogue. Search for `present` to preview a presenter following a cue. Read [the movement guide](movement.md) before adapting a walk, handoff or jump.

Try `shoulderLine` for a wave, `reach` for a moving hand target, `elbowTo` for a two-segment bend and `framing` for an action shot. Each has a motion preview and a copyable example. The [framing guide](arms-and-framing.md) shows how to use them in a new shot.

Start from the story's needs. Mark each shot as an existing setup, a variation or a new drawing. Write down the characters, place, action, point of attention and any object that changes hands. Search before drawing.

Open Catalogue.html offline or run the following commands from the skill folder.

```sh
npm run search -- technology
node scripts/library.cjs greenhouse egg
node scripts/library.cjs --show keeper
node scripts/library.cjs --code panelGrid
```

Search matches every word across names, categories, IDs, tags and module names. Load only the matching descriptions and the signatures or source sections needed for this shot. The HTML includes the thumbnails, so avoid feeding its contents into a model.

## Use the components

The IDs point to the source functions. Use the snippets inside a CommonJS module in scripts/. The drawing stage is 1280 × 720 with 1920 × 1080 output. Keep transforms local. Cast cards can include alternate outfits or poses of the same rig. Tool cards show a scene in which the tool is useful. Sound cards give a command to run separately from the project root.

For an existing set or drawing, call resolve(id) with its original arguments. For a framed demonstration, use example(id). For a shot sequence, the following module can be registered in scripts/catalog.cjs.

```js
const {compile}=require('./director.cjs')
const {resolve}=require('./library.cjs')
module.exports=compile(`
7.5 grid stripes reveal | Where is the pattern? | Eight rows
7.5 compare checker score | Try a different picture | Watch the cost
`,{grid:resolve('panelGrid'),compare:resolve('panelCompare')})
```

Each line gives seconds, layout, subject and action followed by optional heading and detail separated by vertical bars. Blank lines and lines starting with # are ignored. Duration rounds to the nearest frame at 30 fps. The layout receives n (local frame), global (episode frame), frames (shot duration), index, start, end (exclusive), layout, subject, action, title and note. Provide a drawing function for every layout. The example panels use the Pixel Post data and assume 225 frames. For new topics, supply the actual model, update the labels and verify the pictures against the narration. Use normalized progress for variable-length shots.

## Extend the collection

1. Keep production-specific voices, scripts and likenesses in the episode project. Promote only reusable original parts. Keep channel names, fonts, palettes and special costume rules separate from shared motion and timing.
2. Export the drawing from its module. For existing scene collections use a non-enumerable assets property so renderers see only the scene names. Register an entry in scripts/library.cjs such as `prop('my-props',[['keyRing','Key ring','door metal lock',[640,360]]])`. A row takes ID, display name, search tags, example arguments, optional preview [x,y,scale] and optional exported member name. Keep IDs unique and valid as JavaScript variable names. Add new scenes to both catalog.cjs and the Scenes list.
3. Run npm test and npm run catalogue. Open the new card, check its framing and run its snippet. Review the shot before and after each cut. Check the first and last frame, contact, gaze, legibility, sound timing and continuity. Keep longer episodes in independent scene files so revisions only touch the affected section.
4. For comparisons, log time and source counts for new artwork separately from shot assembly. Record search, fixes and review time. Keep rendering in its own column.
