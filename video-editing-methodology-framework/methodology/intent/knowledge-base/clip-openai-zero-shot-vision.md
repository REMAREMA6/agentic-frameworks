# CLIP (OpenAI) — zero-shot vision classification from natural language (vision-analysis tool — Gap 23)

- **Source:** OpenAI CLIP repository README (github.com/openai/CLIP, MIT license) + OpenAI research page "CLIP: Connecting text and images" (openai.com/research/clip).
- **Captured from:** https://github.com/openai/CLIP/blob/main/README.md (verbatim); https://openai.com/research/clip (verbatim excerpts).
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official project repository + official lab research page; model is open-source (MIT) and runnable; citation of the peer-reviewed paper (ICML 2021) confirmed.
- **Capture note:** Legitimate — direct fetches of the official pages. README captured verbatim via search fetch; the research page captured via search excerpts at access time.

---

## 1. What it says (verbatim excerpts)

> "CLIP (Contrastive Language-Image Pre-Training) is a neural network trained on a variety of (image, text) pairs. It can be instructed in natural language to predict the most relevant text snippet, given an image, without directly optimizing for the task, similarly to the zero-shot capabilities of GPT-2 and 3."

> "We found CLIP matches the performance of the original ResNet50 on ImageNet 'zero-shot' without using any of the original 1.28M labeled examples, overcoming several major challenges in computer vision."

> "Given a batch of images, returns the image features encoded by the vision portion of the CLIP model." (encode_image)

> "Given a batch of text tokens, returns the text features encoded by the language portion of the CLIP model." (encode_text)

> "Given an image and a set of text descriptions, returns the logit scores for each description." / "model(image, text) … returns two Tensors, containing the logit scores corresponding to each image and text input. The values are cosine similarities between the corresponding image and text features, times 100."

> "The zero-shot capability of CLIP is illustrated in the notebook clip_zero_shot.ipynb, which zero-shot classifies an image of a dog into breed categories, a classic example of converting classification to text matching."

From the OpenAI research page:

> "CLIP can be applied to any visual classification benchmark by simply providing the names of the visual categories to be recognized, similar to the 'zero-shot' capabilities of GPT-2 and GPT-3."

> "Zero-shot CLIP also struggles compared to task specific models on very fine-grained classification, such as telling the difference between car models, variants of aircraft, or flower species."

> "CLIP also still has poor generalization to images not covered in its pre-training dataset."

## 2. Facts

- Developed at OpenAI (Radford et al.), model + code released January 2021, MIT license, pip-installable (pip install git+https://github.com/openai/CLIP.git).
- Paper: "Learning Transferable Visual Models From Natural Language Supervision" (Radford, Kim, Hallacy, Ramesh, et al.), ICML 2021, arXiv:2103.00020.
- Architecture: an image encoder (ViT or ResNet variants) and a text encoder trained jointly with a contrastive objective on 400M (image, text) pairs collected from the internet; inference = cosine similarity between image and text feature embeddings (times a learned temperature, ×100).
- Zero-shot performance: matches original ResNet50 on ImageNet without using the 1.28M labeled examples.
- API primitives: encode_image (image features), encode_text (text features), model(image, text) → logit scores = cosine similarities ×100.
- Documented limitations: fine-grained classification (car models, aircraft variants, flower species) and out-of-distribution generalization.
- Model checkpoints: RN50, RN101, RN50x4, RN50x16, RN50x64, ViT-B/32, ViT-B/16, ViT-L/14, ViT-L/14@336px.

## 3. What it teaches

- CLIP is a *runnable, zero-shot* vision classification primitive: frame-level questions ("is this a diagram / a person / a chart / an overlay") are answered by text matching — no training, labels as prompts. This is exactly the shape of a tool an agent can wire into the validate step for content-type checks.
- That is why the KB already cross-references it: LMSKE keyframe taxonomy (M-124) uses CLIP embeddings for clustering keyframes, and Q-Frame (M-132) uses CLIP as a lightweight frame selector. This material re-states the tool's own definition and API so it can stand alone as the Gap 23 reference.
- The natural-language interface means the same tool can be re-purposed per render without retraining — matching how Q-Frame injects tags like "diagram", "whiteboard", etc.
- Cost/benefit: cheap, robust at coarse categories; unreliable at fine distinctions and far out-of-distribution content → use it for content*type* checks, not for frame-exact judgments.

Cross-check: Materially aligns with Qwen2-VL (M-129), Gemini (M-130), GPT-4o (M-131) as another vision tool in the same stack; complements LLaVA-Video (M-132) and Video-LLaVA (M-204) which are video-centric VLM options; the Google Video Intelligence API (M-205) is the managed cloud alternative.

**M-203**