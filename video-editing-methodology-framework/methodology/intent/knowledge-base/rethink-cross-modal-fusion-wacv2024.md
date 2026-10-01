# Rethink Cross-Modal Fusion in Weakly-Supervised Audio-Visual Video Parsing (Xu, Hu & Lee — WACV 2024)

- **Title:** Rethink Cross-Modal Fusion in Weakly-Supervised Audio-Visual Video Parsing
- **Author/Site:** Yating Xu, Conghui Hu, Gim Hee Lee — Department of Computer Science, National University of Singapore — IEEE Winter Conference on Applications of Computer Vision (WACV) 2024.
- **Source URLs:** https://openaccess.thecvf.com/content/WACV2024/papers/Xu_Rethink_Cross-Modal_Fusion_in_Weakly-Supervised_Audio-Visual_Video_Parsing_WACV_2024_paper.pdf
- **Date accessed:** 2026-09-10

**Capture note:** PDF downloaded from openaccess.thecvf.com and text-extracted with pdftotext to `/tmp/opencode/rethink-cross-modal-fusion-wacv2024.txt` (687 lines). Peer-reviewed conference paper (WACV 2024, IEEE/CVF). Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — Xu, Hu & Lee, WACV 2024)

Abstract:

> "Existing works on weakly-supervised audio-visual video parsing adopt hybrid attention network (HAN) as the multi-modal embedding to capture the cross-modal context. It embeds the audio and visual modalities with a shared network, where the cross-attention is performed at the input. However, such an early fusion method highly entangles the two non-fully correlated modalities and leads to sub-optimal performance in detecting single-modality events. To deal with this problem, we propose the messenger-guided mid-fusion transformer to reduce the uncorrelated cross-modal context in the fusion."

The physical-capture asymmetry (abstract):

> "Furthermore, due to the fact that microphones capture audio events from all directions, while cameras only record visual events within a restricted field of view, there is a more frequent occurrence of unaligned cross-modal context from audio for visual event predictions. We thus propose cross-audio prediction consistency to suppress the impact of irrelevant audio information on visual event prediction."

Why the streams are not fully correlated (introduction):

> "this strong entanglement could undesirably mix uncorrelated information from audio and visual streams. Real scenes may include occlusion or may be captured by camera of limited field of view, which causes the audio and visual streams not fully correlated. For instance, in Fig. 1, the silent dog and off-camera human speech only appear in one single modality."

The measured fusion-order effect (Table 1 analysis):

> "Compared with the original HAN, the HAN-CA, when excluding cross-modal fusion, exhibits a significant decrease in predicting multi-modality events. However, the prediction performance for single-modality events experiences an enhancement. It suggests that strong entanglement with another non-fully correlated modality is harmful in detecting its own exclusive events while the absence of fusion negatively affects the detection of audio-visual events. As either fully entangled fusion or complete independence of the two modalities can hurt the performance badly, it is imperative to design a better fusion strategy for the two partially correlated modalities."

The controlled-fusion mechanism:

> "The messengers are the core of MMT, which serves as the compact cross-modal representation during fusion. Due to their small capacity, they can help amplify the most relevant cross-modal information that agrees best with the clean labels while suppressing the noisy information that causes disagreement."

The calibration mechanism (cross-audio prediction consistency):

> "The visual event prediction is forced to remain unchanged when pairing with different audios so as to ignore the irrelevant audio information."

Conclusion:

> "We address the problem of fusion between two non-fully correlated modalities in weakly supervised audio-visual video parsing. We propose the messenger-guided mid-fusion transformer to reduce the unnecessary cross-modal entanglement. The messengers act as fusion bottlenecks to mitigate the detrimental effect of the noisy labels. Further, we propose cross-audio prediction consistency to reduce the negative interference of unmatched audio context to the visual stream."

Table 1 numbers (segment-level F-scores; single-modality / multi-modality events): HAN 44.0 / 67.2; HAN-CA (no cross-attention) 47.0 / 58.8; Ours 50.6 / 66.1.

## 2. Facts

- The paper measures the cost of fusion ORDER: HAN's early fusion (cross-attention at the input, shared network) "highly entangles" the two non-fully-correlated modalities; removing cross-attention entirely (HAN-CA) improves single-modality event F-score 44.0 → 47.0 but drops multi-modality 67.2 → 58.8; the proposed messenger-guided mid-fusion achieves 50.6 / 66.1.
- Physical rationale for asymmetry: "microphones capture audio events from all directions, while cameras only record visual events within a restricted field of view" → unaligned audio context is more frequent than unaligned visual context; example events that appear in only one modality: silent dog, off-camera human speech.
- Proposed mechanics: messenger-guided mid-fusion transformer (MMT) — compact "messengers" act as a fusion bottleneck; plus cross-audio prediction consistency (CAPC) — visual event prediction forced to stay unchanged when the audio is replaced with different audios, suppressing irrelevant audio.
- CAPC detail from the ablation: a small loss weight (µ=0.1) is worse than no CAPC; a larger weight (µ=0.5) is needed to guide the visual stream "to only select useful audio information" — removing the audio context entirely ("No FA", replacing the audio messenger with the visual signal) is worse still ("wrongly detects a totally irrelevant event 'Helicopter'").
- Evaluated on the AVVP benchmark; state-of-the-art per the paper.

## 3. What it teaches

- A documented, measured argument that analysis ORDER between the two streams matters: full early fusion (visual always absorbing audio, audio always absorbing visual) hurts exclusive events; complete independence hurts shared events. The winning design analyzes each stream separately FIRST, then fuses only the relevant cross-modal context (mid-fusion).
- Audio is physically omni-directional (microphones hear everything, including off-camera); visuals are FOV-limited. Therefore audio alone is often the ONLY evidence for an event, and "unaligned" audio outnumbers unaligned visuals — audio-only and visual-only events (silent dog, off-camera speech) are normal, not rare.
- When audio helps visual predictions, only the correlated part should be used: forcing visual predictions to stay stable across different audio contexts is the mechanism (cross-audio prediction consistency).
- For raw-footage analysis: do the audio and visual passes independently, then cross-check only where the streams plausibly correlate — do not let visual content overwrite audio-only evidence (dialogue, off-screen sound), and do not let irrelevant audio overwrite visual-only evidence.

**Cross-check note:** independent but convergent with M-120 (`avvp-cross-modal-learning-lamba.md` — the same HAN-early-fusion critique from Interspeech 2021); the "audio hears from all directions vs camera FOV" rationale dovetails with M-118 (`avid-scriptsync-top-editors.md`) and M-119 (`frameio-workflow-stringouts.md`) professional dialogue-first practice; with M-6 (`hive-dialogue-understanding.md`) for what audio carries that video lacks.

**M-121** — Gap 4, Tier 3 material gathering — audio-vs-visual analysis ordering (AI/ML research: fusion order and modality priority).