# Autodesk Flame — "Loading ALE Files" (Flame help documentation)

- **Title:** Loading ALE Files (section of the Autodesk Flame 2009 help: "Saving a CMX 3600 EDL from a bin", "Loading ALE Files", "ALE Files")
- **Author/Site:** Autodesk — Flame help documentation (download.autodesk.com)
- **Source URLs:** https://download.autodesk.com/us/systemdocs/help/2009/flame/files/WS1a9193826455f5ff1dbc298511635bea875-5c6f.htm
- **Date accessed:** 2026-09-10

**Capture note:** fetched directly (markdown), full page captured verbatim. Autodesk product documentation — authoritative for Flame's behavior.

---

## 1. What it says (verbatim excerpts — download.autodesk.com, 2026-09-10)

What an ALE file is, per Autodesk:

> "An ALE (Avid Log Exchange) file is an American Standard Code for Information Interchange (ASCII) file that describes a list of clips that reside on a sequence. It can be created in and loaded to many Avid applications, but can also be loaded in Autodesk Flame."

ALE sections:

> "The ALE file format consists of three sections: Heading, Column Descriptions, and Data."

Tabs as separators:

> "The three sections are separated by tab characters... Each field in the Column Descriptions and Data sections is also separated by a tab character."

What the heading contains:

> "The Heading section is composed of keywords containing information about the format of the file, such as whether the timecode in the file is 24, 25, or 30 fps, or whether nonsquare pixel formats are stored as either P or A."

Data lines:

> "Each line in the Data section is a clip. Each clip listed in the file has a name, start and end timecodes, and the record timecode..."

Record (target) timecode is not necessarily carried:

> "When loading these files, the record timecode is not stored in the file; it is defined in the Flame Preferences. ... When loading files, if record timecode is not in the ALE file, the record timecode is automatically assigned a default beginning timecode (for example, 1:00:00:00)."

## 2. Facts

- ALE = ASCII file describing a list of clips (Avid Log Exchange); importable by Avid tools and by Flame.
- Structure: Heading, Column Descriptions, Data — tabs separate the three sections and the fields.
- Heading keywords carry frame-rate/timecode format info (24/25/30 fps; nonsquare pixel P/A).
- Data: one clip per line, each with name, start and end timecodes, and (optionally) a record timecode.
- If the ALE carries no record timecode, Flame assigns a default starting record timecode (example: 1:00:00:00) from Preferences.
- The same page covers CMX 3600 EDL save-from-bin and links to AAF/XML round-tripping — Flame treats ALE primarily as a logging/clip-list import.

## 3. What it teaches

- Independent confirmation of the ALE format from a second vendor: Heading/Column Descriptions/Data, tab-separated, one clip per data line.
- The record-timecode gap: logging files frequently carry source timecodes but not record (edited/target) timecodes — a receiver (NLE/bin) must assign defaults. A framework that wants true "log and select" round-tripping should carry record timecodes explicitly (or document the default).
- ALE is a clip **list**, not a timeline edit list — it names what exists (per clip) whereas an EDL describes what was done (per edit). Both are needed.