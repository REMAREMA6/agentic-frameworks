# AutoShot — A Short Video Dataset and State-of-the-Art Shot Boundary Detection (Zhu et al., CVPR 2023)

- **Title:** AutoShot: A Short Video Dataset and State-of-the-Art Shot Boundary Detection
- **Author/Site:** Wentao Zhu, Yufang Huang, Xiufeng Xie, Wenxian Liu, Jincan Deng, Debing Zhang, Zhangyang Wang, Ji Liu (Kuaishou / UT Austin / Cornell) — CVPR 2023, arXiv 2304.06116
- **Source URL:** https://arxiv.org/abs/2304.06116 · dataset+code: https://github.com/wentaozhu/AutoShot
- **Date accessed:** 2026-09-08

Captured from the arXiv abstract page (arXiv 2304.06116v1, submitted 12 Apr 2023) and the
paper PDF. Scope: shot-boundary detection specifically for **short-form / social video**
(TikTok/Shorts-style footage), the SHOT dataset with frame-wise annotations, and a
neural-architecture-search method over 3D ConvNets + Transformers.

---

## 1. The abstract (verbatim)

> The short-form videos have explosive popularity and have dominated the new social media
> trends. Prevailing short-video platforms, e.g., Kuaishou (Kwai), TikTok, Instagram
> Reels, and YouTube Shorts, have changed the way we consume and create content. For video
> content creation and understanding, the shot boundary detection (SBD) is one of the most
> essential components in various scenarios. In this work, we release a new public Short
> video sHot bOundary deTection dataset, named SHOT, consisting of 853 complete short
> videos and 11,606 shot annotations, with 2,716 high quality shot boundary annotations in
> 200 test videos. Leveraging this new data wealth, we propose to optimize the model
> design for video SBD, by conducting neural architecture search in a search space
> encapsulating various advanced 3D ConvNets and Transformers. Our proposed approach,
> named AutoShot, achieves higher F1 scores than previous state-of-the-art approaches,
> e.g., outperforming TransNetV2 by 4.2%, when being derived and evaluated on our newly
> constructed SHOT dataset. Moreover, to validate the generalizability of the AutoShot
> architecture, we directly evaluate it on another three public datasets: ClipShots, BBC
> and RAI, and the F1 scores of AutoShot outperform previous state-of-the-art approaches
> by 1.1%, 0.9% and 1.2%, respectively.

## 2. Facts (context, not restriction)

- Deep-learning method with a released dataset and code (github.com/wentaozhu/AutoShot).
- The "4.2% higher F1 than TransNetV2" figure is on the SHOT dataset — a healthy, honest
  check on the M-15 tool for short-form footage.
- SHOT: 853 complete short videos, 11,606 shot annotations; 2,716 high-quality shot
  boundary annotations in 200 test videos.
- On ClipShots, BBC, RAI: +1.1%, +0.9%, +1.2% F1 over previous state of the art.

## 3. What it teaches

- Shot-boundary detection for **short-form/social footage** — a distinct distribution
  from studio or documentary content (BBC/RAI), where the "cut" density and transition
  styles differ.
- The window-of-frames, frame-wise-annotation formulation (shared with M-15's evaluation
  and the M-21 C/T/E dataset).
- Neural architecture search over 3D ConvNets + Transformers as an SBD model-design
  strategy.