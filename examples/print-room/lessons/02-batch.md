---
title: Mix exactly enough
estimatedMinutes: 7
summary: Find the weight of one part and scale a recipe.
---

# Mix exactly enough

A proof is a test print. The printer wants **40 g** of Midnight for proofs. Imagine splitting that weight between the five circles in the [original recipe](lesson:01-parts).

Each circle gets $40 / 5 = 8$ grams. Three circles of teal give 24 g. Two circles of navy give 16 g. Check the total before touching the ink.

:::widget type="slider-explore" id="balance"
params:
  - { name: part, label: Grams per part, min: 1, max: 25, default: 8, step: 1 }
outputs:
  - { label: Teal, expr: "3*part", precision: 0, suffix: " g" }
  - { label: Navy, expr: "2*part", precision: 0, suffix: " g" }
  - { label: Total, expr: "5*part", precision: 0, suffix: " g" }
caption: Find a setting that makes 80 g. Halve the weight of each part. What happens to the total and the share of each colour?
:::

:::widget type="table-input" id="batches"
prompt: Complete the mixing tickets in grams. Each batch uses the same 3 to 2 recipe.
columns: [Teal, Navy, Total]
cells:
  - ["12", { answer: 8 }, { answer: 20 }]
  - [{ answer: 45 }, "30", { answer: 75 }]
  - [{ answer: 54 }, { answer: 36 }, "90"]
hint: Divide a known colour by its number of parts, or divide a known total by five.
explanation: The parts weigh 4 g, 15 g and 18 g respectively. Each row sums to its total.
:::

## A tempting shortcut

You have 24 g of teal and 16 g of navy. Adding 5 g of each gives 29 g and 21 g. The difference stays at 8 g, but the colour changes. The new batch weighs 50 g, so a correct part would weigh 10 g.

:::widget type="multiple-choice" id="same-colour"
multiple: true
prompt: Which batches keep the Midnight recipe? Choose every match.
options:
  - { text: "30 g teal and 20 g navy", correct: true }
  - { text: "29 g teal and 21 g navy", explanation: "Equal additions change the shares." }
  - { text: "9 g teal and 6 g navy", correct: true }
  - { text: "20 g teal and 30 g navy", explanation: "The colours are reversed." }
hint: Divide the teal by three and the navy by two. Do you get the same part weight?
explanation: A 10 g part and a 3 g part both work.
:::

:::checkpoint
You can now prepare Midnight from a total weight or from the amount of one colour.
:::

:::widget type="flashcards" id="ink-cards"
spaced: true
cards:
  - { front: "How do you find one part from the total?", back: "Divide the total by the sum of the ratio numbers." }
  - { front: "How much of a 3 : 2 mix is the second colour?", back: "Two fifths, or 40%." }
  - { front: "What keeps a ratio unchanged?", back: "Multiply both amounts by the same positive factor." }
:::
