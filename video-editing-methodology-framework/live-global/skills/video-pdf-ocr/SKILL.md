---
name: video-pdf-ocr
description: "Read an image-only PDF by rasterising each page and sending it to a vision model, then verifying the text. Use when a PDF has no text layer and pdftotext returns nothing usable."
---

# PDF OCR — image-only pages

A PDF with no text layer cannot be extracted; it has to be looked at. This is how.

## The rule

**One model, always:** `meta/llama-3.2-11b-vision-instruct` on the NVIDIA hosted vision API.
Not a local model, not a different hosted model. The result is only as good as the model that
reads it, and swapping it silently changes every number in the output.

## The four steps

1. **Rasterise** — `pdftoppm` at **300 dpi**. Below 300 the text is not reliably legible, and a
   misread character in a citation is worse than no citation.
2. **One POST per page.** Not a batch, not a combined image. One page, one request, one result.
3. **Write per-page text** to a `.txt` next to the images, so a page can be re-read without
   re-rasterising.
4. **Verify.** Read the extracted text back. A page that produced nothing, or produced
   something that does not parse as the kind of content the page should hold, is re-run — not
   accepted.

## Gotchas that cost real time

| Symptom | What it actually is |
|---|---|
| The model is "not available" | the exact model id is wrong; it is `meta/llama-3.2-11b-vision-instruct` and nothing else |
| Text comes back as fragments | pages were batched instead of sent one at a time |
| Output is empty | the raster was below 300 dpi, or the page is genuinely blank |
| Rate limited | too many pages too fast — the limit is per minute, so pace the requests |
| Text has plausible but wrong characters | not verified — run step 4 |

**Four failure signatures are known and fixed.** Check the table before re-deriving anything;
most OCR problems are one of these four wearing a different mask.

## Run it detached

The run must survive the session. Multi-page documents take long enough that a session-bound run
loses the work partway through.

## Record the usage

Log the document, the page count, and which pages needed a re-run. A document that failed on
page 14 should not fail the same way twice.

## Never

- **Never substitute a different vision model.**
- **Never go below 300 dpi** to save time.
- **Never batch pages into one request.**
- **Never ship unverified text.** An unverified OCR result is a guess with a citation attached.
