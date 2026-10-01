# E12: output-file-validation — Reasoning Extraction

## ebu-qc-platform-0044b-video-freeze.md
**Reliability**: HIGH
**Patterns**:
- Machine-readable catalogue of QC checks
- Freeze detection as formal standardised check (0044B)
- Distinguish objective vs subjective test categories

## dpp-quality-control-guidelines.md
**Reliability**: HIGH
**Patterns**:
- Layered output validation: automated compliance + measurements + human eyeball + report
- Named sign-off owner
- Report artifact paired with delivery

## telestream-vidchecker-file-based-qc.md
**Reliability**: MEDIUM
**Patterns**:
- Check container level first, then decoded signal
- QC = fitness for intended purpose
- Automated QC plus human pass is documented pattern

## interra-baton-file-based-qc.md
**Reliability**: MEDIUM
**Patterns**:
- Cross-check declared-vs-actual
- Parameterise per delivery target via compliance profiles
- Ship with pre-defined test plans

## tektronix-cerify-automated-qc.md
**Reliability**: HIGH
**Patterns**:
- Rules engine: decode/verify, report pass/fail per check
- QC as guard against transcode integrity failure
- Verify both syntax and signal

## dcp-o-matic-verifying-dcps.md
**Reliability**: HIGH
**Patterns**:
- Plan-vs-output via hash comparison (CPL → PKL → asset hashes)
- Grade findings by consequence: Error/Warning/good
- Validate plan XML against schema

## dcpdoctor-dcp-validator.md
**Reliability**: MEDIUM
**Patterns**:
- Beyond hashing: full cross-referencing of ASSETMAP/PKL/CPL
- Identity/consistency checks (duplicate asset IDs)
- Prefer independent validator

## netflix-photon-imf-validation.md
**Reliability**: HIGH
**Patterns**:
- Source plan as machine-readable artifact (CPL)
- Open implementations enable validation tooling
- Unit of validation: single version of finished composition

## rapidpipeline-qc-tools-pixel-comparison.md
**Reliability**: MEDIUM
**Patterns**:
- Concrete pixel-by-pixel diff of rendered pairs
- Threshold + automated verdict as quality gate
- Control comparison variables

## ffprobe-stream-probing.md
**Reliability**: HIGH
**Patterns**:
- Programmatic probe as first validation filter
- Frame count as first-class query
- Machine output in standard formats

## ffmpeg-framemd5-framehash.md
**Reliability**: HIGH
**Patterns**:
- Per-frame hashing as comparison primitive
- Alignment fields catch timing differences
- Canonicalise before hashing

## swgde-ffmpeg-frame-md5-validation.md
**Reliability**: HIGH
**Patterns**:
- Complete reproducible method for output-vs-source
- List-diff over duration checks for dropped/duplicated frames
- Change only one variable in comparison

## qctools-bavc-audiovisual-analytics.md
**Reliability**: HIGH
**Patterns**:
- Compute per-frame statistics, plot against time
- Named per-frame comparison metrics (PSNRf/MSEf)
- Freeze/repetition as statistic family

## qube-render-farm-verification.md
**Reliability**: MEDIUM
**Patterns**:
- Verify render at frame granularity inside scheduler
- Job database as audit log
- Production-side guarantees complement output QC

## playpause-animation-internal-qc-pass.md
**Reliability**: LOW-MEDIUM
**Patterns**:
- Distinct QC step with phases and sign-off
- Deliverable-spec checklist
- Same tooling as client review