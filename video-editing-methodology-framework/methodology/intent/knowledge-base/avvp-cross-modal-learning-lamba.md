# Cross-Modal learning for Audio-Visual Video Parsing (Lamba et al., IIT Bombay — Interspeech 2021)

- **Title:** Cross-Modal learning for Audio-Visual Video Parsing
- **Author/Site:** Jatin Lamba, Abhishek, Jayaprakash Akula, Rishabh Dabral, Preethi Jyothi, Ganesh Ramakrishnan — Indian Institute of Technology, Bombay — Interspeech 2021; arXiv:2104.04598v2 [cs.SD], 21 Jun 2021. Code: https://www.cse.iitb.ac.in/~malta/avvp
- **Source URLs:** https://arxiv.org/abs/2104.04598 ; https://arxiv.org/html/2104.04598v2
- **Date accessed:** 2026-09-10

**Capture note:** direct webfetch (arXiv HTML full text, CC BY 4.0 license). Peer-reviewed conference paper (Interspeech 2021), IIT Bombay authors. Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — Lamba et al., 2021)

Abstract:

> "In this paper, we present a novel approach to the audio-visual video parsing (AVVP) task that demarcates events from a video separately for audio and visual modalities. ... We show how AVVP can benefit from the following techniques geared towards effective cross-modal learning: (i) adversarial training and skip connections (ii) global context aware attention and, (iii) self-supervised pretraining using an audio-video grounding objective to obtain cross-modal audio-video representations. We present extensive experimental evaluations on the Look, Listen, and Parse (LLP) dataset and show that we outperform the state-of-the-art Hybrid Attention Network (HAN) on all five metrics proposed for AVVP."

The central claim about modality priority (Introduction):

> "While such cross-modal representations are indeed powerful, they may not always be beneficial across modalities and might come at the cost of event detection performance for a specific modality."

The documented rationale for not letting visuals always influence audio:

> "For the Look, Listen Parse (LLP) dataset, we believe the audio modality may not always benefit from the proposed cross-modal architecture for the following reasons. Firstly, there exists a dataset skew in favour of the audio modality that renders video sequences inconsequential for detecting audio streams. E.g., there are approximately 600 videos with speech as an audio event, while only 120 videos list it as a video event."

> "Secondly, it may be argued that input features for audio (VGGish) are already well suited for audio parsing and the inclusion of cross-modal information from visual stream introduces noise into the resulting features. Finally, the existing state-of-the-art architecture for AVVP attempts to project audio and visual features to a shared event label space using a common fully connected layer. Such a common projection layer might hurt certain audio events that do not benefit from visual features. For example, doorbell ringing might often be an audio event in the background without any supporting visual cues."

The asymmetry, stated (skip connections):

> "Using skip connections via addition, we try to preserve pure signals from each modality to avoid cluttering of unnecessary information from the other modality. Since LLP is rich in audio data ..., audio representation should not require as much support from visual data ... as the support visual representation might require from audio."

The audio-only-evidence example (Figure 3 caption):

> "The video and audio correspond to a fire alarm event. The video frames have no cues relevant to fire alarm. But only from the audio using the siren sound, the model can understand the actual event"

The measured dataset bias:

> "We observe in Table 2 of [1] that improvement of visual event parsing degrades the performance of audio event parsing. This may be attributed to the fact that the LLP dataset ... is itself collected from an audio oriented dataset, viz., AudioSet. AudioSet has 1447 events in the video domain, as against a much higher 2090 events in the audio domain."

Results and the pretraining asymmetry:

> "Specifically, we improve the audio, visual and audio-visual F1-scores from 60.1% to 61.6%, 52.9% to 54.7% and 48.9% to 50.3%, respectively."

> "Interestingly, while pretrained features help significantly with visual events, they do not improve performance on audio events."

## 2. Facts

- AVVP = detecting and localizing events separately in the audio and visual streams of a video; LLP test set with 2,525 event categories; 10-second videos divided into 1-second snippet pairs.
- The paper's changes over HAN: (a) skip connections preserving each modality's own signal past cross-attention, (b) adversarial training with a modality discriminator and gradient reversal, (c) global-context aware attention, (d) audio-visual grounding (AVG) contrastive pretraining (UNITER-adapted) on a 29K-video AudioSet subset.
- Explicit architecture decision: "We alter the architecture to ensure that the audio features are not always influenced by cross-modal attention from the visual stream."
- Documented asymmetry numbers: LLP derives from AudioSet (audio-oriented: 2,090 audio-domain events vs 1,447 video-domain events); speech is ~600 audio events vs ~120 video events; adding cross-modal context helped visuals more than audio; pretraining helped visual events, not audio events.
- Their model beats HAN (Tian, Li & Xu, ECCV 2020) on all five AVVP metrics; segment F1 audio 60.1→61.6, visual 52.9→54.7, AV 48.9→50.3.

## 3. What it teaches

- A named, peer-reviewed, documented rationale for audio-first analysis: the audio stream is often self-sufficient (VGGish already well-suited; speech predominantly audio-only), and cross-modal visual context can ADD NOISE to audio features rather than help them.
- The asymmetry principle: "audio representation should not require as much support from visual data as the support visual representation might require from audio" — parse audio first/independently; reading the visuals is the direction that benefits from cross-modal support.
- Concrete failure cases where visuals alone cannot detect the event: doorbell ringing in the background, fire-alarm siren (video frames "have no cues"), dog bark in the background — the event is only understandable from the audio.
- Caution for methodology: the audio-first result is partly DRIVEN by dataset skew (LLP is AudioSet-derived; speech is mostly audio-only). An ordering decision should state its data/domain assumption rather than claim a universal order.

**Cross-check note:** the same HAN-early-fusion critique, independently measured, in M-121 (`rethink-cross-modal-fusion-wacv2024.md`); audio self-sufficiency consistent with M-5 (`whisper-speech-recognition.md`); the parallel label-cleaning work cited as [20] is Wu & Yang, "Exploring heterogeneous clues for weakly-supervised audio-visual video parsing," CVPR 2021.

**M-120** — Gap 4, Tier 3 material gathering — audio-vs-visual analysis ordering (AI/ML research: audio self-sufficient, visual cross-attention can be noise).