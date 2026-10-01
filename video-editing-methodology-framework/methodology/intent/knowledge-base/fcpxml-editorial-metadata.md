# Final Cut Pro 7 XML Interchange Format — Elements Catalog (editorial metadata)

- **Title:** Final Cut Pro 7 XML Interchange Format — Elements Catalog
- **Author/Site:** Apple Developer Documentation Archive
  (developer.apple.com/library/archive)
- **Source URLs:**
  https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html
- **Date accessed:** 2026-09-08

The prior working URL (missing the `AppleApplications/Reference/` path segment)
404'd; the correct archive URL above was re-located and fetched on 2026-09-08. Full
page output saved to
/home/lordwhitefire/.local/share/opencode/tool-output/tool_082c094c5001KS4ctMC36W8S06.
The page is a **Retired Document**. Passages below are verbatim from that capture.

---

## 1. What it says (verbatim — Elements Catalog capture, 2026-09-08)

Page status and purpose:

> "**Important:** This document may not represent best practices for current
> development."

> "This chapter describes all the elements of the Final Cut Pro XML Interchange
> Format."

Element-catalog conventions:

> "**Important:**  This chapter uses two descriptive conventions. The plus (+) sign
> precedes a subelement that is required. An asterisk (\*) precedes a subelement that
> cannot be inherited and must be explicitly encoded."

`clip` and `clipitem` — the browser clip vs the track clip:

> "Encodes a clip in the Browser." (clip — parents `xmeml`, `children`)

> "Encodes a clip in a track." (clipitem — parent `track`)

> "Note that `start`, `end`, `link`, `syncoffset`, and `enabled` are subelements of
> `clipitem`, but not of `clip`."

`itemhistory`:

> "A list of UUIDs associated with a `clipitem`."

> "Final Cut generates a UUID for a `clipitem` when the item is first exported, and
> subsequently whenever the item is modified and exported again. The top UUID in the
> list is the current UUID for the item and is guaranteed to be unique. The rest of the
> list is a historical record of the UUIDs associated with the item. (The bottom UUID
> item in the list is the initial UUID generated for the `clipitem` or the UUID of the
> original item from which the current item is derived.)."

`logginginfo` — the per-clip logging group:

> "Encodes logging information for a clip." (parents `clip`, `clipitem`)

Subelements with parent `logginginfo`:

> "A string describing a clip or sequence." (description)

> "A string specifying a scene identifier or name for a clip." (scene)

> "A string specifying a shot or take identifier." (shottake)

> "A string specifying the logging note for a clip." (lognote)

> "A Boolean value specifying the state for a clip." (good)

> "A string with scene information from the Cinema Tools database." (scenenote)

> "A string with shot information from the Cinema Tools database." (shotnote)

> "A string with take information from the Cinema Tools database." (takenote)

`filmdata` — the Cinema Tools film-origin group:

> "Encodes metadata imported from Cinema Tools." (parents `clip`, `clipitem`)

> "You cannot enter or edit this data from Final Cut Pro, but you can import it."

`filmslate`:

> "Encodes information about the scene and take." (parent `filmdata`)

> "The Cinema Tools database has separate text field for Scene and Take, which appear
> concantenated as Slate in the application."

`scene` / `take` / `slate`:

> "A string describing the scene." / "A string describing the take." / "A string
> specifying the Cinema Tools Slate information."

`cameraroll` / `labroll` / `dailyroll`:

> "A string describing the camera roll." / "A string describing the lab roll." / "A
> string describing the daily roll." (parents `filmdata`)

`keycode`:

> "Encodes information about the keycode for a film." (parent `filmdata`; subelements
> `+prefix`, `+feetframes`, `perfoffset`, `reversed`)

## 2. Facts (context, not restriction)

- The `clipitem` subelement list includes `+`start`, `+`end`, `in`, `out`,
  `masterclipid`, `logginginfo`, `file`, `timecode`, `sourcetrack`, `filmdata`,
  `itemhistory`. The `clip` subelement list includes `name`, `duration`, `rate`,
  `logginginfo`, `filmdata`, `description`, `masterclipid`, `ismasterclip`.
- FCP XML carries both the *logging-level* shot/take fields (`scene`, `shottake`,
  `lognote`, `good` in `logginginfo`) and the *film-origin* fields (`filmslate` scene/
  take/slate in `filmdata`, plus `cameraroll`/`labroll`/`dailyroll`/`keycode`).
- `good` is literally the editorial selection-status field: "A Boolean value specifying
  the state for a clip."
- Wikipedia's EDL article (see M-23) places FCP XML in the "relatively advanced" file
  formats that "can contain sophisticated EDLs."

## 3. What it teaches

- The named editorial metadata surface for a clip in a standard interchange format:
  scene identifier, shot/take identifier (`shottake`), logging note, and the `good`
  Boolean selection state — exactly the "shot/take data model + editorial status"
  primitives Gap 8 is about.
- Film-origin metadata (Cinema Tools slate/camera roll/lab roll/keycode) attaches to
  the clip via `filmdata` and is import-only in Final Cut Pro.
- Structural distinction: `clip` (browser/asset) vs `clipitem` (in-track instance with
  `start`/`end`/`enabled`) — asset vs placement, mirroring the SourceMob/MasterMob
  split in AAF (M-38).
- Retired-document caveat: the format is legacy (Final Cut Pro 7 era); current FCPXML
  reference pages exist but were not fetched this pass (open item).