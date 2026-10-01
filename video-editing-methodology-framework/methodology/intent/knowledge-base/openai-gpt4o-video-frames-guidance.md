# OpenAI video-frames guidance for GPT-4o-class models + official cookbook pipeline (OpenAI, official docs)

- **Title:** GPT-4o video via frames — API guidance (2–4 fps, uniform or keyframe selection) + official "Processing and narrating a video with GPT-4.1-mini's visual capabilities" cookbook
- **Author/Site:** OpenAI — official documentation and official cookbook.
- **Source URLs:** https://developers.openai.com/cookbook/examples/gpt_with_vision_for_video_understanding (official cookbook, full pipeline captured); community announcement thread (announcing GPT-4o in the API) for the video-frame guidance
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH (cookbook — official primary, full pipeline verbatim) / MEDIUM (2–4 fps guidance — vendor community announcement, not peer-reviewed).

**Capture note:** The cookbook body was captured in full (pipeline code verbatim below). The 2–4 fps frame guidance surfaced in an OpenAI community announcement thread about GPT-4o-in-the-API; a third-party blog (buduroiu.com) republished the same numbers, so the 2–4 fps figure is community-documented guidance consistent across sources — treat the exact figure as OpenAI-published practice, not a peer-reviewed claim. Legitimacy flag: official vendor documentation (cookbook) + vendor community announcement (guidance).

---

## 1. What it says (verbatim excerpts — OpenAI cookbook and announcement)

Community announcement (GPT-4o in the API):

> "GPT-4o in the API supports understanding video (without audio) via vision capabilities. Specifically, videos need to be converted to frames (2-4 frames per second, either sampled uniformly or via a keyframe selection algorithm) to input into the model."

Official cookbook (GPT-4.1-mini video pipeline):

> "This notebook demonstrates how to use GPT's visual capabilities with a video. Although GPT-4.1-mini doesn't take videos as input directly, we can use vision and the 1M token context window to describe the static frames of a whole video at once."

Pipeline (condensed from captured code):

> "video = cv2.VideoCapture('data/launch_5_dec_2023.mp4'); base64Frames = []; while True: success, frame = video.read(); if not success: break; _, buffer = cv2.imencode('.jpg', frame); base64Frames.append(base64.b64encode(buffer).decode('utf-8'))"
> "input_frames = base64Frames[0::25]   # sample every 25th frame"
> "response = client.responses.create(model='gpt-4.1-mini', input=[{'role': 'user', 'content': [{'type': 'input_image', 'image_url': f'data:image/jpeg;base64,{frame}'} … , text prompt}]}, …)"

## 2. Facts

- OpenAI's documented way to feed video to GPT-4o-class models: **extract frames first**; guidance is **2–4 frames per second**, either uniform sampling or a keyframe-selection algorithm.
- Official cookbook pipeline: open video with OpenCV (`cv2.VideoCapture`) → encode JPEG frames as base64 → **sample every 25th frame** → send `input_image` entries plus a text prompt to `gpt-4.1-mini` in one request (1M token context) → get a description; a second step synthesizes narration.
- Two OpenAI-sanctioned selection strategies are documented by OpenAI itself: **uniform sampling** (the cookbook's every-25th) and **keyframe selection** (announcement).

## 3. What it teaches

- The dominant closed-API approach to "review a video with an LLM" is exactly the Gap 16 shape: **probe → extract frames at a fixed rate → multimodal LLM reads the frames**; OpenAI's own number (2–4 fps) sits in the same band as Gemini's 1 fps (M-127) and Qwen2-VL's 2 fps (M-126).
- OpenAI explicitly blesses BOTH uniform sampling and a keyframe-selection algorithm — the same two families as FFmpeg's `select`/`thumbnail` (M-125) and the LMSKE taxonomy (M-124).
- The cookbook's "sample every 25th frame" gives a concrete, working reference command shape for the agent's frame budget (a ~4-minute video → ~25 frames for GPT-4.1-mini's 1M context).

**Cross-check note:** uniform sampling connects to M-126/M-127; keyframe-selection connects to M-124/M-125; the "frames into a big-context VLM" shape is the baseline that F-16 (M-129) and LLaVA-Video (M-130) both modify; the 1M-token context design mirrors TCoT's high-context baseline (M-131).

**M-128** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (VLM pairing: OpenAI frame guidance + documented pipeline).