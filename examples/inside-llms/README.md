# Inside a Language Model

A free, offline introduction to decoder-only Transformers for learners who can multiply, divide and read decimals. Allow about 51 minutes. The weather station, vocabulary and model parameters are invented. The sliders evaluate the actual formulas locally.

## Open in Tome

In the library, choose **Add a .course file** and select [the bundle](../examples.tome.inside-llms-1.0.0.course). Choose **Open it** at the unsigned draft prompt, then **Open**. The store catalogue is unchanged.

## Teaching guide

| Lesson | Learner task |
| --- | --- |
| 1 | Encode a radio bulletin and extend its prefix. |
| 2 | Look up embeddings, add position information, compute a dot product and mix rows. |
| 3 | Change two logits and investigate what softmax preserves. |
| 4 | Trace a query through a three-token causal mask. |
| 5 | Calculate one head and reverse its preference. |
| 6 | Assemble the block and the vocabulary readout. |
| 7 | Compare training losses and select a generalization test. |
| 8 | Sample a continuation and judge whether it is fit to broadcast. |

A useful stopping point comes before step 4 of lesson 5. Ask learners whether a weight of 0.731 means the word “by” will be generated next. Have them identify the two positions sharing the weight and explain what remains before the model can predict a token.

## Technical references

- [Vaswani et al., Attention Is All You Need, §§3.1–3.5](https://arxiv.org/pdf/1706.03762) covers the original architecture, scaled attention and positional encoding.
- [OpenAI’s GPT-2 model](https://github.com/openai/gpt-2/blob/master/src/model.py) illustrates pre-normalization, causal masking and the vocabulary readout. Its [sampling implementation](https://github.com/openai/gpt-2/blob/master/src/sample.py) divides logits by temperature.
- [Jurafsky and Martin, Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) covers tokenization, training, decoding and evaluation.
- [Su et al., RoFormer](https://arxiv.org/abs/2104.09864) describes rotary position embeddings. [SentencePiece](https://github.com/google/sentencepiece) documents the space marker used here.

## Rebuild from the repository root

```sh
node packages/cli/dist/index.js validate examples/inside-llms
node packages/cli/dist/index.js build examples/inside-llms --out examples
```

See [the review log](QA.md) for scope, findings and retests.
