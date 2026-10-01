# Gate evidence — relocated source text layers

**Why this directory exists.** The two primary-PDF text layers the judges were fenced to were
built in `/tmp/opencode/mma-gate/` and cited by that path. `/tmp` is volatile. **267 verdict
files** under `gate-verdicts/` cite one or both of them. If `/tmp` had cleared, every one of
those verdicts would have been unverifiable and the model would have had to be re-gated from
scratch. The files now live here, inside the project, and are checksummed.

Moved on **2026-09-27**, before anything else in that round of work.

## Path mapping — old path to durable path

| Old (volatile) path | Durable path | Cited by |
|---|---|---|
| `/tmp/opencode/mma-gate/p96.txt` | `gate-evidence/p96.txt` | 150 verdict files (182 references) |
| `/tmp/opencode/mma-gate/pm.txt` | `gate-evidence/pm.txt` | 121 verdict files (143 references) |

**267 verdict files** cite at least one of the two (some cite both). The 121 figure is the
`pm.txt` count — the set of verdicts that would have become unverifiable first, since every MOBMAS
citation goes through it.

**The verdict files were deliberately not edited.** They are the audit record, and they still
carry the `/tmp` path because that is the path that was actually fenced at the time. This file
is the bridge: a reader who sees `/tmp/opencode/mma-gate/p96.txt` in a verdict resolves it here.
Rewriting 267 verdicts to a new path would have altered the record of what the judges were
shown, which is worse than a documented path change.

## What the files are

| File | Source | What it is |
|---|---|---|
| `p96.txt` | `source-pdfs/uschold-gruninger-1996-ker.pdf` | Text layer of Uschold & Grüninger 1996, "Methodology for building ontology-based technical applications". Cited as **P96**. |
| `pm.txt` | `source-pdfs/mobmas-tran-2005-thesis.pdf` | Text layer of Tran 2005, "MOBMAS — A methodology for ontology-based multi-agent systems development". Cited as **PM**. |
| `p96.err`, `pm.err` | — | Extraction logs from the original `pdftotext` runs. Empty and near-empty respectively; kept for completeness. |

The three working extracts (`uschold-gruninger-1996-method.md`, `uschold-king-moralee-zorgios-1998-enterprise.md`,
`mobmas-tran-2005-ontology-model.md`) were never in `/tmp`; they live in
`ontology/intent/knowledge-base/extracts/` and are unaffected by this move.

## Integrity

- `CHECKSUMS.sha256` — SHA-256 of `p96.txt` and `pm.txt`, recorded at the moment of the move and
  verified with `sha256sum -c` immediately afterwards. Both `OK`.
- `SOURCE-PDF-CHECKSUMS.sha256` — SHA-256 of the three source PDFs, so the text layers can be
  re-derived and the derivation itself checked.

Verify with:

```
cd ontology/mental-models/ontology-manager/gate-evidence
sha256sum -c CHECKSUMS.sha256
```

## Why line numbers in the verdicts still hold

The text layers were moved byte-for-byte, not re-extracted or re-flowed. **Line N in
`p96.txt` and line N in `pm.txt` are the same lines the judges read**, at the old path and the
new one alike. That is the property that keeps 267 verdicts verifiable, and it is why the move
was a rename rather than a re-extraction.
