# Computational Video Editing for Dialogue-Driven Scenes (Roughcut, Leake et al., 2017)

- **Title:** Computational Video Editing for Dialogue-Driven Scenes
- **Author/Site:** Mackenzie Leake (Stanford University), Abe Davis (Stanford University),
  Anh Truong (Adobe Research), Maneesh Agrawala (Stanford University) — ACM Transactions
  on Graphics 36(4), Article 130 (July 2017)
- **Source URL:** https://graphics.stanford.edu/papers/roughcut/files/roughcut-small.pdf
- **DOI:** http://dx.doi.org/10.1145/3072959.3073653
- **Date accessed:** 2026-09-08 (paper text captured from the PDF; `/tmp/roughcut.txt`)

Captured from the paper's abstract, Figure 1 caption, and introduction. All quoted text is
verbatim from the captured PDF text.

---

## 1. The abstract (verbatim)

> We present a system for efficiently editing video of dialogue-driven scenes. The input to
> our system is a standard film script and multiple video takes, each capturing a different
> camera framing or performance of the complete scene. Our system then automatically
> selects the most appropriate clip from one of the input takes, for each line of dialogue,
> based on a user-specified set of film-editing idioms. Our system starts by segmenting the
> input script into lines of dialogue and then splitting each input take into a sequence of
> clips time-aligned with each line. Next, it labels the script and the clips with
> high-level structural information (e.g., emotional sentiment of dialogue, camera framing
> of clip, etc.). After this pre-process, our interface offers a set of basic idioms that
> users can combine in a variety of ways to build custom editing styles. Our system encodes
> each basic idiom as a Hidden Markov Model that relates editing decisions to the labels
> extracted in the pre-process. For short scenes (< 2 minutes, 8-16 takes, 6-27 lines of
> dialogue) applying the user-specified combination of idioms to the pre-processed inputs
> generates an edited sequence in 2-3 seconds. We show that this is significantly faster
> than the hours of user time skilled editors typically require to produce such edits and
> that the quick feedback lets users iteratively explore the space of edit designs.

## 2. The task framing — Figure 1 caption (verbatim, complete)

> Given a script and multiple video recordings, or takes, of a dialogue-driven scene as
> input (left), our computational video editing system automatically selects the most
> appropriate clip from one of the takes for each line of dialogue in the script based on a
> set of user-specified film-editing idioms (right). For this scene titled Fluffles, editing
> style A (top row) combines two such idioms; start wide ensures that the first clip is a
> wide, establishing shot of all the characters in the scene, and speaker visible ensures
> that the speaker of each line of dialogue is visible. Editing style B (middle) adds in
> the intensify emotion idiom, which reserves close ups for strongly emotional lines of
> dialogue, as in lines 4 and 5 where the emotional sentiment strength (shown in blue) is
> greater than 0.65. Editing style C (bottom) replaces the intensify emotion idiom with
> emphasize character that focuses on the Stacy character whenever Ryan has a particularly
> short line of dialogue, as in lines 1 and 3.

## 3. The idiom concept (verbatim, from the introduction)

> We build on the established concept of film-editing idioms, which represent
> rules-of-thumb for conveying a narrative through editing decisions – e.g., ensure that
> the speaker of each line of dialogue is visible, intensify emotion by using close ups for
> emotional lines, etc. (Figure 1).

## 4. Why the problem matters (verbatim, from the introduction)

> Unfortunately, the process of editing several takes together is slow and largely manual;
> editors must review each individual take, segment it by hand into clips, and arrange
> these clips on a timeline to tell a story. With existing frame-based video editing tools
> this process is especially tedious, making creative exploration of different editing
> styles very difficult.

## 5. What it teaches

- **Editing dialogue-driven scenes from a script and multiple takes**: the system selects
  the most appropriate clip from one of the takes **for each line of dialogue**, according
  to user-specified **film-editing idioms**.
- Idioms named in the paper: **start wide**, **speaker visible**, **intensify emotion**,
  **emphasize character** — composable into custom editing styles (styles A/B/C shown).
- The pipeline: segment the script into lines of dialogue; split each take into a sequence
  of clips time-aligned with each line; label the script and clips with high-level
  structural information (emotional sentiment of dialogue, camera framing of clip, etc.);
  encode each basic idiom as a **Hidden Markov Model** relating editing decisions to the
  labels.
- Reported performance: for short scenes (< 2 minutes, 8-16 takes, 6-27 lines of dialogue)
  an edited sequence is generated in **2-3 seconds**, "significantly faster than the hours
  of user time skilled editors typically require."

## 6. Facts (context, not restriction)

- Peer-reviewed: ACM Transactions on Graphics 36(4), Article 130, July 2017; DOI
  http://dx.doi.org/10.1145/3072959.3073653.
- Results viewable at http://graphics.stanford.edu/papers/roughcut (per the paper's
  footnote).