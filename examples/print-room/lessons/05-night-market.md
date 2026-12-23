---
title: The night market commission
estimatedMinutes: 9
summary: Prepare a production ticket and defend your calculations.
---

# The night market commission

Friday morning. The organiser confirms the final order. The printer needs one ticket that covers every print and both inks. Keep these figures handy.

| Job detail | Agreed amount |
| --- | --- |
| Original sketch | 9 × 12 cm |
| Midnight on one sketch | 2 g |
| Final poster width | 36 cm |
| Posters for display | 18 |
| Extra test prints at final size | 2 |
| Teal to navy by weight | 3 : 2 |

The design stays the same. Use the same ink coverage as the sketch. Count only the listed prints.

:::widget type="table-input" id="ticket"
prompt: Complete the ticket. Use the whole number of prints including tests.
columns: [Amount]
rows: [Height in cm, Number of prints, Grams per print, Total grams]
cells:
  - [{ answer: 48 }]
  - [{ answer: 20 }]
  - [{ answer: 32 }]
  - [{ answer: 640 }]
hint: Divide 36 by 9. Use that factor once for height and twice for grams per print.
explanation: The factor is four, so the height is 48 cm. Each poster needs 16 times the original 2 g. Twenty prints at 32 g use 640 g.
:::

:::checkpoint
Check the total before passing the ticket to the mixing bench.
:::

## At the mixing bench

:::widget type="fill-blank" id="final-mix"
text: "One part weighs {{=128}} g. Weigh out {{=384}} g teal and {{=256}} g navy."
hint: Use the total for all twenty prints. The five parts are equal in weight.
explanation: Divide 640 by five. Three lots of 128 and two lots of 128 give the two colours. Their sum checks the ticket.
:::

:::widget type="numeric-input" id="late-order"
prompt: The organiser calls back for **five more** posters at the same size, with no extra tests. How many additional grams of **navy** do you need?
answer: 64
unit: g
hint: Multiply the grams per print by five, then take two fifths of that amount.
explanation: The extra run needs 160 g of Midnight. Each part weighs 32 g, so the two navy parts weigh 64 g.
:::

:::widget type="free-text" id="handover"
prompt: A new printer thinks quadrupling the width should quadruple the ink per print. Write a short handover explaining why the ticket uses a different factor. Include a way to check the mix.
grading: self
minLength: 30
modelAnswer: "The height grows fourfold too. Four rows of four sketches cover the poster, so we need sixteen times the ink per print. To check the mix, divide the teal weight by three and the navy weight by two. They should give the same part weight."
explanation: Check your explanation for two dimensions, a factor of sixteen and a test of the ratio.
:::

:::checkpoint
The posters are ready for collection.
:::

## Try a new brief

Sketch a 6 × 8 cm postcard. Plan a print 15 cm wide. With 4 g of Midnight on the original, how much would twelve larger copies use?

:::widget type="numeric-input" id="postcard" required=false
prompt: How many grams of Midnight do you need for the twelve postcards? This challenge is optional.
answer: 300
unit: g
hint: The scale factor is 15 divided by 6. Square it before multiplying by 4 and then by 12.
explanation: The factor is 2.5. Each 15 × 20 cm print takes 25 g, so the run takes 300 g. The mix is 180 g teal and 120 g navy.
:::

For another pass, revisit [the mixing bench](lesson:02-batch) or [the area rule](lesson:04-area#the-area-rule). Rate the cards in those lessons to bring them into course review.
