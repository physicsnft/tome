---
title: Punnett Squares
estimatedMinutes: 17
summary: Predicting offspring, one grid at a time.
---

# Punnett Squares

For the traits below, each parent passes on one copy of a gene. Different versions of a gene are called **alleles**. A **Punnett square** shows the possible pairs of alleles, or **genotypes**. Each square is equally likely for each offspring.

In pea plants, purple flowers (**P**) are dominant over white (**p**). A plant needs two copies of **p** to be white.

## One parent's alleles across the top, the other's down the side

:::widget type="table-input" id="punnett-heterozygous-choices"
prompt: |
  Both parents are **Pp**. Choose the genotype in each square. Count the uppercase **P** alleles to tell the choices apart.
caption: Pp × Pp
mode: choose
options: ["PP (2 P)", "Pp (1 P)", "pp (0 P)"]
columns: ["P", "p"]
rows: ["P", "p"]
cells:
  - - { answer: "PP (2 P)" }
    - { answer: "Pp (1 P)" }
  - - { answer: "Pp (1 P)" }
    - { answer: "pp (0 P)" }
hint: Each cell combines the letter above it with the letter to its left.
explanation: "Three of the four are purple (PP, Pp, Pp) and one is white (pp) — the classic 3 : 1 ratio."
:::

:::widget type="numeric-input" id="punnett-ratio"
prompt: Out of those four squares, how many give a **white** flower?
answer: 1
explanation: Only pp. Every square with at least one P is purple, because P is dominant.
hint: 'A flower is white only if it has no P at all.'
:::

## A cross with a known parent

:::widget type="table-input" id="punnett-test-cross-choices"
prompt: |
  A purple plant of unknown type is crossed with a white one (**pp**). Suppose the purple parent is **Pp**. Fill in the grid.
caption: Pp × pp
mode: choose
options: ["PP (2 P)", "Pp (1 P)", "pp (0 P)"]
columns: ["P", "p"]
rows: ["p", "p"]
cells:
  - - { answer: "Pp (1 P)" }
    - { answer: "pp (0 P)" }
  - - { answer: "Pp (1 P)" }
    - { answer: "pp (0 P)" }
explanation: "Each offspring has a 50% chance of being white. A single white flower tells us the purple parent passed on p. This way of revealing a hidden allele is called a test cross."
hint: 'The white parent can only give p, so every cell gets a p from the left. What differs is the letter from above.'
:::

:::widget type="multiple-choice" id="punnett-testcross-q"
prompt: If the unknown purple parent had been **PP** instead, what would the offspring have looked like?
options:
  - text: All purple
    correct: true
    explanation: Every offspring gets a P from that parent, so every one is purple.
  - text: Half purple, half white
    explanation: 'Half and half is what a **Pp** parent produces, as in the grid you just filled in. A PP parent has no p to pass on.'
  - text: All white
    explanation: 'For a white child, both alleles must be p. A PP parent cannot give a p at all, so no child can be white.'
hint: 'A PP parent has no p to give. What does every child receive from it?'
explanation: 'This is why the test cross works. A PP parent can only pass on P, so no child can be white — if even one white offspring appears, the purple parent must have been Pp.'
:::

## Blood groups: three alleles, four groups

Not every trait is two alleles. Human ABO blood group has three — **A** and **B** are co-dominant, **O** is recessive.

:::widget type="table-input" id="blood-groups"
prompt: One parent is **AO**, the other **BO**. Combine the row and column letters to write each possible *genotype*.
caption: AO × BO
columns: ["A", "O"]
rows: ["B", "O"]
cells:
  - - { answer: "AB", alternatives: ["BA"] }
    - { answer: "BO", alternatives: ["OB"] }
  - - { answer: "AO", alternatives: ["OA"] }
    - { answer: "OO" }
hint: Combine the letters as before; order does not matter here.
explanation: Each child has a one-in-four chance of each blood group. Siblings can share a blood group, even when the grid has four different outcomes.
:::

:::widget type="table-input" id="blood-phenotypes"
prompt: Now the blood group each of those genotypes gives. Choose from the options.
mode: choose
options: ["A", "B", "AB", "O"]
caption: Blood group for each genotype
columns: ["AB", "BO", "AO", "OO"]
cells:
  - - { answer: "AB" }
    - { answer: "B" }
    - { answer: "A" }
    - { answer: "O" }
explanation: O is recessive, so it only shows when both copies are O. A and B are co-dominant, so together they give AB rather than one masking the other.
hint: 'O only shows when it is the only allele present. A and B both show when both are present.'
:::

:::checkpoint
You can predict offspring from a cross, and read a ratio back from a grid. That is the working core of basic genetics.
:::
