# E4: Perception — Shot Catalog & Timeline — Reasoning Extraction

## opentimelineio-editorial-interchange.md
**Reliability**: no tag
**Patterns**:
- Non-destructive by external media reference
- Interchange-format trade-off: expressivity without media payload
- Plugin-adapter architecture over native vendor support
- API + format, not just a file

## edit-decision-list-cmx3600.md
**Reliability**: no tag
**Patterns**:
- Pick format by what it must express (CMX3600 simple vs AAF/XML sophisticated)
- Watch small-but-important compatibility details (reels, timecode, fps)
- Primary-source priority over flagged overviews
- OCR-verification discipline: verbatim but flagged zones of uncertainty
- Computed-semantics precision: fields 6-8 authoritative, field 9 reference only
- Graceful degradation for unrecognized statements

## azure-video-indexer-shot-detection.md
**Reliability**: no tag
**Patterns**:
- Boundary list → structured shot units with catalog metadata
- "Gap between shots" is defined concept (transition frames belong to neither)
- Editorial shot typing from first keyframe
- Quality-aware keyframe selection
- Detector-failure-regime awareness
- Production-stability caution: don't use artifacts folder

## google-video-intelligence-shot-change.md
**Reliability**: no tag
**Patterns**:
- Output convention: boundary = start of new segment
- Feature-based API formulation (SHOT_CHANGE_DETECTION feature)
- Scope trade-off: abrupt yes, gradual not promised

## hecate-thumbnails-gifs-summaries.md
**Reliability**: no tag
**Patterns**:
- Detection-first pipeline ordering
- Intentional gaps in shot ranges = output-quality decision
- Representative-frame selection by computational aesthetics
- Citation-identity verification (DOI check)
- Lightweight parameterized toolchain

## omnishotcut-relational-shot-boundary.md
**Reliability**: no tag
**Patterns**:
- Frame SBD as structured relational prediction
- Failure modes of existing methods drive design
- Synthetic data to defeat noisy manual labels
- Benchmark-number caution: record as reported, re-verify
- Citation-identity correction: not from AutoShot

## mpeg7-multimedia-description-schemes.md
**Reliability**: no tag
**Patterns**:
- Standards-level segment + time + attached metadata design
- Layer separation: content description vs content metadata
- Paywalled-detail verification discipline
- Standards stability as trust consideration (20-year stable)

## pbcore-cataloging-standard.md
**Reliability**: no tag
**Patterns**:
- Cataloging = elements + attributes + controlled vocabularies
- One standard, many shapes (vocabulary + data-sharing)
- Go to authoritative source when live URLs break
- Verify each schema name before claiming it exists
- Required vs optional prioritization

## ebu-core-tech3293.md
**Reliability**: no tag
**Patterns**:
- Canonical timeline model for detected shot (E=S+D(A))
- Three time-point encodings with preference rule (Elapsed Units preferred)
- Interoperability-driven base-vocabulary choice
- Ontology-mapping as interop strategy
- Capture-method reasoning when page blocked