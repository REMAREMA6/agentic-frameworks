# E6: Dailies, Coverage, Selects & Logging — Reasoning Extraction

## netflix-dailies-best-practices.md
**Reliability**: no tag
**Patterns**:
- Dailies as pipeline with named phases (checklist-shaped workflow)
- Cross-departmental ownership with explicit hand-off surfaces
- Pre-production planning minimizes downstream error
- Creative and technical decision dependency
- Forward-looking automation caveat

## pomfort-ale-files.md
**Reliability**: no tag
**Patterns**:
- Metadata vs media essence separation
- Self-describing format as extensibility surface (custom columns)
- One row per clip as atomic logging unit
- Timecode lives in media, not ALE

## flame-loading-ale-files.md
**Reliability**: no tag
**Patterns**:
- Record-timecode gap as design consideration
- ALE is clip list, not edit list (inventory vs instruction)
- Independent format verification across vendors
- Heading carries frame-rate and pixel-format metadata

## avid-scriptsync-option.md
**Reliability**: vendor product page
**Patterns**:
- Script-as-index model
- Text-based editing inversion
- Commercial precedent for transcript-to-timeline bridge

## avid-phrasefind-scriptsync-ai-faq.md
**Reliability**: no tag
**Patterns**:
- Per-clip transcription caching as efficiency pattern
- Local/on-premise processing as constraint
- Single-track limitation as real-world constraint
- Pipeline decomposition: transcribe → align → match

## qtake-on-set-post.md
**Reliability**: vendor blog
**Patterns**:
- On-set good/NG marking as earliest triage point
- Shared editing vocabulary across field and suite
- Metadata capture point matters for downstream efficiency

## wikipedia-camera-coverage.md
**Reliability**: no tag
**Patterns**:
- Coverage as structural surplus (most footage unused)
- Clean-frame principle: hold shots for edit flexibility
- "Saw fit to print" maps to "mark as good"
- Four coverage methods imply different editorial needs
- Coverage provides options, not decisions

## film-industry-terminology-california.md
**Reliability**: no tag
**Patterns**:
- Role-based metadata responsibility mapping
- Slate-to-scene-to-dailies link is standard vocabulary
- Crew structure as pipeline context

## yamdu-camera-coverage.md
**Reliability**: no tag
**Patterns**:
- Coverage as editing-freedom metric
- Script supervisor as human logging system
- Pre-production planning determines post-production options

## filmskills-basic-coverage.md
**Reliability**: educational vendor
**Patterns**:
- Coverage as prerequisite for editing (quality gate)
- Master shot + matching coverage as basic unit
- Capture limitation awareness

## ryan-axe-assistant-editor.md
**Reliability**: no tag
**Patterns**:
- Scale figure: hundreds of takes per day
- Bin-per-camera-roll + subclips-per-take as canonical organization
- Frame-accurate sync as discrete benchmarkable operation
- Dual media delivery

## fsu-film-handbook-assistant-editing.md
**Reliability**: no tag
**Patterns**:
- Complete 13-step assistant-editing pipeline
- NG classification before editor sees material (hard filter)
- Tool chain is multi-application
- Mix-only subclips as editor-experience optimization
- Green action markers for usable-range annotation

## aspect-stringouts-selects.md
**Reliability**: vendor blog
**Patterns**:
- Documentary assembly ladder: raw → string-out → selects → assembly
- Transcript as retrieval index for string-outs
- Selects as explicit lockable intermediate state
- 13-step workflow staged and sequential

## umbc-action-quality.md
**Reliability**: no tag
**Patterns**:
- Expert-score labeling as ground-truth design
- Pose-based regression as quality proxy
- Limit of physical-action quality for dialogue scenes

## trecvid2007-bbc-rushes.md
**Reliability**: no tag
**Patterns**:
- Rushes summarization as formal version of junk-reduction (4% target)
- Ground-truth + human judges on inclusion/redundancy
- Baseline difficulty: few systems beat simple baselines
- Multiple summary forms recognized

## trecvid2008-bbc-rushes.md
**Reliability**: no tag
**Patterns**:
- Junk-reduction vs important-segment inclusion are separable success criteria
- 2% compression limit quantifies expendability
- Well-formedness is human-judged quality dimension
- Baseline as control, not opponent

## limecraft-ebu-script-collaboration.md
**Reliability**: vendor presentation
**Patterns**:
- Script-as-hub model
- Manual transcription cost as economic motivation (~10 EUR/min)
- Transcript lines become edit materials
- Scale challenge ("factor 10") requires automation

## reisz-technique-of-film-editing.md
**Reliability**: no tag
**Patterns**:
- Canonical dailies pipeline (optical era) with modern analogs
- Edge numbers as ancestor of timecode/keycode
- Selection is human step
- Rough assembly leaves shots longer than necessary
- Rejected takes filed for possible future use

## autotag-springer.md
**Reliability**: no tag
**Patterns**:
- Metadata taggers as human role being automated
- Shooting ratio as structural cause of workload
- Multi-language tagging (16 languages)
- Direct research counterpart to framework goal

## multimodalsociety-dailies.md
**Reliability**: vendor blog
**Patterns**:
- Explainable rejection reasons (timestamped)
- Ranking + picks as output format
- Dependency-light design as practical constraint
- Deterministic, explainable triage

## eddie-ai-scripted-mode.md
**Reliability**: vendor marketing
**Patterns**:
- Script-as-map editing
- Per-line take-selection decomposition
- Cross-NLE export as requirement

## eddie-ai-features.md
**Reliability**: vendor marketing
**Patterns**:
- Ingest-log-select-assembly-export as commercial pipeline
- Assistant-editor workflow as quality bar
- Rough Cuts mode as user-in-the-loop selection

## redshark-eddie-ai-v3-nightshift.md
**Reliability**: trade press
**Patterns**:
- Overnight batch editing as ideal workflow
- Operation list as feature-level decomposition
- Duration cap on automated assembly (40 min)
- Story-guidance input for narrative structure

## cinematography-forum-traditional-film-editing.md
**Reliability**: no tag
**Patterns**:
- Picture rushes are not cut, sound is cut (asymmetry)
- Sync mark detection via flash-out frames
- Edge/log number discipline for traceability
- Sync tone at head/tail of each take

## raindance-6-stages-of-editing.md
**Reliability**: no tag
**Patterns**:
- Canonical six-stage pipeline: Logging → Assembly → Rough → First → Fine → Final
- Logging as Stage 1 with notes preserved
- First assembly may run concurrently with shooting
- Intentional roughness in rough cut
- EDL-to-conform as finishing bridge

## nyfa-rough-cut-to-final-cut.md
**Reliability**: no tag
**Patterns**:
- Logging as assistant-editor domain with dual duties
- "Several times longer than final cut" as ratio floor
- Coverage gaps surfaced late cost the most
- Four-task framing: Logging, Editor's Cut, Director's Cut, Final Cut