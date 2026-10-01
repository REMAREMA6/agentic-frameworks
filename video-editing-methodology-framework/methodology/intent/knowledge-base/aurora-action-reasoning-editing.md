# Learning Action and Reasoning-Centric Image Editing from Videos and Simulations (AURORA, NeurIPS 2024)

- **Title:** Learning Action and Reasoning-Centric Image Editing from Videos and Simulations
- **Author/Site:** Dheeraj Vattikonda, Luis Lara, Varun Jampani, Christopher Pal, Siva
  Reddy, Benno Krojer, Eva Portelance — Mila, McGill University, Stability AI,
  Polytechnique Montréal, HEC Montréal, ServiceNow Research
- **Source URL:** https://github.com/McGill-NLP/AURORA (all data and code); paper at
  https://proceedings.neurips.cc/paper_files/paper/2024/file/434d512d6d79a506fd32f8b39abb7c19-Paper-Datasets_and_Benchmarks_Track.pdf
- **Date accessed:** 2026-09-08 (full paper text captured; `/tmp/neurips-editbench.txt` —
  note: this filename predates identification of the content as the AURORA paper)

Captured from the paper's abstract and introduction. Scope: the AURORA Dataset, the
AURORA-BENCH benchmark, the training-data quality argument (minimal-change triplets), and
the paper's caution about automatic metrics for semantically hard editing tasks.

---

## 1. The abstract (verbatim)

> An image editing model should be able to perform diverse edits, ranging from object
> replacement, changing attributes or style, to performing actions or movement, which
> require many forms of reasoning. Current general instruction-guided editing models have
> significant shortcomings with action and reasoning-centric edits. Object, attribute or
> stylistic changes can be learned from visually static datasets. On the other hand,
> high-quality data for action and reasoning-centric edits is scarce and has to come from
> entirely different sources that cover e.g. physical dynamics, temporality and spatial
> reasoning. To this end, we meticulously curate the AURORA Dataset
> (Action-Reasoning-Object-Attribute), a collection of highquality training data,
> human-annotated and curated from videos and simulation engines. We focus on a key aspect
> of quality training data: triplets (source image, prompt, target image) contain a single
> meaningful visual change described by the prompt, i.e., truly minimal changes between
> source and target images. To demonstrate the value of our dataset, we evaluate an
> AURORA-finetuned model on a new expert-curated benchmark (AURORA-B ENCH) covering 8
> diverse editing tasks. Our model significantly outperforms previous editing models as
> judged by human raters. For automatic evaluations, we find important flaws in previous
> metrics and caution their use for semantically hard editing tasks. Instead, we propose a
> new automatic metric that focuses on discriminative understanding. We hope that our
> efforts : (1) curating a quality training dataset and an evaluation benchmark, (2)
> developing critical evaluations, and (3) releasing a state-of-the-art model, will fuel
> further progress on general image editing.

## 2. What it teaches

- A **typology of visual understanding** the editing agent must perceive and reason over:
  object replacement, attribute/style changes, and **actions/movement** — with action and
  reasoning-centric edits needing data that covers **physical dynamics, temporality, and
  spatial reasoning**, not static images.
- The **training-data quality principle**: a (source image, prompt, target image) triplet
  should contain a *single meaningful visual change* — truly minimal changes between source
  and target — so the model learns the edit, not incidental variation.
- The **AURORA-BENCH** benchmark covering 8 diverse editing tasks, with human-raters'
  judgments as the primary evaluation; and the caution that **automatic metrics have
  important flaws for semantically hard editing tasks**, motivating a new discriminative
  metric.
- Venue and provenance: 38th Conference on Neural Information Processing Systems (NeurIPS
  2024), Track on Datasets and Benchmarks.

## 3. Facts (context, not restriction)

- Data and code released at https://github.com/McGill-NLP/AURORA.
- This is an *image editing* dataset/benchmark wired into the knowledge base for the
  reasoning dimensions it names (action, movement, spatial/temporal reasoning), not as a
  video-editing tool.
- The introduction notes current models mostly follow the "inpainting paradigm"
  [Zhang et al., 2024, Xie et al., 2023] and perform localized object addition/removal or
  attribute edits.