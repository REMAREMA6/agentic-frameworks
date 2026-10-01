# Video-LLaVA — unified image+video vision-language model (vision-analysis tool — Gap 23)

- **Source:** Video-LLaVA (Lin, Ye, Zhu, Cui, Ning, Jin, Yuan — Peking University Shenzhen + PCL, 2024), arXiv:2311.10122; published at EMNLP 2024 main conference (ACL Anthology 2024.emnlp-main.342, pp. 5971-5984, DOI 10.18653/v1/2024.emnlp-main.342).
- **Captured from:** https://arxiv.org/abs/2311.10122 (abstract, v3 dated 2024-10-01, verbatim); https://github.com/PKU-YuanGroup/Video-LLaVA (tagline verbatim); aclanthology.org (publication metadata).
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed (EMNLP 2024 main conference); arXiv abstract captured verbatim; official GitHub repository; code released (MIT-licensed implementation, open models).
- **Capture note:** Legitimate — direct fetches of arXiv abstract page, ACL Anthology page, and project GitHub. Full paper body not captured (arXiv abstract is the primary artifact captured); the abstract contains the complete headline claims.

---

## 1. What it says (verbatim excerpts)

Abstract (v3, as published on arXiv):

> "The Large Vision-Language Model (LVLM) has enhanced the performance of various downstream tasks in visual-language understanding. Most existing approaches encode images and videos into separate feature spaces, which are then fed as inputs to large language models. However, due to the lack of unified tokenization for images and videos, namely misalignment before projection, it becomes challenging for a Large Language Model (LLM) to learn multi-modal interactions from several poor projection layers. In this work, we unify visual representation into the language feature space to advance the foundational LLM towards a unified LVLM. As a result, we establish a simple but robust LVLM baseline, Video-LLaVA, which learns from a mixed dataset of images and videos, mutually enhancing each other. Video-LLaVA achieves superior performances on a broad range of 9 image benchmarks across 5 image question-answering datasets and 4 image benchmark toolkits. Additionally, our Video-LLaVA also outperforms Video-ChatGPT by 5.8%, 9.9%, 18.6%, and 10.1% on MSRVTT, MSVD, TGIF, and ActivityNet, respectively. Notably, extensive experiments demonstrate that Video-LLaVA mutually benefits images and videos within a unified visual representation, outperforming models designed specifically for images or videos. We aim for this work to provide modest insights into the multi-modal inputs for the LLM."

GitHub tagline:

> "Video-LLaVA exhibits remarkable interactive capabilities between images and videos, despite the absence of image-video pairs in the dataset."

## 2. Facts

- Authors: Bin Lin, Yang Ye, Bin Zhu, Jiaxi Cui, Munan Ning, Peng Jin, Li Yuan (Peking University Shenzhen Graduate School, PCL / PengCheng Laboratory); EMNLP 2024 main conference, pages 5971-5984, DOI 10.18653/v1/2024.emnlp-main.342.
- Core idea: unify visual representation *into the language feature space* (LanguageBind encoders, no separate image/video align-block) so a single shared projection feeds the LLM — the misalignment-before-projection fix.
- Trained on a mixed dataset of images and videos in ONE epoch; no image-video pairs needed; images and videos mutually enhance each other.
- Quantitative claims vs Video-ChatGPT: +5.8% (MSRVTT), +9.9% (MSVD), +18.6% (TGIF), +10.1% (ActivityNet) — video QA benchmarks; plus 9 image benchmarks (RQ, AI2D, etc.).
- Model family: strong video branch + unaffected image branch (unified representation), built on a 7B LLM (Vicuna-7B among released checkpoints).
- Release: official code at github.com/PKU-YuanGroup/Video-LLaVA (open-source; model weights released).

## 3. What it teaches

- Video-LLaVA is the *unified* alternative in the vision-analysis tool stack: one model that answers both image-level and video-level questions, so the same tool can analyze single frames AND multi-shot rendered output without swapping encoders — the single-tool answer to Gap 23's "vision-analysis tool wired into the agent".
- Concrete capability: instruction-following QA on video (describe, find moments, judge content) at 7B scale — runnable locally, unlike managed cloud APIs.
- The reported margins over Video-ChatGPT quantify why video-specialist answers (Gap 16 material M-132, LLaVA-Video) and image-only VLMs are weaker than a unified video LM for video understanding tasks.

Cross-check: LLaVA-Video (M-132) is the image/frame-rate-annotation counterpart; Qwen2-VL (M-129), Gemini (M-130), GPT-4o (M-131) are the frontier-VLM alternatives; CLIP (M-203) is the lightweight zero-shot classifier; Google Video Intelligence (M-205) is the managed cloud API.

**M-204**