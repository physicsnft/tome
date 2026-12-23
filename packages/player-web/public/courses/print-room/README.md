# The Print Room

A beginner course in ratios, scale and area. In five lessons, learners turn a sketch into a poster, calculate a two-colour ink mix and prepare a production ticket for a night market. Allow about 35 minutes. Learners need multiplication and division. No equipment or internet connection is needed once the course is installed.

## Try it

In the Tome library, choose **Add a .course file** and select [the course](../examples.tome.print-room-1.0.0.course). This example is an unsigned draft. Choose **Open it** to add it, then **Open** to start.

## Teach with it

Ask learners to predict what happens to ink use when a poster doubles in width and height. Return to their predictions after lesson four. On the final ticket, look for a height of 48 cm, 20 prints at 32 g each, and a 640 g mix of 384 g teal and 256 g navy. The extra order needs 64 g more navy.

For the written handover, ask learners to compare their own reasoning with the model. A good answer explains why both dimensions matter and offers a way to verify the ratio. The postcard challenge is optional. The two flashcard decks introduce six cards for spaced review.

## Edit and rebuild

From the repository root, after building the CLI, run these commands to preview and rebuild respectively.

```sh
node packages/cli/dist/index.js preview examples/print-room
node packages/cli/dist/index.js build examples/print-room --out examples
```

Change the manifest ID for an independent course. To update the same course, increment the version and preserve the IDs of unchanged exercises. Give a replaced exercise a new ID so an earlier answer cannot count toward it.
