# breath-removal tool + Frame-Wise Breath Detection with Self-Training (Respiro-en)

- **Title:** breath-removal (command-line tool) + "Frame-Wise Breath Detection with
  Self-Training: An Exploration of Enhancing Breath Naturalness in Text-to-Speech"
  (Respiro-en, INTERSPEECH 2024)
- **Author/Site:** tool: lukaszliniewicz — github.com/lukaszliniewicz/breath-removal;
  paper: arXiv:2402.00288 [eess.AS]
- **Source URL:** https://github.com/lukaszliniewicz/breath-removal ·
  https://arxiv.org/abs/2402.00288 (also github.com/ydqmkkx/Breath-Detection for the
  original Respiro-en model and code, per the tool README)
- **Date accessed:** 2026-09-08 (tool README + arXiv abstract page captured)

Captured from the tool's README (verbatim in full) and the arXiv abstract page. Scope:
what breath detection is as a speech-perception task, the self-training method, and what
the tool does with the detected breath segments.

---

## 1. The tool README (verbatim)

> # breath-removal
>
> A command-line tool for detecting and removing breath sounds from audio files. This tool
> leverages the Respiro-en model, introduced in the paper "Frame-Wise Breath Detection with
> Self-Training: An Exploration of Enhancing Breath Naturalness in Text-to-Speech" by Dong
> Yang, Yuxuan Wang, Jiatong Shi, Xin Yuan, Lei Xie, and Xunying Liu. The original
> Respiro-en model and code can be found here.
>
> ## Installation
>
> As this package is not yet available on PyPI, install directly from the GitHub repository
> using:
>
> `pip install git+https://github.com/lukaszliniewicz/breath-remove.git`
>
> ## Usage
>
> The `breath-removal` tool is invoked from the command line:
>
> `breath-removal -i <input_audio_file> -o <output_folder> [options]`
>
> ### Arguments
>
> | Argument | Short Option | Description | Default |
> |--- |--- |--- |--- |
> | `--input` | `-i` | Path to the input audio file. | *required* |
> | `--output` | `-o` | Path to the output folder where the processed audio will be saved. | *required* |
> | `--model` | `-m` | Path to the Respiro-en model file. If not provided, the model will be downloaded automatically. | *optional* |
> | `--sr` | | Sample rate of the input audio. | 22050 |
> | `--channels` | | Number of channels in the input audio (1 for mono, 2 for stereo). | 1 |
> | `--silence` | | Level of silence applied to breath segments. Either 'full' for complete silence, or an integer percentage (1-100). | full |
> | `--plot` | | Generate a plot visualizing the waveform and detected breath segments. | False |
> | `--max-minutes` | | Maximum segment length in minutes for processing. Longer audio will be split into segments for improved performance. | 5.0 |
>
> ## How it Works
>
> This tool detects breath sounds within an audio file using the Respiro-en model. It then
> applies either full silence or volume reduction to the detected breath segments,
> effectively removing or minimizing their presence in the final output. The `--silence`
> option controls the level of attenuation applied. The tool can also generate plots to
> visualize the analysis. Longer audio files are automatically split into shorter segments
> for processing and then recombined, allowing for handling of files of arbitrary length.
>
> ## Acknowledgements
>
> * **Original Model and Paper:** Dong Yang, Yuxuan Wang, Jiatong Shi, Xin Yuan, Lei Xie,
>   and Xunying Liu for their work on the Respiro-en model and the paper "Frame-Wise Breath
>   Detection with Self-Training: An Exploration of Enhancing Breath Naturalness in
>   Text-to-Speech".

## 2. The paper (verbatim, arXiv abstract)

> Developing Text-to-Speech (TTS) systems that can synthesize natural breath is essential
> for human-like voice agents but requires extensive manual annotation of breath positions
> in training data. To this end, we propose a self-training method for training a breath
> detection model that can automatically detect breath positions in speech. Our method
> trains the model using a large speech corpus and involves: 1) annotation of limited
> breath sounds utilizing a rule-based approach, and 2) iterative augmentation of these
> annotations through pseudo-labeling based on the model's predictions. Our detection model
> employs Conformer blocks with down-/up-sampling layers, enabling accurate frame-wise
> breath detection. We investigate its effectiveness in multi-speaker TTS using text
> transcripts with detected breath marks. The results indicate that using our proposed
> model for breath detection and breath mark insertion synthesizes breath-contained speech
> more naturally than a baseline model.

Submitted 1 Feb 2024 (v1), last revised 14 Jun 2024 (v2); accepted by INTERSPEECH 2024.

## 3. What it teaches

- **Breath detection is a frame-wise speech task**: locating breath positions in speech at
  the frame level (Conformer blocks with down-/up-sampling layers).
- The **self-training recipe**: (1) limited rule-based annotation of breath sounds, (2)
  iterative pseudo-labeling augmentation from the model's own predictions over a large
  speech corpus.
- In the editing context: **breath and pause detection locates the natural breaks/breaths
  an editor may cut or keep as pacing markers**; the tool demonstrates the concrete
  post-processing of those segments (full silence or volume reduction), with long-audio
  splitting/recombination for arbitrary-length files.

## 4. Facts (context, not restriction — including a recorded source discrepancy)

- **Author-list discrepancy (recorded, not resolved):** the arXiv abstract page lists the
  authors as "Dong Yang, Tomoki Koriyama, Yuki Saito"; the tool's README credits "Dong
  Yang, Yuxuan Wang, Jiatong Shi, Xin Yuan, Lei Xie, and Xunying Liu". Both attributions
  are recorded as captured; the arXiv page is treated as the primary bibliographic record.
- The tool is one implementation of frame-wise breath detection; the paper's method is the
  reusable knowledge (per design.md's M-11 entry).