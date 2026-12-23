---
title: Strings
estimatedMinutes: 15
---

# Strings

A **string** is text. Strings go in quotes — single or double, it doesn't matter as long as they match.

```python
name = "Ada"
greeting = 'Hello'
```

## Combining strings

The `+` operator joins strings together:

```python
start = greeting + ", "
print(start + name + "!")
# Hello, Ada!
```

But mixing text and numbers with `+` is an error. Instead, use an **f-string**: put `f` before the opening quote and write expressions inside `{}`:

```python
age = 36
print(f"{name} is {age}.")
# Ada is 36.
print(f"Next: {age + 1}")
# Next: 37
```

:::tip
f-strings are the modern, readable way to build text in Python. Reach for them first.
:::

## Useful string operations

```python
s = "Hello, World"
print(len(s))       # 12
print("World" in s) # True
print(s.upper())
# HELLO, WORLD
print(s.lower())
# hello, world
print(s.replace(
    "World", "Python"
))
# Hello, Python
```

Count from zero to find a character. Index `-1` picks the last one. A slice like `[0:5]` starts at index 0 and stops just before index 5.

```python
print(s[0])    # H
print(s[-1])   # d
print(s[0:5])  # Hello
```

:::widget type="multiple-choice" id="q-slice"
prompt: What does `"Python"[1:4]` evaluate to?
options:
  - text: '`yth`'
    correct: true
    explanation: Indexes 1, 2, 3 — the end index is not included.
  - text: '`ytho`'
    explanation: The end index 4 is excluded.
  - text: '`Pyt`'
    explanation: Counting starts at 0, so index 1 is `y`.
hint: 'Indexes start at 0, and a slice stops just *before* its end index.'
explanation: 'Positions are 0 `P`, 1 `y`, 2 `t`, 3 `h`, 4 `o`, 5 `n`. A slice `[1:4]` starts at index 1 and stops before index 4, so it takes indexes 1, 2 and 3: `yth`. Here the slice contains 4 − 1 = 3 characters.'
:::

:::widget type="matching" id="q-string-ops"
prompt: Match each expression with its result.
pairs:
  - left: '`len("abc")`'
    right: '`3`'
  - left: '`"abc".upper()`'
    right: '`"ABC"`'
  - left: '`"abc"[-1]`'
    right: '`"c"`'
  - left: '`"a" + "bc"`'
    right: '`"abc"`'
hint: '`[-1]` counts from the end. Negative indexes start at −1, not −0.'
explanation: '`len` counts characters: 3. `.upper()` returns a new string in capitals: `"ABC"`. A negative index counts from the end, so `[-1]` is the last character, `"c"`. And `+` joins strings end to end: `"abc"`.'
:::

## Working with words

Use `split()` to turn a string into a list of words. A `for` loop takes one word at a time and runs the indented line for each one.

```python
line = "  red   blue "
words = line.split()
# ["red", "blue"]
result = ""
for word in words:
    result += word + "!"
print(result)  # red!blue!
```

After the first word, `result` holds `"red!"`. The second pass adds `"blue!"`. The final `print` runs once because it lines up with `for`.

## Exercise: initials

:::widget type="code-exercise" id="ex-initials"
language: python
prompt: |
  Write a function `initials(full_name)` that returns the initials in upper case, each followed by a dot.

  | Name | Expected initials |
  |---|---|
  | Ada Lovelace | `"A.L."` |
  | Grace Brewster Hopper | `"G.B.H."` |
  | alan turing | `"A.T."` |

  Names have two or three parts. Allow lower-case letters and extra spaces before, between or after the words.
starterCode: |
  def initials(full_name):
      # your code here
      pass


  print(initials("Ada Lovelace"))
tests:
  - name: Two-part name
    code: assert_equal(initials("Ada Lovelace"), "A.L.")
  - name: Three-part name
    code: assert_equal(initials("Grace Brewster Hopper"), "G.B.H.")
  - name: Lower-case input is capitalised
    code: assert_equal(initials("alan turing"), "A.T.")
  - name: Extra spaces
    hidden: true
    code: assert_equal(initials("  Linus   Torvalds "), "L.T.")
hints:
  - "`full_name.split()` gives you a list of the words — and it ignores extra spaces."
  - For each word, take `word[0].upper()`.
  - You can build the result with a loop and `+=`, adding a `"."` after each initial.
solution: |
  def initials(full_name):
      result = ""
      for word in full_name.split():
          result += word[0].upper() + "."
      return result


  print(initials("Ada Lovelace"))
explanation: '`split()` with no argument splits on any run of spaces and drops the empty pieces. Each word contributes its first letter, converted to upper case, followed by a dot. Return the result after the loop so that every word contributes.'
:::

:::checkpoint
:::
