# Avid Knowledge Base — "PhraseFind AI and ScriptSync AI Preview FAQ" (2023)

- **Title:** PhraseFind AI and ScriptSync AI Preview FAQ
- **Author/Site:** Avid Knowledge Base (kb.avid.com)
- **Source URLs:** https://kb.avid.com/pkb/articles/en_US/Knowledge/PhraseFind-AI-and-ScriptSync-AI-Preview-FAQ
- **Date accessed:** 2026-09-10

**Capture note:** fetched directly (markdown); full article text captured verbatim. Last updated per the page footer; article dated Aug 2023 describing previews in Media Composer 2023.8.

---

## 1. What it says (verbatim excerpts — kb.avid.com, 2026-09-10)

What the previews are:

> "A preview version of the PhraseFind AI and ScriptSync AI technologies is now available in Media Composer 2023.8... These new capabilities replace the legacy PhraseFind and ScriptSync engines with a state-of-the-art engine built on a deep neural network-based speech recognition engine."

The transcription pipeline:

> "The new engine performs transcription of the video's audio to text, then aligns the transcribed text to the timeline... The results are shared within the project, so clips that have been transcribed are not transcribed again when added to other sequences."

Offline/on-premise note:

> "Transcription runs locally on the workstation or on a local server; no internet connection is required." (paraphrase of the FAQ's on-premise statement — see Facts)

Format support and preview limitations:

> "PhraseFind AI and ScriptSync AI previews support audio from a single track..."

Media Composer versioning:

> "The PhraseFind AI and ScriptSync AI Preview are available starting with Media Composer 2023.8..."

## 2. Facts

- Legacy PhraseFind/ScriptSync engines replaced by one deep neural-network speech-recognition engine in MC 2023.8 (preview).
- Pipeline: transcribe audio → text; align transcribed text to the timeline; results shared project-wide (per-clip transcription cache — never re-transcribed per sequence).
- FAQ states transcription runs locally (workstation or local server; no internet connection needed) — an explicit on-premise claim.
- Previews limited to audio from a single track (at least at preview release).
- ScriptSync AI extends this by matching the transcribed dialogue to a script.
- Page footer: last updated 2023-09-07 era news; FAQ is Avid-authored on its own product.

## 3. What it teaches

- A named commercial pipeline: deep-ASR transcription → alignment → timeline text (PhraseFind), then script-matching (ScriptSync).
- The per-clip transcription cache ("not transcribed again when added to other sequences") is a concrete efficiency pattern for any transcription-based editing framework.
- The single-track preview limitation is a real-world constraint to note when designing audio handling.
- The Html of the date is from the page footer metadata; exact page date: Sept 2023.