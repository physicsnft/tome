---
title: Inside an Animal Cell
estimatedMinutes: 18
summary: Six parts worth knowing, and what each one does.
---

# Inside an Animal Cell

A cell is not a bag of soup. It has structures — **organelles** — each doing a particular job, in the same way the rooms of a house are not interchangeable.

:::widget type="hotspot" id="cell-tour"
image: assets/images/animal-cell.svg
alt: An animal cell with a large central nucleus, two folded mitochondria, green stacked sacs, purple membranes with dark dots, a pale vacuole and two pink lysosomes.
prompt: Select each outlined structure to discover its job. With a keyboard, use Tab and Enter.
outline: always
regions:
  - id: nucleus
    label: Nucleus
    description: Holds the DNA. The dark circle inside it is the nucleolus, where ribosomes are assembled.
    shape: circle
    at: [41.25, 46.7, 17.5]
  - id: mitochondrion
    label: Mitochondrion
    description: Releases energy from sugar. The folds inside increase the surface area where that happens.
    shape: circle
    at: [74, 33, 11]
  - id: golgi
    label: Golgi apparatus
    description: Packages proteins and ships them where they are needed.
    shape: rect
    at: [66.5, 66, 18, 12.5]
  - id: er
    label: Endoplasmic reticulum
    description: A folded network of membranes. The dots on it are ribosomes, where proteins are built.
    shape: polygon
    at: [35, 70, 43, 76, 52, 78, 61, 74, 68, 66, 70, 59, 67, 55, 62, 64, 56, 68, 48, 69, 37, 64]
  - id: vacuole
    label: Vacuole
    description: Stores water and waste. Small in animal cells; huge in plant cells.
    shape: circle
    at: [22.5, 33.3, 9]
  - id: lysosome
    label: Lysosome
    description: Contains enzymes that break down worn-out parts of the cell.
    shape: circle
    at: [59, 23, 5]
:::

*Diagram by Tome · CC BY-SA 4.0*

:::widget type="hotspot" id="cell-explore"
image: assets/images/animal-cell.svg
alt: The animal cell from the tour.
prompt: Click the **nucleus** — the large round structure that holds the cell's DNA.
outline: hover
regions:
  - id: nucleus
    label: Nucleus
    shape: circle
    at: [41.25, 46.7, 17.5]
  - id: mitochondrion
    label: Mitochondrion
    shape: circle
    at: [74, 33, 11]
  - id: vacuole
    label: Vacuole
    shape: circle
    at: [22.5, 33.3, 9]
  - id: golgi
    label: Golgi apparatus
    shape: rect
    at: [66.5, 66, 18, 12.5]
answer:
  kind: click
  accept: [nucleus]
hint: 'It is the biggest round shape, and it has a darker dot inside it.'
explanation: 'The nucleus is the large round body near the centre, wrapped in its own membrane. The dark dot inside it is the nucleolus — no other organelle has one, so that dot is the quickest way to confirm you have the right structure.'
:::

:::note title="Why the folds matter"
Several organelles are folded, stacked or branched. That is not decoration: folding packs a large surface into a small volume, and surface area is where chemistry happens.
:::

## Which one does the job?

:::widget type="hotspot" id="cell-energy"
image: assets/images/animal-cell.svg
alt: The same animal cell diagram.
prompt: Which organelle releases energy from sugar? Click it.
outline: hover
regions:
  - id: nucleus
    label: Nucleus
    shape: circle
    at: [41.25, 46.7, 17.5]
  - id: mitochondrion-right
    label: Mitochondrion
    shape: circle
    at: [74, 33, 11]
  - id: mitochondrion-left
    label: Mitochondrion
    shape: circle
    at: [31, 78, 9]
  - id: golgi
    label: Golgi apparatus
    shape: rect
    at: [66.5, 66, 18, 12.5]
answer:
  kind: click
  accept: [mitochondrion-right, mitochondrion-left]
hint: There are two of them in this cell, and either one is a correct answer.
explanation: 'Mitochondria break sugar down in a process called respiration, and the folds you can see inside them are where it happens — more folds, more surface, more energy. That is why a muscle cell can hold thousands of them while a skin cell has far fewer.'
:::

## Label four structures

:::widget type="hotspot" id="cell-label"
image: assets/images/animal-cell.svg
alt: The same animal cell diagram, to be labelled.
prompt: Tap a label, then tap the matching outline. Use the upper of the two mitochondria.
outline: always
showLabels: after
regions:
  - id: nucleus
    label: Nucleus
    description: large round body with a dark dot
    shape: circle
    at: [41.25, 46.7, 17.5]
  - id: mitochondrion
    label: Mitochondrion
    description: upper oval with internal folds
    shape: circle
    at: [74, 33, 11]
  - id: golgi
    label: Golgi apparatus
    description: stack of green flattened sacs
    shape: rect
    at: [66.5, 66, 18, 12.5]
  - id: vacuole
    label: Vacuole
    description: pale round sac on the left
    shape: circle
    at: [22.5, 33.3, 9]
answer:
  kind: label
explanation: 'Each of the four has a shape you can recognise without a label — the nucleus by its nucleolus, the mitochondrion by its folds, the Golgi as a stack of flattened sacs, the vacuole as a plain fluid-filled sac. Those shapes, not their positions, are what carry over to the next cell diagram you meet.'
hint: 'Start with the two you already know, the nucleus and the mitochondrion. The Golgi is the one that looks like a stack of flattened sacs.'
:::

:::widget type="matching" id="cell-jobs"
prompt: Match each organelle to its job.
pairs:
  - left: Nucleus
    right: Stores the DNA
  - left: Mitochondrion
    right: Releases energy from sugar
  - left: Ribosome
    right: Builds proteins
  - left: Lysosome
    right: Breaks down worn-out parts
hint: 'The dark dots on the purple membranes are ribosomes. Think about what they build from the instructions in DNA.'
explanation: 'Each job follows from the structure. The nucleus holds the DNA, the instructions; ribosomes read a copy of those instructions and build the protein; mitochondria supply the energy all of that costs; lysosomes are bags of enzymes that digest what is worn out.'
:::

:::checkpoint
You can find your way around a cell. Next: a plant organ, in cross-section.
:::
