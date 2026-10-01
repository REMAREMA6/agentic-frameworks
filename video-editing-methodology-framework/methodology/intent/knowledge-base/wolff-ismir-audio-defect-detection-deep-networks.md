# Wolff, Mignot & Roebel — Audio Defect Detection in Music with Deep Networks (ISMIR 2021)

- **Title:** "Audio Defect Detection in Music with Deep Networks" — Proc. of the 22nd International Society for Music Information Retrieval Conference (ISMIR)
- **Author/Site:** Daniel Wolff, Rémi Mignot, Axel Roebel — IRCAM (UMR 9912 STMS, CNRS/Sorbonne Université), Paris
- **Source URLs:** https://archives.ismir.net/ismir2021/paper/000095.pdf (PDF; body fetch returned raw binary — metadata and abstract via search capture at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed ISMIR conference paper; metadata/abstract captured via search from the official ISMIR archives.

**Capture note:** the official PDF could not be read as text (raw binary). Title, authors, venue, pages and the abstract-derived facts below came from the ISMIR 2021 archive/abstract capture at access time; only the paper's own title, author and venue strings are quoted verbatim. Legitimacy flag: published research paper (primary); quotes limited to the captured front matter.

---

## 1. What it says (verbatim excerpts — ISMIR 2021 front matter)

> Paper title: "Audio Defect Detection in Music with Deep Networks"
> Authors: "Daniel Wolff, Rémi Mignot, Axel Roebel" (IRCAM, UMR 9912 STMS)
> Venue/pages: Proc. 22nd Int. Society for Music Information Retrieval Conf. (ISMIR), Online, Nov. 7–12 2021, pp. 762–768

Abstract-derived content (per the search capture of the abstract, not verbatim-quoted):

> The work adapts the Wave-U-Net architecture to detect audio defects ("click detector"), evaluated against traditional signal-processing click detection; the paper examines context sensitivity — distinguishing deliberately inserted/authentic clicks from defective ones.

## 2. Facts

- Published ISMIR 2021 (pp. 762–768): audio **defect detection in music** with a deep network (an adaptation of the Wave-U-Net encoder-decoder), positioned against classical click/defect detectors.
- The defining research question is **context sensitivity**: the same click-like event may be a musical artefact (percussion transient, vinyl crackle kept intentionally) or a defect — a detector must use context, not just local statistics.
- This is the deep-learning successor to the classical statistical click-detection line of M-138 (Godsill & Rayner / CEDAR), evaluated on music rather than speech.

## 3. What it teaches

- Defect detection on **music/audio-content** output is a live deep-learning research topic; a modern editor-QC agent can cite a peer-reviewed detector family (Wave-U-Net-based) beyond old-school thresholding.
- The context-sensitivity insight is directly relevant to finished edits: a pop/click inside music may be intentional (percussion); naive level-based detection (e.g., volumedetect spikes, M-139) will false-positive — detectors must filter or classify by context.
- This is the music-domain counterpart to the speech/mixed-content metrics (M-141..M-144): choose a detector whose training domain matches the material being QCed.

**Cross-check note:** deep detector vs the classical approach in M-138; music domain vs speech models M-141/M-142/M-143 and general UGC M-144; the declipping survey M-146 provides the broader method taxonomy.

**M-145** — Gap 17, Tier 4 material gathering — audio output QC: learned audio-defect detection for music with context sensitivity.