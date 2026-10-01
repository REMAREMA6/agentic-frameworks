# Vosk Speech Recognition Toolkit (alphacep/vosk-api)

- **Title:** Vosk Speech Recognition Toolkit — offline open-source speech recognition
- **Author/Site:** alphacep — github.com/alphacep/vosk-api
- **Source URL:** https://github.com/alphacep/vosk-api
- **Date accessed:** 2026-09-08 (README captured)

Captured from the repository README. Scope: Vosk's positioning (offline, small models,
streaming), language/binding coverage, and device scale.

---

## 1. README (verbatim)

> Vosk is an offline open source speech recognition toolkit. It enables speech recognition
> for 20+ languages and dialects - English, Indian English, German, French, Spanish,
> Portuguese, Chinese, Russian, Turkish, Vietnamese, Italian, Dutch, Catalan, Arabic,
> Greek, Farsi, Filipino, Ukrainian, Kazakh, Swedish, Japanese, Esperanto, Hindi, Czech,
> Polish. More to come.

> Vosk models are small (50 Mb) but provide continuous large vocabulary transcription,
> zero-latency response with streaming API, reconfigurable vocabulary and speaker
> identification.

> Speech recognition bindings implemented for various programming languages like Python,
> Java, Node.JS, C#, C++, Rust, Go and others.

> Vosk supplies speech recognition for chatbots, smart home appliances, virtual assistants.
> It can also create subtitles for movies, transcription for lectures and interviews.

> Vosk scales from small devices like Raspberry Pi or Android smartphone to big clusters.

Documentation: https://alphacephei.com/vosk (from the README).

## 2. What it teaches

- **Offline / on-device speech recognition** — no cloud dependency, for 20+ languages and
  dialects.
- **Small (~50 MB) models** with continuous large-vocabulary transcription, a
  **streaming / zero-latency API**, reconfigurable vocabulary, and speaker identification.
- Use cases named by the README include creating **subtitles for movies** and transcribing
  lectures/interviews — i.e., an alternative engine for the ASR→timed-text step of video
  editing.
- Device scale: from Raspberry Pi / Android smartphones to big clusters.

## 3. Facts (context, not restriction)

- This is a distinct ASR toolkit from Whisper (M-5) and FunASR/Paraformer (M-8). Recorded
  as a tool-level source; design.md's M-9 entry names offline/low-footprint streaming ASR,
  speaker identification, and vocabulary reconfiguration as the addressed dimensions.