# Speech Emotion Recognition with Deep Convolutional Neural Networks (Issa, Demirci & Yazici, 2020)

- **Title:** Speech emotion recognition with deep convolutional neural networks
- **Author/Site:** Dias Issa, M. Fatih Demirci, Adnan Yazici — Biomedical Signal
  Processing and Control, Volume 59, May 2020, article 101894
- **Source URL:** https://www.sciencedirect.com/science/article/abs/pii/S1746809420300501 (DOI 10.1016/j.bspc.2020.101894)
- **Date accessed:** 2026-09-08 (page captured via the method-4 CDP procedure;
  `/tmp/opencode/ser-issa6.html`, 358 KB)

Captured from the ScienceDirect article page (abstract and highlights, verbatim).

---

## 1. Highlights (verbatim)

> • Sound files are represented effectively by combining various features.
> • The framework sets the new SOTA on two datasets for speech emotion recognition.
> • For the third dataset (EMO-DB), the framework obtains the second highest accuracy.
> • The advantages of the framework are its simplicity, applicability, and generality.

## 2. The abstract (verbatim)

> The speech emotion recognition (or, classification) is one of the most challenging topics
> in data science. In this work, we introduce a new architecture, which extracts
> mel-frequency cepstral coefficients, chromagram, mel-scale spectrogram, Tonnetz
> representation, and spectral contrast features from sound files and uses them as inputs
> for the one-dimensional Convolutional Neural Network for the identification of emotions
> using samples from the Ryerson Audio-Visual Database of Emotional Speech and Song
> (RAVDESS), Berlin (EMO-DB), and Interactive Emotional Dyadic Motion Capture (IEMOCAP)
> datasets. We utilize an incremental method for modifying our initial model in order to
> improve classification accuracy. All of the proposed models work directly with raw sound
> data without the need for conversion to visual representations, unlike some previous
> approaches. Based on experimental results, our best-performing model outperforms
> existing frameworks for RAVDESS and IEMOCAP, thus setting the new state-of-the-art. For
> the EMO-DB dataset, it outperforms all previous works except one but compares favorably
> with that one in terms of generality, simplicity, and applicability. Specifically, the
> proposed framework obtains 71.61% for RAVDESS with 8 classes, 86.1% for EMO-DB with 535
> samples in 7 classes, 95.71% for EMO-DB with 520 samples in 7 classes, and 64.3% for
> IEMOCAP with 4 classes in speaker-independent audio classification tasks.

## 3. What it teaches

- **Detecting emphasis, emotional tone, and vocal energy from raw audio**: a 1D
  convolutional neural network for speech-emotion classification.
- The input feature set named in the abstract: **mel-frequency cepstral coefficients,
  chromagram, mel-scale spectrogram, Tonnetz representation, and spectral contrast
  features** — combined as effective sound-file representations.
- The evaluation design: three public datasets (RAVDESS, EMO-DB, IEMOCAP); the paper's
  own reported results — 71.61% (RAVDESS, 8 classes), 86.1% (EMO-DB, 535 samples, 7
  classes), 95.71% (EMO-DB, 520 samples, 7 classes), 64.3% (IEMOCAP, 4 classes,
  speaker-independent) — with the claim of state-of-the-art on RAVDESS and IEMOCAP and
  second-highest accuracy on EMO-DB.

## 4. Facts (context, not restriction — correction on record)

- **Correction recorded (2026-09-08):** design.md's earlier M-12 entry described a
  *different* paper — a weighted-average ensemble of CNN-FCN / LSTM-FCN / GRU-FCN with
  "both local and long-term global contextual representations", AWGN augmentation, and
  five datasets (TESS, EMO-DB, RAVDESS, SAVEE, CREMA-D, 99.46 / 95.42 / 95.62 / 93.22 /
  90.47). A fresh method-4 capture of this exact DOI's page (the re-capture above) shows
  that none of that content appears on this page. The material file follows the primary
  source verbatim; the erroneous design.md entry was rewritten to match (see design.md
  grounding status).
- A packaged video editor that natively selects a "best take" by automated emotion
  classification does not exist to our knowledge; such selection would be a custom
  pipeline. This material documents the detection mechanism, not a packaged "best take"
  product.