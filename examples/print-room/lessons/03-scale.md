---
title: A larger poster, the same shape
estimatedMinutes: 7
summary: Find a scale factor and detect distorted artwork.
---

# A larger poster, the same shape

The sketch measures **9 cm wide by 12 cm high**. The printer offers an 18 cm wide proof. You want the sun in the sketch to stay circular.

![The 9 by 12 sketch and an 18 by 24 proof with a circular sun and four equal tiles](assets/images/scale.svg)

Divide the new width by the old width to find the **scale factor**. Here it is $18/9 = 2$. Multiply the old height by that same factor to get $12 × 2 = 24$ cm. Scaling the two directions differently would turn the sun into an oval.

:::widget type="numeric-input" id="proof-height"
prompt: The next proof is 27 cm wide. How tall should it be?
unit: cm
answer: 36
hint: How many times does 9 fit into 27?
explanation: The width triples, so the height must triple too. Twelve times three gives 36 cm.
:::

:::widget type="ordering" id="proof-order"
prompt: Arrange these versions from smallest to largest scale factor relative to the original sketch. All dimensions are width × height.
items:
  - "4.5 × 6 cm"
  - "9 × 12 cm"
  - "13.5 × 18 cm"
  - "36 × 48 cm"
hint: Compare each width with 9 cm. A factor can be less than one.
explanation: The scale factors are 0.5, 1, 1.5 and 4.
:::

## Will it fit?

The frame has a 30 × 36 cm opening. The poster must stay upright and fully visible. Scaling the width to 30 cm would make the height 40 cm. Try using the height as the limit instead.

:::widget type="multiple-choice" id="fit"
prompt: Which is the largest undistorted print that fits the opening?
options:
  - { text: "30 × 36 cm", explanation: "Check whether the width and height grew by the same factor." }
  - { text: "27 × 36 cm", correct: true }
  - { text: "18 × 24 cm", explanation: "This fits, but there is room to grow." }
  - { text: "30 × 40 cm", explanation: "The top and bottom would be cropped." }
hint: Compare the two limits, 30 divided by 9 and 36 divided by 12. Use the smaller factor.
explanation: The height allows a factor of three. That leaves 3 cm of spare width, or 1.5 cm on each side when centred.
:::

:::checkpoint
The client approves the proof. Now work out how much ink a larger print takes.
:::
