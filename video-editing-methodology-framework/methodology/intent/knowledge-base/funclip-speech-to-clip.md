# FunClip — open-source, accurate and easy-to-use video clipping tool (FunASR family)

- **Title:** FunClip (FunASR-powered video transcription, subtitle generation, and
  LLM-assisted clipping tool with a local Gradio UI)
- **Author/Site:** Alibaba TONGYI Speech Lab / FunAudioLLM family —
  github.com/modelscope/FunClip
- **Source URL:** https://github.com/modelscope/FunClip
- **Date accessed:** 2026-09-08 (README captured; FunClip v2.2.1 era, 2026)

Captured from the repository README. Scope: what FunClip does (ASR → text/speaker → clip),
its model stack, and the speech→edit pipeline it demonstrates. All quoted text is verbatim
from the README (the source's decorative emoji characters are omitted here).

---

## 1. Tagline and opening (verbatim)

> **<p align="center"> ⚡ Open-source, accurate and easy-to-use video clipping tool </p>**
> **<p align="center"> 🧠 Explore LLM based video clipping with FunClip </p>**

> **FunClip** is a fully open-source, locally deployed automated video clipping tool. It
> leverages Alibaba TONGYI speech lab's open-source FunASR Paraformer series models to
> perform speech recognition on videos. Then, users can freely choose text segments or
> speakers from the recognition results and click the clip button to obtain the video clip
> corresponding to the selected segments (Quick Experience Modelscope / HuggingFace).

## 2. Highlights (verbatim, complete)

> - Try AI clipping using LLM in FunClip now. (source line opens with a flame emoji)
> - FunClip integrates Alibaba's open-source industrial-grade model Paraformer-Large, which
>   is one of the best-performing open-source Chinese ASR models available, with over 13
>   million downloads on Modelscope. It can also accurately predict timestamps in an
>   integrated manner.
> - FunClip incorporates the hotword customization feature of SeACo-Paraformer, allowing
>   users to specify certain entity words, names, etc., as hotwords during the ASR process
>   to enhance recognition results.
> - FunClip integrates the CAM++ speaker recognition model, enabling users to use the
>   auto-recognized speaker ID as the target for trimming, to clip segments from a specific
>   speaker.
> - The functionalities are realized through Gradio interaction, offering simple
>   installation and ease of use. It can also be deployed on a server and accessed via a
>   browser.
> - FunClip supports multi-segment free clipping and automatically returns full video SRT
>   subtitles and target segment SRT subtitles, offering a simple and convenient user
>   experience.

## 3. The clip workflow (verbatim)

> - Step1: Upload your video file (or try the example videos below)
> - Step2: Copy the text segments you need to 'Text to Clip'
> - Step3: Adjust subtitle settings (if needed)
> - Step4: Click 'Clip' or 'Clip and Generate Subtitles'

Command line (verbatim): `python funclip/videoclipper.py --stage 1 --file <video>
--output_dir ./output` recognizes and writes recognition results plus the entire SRT file;
`--stage 2` clips to the segments matching `--dest_text` with `--start_ost`/`--end_ost`
offsets and `--output_file`.

## 4. Speaker labels and diarization (verbatim, from the MOSS section)

> MOSS performs segmentation and speaker diarization end to end. Its `spkS01`, `spkS02`,
> ... values are anonymous speaker labels within the current recording; the model does not
> identify a known person, verify an enrolled voiceprint, or guarantee label continuity
> across separate recordings.

## 5. What it teaches

- A complete **speech→edit pipeline**: ASR with integrated timestamps → transcript; the
  user selects text segments **or a speaker ID**; the tool clips the video to the
  corresponding segments and generates SRT subtitles (full and segment-level).
- **Speaker-based trimming** via the CAM++ speaker recognition model — the auto-recognized
  speaker ID becomes the trim target.
- **Hotword customization** (SeACo-Paraformer) to enhance recognition of entity names.
- **LLM-assisted clipping** as an option on the transcript.
- Local deployment (Gradio UI; command line; server) — an example of a locally runnable
  clip-by-text tool.

## 6. Facts (context, not restriction)

- This tool uses **FunASR/Paraformer**, a different ASR engine from Whisper.
- Part of the FunAudioLLM family (FunASR, Fun-ASR-Nano, SenseVoice, CosyVoice); FunClip
  source code is MIT-licensed; model weights are downloaded separately under their own
  terms.
- Design.md records it as demonstrating "production ASR→speaker→clip; how transcription
  results (text/hotwords/speaker) drive actual cuts; SRT generation."