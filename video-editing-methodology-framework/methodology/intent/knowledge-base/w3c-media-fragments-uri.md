# W3C Media Fragments URI 1.0 (basic) — temporal/spatial addressing of media

- **Title:** Media Fragments URI 1.0 (basic) — W3C Recommendation 25 September 2012
- **Author/Site:** W3C (Media Fragments Working Group); editors Raphaël Troncy, Erik
  Mannens, Silvia Pfeiffer, Davy Van Deursen
- **Source URLs:** https://www.w3.org/TR/media-frags/ (latest) ·
  https://www.w3.org/TR/2012/REC-media-frags-20120925/ (this version)
- **Date accessed:** 2026-09-08

Captured via direct webfetch on 2026-09-08 (full Recommendation saved to
/home/lordwhitefire/.local/share/opencode/tool-output/tool_082c287bb0017EBSavyyKNtPqy).
The standard means of addressing a time range of a media resource by URI — the
canonical `#t=` fragment. Passages below are verbatim from that capture.

---

## 1. What it says (verbatim — W3C Rec 2012-09-25 capture, 2026-09-08)

Abstract:

> "This specification provides for a media-format independent, standard means of
> addressing media fragments on the Web using Uniform Resource Identifiers (URI). In
> the context of this document, media fragments are regarded along several different
> dimensions such as temporal, spatial and tracks. A temporal fragment can also be
> marked with a name and then addressed through a URI using that name, using the id
> dimension. The specified addressing schemes apply mainly to audio and video resources
> - the spatial fragment addressing may also be used on images."

The four fragment dimensions (§4.2):

> "Media fragments support addressing the media along two dimensions (in the basic
> version): temporal — this dimension denotes a specific time range in the original
> media, such as 'starting at second 10, continuing until second 20'; spatial — this
> dimension denotes a specific range of pixels in the original media, such as 'a
> rectangle with size (100,100) with its top-left at coordinate (10,10)'."

> "Media fragments support also addressing the media along two additional dimensions
> (in the advanced version ...): track ... denotes one or more tracks in the original
> media ...; id ... denotes a named temporal fragment within the original media, such
> as 'chapter 2'."

Temporal dimension (§4.2.1) — the core passage:

> "Temporal clipping is denoted by the name `t`, and specified as an interval with a
> begin time and an end time (or an in-point and an out-point in video editing terms).
> Either one or both parameters may be omitted, with the begin time defaulting to 0
> seconds and the end time defaulting to the duration of the source media. The interval
> is half-open: the begin time is considered part of the interval whereas the end time
> is considered to be the first time point that is not part of the interval. If a
> single number only is given, this corresponds to the begin time except if it is
> preceded by a comma that would in this case indicate the end time."

Examples (as printed):

> `t=10,20   # => results in the time interval [10,20)`
> `t=,20     # => results in the time interval [0,20)`
> `t=10      # => results in the time interval [10,end)`

Time formats:

> "Temporal clipping is specified as Normal Play Time (npt) [RFC 2326]. It can also be
> specified as SMPTE timecodes [SMPTE] or as real-world clock time (clock) [RFC 2326]
> in the advanced version described in the [Media Fragments 1.0 URI (advanced)]
> document. Begin and end times are always specified in the same format. The format is
> specified by name, followed by a colon (`:`), with `npt:` being the default."

NPT grammar and examples (as printed):

> `npt-sec     = 1*DIGIT [ "." *DIGIT ]`
> `npt-hhmmss  = npt-hh ":" npt-mm ":" npt-ss [ "." *DIGIT ]`
> `t=npt:10,20         # => results in the time interval [10,20)`
> `t=npt:,121.5        # => results in the time interval [0,121.5)`
> `t=0:02:00,121.5     # => results in the time interval [120,121.5)`
> `t=npt:120,0:02:01.5 # => also results in the time interval [120,121.5)`

Spatial dimension (§4.2.2):

> "Rectangle selection is denoted by the name `xywh`. The value is an optional format
> `pixel:` or `percent:` (defaulting to pixel) and 4 comma-separated integers. The
> integers denote x, y, width and height, respectively, with x=0, y=0 being the top
> left corner of the image."

Reasonable clipping (§6.1.1, conformance requirement):

> "Temporal clipping needs to be as close as reasonably possible to what the media
> fragment specified, and not omit any requested data. 'Reasonably close' means the
> nearest compression entity to the requested fragment that completely contains the
> requested fragment."

Framing note (§4.2.1, on NPT and frame accuracy):

> "The hours, minutes and seconds specification for NPT is a convenience only, it does
> not signal frame accuracy."

## 2. Facts (context, not restriction)

- W3C Recommendation 25 September 2012; W3C "This version" / "Latest version" /
  "Previous version" and an errata link are present on the page.
- Basic version dimensions: temporal (`t`) and spatial (`xywh`); advanced version adds
  `track` and `id`. Dimensions are logically independent and combinable, and the
  outcome is independent of their order.
- The interval semantics are half-open — `[begin, end)` — matching standard media
  range conventions; the end frame is not played.
- NPT is the default time scheme and does not signal frame accuracy (hours/minutes/
  seconds form is a convenience).

## 3. What it teaches

- The standard naming for "shot as a time range": `t=in,out` with half-open `[begin,
  end)` semantics and in-point/out-point vocabulary — directly applicable to
  representing detected shots and to EDL/XML time ranges.
- Canonical time encodings (npt seconds / hh:mm:ss, SMPTE, clock) and the default
  `npt:` prefix — the same three-ish encodings family as EBUCore's time-point methods
  (M-30), here with URI syntax.
- The "reasonable clipping" constraint — a fragment request maps to the nearest
  compression entity that completely contains it — the standard's answer to boundary
  rounding in real containers.
- The `xywh` spatial range is the analog for region-of-interest addressing (e.g.,
  sub-frame shot regions) though images are the stated typical use.