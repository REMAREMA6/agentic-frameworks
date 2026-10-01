# IEEE 1849 XES — the event-log standard: recorded events as checkable process evidence

- **Title:** IEEE 1849-2023 — IEEE Standard for eXtensible Event Stream (XES) for Achieving Interoperability in Event Logs and Event Streams
- **Author/Site:** IEEE (standard 1849-2023, published 9 August 2023; supersedes IEEE 1849-2016); official XES site xes-standard.org (IEEE Task Force on Process Mining).
- **Source URLs:** https://xes-standard.org/ ; standard in the IEEE Digital Library: https://ieeexplore.ieee.org/document/10267858/
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the official XES standard site (xes-standard.org start page) — abstract/scope/purpose verbatim. The IEEE Digital Library page is paywalled (not fetched). Conformance checking is noted below as process-mining context from the field, not quoted from this page. Legitimacy flag: international IEEE standard.

---

## 1. What it says (verbatim excerpts — IEEE 1849-2023, via xes-standard.org)

> "On August 9th, 2023, the first revision of the XES Standard has been officially published by the IEEE as the 1849-2023 — IEEE Standard for eXtensible Event Stream (XES) for Achieving Interoperability in Event Logs and Event Streams. As a result, the original 1849-2016 XES Standard has now been superseded by the 1849-2023 XES Standard. As a result, the XES Standard is now an active IEEE standard until the year 2033. The revised XES Standard includes all standard extensions that were accepted so far."

Abstract (verbatim):

> "The XES standard defines a grammar for a tag-based language whose aim is to provide designers of information systems with a unified and extensible methodology for capturing systems' behaviors by means of event logs and event streams is defined in the XES standard. An 'XML Schema' describing the structure of an XES event log/stream and a 'XML Schema' describing the structure of an extension of such a log/stream are included in this standard. Moreover, a basic collection of so-called 'XES extension' prototypes that provide semantics to certain attributes as recorded in the event log/stream is included in this standard."

Scope (verbatim):

> "This standard defines World Wide Web Consortium (W3C) Extensible Markup Language (XML) structure and constraints on the contents of XML 1.1 documents that can be used to represent extensible event stream (XES) instances. A XES instance corresponds to a file-based event log or a formatted event stream that can be used to transfer event-driven data in a unified and extensible manner from a first site to a second site."

Purpose (verbatim):

> "The purpose of this standard is to provide a generally acknowledged XML format for the interchange of event data between information systems in many applications domains on the one hand and analysis tools for such data on the other hand. As such, this standard aims to fix the syntax and the semantics of the event data..."

Differences from 1849-2016 (verbatim list): the revision adds all standard extensions accepted to that point — Micro extension, Software Event extension, Software Communication extension, Software Telemetry extension, Artifact Lifecycle extension.

## 2. Facts

- XES = IEEE 1849 standard: XML grammar for event logs/event streams; unified, extensible capture of system behavior; interchange between the generating site and the analyzing site.
- 1849-2023 published 9 Aug 2023, supersedes 1849-2016, active until 2033; includes all accepted standard extensions (micro, software event/communication/telemetry, artifact lifecycle).
- XES instances are file-based event logs / formatted event streams: case/trace/event structure with attributes given semantics by extensions.
- Official XES site maintained under the IEEE Task Force on Process Mining; XES Certification program exists for tool compliance.
- (Context, not from this page:) XES event logs are the input format for process-mining analysis, whose classic task is **conformance checking** — algorithmically comparing a recorded event log against a claimed process model and measuring to what degree the observed behavior matches the model.

## 3. What it teaches

- **The audit-log pattern**: record every step as a structured, time-stamped event (with extension-defined semantics), then let an independent analysis pass check the log against the claimed process.
- For Gap 28: instead of asking the agent whether it consulted the mental model, the event-gate's log of what actually ran IS the event stream; the gate becomes a *conformance check* — observed event sequence vs the required consultation process — producing a mismatch count, exactly like process-mining conformance checking.
- Interchange + semantics separation: the syntax (XML structure) is fixed by the standard, semantics by extensions — so evidence can be exchanged and checked by other tools without trusting the producer.

**Cross-check note:** the event-log standard pairs with the provenance standard (M-102) — XES for "what events happened, in order", PROV-O for "who did what with what, who is responsible"; both give Gap 28's artifact format a standards basis rather than an invented one.

---

**M-103** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.