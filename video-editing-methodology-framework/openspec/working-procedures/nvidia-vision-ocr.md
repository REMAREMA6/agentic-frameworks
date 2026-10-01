# Working procedure — OCR of image-only PDFs via the NVIDIA hosted vision API

## When this applies

Whenever a kept primary source is an image-only PDF scan with no text layer and exact
verbatim quoting of its pages is needed (e.g. the CMX 3600 spec PDF,
`/tmp/opencode/CMX3600.pdf`). Do not guess at new models, paid seams, or other OCR tools:
use this procedure, proven on 2026-09-10 with the CMX 3600 spec (57/57 pages).

## The rule (user directive, permanent)

- Use the NVIDIA hosted OpenAI-compatible chat/completions endpoint with the ONLY model
  verified working for this account: `meta/llama-3.2-11b-vision-instruct`.
- Key: `NVIDIA_API_KEY`, exported in `~/.bashrc` lines 154–155 (type `api`, starts
  `nvapi-`).
- The OCR script must be resumable (skip pages already transcribed) and must retry
  transient errors with backoff.
- Never switch models on a hunch — test first (see "Model availability" below).

## The full mechanics

1. Render each page at 300 dpi: `pdftoppm -png -r 300 -f <n> -l <n> <pdf> <out-prefix>`.
2. One request per page:
   `POST https://integrate.api.nvidia.com/v1/chat/completions`
   - `Authorization: Bearer $NVIDIA_API_KEY`
   - body: messages with the rendered page as a `data:image/png;base64,…` `image_url`
     content part, `max_tokens: 8192`, and a verbatim-transcription prompt.
   - Working script: `/tmp/opencode/ocr_cmx3600_llama.py` (resumable, ~1.5 s sleep,
     retries 429/500/503/504 with 10–60 s backoff, writes `__OCR_FAILED__` after 6
     failed tries).
3. Save one plain-text file per page: `/tmp/opencode/cmx3600-nvidia/cmx3600-p-01.txt` …
   `p-57.txt`.
4. Verify after a full run: exactly N files, zero `__OCR_FAILED__` markers, and
   `GOOD=<N>/<N> FAILED=0 MISSING=`. Spot-check the first, middle, and last pages.

## Model availability (build.nvidia.com gotcha)

- `/v1/models` lists the **public catalog**, NOT the models enabled for an account. A
  listed model commonly 404s with
  `{"status":404,"detail":"Function '<function-id>': Not found for account '<account-id>'"}`
  — meaning it is not activated per-account (enable it on the model's build.nvidia.com
  page), not that the key or request is wrong.
- Verified status (2026-09-09/10): `nvidia/cosmos-reason2-8b`,
  `microsof/phi-3-vision-128k-instruct`, `microsof/kosmos-2`, `nvidia/neva-22b`,
  `nvidia/vila` → 404; `nvidia/cosmos3-nano-reasoner` → not in the account catalog;
  `meta/llama-3.2-90b-vision-instruct` → timeouts/504; `google/diffusiongemma-26b-a4b-it`
  → returns 200 but OCR quality is worse (drops words, misreads, hallucinated numerics) →
  rejected; **`meta/llama-3.2-11b-vision-instruct` → works**.
- `nvidia/cosmos-reason2-8b` is listed but was not enabled for the account (404 until
  activated).

## Rate limits and error codes

- `429` = the true per-model rate limit. Never observed during the full 57-page run.
  No public limit table exists: official docs at docs.api.nvidia.com; each model page on
  build.nvidia.com shows "Your personal rate limit" top-right; NVIDIA moderator policy:
  free-tier limits are dynamic ("dependent on model, use-case and the amount of current
  overall traffic"), baseline ~40 RPM per model, no free-tier increases.
- `500` / `503` / `504` = NVIDIA gateway load, NOT rate limits. Retry with backoff.
  Observed frequently; a full run completes by letting the resumable script retry.
- Measured throughput of this OCR run: ~2–6 requests/min.

## Failure signatures and fixes (all encountered and proven)

- **Persistent `500` on one page** → the source render is likely corrupt. Page 36: the
  original PNG (237 KB) 500'd repeatedly; re-rendering with pdftoppm (1.1 MB) fixed it.
  Re-render before debugging anything else.
- **Repeated `504` on a large page** → re-render at lower DPI (page 57 cleared after a
  200 dpi re-render; retries then succeeded).
- **Model degeneration on a dense page** (repeated characters/fabricated tables) →
  page 21's printed alignment-ruler rows (`1'222222222…`, `:----:----:…`) made the model
  loop (24,658 chars) and then truncate (446-char top half); 150 dpi re-render gave a
  clean but truncated top; the **bottom half was hand-transcribed by the user** from the
  re-render. The ruler rows ARE real printed content, not a glitch.
- **This model cannot view images itself** — all checks here are text-based
  (hashes, char counts, diff vs a human transcription).

## Operational notes

- Run the OCR script detached (e.g. `setsid nohup … &`) so a tool timeout does not kill
  it; poll the output files in later calls. The script is resumable, so restarts are free.

## Usage record (proven 2026-09-10)

- CMX 3600 spec PDF (57 pp, image-only, 43.8 MB): **57/57 pages transcribed**,
  ~88,277 chars total, at `/tmp/opencode/cmx3600-nvidia/`. Page 21 bottom half
  hand-transcribed by the user (canonical `cmx3600-p-21.txt`; user md kept at
  `/home/lordwhitefire/video-editing-methodology-framework/tmp-transcribe/page_21_transcription.md`).
  DiffusionGemma tested and rejected. The earlier Gemini-vision attempt (11/57 pages,
  2026-09-09) was quota-blocked and superseded.