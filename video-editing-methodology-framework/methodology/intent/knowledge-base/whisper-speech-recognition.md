# Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, OpenAI 2022)

- **Title:** Robust Speech Recognition via Large-Scale Weak Supervision
- **Author/Site:** Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey,
  Ilya Sutskever — OpenAI — arXiv:2212.04356
- **Source URL:** https://arxiv.org/abs/2212.04356
- **Date accessed:** 2026-09-08 (full paper text captured; `/tmp/whisper.txt`)

Captured from the paper's abstract, model section, and timestamp-related passages. All
quoted text is verbatim from the captured PDF text.

---

## 1. The abstract (verbatim)

> We study the capabilities of speech processing systems trained simply to predict large
> amounts of transcripts of audio on the internet. When scaled to 680,000 hours of
> multilingual and multitask supervision, the resulting models generalize well to standard
> benchmarks and are often competitive with prior fully supervised results but in a
> zero-shot transfer setting without the need for any fine-tuning. When compared to humans,
> the models approach their accuracy and robustness. We are releasing models and inference
> code to serve as a foundation for further work on robust speech processing.

## 2. Timestamp prediction (verbatim, from section 2.2 Model)

> After this, we specify whether to predict timestamps or not by including a
> <|notimestamps|> token for that case. At this point, the task and desired format is fully
> specified, and the output begins. For timestamp prediction, we predict time relative to
> the current audio segment, quantizing all times to the nearest 20 milliseconds which
> matches the native time resolution of Whisper models, and add additional tokens to our
> vocabulary for each of these. We interleave their prediction with the caption tokens: the
> start time token is predicted before each caption's text, and the end time token is
> predicted after.

## 3. Signal representation (verbatim, from section 2.2 Model)

> All audio is re-sampled to 16,000 Hz, and an 80-channel log-magnitude Mel spectrogram
> representation is computed on 25-millisecond windows with a stride of 10 milliseconds.

## 4. What it teaches

- **Scale as a substitute for labels**: systems "trained simply to predict large amounts of
  transcripts of audio on the internet," scaled to 680,000 hours of multilingual and
  multitask supervision, generalize well to standard benchmarks.
- **Zero-shot transfer** — competitive with prior fully supervised results "without the
  need for any fine-tuning," approaching human accuracy and robustness.
- **Segment-level timestamps**: the decoder predicts timestamp tokens interleaved with
  caption tokens — a **start time token before each caption's text and an end time token
  after** — quantized to the nearest 20 ms ("the native time resolution of Whisper
  models"). Timestamps are produced **per transcribed segment/caption, not per word**.
- The input representation: 16 kHz audio, 80-channel log-magnitude Mel spectrogram on
  25 ms windows with 10 ms stride.
- Transcription, translation, and language identification as capabilities of the same
  weak-supervision model.

## 5. Facts (context, not restriction)

- This is OpenAI's Whisper — **one ASR engine among several** in the knowledge base
  (FunClip, Vosk, HIVE's method offer alternatives).
- Timestamps are **segment-level (per caption), quantized to 20 ms — not word-level**.