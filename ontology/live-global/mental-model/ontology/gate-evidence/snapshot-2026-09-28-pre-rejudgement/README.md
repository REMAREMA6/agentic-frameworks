# Snapshot — 2026-09-28, before the re-judgement run

Taken on the owner's instruction (ruling 5 of this session), after the mistaken 2026-09-28 change
was reverted and before any judge re-ran.

## What this is

A byte-exact copy of the whole ontology-manager model as it stood at that moment. **Its purpose is
to make the next bad pass cheap to undo.** On 2026-09-28 a change was made across 12 files on a
mistaken attribution. It had to be undone by hand, one edit at a time, and there was no baseline to
diff against — the project is not under version control and there were no backups. That is the gap
this folder closes.

## How to use it

```
diff -u gate-evidence/snapshot-2026-09-28-pre-rejudgement/mental-model.md mental-model.md
```

Repeat per file. Any file that differs was changed after this point, and the diff says exactly how.

## Contents

| File | What it is |
|---|---|
| `mental-model.md` | the assembled model (P4) |
| `source-map.md` | Source Map (P1) |
| `extraction-log.md` | Extraction Log (P2) |
| `cue-strategy-model.md` | Cue/Strategy Model (P3) |
| `decision-model.md` | Decision Model (P3) |
| `judgment-criteria-model.md` | Judgment Criteria Model (P3) |
| `build-report.md` | Build Report (P4) |
| `declared-coverage-gaps.md` | declared coverage gaps |
| `fence-rule.md` | what a judge may read, and its amendments |
| `gate-pointer-table.md` | source pointers and the `D` collision |
| `rework-brief-cd6-cd10.md` | the CD6/CD10 rework brief |
| `SOURCES.md` | the knowledge base — the one door a claim enters from outside the material |
| `evidence-checksums-at-snapshot.sha256` | checksums of `p96.txt` / `pm.txt` as they stood |
| `SHA256SUMS.txt` | checksums of the copies above, written at snapshot time |

`SHA256SUMS.txt` was written **after** the copies were made, so `sha256sum -c SHA256SUMS.txt`
verifies the copies. The copy was then diffed against its source, and the source files were
unmodified.

## What this snapshot is not

It is not a version control history and it does not replace one. It is one frozen moment, taken
before one pass, for the specific purpose above. **It is also not the pre-mistake state of
2026-09-28** — the mistaken change was already reverted when this was taken. Reverting by hand
without a baseline means the restore is attested by the reverted passages reading correctly, not by
a diff; that limitation is recorded in `build-report.md`.

## Standing rule

**Take a snapshot before any bulk pass, not after.** A snapshot taken after a change records the
change, which is the one moment it is worth nothing.
