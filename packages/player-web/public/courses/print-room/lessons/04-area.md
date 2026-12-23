---
title: Count the tiles
estimatedMinutes: 7
summary: Connect linear scale to area and ink coverage.
---

# Count the tiles

The printer weighs the ink used on a single 9 × 12 cm sketch. It takes **2 g**. If the width and height both double, will 4 g be enough?

![Four sketch-sized tiles fit inside a print with twice the width and height](assets/images/scale.svg)

Two tiles fit across and two fit down. The proof covers $2 × 2 = 4$ times the original area, so it takes **8 g** at the same coverage.

## The area rule

If every length grows by a factor $k$, the new area is $k^2$ times the original. The width contributes one factor and the height contributes another.

:::widget type="slider-explore" id="area-lab"
params:
  - { name: k, label: Scale factor, min: 0.5, max: 5, step: 0.5, default: 2 }
outputs:
  - { label: Width, expr: "9*k", precision: 1, suffix: " cm" }
  - { label: Area factor, expr: "k*k", precision: 2 }
  - { label: Ink per print, expr: "2*k*k", precision: 1, suffix: " g" }
caption: Set the factor to 0.5. How many small prints can you make with the ink for one original?
:::

:::widget type="fill-blank" id="triple"
text: 'At triple size, {{=3}} tiles fit across and {{=3}} fit down. Each print uses {{=9}} times the area and {{=18}} g of ink.'
hint: Multiply the tile count by 2 grams.
explanation: A 27 × 36 cm print contains nine sketch-sized rectangles. Each accounts for 2 g of ink.
:::

:::widget type="numeric-input" id="inverse"
prompt: An enlarged print uses 32 g. The original used 2 g. By what factor did the **width** grow?
answer: 4
hint: First find the area factor. What number multiplied by itself gives that factor?
explanation: The area factor is 16. Four rows of four tiles give that area.
:::

:::tip title="Our studio model"
For this job, the same fraction of each poster is inked and each square centimetre gets the same thickness of ink. We will count spare prints separately. A new design or a different paper would call for a new test.
:::

:::widget type="multiple-choice" id="coverage"
prompt: Which change would make the original 2 g test unreliable for predicting ink use?
options:
  - { text: "Printing ten identical copies" }
  - { text: "Replacing the small sun with a solid background of Midnight", correct: true }
  - { text: "Rotating the whole design by a quarter turn" }
hint: Which change alters the fraction covered by ink?
explanation: A full background needs more ink per sheet. Rotation leaves the inked area unchanged.
:::

:::checkpoint
You have the two factors for the job. Scale lengths once and scale area twice.
:::

:::widget type="flashcards" id="area-cards"
spaced: true
cards:
  - { front: "How do you calculate the width scale factor?", back: "Divide the new width by the old width, using the same units." }
  - { front: "All lengths grow by 5. What happens to area?", back: "It grows by a factor of 25." }
  - { front: "The area drops to one quarter. What happens to width at the same shape?", back: "The width halves." }
:::
