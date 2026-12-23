---
title: The Pin
estimatedMinutes: 20
summary: A piece that cannot move without exposing something worse.
---

# The Pin

A bishop, rook or queen can **pin** a piece to a more valuable piece behind it. Moving off the line exposes the piece behind. When that piece is the king, the pin is **absolute**. Any move that leaves the king in check is illegal.

:::widget type="board" id="pin-demo"
prompt: |
  The bishop on b5 pins the knight on c6 against the king on e8. The knight cannot move.

  Click the pinned piece.
rows: 8
cols: 8
pieces:
  - { at: b5, glyph: "♗" }
  - { at: c6, glyph: "♞" }
  - { at: e8, glyph: "♚" }
  - { at: e1, glyph: "♔" }
marks:
  - { at: b5, to: e8, kind: arrow, color: red }
answer:
  kind: square
  accept: [c6]
hint: 'Follow the red arrow from the bishop. Which piece stands between it and the king?'
explanation: 'The knight on c6 sits on the bishop''s diagonal with the king behind it. Moving it would expose the king to check, which is illegal, so the knight is frozen. A knight always leaves the diagonal when it moves. Other pieces can sometimes stay on the line.'
:::

:::widget type="board" id="pin-along-file"
prompt: Black pins the white rook to its king. Move the white rook to capture the attacker.
rows: 8
cols: 8
pieces:
  - { at: e1, glyph: "♔" }
  - { at: e2, glyph: "♖" }
  - { at: e7, glyph: "♜" }
  - { at: h8, glyph: "♚" }
answer:
  kind: move
  accept: [e2e7]
hint: Which squares can the rook reach while staying on the e-file?
explanation: 'Rxe7 removes the threat. The rook could also slide to e3, e4, e5 or e6 and still shield the king. Moving sideways would expose the king to check.'
:::

## Pin it

:::widget type="board" id="pin-puzzle-1"
prompt: White to move. Pin the knight to the queen.
rows: 8
cols: 8
pieces:
  - { at: c1, glyph: "♗" }
  - { at: g1, glyph: "♔" }
  - { at: f6, glyph: "♞" }
  - { at: h8, glyph: "♚" }
  - { at: d8, glyph: "♛" }
  - { at: h7, glyph: "♟" }
answer:
  kind: move
  accept: [c1g5, c1-g5]
hint: Which diagonal runs through the knight to the queen?
explanation: 'Bg5 puts the bishop on the diagonal g5–f6–e7–d8, with the knight in front of the queen. This pin is *relative*: the knight is allowed to move, but if it does, Bxd8 wins the queen. Black now has to spend moves defending against it.'
:::

## Exploit the pin

A knight pinned to its king cannot run. Count the defenders, then see whether you can bring another attacker into play.

:::widget type="board" id="pin-puzzle-2"
prompt: White to move. The knight on c6 is pinned against the king. Move the queen to a safe square where it attacks c6 diagonally.
rows: 8
cols: 8
pieces:
  - { at: b5, glyph: "♗" }
  - { at: d1, glyph: "♕" }
  - { at: g1, glyph: "♔" }
  - { at: c6, glyph: "♞" }
  - { at: e8, glyph: "♚" }
  - { at: b7, glyph: "♟" }
answer:
  kind: move
  accept: [d1d5, d1-d5, d1f3, d1-f3]
hint: 'Trace the diagonal from c6 through d5, e4 and f3. Which of those squares can the queen reach from d1?'
explanation: 'The pinned knight cannot run. After Qd5 or Qf3 it has two attackers against one defender, the b7 pawn. For example, after Qd5 Kf8, White can play Bxc6 bxc6 Qxc6, trading a bishop for a knight and winning a pawn. Piling up on a pinned piece is the standard way to cash in a pin.'
:::

:::widget type="multiple-choice" id="pin-absolute"
prompt: What makes a pin *absolute*?
options:
  - text: The pinned piece is a queen
    explanation: 'A queen can be pinned too, but which piece is pinned does not decide whether it may move. What matters is the piece standing *behind* it.'
  - text: The king is behind the pinned piece, so exposing it to check would be illegal
    correct: true
  - text: The pinning piece is defended
    explanation: 'Protecting the pinning piece changes how dangerous the pin is, not whether the pinned piece may legally move.'
hint: '*Absolute* means the rules, not just good sense, forbid the move.'
explanation: 'An absolutely pinned piece must keep its king safe. It can sometimes move along the line or capture the attacker. Against any other piece the pin is *relative*. The move is allowed, just costly — like the knight pinned to the queen in the puzzle above.'
:::

:::checkpoint
Look for two targets within reach of one piece, then scan the lines leading to both kings for pins.
:::
