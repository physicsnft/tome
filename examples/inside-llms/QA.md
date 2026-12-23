# Inside a Language Model · 1.0.0 review log

## Independent review before learner testing

Two separate agents inspected all eight lessons. The science reviewer checked causal masking, scaled attention, multi-head projection, pre-normalization, tokenization, training and decoding against the [technical references](README.md#technical-references). The arithmetic reviewer checked answer keys and evaluated 476 slider outputs at all 235 settings against independent calculations. The largest absolute difference before display rounding was 4.44 × 10⁻¹⁶.

| Lab | Settings | Output values checked |
| --- | ---: | ---: |
| Vector mixture | 21 | 42 |
| Two logits | 169 | 338 |
| Attention head | 13 | 52 |
| Loss | 20 | 20 |
| Temperature | 12 | 24 |

For the worked head, the scaled scores are 0 and 1. The exact output is (4/(1+e), 4e/(1+e)), approximately (1.075766, 2.924234). The loss at 0.25 is ln(4) ≈ 1.386294. The final two-token probability is 0.8 × 0.5 = 0.4. No scientific or arithmetic errors remained in the reviewed calculations.

## Authoring and review findings

| Where | Finding | Resolution |
| --- | --- | --- |
| Manifest | Uppercase tags failed validation. The first description also overstated the training activity. | Lowercased tags and described loss measurement. |
| All lessons | Initial validation warned that graded exercises lacked completion checkpoints. | Added eight checkpoints and verified the graded totals. |
| 2 | The numeric parser rejects a pasted Unicode minus. A decimal keypad can also lack a minus key. | Kept a negative product but made the answer positive. A first replacement tripped a repeated-number warning, so the final problem uses 2 × 7 + 3 × (−2) = 8. The player fix is documented below. |
| 3 | Rounded exponentials looked exact. | Marked approximations explicitly and explained positive integer powers. |
| 4 | The mask file was still missing during the first review pass. | Added the SVG and checked its six allowed and three blocked cells, text equivalent and offline rendering. |
| 5–6 | The isolated head omitted normalization and the ordering exercise omitted position information. | Stated the simplifications and included position vectors in the full model. |
| 5, 7 | Revealing the raw key would show more digits than requested. | Set rounded keys with 0.005 tolerance. The reviewer rechecked exact, displayed, rounded and adjacent hundredth inputs. |
| 7, 8 | At 320 px the probability label exceeded its column and the temperature slider obscured its label. | Shortened to “Target p” and “Temp. T” and rechecked screenshots. |
| 8 | A text answer was marked numeric, which could block completion. The token boundaries were implicit. | Accepted both noon and ▁noon and clarified the two input tokens. Verified both spellings and rejection of dusk. |
| Multiple choice | Generic hints left room for more specific correction. | Added individual explanations for all 13 distractors and had the maths reviewer check them. |

## Two fresh learner runs

After the initial reviews and fixes, two agents worked through the imported draft from the visible lessons without reading the answer keys. Both completed **8/8 lessons and 24/24 graded exercises**. They also tried all five interactive labs and the four review cards. Neither reported a blocker or page error.

- **Desktop, 1440 × 900, light.** The learner went offline after import and passed all graded activities on the first attempt. Reload retained the answers, library completion and review schedule.
- **Touch emulation, 360 × 720, dark.** The learner tried wrong answers, hints, matching, ordering and a flashcard retry. The completion screen survived reload. No horizontal page overflow appeared. This learner confirmed that the earlier dot-product question rejected the printed minus sign and accepted the keyboard hyphen.

| Learner observation | Course change or remaining limitation |
| --- | --- |
| Both learners needed the exponent rule before the shift question. | Added a worked comparison of both exponentials before the question. |
| The initial five-step ordering required seven and nine arrow taps respectively. | Combined tokenization and embedding into one input step. Four steps require at most six adjacent swaps. The follow-up added direct placement. |
| The desktop learner saw the exploration sliders reset after navigation or reload. | Each exercise specifies the values to try. The follow-up added persistence. |
| Desktop references were plain text. | Made all three references clickable and marked them optional and online. All required content works offline. |
| On mobile a retry produced “Card 5 of 5” in a four-card deck. | Confirmed the queue counts repeat turns. Explained this before the deck. The follow-up now distinguishes turns from unique cards. |

## Scope

All testing used isolated Chromium-based Brave sessions with Playwright, including simulated phone viewports. No physical phone, native app, Safari or Firefox was tested. The reviewers and learners were independent AI agents. The 51-minute duration is an estimate. The initial course review left the player unchanged. The follow-up below changed the player only. Store entries and platform keys were untouched.

## Final bundle retest

Tome CLI validation passed without warnings. All ten hashed files matched their sources and the manifest matched the template. After the learner-driven revisions, additional offline runs at 320 × 600 in light mode and 1366 × 870 in dark mode passed all 24 graded activities, the revised ordering, a flashcard retry, library completion, a simulated two-day review and reload after review. Both runs rendered the three external links without needing network access for the lessons. No page overflow or slider label overflow was detected in the final runs.

## Player follow-up

Two independent testers used the updated player offline in Brave at 320 × 600 with touch emulation and a dark theme, and 1366 × 870 with a light theme. A temporary copy of lesson 2 restored the negative-answer exercise to test the original failure. The distributed course is unchanged.

| Check | Result |
| --- | --- |
| Slider persistence | Both testers restored values and calculated outputs after navigation and reload. Desktop reset restored the defaults. Separate offline checks also restored geometry coordinates, a chemistry simulation parameter and music tempo. |
| Negative answers | Both accepted −4. Desktop rejected −4x and −2*2. Negative numeric prompts allow a keyboard with a minus key. |
| Ordering | Direct moves and adjacent moves preserved the expected sequence and graded correctly. At either boundary the disabled arrow originally lost keyboard focus. After the fix both testers confirmed focus followed the item to its position selector. |
| Flashcard retries | Mobile completed four cards with two retries. Desktop completed four with nine retries. Both showed four cards throughout, marked retries and counted turns separately. |
| Touch usability | The original 16 px slider hit area was narrow. The mobile retest measured 44 px on all three tested sliders. |

Both testers repeated all four checks against the final preview. No outstanding issue was reported in these runs.
