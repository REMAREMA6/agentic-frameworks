# AI VIDEO EDITOR (Nashine et al., project paper)

- **Title:** AI VIDEO EDITOR
- **Author/Site:** Adarsh Nashine, Anuj Tirole, Prabal Singh, Surendra Singh Koranga —
  Department of Artificial Intelligence, PIEMR, Indore, India
- **Source URL:** local PDF supplied by the user —
  `AI_Video_Editor_Major_Project_II_Research_Paper.pdf` (text captured to
  `/tmp/AI_Video_Editor_Major_Project_II_Research_Paper.txt`)
- **Date accessed:** 2026-09-08

Captured from the paper's abstract, methodology, results, and conclusion. All quoted text
is verbatim from the captured PDF text.

---

## 1. The abstract (verbatim)

> AI-powered video editing is an emerging solution in content creation, offering automation
> of tasks that traditionally require time, expertise, and manual effort. This project
> proposes a system that integrates speech-to-text, scene recognition, and activity
> detection to enhance the video editing process. The workflow begins with video upload and
> preprocessing, followed by AI-based segmentation and transcription using OpenCV and
> Whisper. Video enhancement is performed using MoviePy and FFmpeg libraries. The system is
> designed to reduce editing time while maintaining output quality and accessibility
> through subtitle generation. Experimental results demonstrate that the system achieves
> high accuracy in scene detection and speech recognition, with a 60% reduction in manual
> editing time. Performance is evaluated based on accuracy, processing time, and usability
> feedback. The findings emphasize the importance of integrating AI for efficient,
> scalable, and accessible video production workflows, making this approach valuable for
> educators, content creators, and media professionals.

Keywords: Video Editing, Artificial Intelligence, Speech-to-Text, Scene Recognition,
Activity Detection, FFmpeg, Whisper, Automation.

## 2. The pipeline (verbatim excerpts)

> Initially, the system accepts video files uploaded by users through a React-based
> frontend interface. These files are passed to the backend, built on FastAPI, where they
> are temporarily stored and then preprocessed for further analysis. The audio is extracted
> and processed using the Whisper model for speech-to-text transcription. Whisper supports
> multi-language detection and produces subtitle text aligned with corresponding
> timestamps.

> For visual analysis, OpenCV is utilized to detect scene changes by analyzing color
> histograms and temporal frame differences. This module identifies logical segments within
> the video where transitions occur. Activity recognition is conducted using a pretrained
> convolutional neural network (CNN) model. The model analyzes frame sequences to identify
> actions like speaking, walking, or gestures, which are tagged as key moments for summary
> generation.

> The processed results—transcripts, scene timestamps, and action labels—are then fed into
> the video processor. This component, built with MoviePy and FFmpeg, applies trimming,
> cuts, and enhancements (e.g., brightness, stabilization) based on the AI-generated
> metadata. Subtitles are overlaid automatically using SRT format alignment, and optional
> background music or transitions can be applied if enabled.

> Each AI module operates independently and contributes to a shared metadata file that is
> consumed by the video editor. The modularity of the system allows parallel execution of
> the speech, scene, and activity analysis, thereby optimizing processing time.

## 3. Results (verbatim)

> This section discusses the performance of various AI components within the proposed video
> editing system, including scene recognition, speech-to-text transcription, and activity
> detection. Multiple models were evaluated using standard metrics such as accuracy,
> precision, recall, and F1-score.

> Scene detection was performed using frame differencing and scene classification. The
> Places365 model was used to classify scenes, and YOLOv8 was used to detect the presence
> of humans.

> The Whisper model was evaluated for transcription accuracy. Word Error Rate (WER) was
> used as the primary metric, along with recall and precision in subtitle alignment.
> Results were evaluated across noisy and clean audio segments.

Table 1: Key Terms for Transcription Evaluation (verbatim):

| Term | Explanation |
| --- | --- |
| TP | Correctly transcribed words |
| TN | Irrelevant words correctly ignored |
| FP | Incorrectly transcribed words |
| FN | Missed or untranscribed words |

Figure 2 confusion matrix — Whisper Transcription Output (verbatim):

| Class | Precision | Recall | F1-Score | Support |
| --- | --- | --- | --- | --- |
| Subtitle | 0.91 | 0.89 | 0.90 | 800 |
| Silence | 0.93 | 0.94 | 0.93 | 1200 |
| Accuracy | | | | 0.92 | 2000 |

Table 2: Classification Report — Scene Recognition Module (verbatim):

| Class | Precision | Recall | F1-Score | Support |
| --- | --- | --- | --- | --- |
| Scene Change | 0.92 | 0.89 | 0.90 | 150 |
| No Change | 0.94 | 0.96 | 0.95 | 350 |
| Accuracy | | | | 0.94 | 500 |
| Macro Avg | 0.93 | 0.92 | 0.93 | 500 |
| Weighted Avg | 0.94 | 0.94 | 0.94 | 500 |

Table 3: Model Performance Comparison (verbatim):

| Task | Model Used | Precision | Recall | F1-Score | Accuracy |
| --- | --- | --- | --- | --- | --- |
| Speech-to-Text | Whisper (base) | 0.91 | 0.88 | 0.89 | 0.90 |
| Scene Recognition | YOLOv8 + Places365 | 0.92 | 0.89 | 0.90 | 0.94 |
| Activity Recognition | Custom CNN | 0.88 | 0.84 | 0.86 | 0.87 |
| Face Tracking | Dlib Face Detector | 0.95 | 0.96 | 0.95 | 0.96 |
| Stabilization | FFmpeg + Output Filtering | 0.98* | 0.98* | 0.98* | 1.00 |

> Note: For stabilization, precision/recall refers to frame retention and motion smoothness
> evaluation.

## 4. Summary and conclusion (verbatim)

> The proposed system demonstrated superior performance across key AI-powered editing
> components. Whisper provided highly accurate subtitles, while YOLOv8 and Places365
> allowed efficient scene segmentation. The automated pipeline reduced editing time by
> over 60% compared to manual editing software.

> Automated video editing using artificial intelligence offers a transformative solution
> to the traditionally manual and time-consuming post-production process. Early
> identification of scene transitions, speaker dialogue, and key activities within a video
> allows the system to efficiently apply relevant edits and generate outputs with minimal
> user intervention.

> The AI-powered video editing platform developed in this research achieved strong
> performance across multiple evaluation metrics. The system demonstrated an average scene
> recognition accuracy of 94%, speech-to-text transcription accuracy above 90%, and
> reliable performance in activity detection. These results validate the effectiveness of
> integrating AI models like Whisper, YOLOv8, and CNNs into a unified, automated editing
> pipeline.

## 5. What it teaches

- An **integration/architecture example**: React frontend → FastAPI backend → Whisper
  speech-to-text + OpenCV scene detection (color histograms + temporal frame differences) +
  pretrained CNN activity recognition → MoviePy/FFmpeg trimming, subtitle overlay, and
  enhancement → render/download.
- How **speech-to-text output (timestamped SRT) drives cuts and subtitles**, and how
  scene/activity labels provide key moments for summary generation; each AI module
  contributes to a shared metadata file consumed by the editor.
- The **evaluation methodology**: WER for transcription, precision/recall/F1 and
  confusion-matrix analysis for scene/activity modules, with results evaluated across
  noisy and clean audio segments.

## 6. Facts (context, not restriction)

- The implementation as written uses Whisper for speech-to-text, OpenCV + Places365 +
  YOLOv8 for scene analysis, and a custom CNN for activity; the architecture lesson
  (ASR → timed text → cut/subtitle) is engine-agnostic.
- Reported figures (scene 0.94, transcription 0.92 confusion-matrix accuracy / 0.90
  model-comparison accuracy, activity 0.87, 60% editing-time reduction) are quoted
  verbatim from the paper's own tables and conclusion above.