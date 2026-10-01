# AAF Edit Protocol — Mob types and the raw-vs-editorial distinction

- **Title:** AAF Edit Protocol (section 6, "Editing Model Details"; AAF = Advanced
  Authoring Format)
- **Author/Site:** AAF Association / Advanced Media Workflow Association (AMWA) —
  aafassociation.org
- **Source URLs:** https://aafassociation.org/ (Edit Protocol document; captured text
  saved /tmp/opencode/aafeditprotocol.txt, 4,371 lines)
- **Date accessed:** 2026-09-08

Captured via direct download + text extraction on 2026-09-08. AAF is the interchange
format in the "relatively advanced" EDL family per M-23. Section 6 defines the Mob
types; the passages quoted below are verbatim from the captured text and answer the
raw-registration vs editorial-clip distinction.

---

## 1. What it says (verbatim — /tmp/opencode/aafeditprotocol.txt section 6)

On export/import and the derivation chain (§6.1):

> "An exporting application should include and reference the Mobs for the entire
> derivation chain to the extent that it is aware of it. The end of the derivation
> chain (i.e. the original material), to the extent it is aware of it, shall be
> specified using a zero-value SourceClip object. This indicates that the exporting
> application did not know of any earlier sources."

> "If a reference is made to a CompositionMob or MasterMob, that Mob shall be included
> in the AAF file. If a reference is made to a SourceMob, that Mob should be included in
> the AAF file."

Top-level composition (§6.3):

> "A top-level composition shall be specified using a CompositionMob with Mob::UsageCode
> property equal to Usage_TopLevel. A top-level composition shall not be referenced by
> another Mob in the AAF file."

Adjusted-clip composition and its legacy note (§6.6):

> "Some applications support the notion of an adjusted-clip in which an effect is
> applied directly to a clip and applies to all uses of that clip, e.g. an audio gain
> effect."

> "Legacy note: An alternative representation of an adjusted-clip composition is
> prevalent in legacy files. This representation is a MasterMob containing an
> OperationGroup."

Template clip (§6.7):

> "A template clip shall be specified using a MasterMob with Mob::UsageCode property
> equal to Usage_Template. Each essence track of a template clip shall contain exactly
> one SourceClip. The SourceClip shall have zero-value to denote the end of the known
> derivation chain. If all the template clip essence tracks are updated to refer to
> particular sources, then the template clip shall be converted to a clip."

Clip — the editorial unit (§6.8):

> "A clip shall be specified using a MasterMob with no Mob::UsageCode property."

> "A clip shall only reference the following kinds of material:
> • a file source
> • an import source
> • a tape source
> • a film source"

> "A MasterMob shall not reference more than one essence track of a particular file
> source from each time position in the MasterMob."

File source — the physical essence (§6.9):

> "A file source shall be specified using a SourceMob with an EssenceDescriptor that is
> a sub-class of FileDescriptor. A file source is also known as a file SourceMob."

> "The essence associated with a file SourceMob shall either be internal to the AAF file
> in an EssenceData object or external to the AAF file."

Recording source (§6.10):

> "When no physical source exists for file source material, such as in the case of live
> recordings, a recording source may be used to represent the source. A recording
> source is analogous to a tape source except that it does not represent a source that
> physically existed. It is used to provide a timecode reference to file source
> material. A recording source shall be specified using a SourceMob with a
> RecordingDescriptor."

Import source (§6.11):

> "An import source represents the source of file source material imported by
> application-specific means. An import source shall be specified using a SourceMob
> with an ImportDescriptor. An import source is also known as an import SourceMob."

## 2. Facts (context, not restriction)

- AAF distinguishes physical/essence Mobs (**SourceMob** — file, tape, film,
  recording, import sources carrying the actual essence timecode/reference) from
  editorial Mobs (**MasterMob** — the clip, template, adjusted-clip representations;
  **CompositionMob** — the timeline/film).
- The clip is a MasterMob with **no** UsageCode; templates use Usage_Template and
  convert to clips once sources exist; top-level compositions use Usage_TopLevel and
  must not be referenced by another Mob.
- A MasterMob may not reference more than one essence track of a particular file source
  from each time position — an editorial constraint tying a clip to a single source
  track at any one time.
- The zero-value SourceClip marks the end of the known derivation chain (the original
  material).

## 3. What it teaches

- The named raw-vs-editorial distinction the Gap-8 question needed: **SourceMob =
  physical/recording**, **MasterMob = editorial clip** (with usage codes for
  template/adjusted states and a zero-value SourceClip closing the derivation chain).
- A clip is an editorial entity that references a single source-track choice per time
  position — i.e., the "take/selection" sits in the MasterMob, not in the SourceMob.
- AAF is the interchange framing for the "non-destructive timeline output" gap (M-22/
  M-23 family) and the standard to-name when the executor target is AAF-compatible NLEs.