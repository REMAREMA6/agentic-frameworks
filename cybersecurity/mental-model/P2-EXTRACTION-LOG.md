# Cybersecurity Kit — P2 Extraction Log

- **Subject:** Cybersecurity Kit Knowledge Base
- **Phase:** P2 — Extract
- **Status:** IN PROGRESS — 5 PDFs partially inspected; 40 page-traceable extraction records created
- **Authorized by:** User approval on 2026-12-07 to admit the P1 Source Map into P2 despite the Cognitive Content judge's FAIL
- **P1 judge run:** `47839877628`
- **P1 disposition:** User-admitted to P2. Original judge verdicts remain unchanged: Traceability PASS, Cognitive Content FAIL, Domain Relevance PASS.
- **Source boundary:** `cybersecurity/intent/knowledge-base/` (read-only)
- **Output location:** `cybersecurity/mental-model/`

## 1. Extraction rules

1. Extract knowledge from actual source-document content, not filenames, folder names, catalogue counts, or assumptions.
2. Every extracted item must cite the exact source path and page number (or line range for text sources).
3. Preserve the source's terminology, framing, level of detail, and stated limitations.
4. Separate direct source statements from interpretation or cross-source synthesis.
5. Do not invent missing steps, decision criteria, precedence rules, examples, or expert reasoning.
6. Record contradictions and differences between sources instead of silently reconciling them.
7. Use knowledge-audit, decision-point mapping, and what-if probing (ACTA/CDM techniques) as required by the Mental Model Agent methodology.
8. Record a source as inspected only after its content has actually been retrieved and read.
9. Retrieve only a justified initial subset; do not attempt an indiscriminate 5.14 GB download.
10. Respect the upstream repository's stated licensing uncertainty. No bulk retrieval or redistribution is authorized by this log.

## 2. Extraction record format

Each extracted item will use this structure:

| Field | Required content |
|---|---|
| Extraction ID | Stable identifier, e.g. `EX-001` |
| Source | Exact manifest path and source title |
| Location | Exact PDF page(s) or text line range |
| Knowledge type | Concept, principle, procedure, cue, decision, criterion, trade-off, exception, failure mode, or other source-grounded type |
| Source content | Faithful summary or short exact excerpt |
| Context | Conditions or situation in which the source says it applies |
| Decision / action | What the source says to decide or do, if present |
| Rationale | Source-stated reason, if present |
| Boundaries | Exceptions, assumptions, caveats, or unknowns stated by the source |
| Evidence status | Directly stated, source-derived synthesis, or unresolved |
| Cross-references | Other extraction IDs or sources, only where supported |

## 3. Source access status

The P1 inventory identifies 651 manifest entries and 5,140,895,519 declared bytes of source material. The target repository stores PDF pointers through Git LFS rather than ordinary PDF content. The connected GitHub file reader available during P1 returned text files but could not read the PDF binaries.

The upstream catalogue README says no licence is specified. The first inspected PDF itself carries a 2015 copyright notice and states that all rights are reserved and reproduction requires prior written permission (PDF p. 6). The current work therefore retains only short derived summaries and page references; it does not copy the book's full text into the repository. This is not a legal determination that broader reuse is permitted.

- Five PDFs have been retrieved, hash-verified and partially inspected.
- Selected sections from all five books have page-traceable extraction records below; none has been read cover to cover.
- Four books state copyright and all rights reserved. The fifth is a versioned academic draft with no licence identified in the inspected front matter; no redistribution permission has been established for any source.
- The retrieval handoff used encrypted transfer; each temporary retrieval workflow was removed after its successful run, and the encrypted artifacts have one-day retention.
- The sample now covers offensive tool-building, enterprise policy/governance, defensive network security monitoring, digital forensics, and cryptographic foundations. It remains a small, non-exhaustive sample of the Cybersecurity Kit.

### 3.1 Verified selective retrieval test

The approved retrieval procedure is documented in the project-context note **CYBERSECURITY KIT — ACCESSING PDF FILES THROUGH GIT LFS**. The successful test was GitHub Actions run [47842680471](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47842680471).

- Upstream repository: `Mr-Infect/cyber-security-books`
- Branch: `master`
- Retrieved path: `blackhat/BlackHat_Python.pdf`
- Manifest LFS OID / verified SHA-256: `f6ee0ec804b9099649ffcab065507e5b978f6a2a7f5a56c36a16210097e909a3`
- Result: actual non-empty PDF bytes retrieved; `file` identified a PDF and the hash matched the manifest LFS object ID.
- Scope: one PDF only. This verifies the retrieval route, not the availability or validity of every catalogue entry.

The temporary test workflow was removed after the test. The upstream knowledge base was not changed.

### 3.2 First-source selection and disposition

| Field | Value |
|---|---|
| Candidate ID | `SRC-P2-001` |
| Exact manifest path | `blackhat/BlackHat_Python.pdf` |
| Manifest size | 6,812,973 bytes |
| LFS OID | `f6ee0ec804b9099649ffcab065507e5b978f6a2a7f5a56c36a16210097e909a3` |
| Retrieval status | Actual PDF retrieval verified in run `47842680471` |
| Content inspection | PARTIAL — selected sections inspected as documented in §3.3 |
| Selection rationale | It is a small catalogue item and the exact LFS object has already been retrieved and hash-verified, making it a low-cost first candidate for validating the page-level extraction workflow. This is an operational selection reason only; it does not establish that the book is representative of the whole Cybersecurity Kit. |
| Selection status | CONFIRMED AS A NARROW FIRST CASE STUDY after partial content inspection; not representative of the whole kit. |

The retrieval test alone verified bytes and file type; it did not inspect pages or extract knowledge. The separate partial content inspection is documented in §3.3 and is the basis for the eight extraction records.

### 3.3 First document inspection — partial

**Source:** Justin Seitz, *Black Hat Python: Python Programming for Hackers and Pentesters*, No Starch Press, 2015. The PDF has 195 pages. The title, author and copyright notice are visible in the front matter (PDF pp. 1 and 6).

**Retrieval and integrity:** GitHub Actions run [47846516770](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47846516770) retrieved the same selected LFS object. It was encrypted with a session-held public key before upload; only the encrypted file was placed in the short-retention Actions artifact. The encrypted artifact was downloaded and decrypted in the analysis workspace, and the resulting PDF SHA-256 again matched the manifest OID. The temporary workflow was removed in commit `f383ba57ae2c14ed02489eddc16ca243706a788b`. The encrypted artifact is set to expire after one day.

**Inspection coverage:** front matter and selected passages in the preface, networking basics, raw sockets/sniffing, Scapy, Windows process monitoring, and Volatility profile selection. Exact PDF pages inspected: 6, 18–20, 25, 32–33, 58–60, 70–71, 161, 164–166, and 174–175. The book was not read cover to cover.

**Scope assessment:** the author frames the book around rapid Python tool development for penetration testing. Its contents include network tooling, web application testing, Windows trojan-related techniques, privilege escalation, and offensive memory forensics (PDF pp. 18–20; contents pp. 11–13). Treat it as a specialist offensive-security/tool-building source. Do not generalize its approach into a universal cybersecurity method.

**Copyright boundary:** the book's copyright page states © 2015 Justin Seitz, “All rights reserved,” and says reproduction or transmission requires prior written permission (PDF p. 6). No permission to reproduce or redistribute the book has been established. This log contains derived summaries and source pointers only, not copied chapters or full extracted text.

### 3.4 Second document inspection — partial

**Source:** Jennifer L. Bayuk, Jason Healey, Paul Rohmeyer, Marcus H. Sachs, Jeffrey Schmidt and Joseph Weiss, *Cyber Security Policy Guidebook*, John Wiley & Sons, 2012. The PDF has 288 pages. The title/author page and copyright notice are at PDF pp. 5–6.

**Selection rationale:** the manifest title suggested a policy/governance perspective, which is materially different from the first source's offensive Python tooling. This was a provisional title-based selection; its contents were then inspected and confirmed that scope.

**Retrieval and integrity:** GitHub Actions run [47847994613](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47847994613) selectively retrieved `cybersecurity/Cyber Security Policy Guidebook.pdf`. The file was encrypted before upload; the encrypted artifact was downloaded and decrypted in the analysis workspace. Its SHA-256 matched the manifest LFS OID `deb42d686ef84c1184f3730b35f0cee08839b0a4fb016a30cf5c47c145d3d6e1`. The temporary workflow was removed after the run. The encrypted artifact has one-day retention.

**Inspection coverage:** front matter, definitions and policy scope, strategy-versus-policy discussion, security objectives and metrics, decision-maker guidance, policy-project workflow, goal-setting, policy documentation, and the catalogue taxonomy. Exact PDF pages inspected: 5–6, 19, 22, 25, 29–31, 63–64, 67–68, 87–96, and 101–109. The book was not read cover to cover.

**Scope assessment:** this source explicitly addresses enterprise and public-sector cyber security policy, decision-maker responsibilities, security goals/metrics, management processes and policy issue classification. Its catalogue groups policy issues under governance, user, conflict, management and infrastructure domains (PDF pp. 101–109; printed pp. 83–91). It complements, but does not replace, technical/security-operation sources.

**Copyright boundary:** the copyright page states © 2012 John Wiley & Sons, Inc., all rights reserved, and limits reproduction without permission or applicable statutory exception (PDF p. 6). No permission to reproduce or redistribute the book has been established. This log contains derived summaries and page pointers only.

### 3.5 Third document inspection — partial

**Source:** Chris Sanders, Jason Smith, David J. Bianco and contributing author Liam Randall, *Applied Network Security Monitoring: Collection, Detection, and Analysis*, Syngress/Elsevier, 2014. The PDF has 672 pages.

**Selection rationale:** the manifest title indicated defensive network monitoring and an operational process. This provides a third perspective between the first book's technical tool-building and the second book's policy/governance focus. The title-based expectation was confirmed by the inspected preface, Chapter 1 and Chapter 2.

**Retrieval and integrity:** GitHub Actions run [47849239370](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47849239370) selectively retrieved `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`. The exact filename contains commas; Git LFS include lists also use commas as separators, so the exact-path include did not match. A scoped prefix wildcard was used instead and retrieved the intended single object. The file was encrypted before upload, decrypted in the analysis workspace, and its SHA-256 matched the manifest LFS OID `bc47ce2d0ed3522df8bdf8e40bbc0de2cb04f426d707b033653854058a490847`. Temporary workflows were removed after the run. The encrypted artifact has one-day retention.

**Inspection coverage:** copyright page, preface, NSM concepts and cycle, analyst role and success measures, Applied Collection Framework (ACF), threat definition, risk prioritization, data-feed selection and collection refinement. Exact PDF pages inspected: 10, 21–25, 35, 37–47, 50–60, 75–89. The book was not read cover to cover.

**Scope assessment:** the book focuses on the defensive practice of network security monitoring, organized around collection, detection and analysis. It treats NSM as part of the Detect domain of computer network defense and describes how it supports response and other defense functions. Its ACF links organizational threats and risk to data-feed selection and refinement.

**Copyright boundary:** the copyright page states © 2014 Elsevier Inc., all rights reserved, and requires written publisher permission for reproduction (PDF p. 10). It also warns that knowledge and best practice in the field change over time. No permission to reproduce or redistribute the book has been established. This log contains derived summaries and page pointers only.

### 3.6 Fourth document inspection — partial

**Source:** John Sammons, *The Basics of Digital Forensics: The Primer for Getting Started in Digital Forensics*, Syngress/Elsevier, 2012. Technical editor: Jonathan Rajewski. The PDF has 209 pages.

**Selection rationale:** the manifest's `forensics` category includes a general introductory digital-forensics title. This adds an evidence-preservation and investigation perspective that is distinct from continuous network monitoring and offensive tool-building. The source's title, contents and inspected chapters confirm this scope.

**Retrieval and integrity:** GitHub Actions run [47850361459](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47850361459) selectively retrieved `forensics/Syngress.The.Basics.Of.Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`. The file was encrypted before upload, decrypted in the analysis workspace, and its SHA-256 matched the manifest LFS OID `e53601b3ad8f785a1313981d4d82ea5a6175965d1bbf72f97957f06bc0c52ede`. The temporary workflow was removed after the run. The encrypted artifact has one-day retention.

**Inspection coverage:** copyright and front matter; introductory forensic concepts, Locard's exchange principle, scientific method and examiner role; laboratory security, policies, quality assurance, tool validation and documentation; scene collection, order of volatility, chain of custody, cloning/write blocking, live-versus-dead acquisition, hashing and reporting. Exact PDF pages inspected: 10, 26–35, 56–66, 70–87, 128–129 and 140. The book was not read cover to cover.

**Scope assessment:** this is an introductory, case-oriented digital-forensics source. It connects evidence recognition, lawful authority, scene preservation, acquisition, integrity verification, analysis and reporting. Its legal discussion is primarily U.S.-focused (for example, the Fourth Amendment) and must not be treated as a statement of Nigerian or other jurisdictions' law.

**Copyright boundary:** the copyright page states © 2012 Elsevier, Inc., all rights reserved, and requires written permission for reproduction (PDF p. 4). The book also cautions that knowledge and best practice change over time. No permission to reproduce or redistribute the book has been established. This log contains derived summaries and page pointers only.

### 3.7 Fifth document inspection — partial

**Source:** Dan Boneh and Victor Shoup, *A Graduate Course in Applied Cryptography*, Version 0.5, January 2020. The PDF has 900 pages.

**Selection rationale:** the manifest title indicates a foundational cryptography course. This adds mathematical security definitions and proof-based reasoning, which are distinct from the operational and policy sources already sampled. The preface and selected chapters confirmed this scope.

**Retrieval and integrity:** GitHub Actions run [47851342020](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47851342020) selectively retrieved `cryptography/A Graduate Course in Applied Cryptography.pdf`. The file was encrypted before upload, decrypted in the analysis workspace, and its SHA-256 matched the manifest LFS OID `cebc99ee158adbaac81902fa0e633f62ee7928d402ba3d0ef6fac8f9100e9e5e`. The temporary workflow was removed after the run. The encrypted artifact has one-day retention.

**Inspection coverage:** preface and draft status; basic encryption scope and assumptions; semantic-security definition and adversary game; stream-cipher reuse/malleability; authenticated encryption and generic composition; authenticated key exchange, ephemeral-data erasure and forward-secrecy definition. Exact PDF pages inspected: 1–3, 18–19, 29–34, 67–68, 366–369, 376–378, 809–816 and 846. The book was not read cover to cover.

**Scope assessment:** this source develops cryptographic constructions by defining precise security goals and proving them under stated assumptions. It covers symmetric encryption, message integrity, authenticated encryption, public-key encryption, signatures and key exchange. The preface says the draft is Version 0.5, that the final two chapters were forthcoming, and that citations/references were not yet complete. Treat completeness and references as limitations of this draft.

**Rights boundary:** no explicit copyright or licence statement was identified in the inspected front matter. This absence does not establish public-domain status or permission to redistribute. Retain only derived summaries and page references unless rights are clarified.

## 4. Extraction records

The following are initial records from the selected pages only. They are not claims about uninspected sections of the book.

### EX-001 — Author's working philosophy and intended reader path

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 19–20.
- **Evidence anchor:** Rapid tool-building prioritizes execution over polish and stability.
- **Knowledge type:** Working philosophy; learning-path decision.
- **Analyst synthesis (not source wording):** Treat tool rigor as task-dependent; do not transfer this shortcut to production or forensic work.
- **Boundary:** Author's book-specific approach, not a universal engineering rule.
- **Cross-references:** 002, 007.

 Author's working philosophy and intended reader path

- **Source:** `blackhat/BlackHat_Python.pdf`, *Black Hat Python*, Justin Seitz.
- **Location:** PDF pp. 19–20 (printed pp. xvii–xviii).
- **Knowledge type:** Working philosophy; learning-path decision; scope boundary.
- **Source content:** The author describes his penetration-testing code as optimized for rapid development, execution and delivery of results rather than polish, optimization or stability. He says the book intentionally avoids deep treatment of individual topics and instead provides foundational knowledge. He recommends that novice-to-intermediate Python programmers read from the beginning, while readers with more experience may select chapters relevant to their work.
- **Context:** Practical penetration-testing tool development and readers with different levels of Python/security experience.
- **Decision / action:** Select a sequential learning path for novice/intermediate readers; select relevant chapters for experienced readers.
- **Rationale:** Sequential reading provides building blocks; the book is intentionally a starting point rather than an exhaustive treatment.
- **Boundaries:** This is the author's stated approach for this book, not a universal software-engineering or security principle. The author explicitly deprioritizes stability and optimization in the quick-tool context.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-007.

### EX-002 — Transport choice and assumptions in quick network scripts

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 32–33.
- **Evidence anchor:** TCP examples assume connection and timely response; UDP is connectionless.
- **Knowledge type:** Protocol distinction; assumptions.
- **Analyst synthesis (not source wording):** Choose transport behavior from the service interaction; make omitted failure handling explicit.
- **Boundary:** The example is intentionally simplified for quick scripts.
- **Cross-references:** 001, 003.

 Transport choice and assumptions in quick network scripts

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 32–33 (printed pp. 10–11).
- **Knowledge type:** Concept; procedure distinction; assumptions; decision cue.
- **Source content:** The text distinguishes TCP stream sockets from UDP datagram sockets. It describes UDP as connectionless, unlike the TCP example's connect/send/receive sequence. The TCP example assumes that connection succeeds, the peer expects the client to send first, and the peer responds in a timely manner. The author says blocking-socket handling and exception handling are omitted for simplicity in quick reconnaissance/exploitation tools.
- **Context:** Writing short network clients for penetration-testing tasks when full networking tools or compilers may not be available.
- **Decision / action:** Choose the transport/socket behavior according to the service protocol and expected interaction pattern; do not mistake the simplified TCP example for a robust general-purpose client.
- **Rationale:** The socket module exposes the core networking operations needed for the author's quick scripts.
- **Boundaries:** The example deliberately omits failure handling and timing robustness. The text does not provide a complete production-grade connection strategy in these pages.
- **Evidence status:** Directly stated, with the decision cue summarized from the stated protocol distinction.
- **Cross-references:** EX-003.

### EX-003 — Packet-inspection layer, platform and privilege constraints

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 58–60.
- **Evidence anchor:** Raw-socket capture varies by packet layer, operating system and privilege.
- **Knowledge type:** Environment constraint; decision cue.
- **Analyst synthesis (not source wording):** Select capture depth and environment from the evidence required and available privileges.
- **Boundary:** 2015 platform examples; not a current compatibility survey.
- **Cross-references:** 002, 004.

 Packet-inspection layer, platform and privilege constraints

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 58–60 (printed pp. 36–38).
- **Knowledge type:** Concept; environment constraint; decision cue; limitation.
- **Source content:** The author introduces raw sockets as a way to access lower-level packet information such as IP and ICMP headers. The example focuses on the IP layer and above and does not decode Ethernet frames; the text says Ethernet-frame knowledge becomes necessary for lower-level work such as ARP-related or wireless assessment. The example also describes different raw-socket capture behavior on Windows and Linux. Promiscuous mode requires administrative privileges on Windows or root on Linux and allows capture of packets seen by the network interface beyond those addressed to the local host.
- **Context:** Building packet inspection/sniffing tools across Windows and Linux.
- **Decision / action:** Decide which packet layer must be inspected; account for operating-system differences and required privileges before choosing the capture approach.
- **Rationale:** The required information determines whether IP-level parsing is sufficient or Ethernet-frame knowledge is needed.
- **Boundaries:** The statements describe the book's 2015 examples and assumptions. The inspected pages do not provide a modern cross-platform compatibility survey.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-004, EX-007.

### EX-004 — Scapy operating environment and capture controls

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 70–71.
- **Evidence anchor:** Scapy capture uses interface, filter, callback and count controls.
- **Knowledge type:** Tool choice; environment dependency.
- **Analyst synthesis (not source wording):** Constrain collection to the task and validate platform compatibility before use.
- **Boundary:** Version-specific guidance from the 2015 edition.
- **Cross-references:** 003, 007.

 Scapy operating environment and capture controls

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 70–71 (printed pp. 48–49).
- **Knowledge type:** Tool choice; environment dependency; parameter roles.
- **Source content:** The author recommends using Scapy under Linux because it was designed with Linux in mind, while noting that the version discussed also supports Windows. The text describes capture controls for packet filtering, interface selection, per-packet callback handling, and packet count.
- **Context:** Packet inspection and network-tool development in the chapter's Kali/Linux environment.
- **Decision / action:** Choose the operating environment with the tool's design assumptions in mind; narrow capture by filter/interface and choose whether capture should stop after a specified count.
- **Rationale:** The capture controls let the user specify which traffic/interface is observed and how each matching packet is handled.
- **Boundaries:** The recommendation is tied to the edition and tool versions discussed; it is not a current compatibility guarantee.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-003, EX-007.

### EX-005 — Process-monitoring design trade-off

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 161.
- **Evidence anchor:** WMI callbacks avoid the described antivirus-hook conflict.
- **Knowledge type:** Design trade-off; monitoring method.
- **Analyst synthesis (not source wording):** Prefer the lower-conflict monitoring mechanism when hook interactions threaten stability.
- **Boundary:** The sampled pages do not compare coverage or blind spots.
- **Cross-references:** 006.

 Process-monitoring design trade-off

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 161 (printed p. 139).
- **Knowledge type:** Design trade-off; monitoring method; failure/compatibility concern.
- **Source content:** The author describes an earlier process-monitoring design that used DLL injection to intercept process-creation calls. The text identifies a compatibility problem: antivirus products may hook the same calls, causing the monitor to be treated as malware or creating system instability. The author then presents Windows Management Instrumentation (WMI) event callbacks as a hook-less way to observe process creation and collect process metadata.
- **Context:** Monitoring Windows process creation in an environment where antivirus software is active.
- **Decision / action:** The text chooses a WMI event-callback approach rather than relying on injected hooks for this monitoring example.
- **Rationale:** Avoid conflict with antivirus hooks and reduce the stated system-stability problem.
- **Boundaries:** The inspected passage does not compare detection coverage, performance, or blind spots between the two approaches. It also states that the chapter's implementation is oriented toward offensive techniques rather than purely defensive monitoring.
- **Evidence status:** Directly stated; the design trade-off is a source-derived synthesis of the stated problem and chosen alternative.
- **Cross-references:** EX-006.

### EX-006 — Process context and enabled-privilege visibility

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 161, 164–166.
- **Evidence anchor:** Process identity, ancestry, command line and privileges provide context.
- **Knowledge type:** Observability; evidence fields.
- **Analyst synthesis (not source wording):** Combine process context fields rather than judging by executable name alone.
- **Boundary:** Extracted here as defensive observability, not privilege-abuse instructions.
- **Cross-references:** 005.

 Process context and enabled-privilege visibility

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF pp. 161 and 164–166 (printed pp. 139 and 142–144).
- **Knowledge type:** Observability; evidence fields; decision cue.
- **Source content:** The process-monitoring example records process creation time, account/user, executable, command-line arguments, process ID and parent process ID, then adds enabled process-token privileges. The author explains that this context can reveal processes running under higher-privilege accounts and processes invoking external scripts or files.
- **Context:** Windows process monitoring and investigation of process execution context.
- **Decision / action:** Examine process identity, ancestry, command-line context and enabled token privileges together rather than relying only on the executable name.
- **Rationale:** The author uses these fields to identify potentially insecure process/file-handling situations and unusual privilege assignments.
- **Boundaries:** The book moves from monitoring into offensive privilege-escalation use cases. This extraction records the observability concepts only; it does not reproduce exploit procedures or privilege-abuse steps.
- **Evidence status:** Directly stated, with the combined-field decision cue summarized from the example.
- **Cross-references:** EX-005.

### EX-007 — Tool/version and operating-system compatibility boundary

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 25.
- **Evidence anchor:** Examples assume Python 2.7; some chapters are OS-specific.
- **Knowledge type:** Assumption; environment dependency.
- **Analyst synthesis (not source wording):** Check runtime and platform assumptions before reusing examples.
- **Boundary:** Dated 2015 environment; current compatibility not established.
- **Cross-references:** 001, 003, 004.

 Tool/version and operating-system compatibility boundary

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 25 (printed p. 3).
- **Knowledge type:** Assumption; environment dependency; limitation.
- **Source content:** The setup chapter uses Python 2.7 and warns that using a different Python version may break code examples. It also says most examples can be developed across Mac, Linux and Windows, while some chapters are Windows-specific.
- **Context:** Reproducing the book's code examples and following its environment setup.
- **Decision / action:** Check the runtime and operating-system assumptions of the relevant chapter before expecting its examples to work unchanged.
- **Rationale:** The author explicitly ties example compatibility to the described Python version and chapter-specific platform.
- **Boundaries:** This is a 2015 book using Python 2.7-era examples; it cannot be treated as current-version guidance without separate verification.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-001, EX-003, EX-004.

### EX-008 — Memory-forensics profile selection

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 174.
- **Evidence anchor:** Wrong Volatility profiles cause plugin or address-mapping failures.
- **Knowledge type:** Prerequisite; failure signal.
- **Analyst synthesis (not source wording):** Establish the analysis profile before interpreting profile-dependent output.
- **Boundary:** The sampled section does not explain what to do if all candidates fail.
- **Cross-references:** 007.

 Memory-forensics profile selection

- **Source:** `blackhat/BlackHat_Python.pdf`.
- **Location:** PDF p. 174 (printed p. 152).
- **Knowledge type:** Decision point; prerequisite; failure signal.
- **Source content:** The Volatility section explains that profiles determine how signatures and offsets are applied to memory images. When the operating-system version is unknown, the text describes using the `imageinfo` plugin to suggest candidate profiles. It says an incorrect profile can cause plugins to fail or produce address-mapping errors.
- **Context:** Interpreting a Windows memory image with the Volatility version described in the book.
- **Decision / action:** Establish a plausible operating-system profile before running profile-dependent analysis.
- **Rationale:** Profile selection determines how the tool interprets memory structures and offsets.
- **Boundaries:** The inspected example is tied to an older Volatility/Python environment. The pages inspected do not explain how to proceed if all suggested profiles fail.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-007.

| Extraction ID | Source | Location | Status |
|---|---|---|---|
| EX-001 | `blackhat/BlackHat_Python.pdf` | PDF pp. 19–20 | Recorded |
| EX-002 | `blackhat/BlackHat_Python.pdf` | PDF pp. 32–33 | Recorded |
| EX-003 | `blackhat/BlackHat_Python.pdf` | PDF pp. 58–60 | Recorded |
| EX-004 | `blackhat/BlackHat_Python.pdf` | PDF pp. 70–71 | Recorded |
| EX-005 | `blackhat/BlackHat_Python.pdf` | PDF p. 161 | Recorded |
| EX-006 | `blackhat/BlackHat_Python.pdf` | PDF pp. 161, 164–166 | Recorded |
| EX-007 | `blackhat/BlackHat_Python.pdf` | PDF p. 25 | Recorded |
| EX-008 | `blackhat/BlackHat_Python.pdf` | PDF p. 174 | Recorded |

### 4.1 Initial knowledge audit

This audit is limited to the pages listed in §3.3.

| Knowledge area | What the inspected pages support | Evidence |
|---|---|---|
| Network communication | TCP and UDP differ in connection behavior; the author identifies assumptions in a simplified TCP client | EX-002 |
| Packet visibility | Raw sockets expose lower-level packet information; capture approach depends on layer, OS and privileges | EX-003 |
| Packet tooling | Scapy capture is shaped by filters, interface, callback and count; the author gives a Linux preference for the version discussed | EX-004 |
| Process monitoring | Process creation context and token privileges are observable fields; WMI callbacks are presented as an alternative to injected hooks where AV hooks create conflict | EX-005, EX-006 |
| Memory analysis | Volatility profile choice is a prerequisite for profile-dependent interpretation; incorrect profiles produce failure signals | EX-008 |
| Tool/runtime constraints | The book's examples depend on Python 2.7-era tooling and sometimes Windows-specific behavior | EX-007 |
| Author's method | The book prioritizes rapid, task-oriented penetration-testing scripts and deliberately provides limited depth | EX-001 |

**Reasoning patterns evidenced in this sample:**
- Match the technical abstraction to the information required (transport-level interaction versus raw packet/header inspection).
- Check platform and privilege prerequisites before selecting a capture approach.
- Prefer a monitoring mechanism that avoids a known conflict with another system component (the WMI-versus-hook example).
- Establish environment/profile assumptions before interpreting tool output.
- Adjust the learning path to the reader's existing experience.

These are patterns visible in this book's sampled passages, not a validated general cybersecurity mental model.

**Knowledge not established by this sample:** a comprehensive security lifecycle, risk-prioritization framework, incident-response model, governance model, universal threat model, or general rule hierarchy. Their absence from the sampled pages must not be interpreted as proof that no such material exists elsewhere in the book or collection.

### 4.2 Decision-point map

| Decision point | Source cue / condition | Source-supported choice or action | Boundary |
|---|---|---|---|
| DP-001: Choose transport behavior | The service interaction uses TCP stream or UDP datagrams | Match the socket behavior to the protocol; account for connectionless UDP and the TCP example's assumptions | The sample omits robust timeout and exception handling |
| DP-002: Choose packet-inspection layer | Only IP/ICMP information is required versus Ethernet-frame information | Use the IP-level example for IP-and-above visibility; study Ethernet frames when the task requires them | The source does not provide a modern platform compatibility matrix |
| DP-003: Choose capture environment | OS and privilege context differ | Account for Windows/Linux behavior and admin/root requirements; the book recommends Linux for its Scapy examples | Version-specific 2015 guidance |
| DP-004: Choose process-monitoring mechanism | Existing API hooks may conflict with antivirus hooks or cause instability | The book's example uses WMI event callbacks rather than injected hooks | No comparative coverage/performance analysis is supplied |
| DP-005: Select memory profile | OS version is uncertain and profile-dependent plugins are needed | Use the suggested profile information as the starting point; an incorrect profile is signaled by plugin or address-mapping failures | The inspected section does not resolve the case where no suggested profile works |
| DP-006: Choose learning path | Reader is novice/intermediate or more experienced | Read sequentially for foundational building blocks, or select relevant chapters if experienced | This is the author's recommendation for this book |

### 4.3 What-if probes (analysis, not source statements)

These probes test the conditions and limits of the source's stated reasoning. They are not quotations or additional facts attributed to the author.

1. **What if a TCP connection fails, the peer sends first, or the response is delayed?** The author explicitly identifies these as assumptions in the simplified example and says error/blocking handling is omitted. The inspected pages do not supply a complete fallback strategy.
2. **What if a UDP probe receives no ICMP response because the response is filtered, lost or otherwise absent?** The source's heuristic treats no response as evidence that no host is present. The inspected passage does not examine alternative explanations, so this inference should be recorded as a limitation rather than a dependable universal rule.
3. **What if the investigation requires Ethernet-layer information?** The author says the IP-only example does not decode Ethernet and that Ethernet-frame knowledge is needed for certain lower-level tasks. The IP-level sample would therefore be insufficient for that requirement.
4. **What if antivirus software hooks the same process-creation API?** The author describes possible malware classification or instability with the injected-hook design and presents WMI callbacks as the alternative in this example. The text does not quantify the relative visibility or performance of the two approaches.
5. **What if all suggested Volatility profiles fail?** The author says a wrong profile produces plugin or address-mapping errors, but the inspected passage does not specify a next diagnostic path.
6. **What if the reader runs the examples under a different Python version?** The author warns that a version other than Python 2.7 may break examples. Compatibility must be revalidated rather than assumed.

### EX-009 — Cyber security definition and security-professional remit

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF p. 19.
- **Evidence anchor:** Cyber security includes access control and preparing for attack consequences.
- **Knowledge type:** Concept; professional remit.
- **Analyst synthesis (not source wording):** Define the security problem in terms of both protection and consequence readiness.
- **Boundary:** Broad introductory framing, not a complete technical definition.
- **Cross-references:** 010, 013.

 Cyber security definition and security-professional remit

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`, *Cyber Security Policy Guidebook*, Bayuk et al.
- **Location:** PDF p. 19 (printed p. 1).
- **Knowledge type:** Concept; objective; professional remit.
- **Source content:** The authors describe cyber security generally in terms of controlling access to networked systems and the information they contain. They frame the security professional's role as planning for potential attacks and preparing for their consequences.
- **Context:** The guidebook's introductory framing of cyber security.
- **Decision / action:** Consider both access control and preparation for attack consequences when defining the security problem.
- **Rationale:** Effective controls contribute to reliable, resilient and trustworthy digital infrastructure.
- **Boundaries:** The authors acknowledge that people view cyber security differently depending on which parts of cyberspace they interact with; this is a broad framing, not a complete technical definition.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-010, EX-013.

### EX-010 — Policy scope, governing body and constituency

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 22, 25.
- **Evidence anchor:** Policy scope follows governing body, domain and constituency.
- **Knowledge type:** Scope rule; governance decision.
- **Analyst synthesis (not source wording):** Establish authority, audience and binding relationship before enforcing a policy.
- **Boundary:** The book distinguishes enterprise policy from technical configuration rules.
- **Cross-references:** 011, 016.

 Policy scope, governing body and constituency

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 22 and 25 (printed pp. 4 and 7).
- **Knowledge type:** Concept; scope rule; governance decision.
- **Source content:** The book uses cyber security policy for directives intended to maintain cyber security and notes that the phrase is also used for laws/regulations, enterprise information-protection objectives, operational methods and device-configuration variables. It states that policy is adopted by a governing body and formally applies to the corresponding governance domain and constituency. The authors note that suppliers cannot simply be assumed to follow a customer's policy without an appropriate contractual obligation.
- **Context:** Defining a policy and deciding who is expected to comply.
- **Decision / action:** Identify the governing body, domain, stakeholders/constituents and binding relationship before treating a policy as applicable.
- **Rationale:** Policy goals, content, approval and enforcement differ with the governing body and constituency.
- **Boundaries:** The text distinguishes several uses of the word policy; technical configuration rules should not be confused with high-level management directives.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-011, EX-017.

### EX-011 — Strategy, policy and the management cycle

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 29–31.
- **Evidence anchor:** Strategy sets means; policy states directives; monitoring feeds remediation.
- **Knowledge type:** Relationship model; process.
- **Analyst synthesis (not source wording):** Treat policy as one part of a managed program, not the whole security program.
- **Boundary:** A governance model, not a universal incident-response procedure.
- **Cross-references:** 014, 016.

 Strategy, policy and the management cycle

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 29–31 (printed pp. 11–13).
- **Knowledge type:** Relationship model; process; accountability/monitoring criterion.
- **Source content:** The authors distinguish strategy as the high-level means of achieving security goals from policy as the directive communicating desired outcomes. Policy is one part of a broader program that also needs rules, enforcement, awareness and monitoring. They describe a management cycle linking strategy, policy, awareness, control/containment, metrics, monitoring and remediation. Monitoring of whether goals are met is described as outside the enforcement process.
- **Context:** Enterprise or government security management.
- **Decision / action:** Do not treat a policy document or a technical standard as the whole security program; pair policy with implementation, enforcement, independent monitoring and remediation.
- **Rationale:** Policy statements alone do not ensure behavior or demonstrate that security goals have been achieved.
- **Boundaries:** The cycle is a management model in this guidebook; it is not presented in the inspected pages as a universal technical incident-response procedure.
- **Evidence status:** Directly stated, with the connected cycle summarized from the text and figure.
- **Cross-references:** EX-014, EX-017.

### EX-012 — Security goals, metrics and outcome validation

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 63–64, 67–68.
- **Evidence anchor:** Implementation verification differs from outcome validation; compliance metrics are limited.
- **Knowledge type:** Judgment criteria; metric classification.
- **Analyst synthesis (not source wording):** Choose measures that match the goal; distinguish deployed controls from achieved outcomes.
- **Boundary:** The authors do not provide one universal security metric.
- **Cross-references:** 013, 015.

 Security goals, metrics and outcome validation

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 63–64 and 67–68 (printed pp. 45–46 and 49–50).
- **Knowledge type:** Judgment criteria; metric classification; verification/validation distinction.
- **Source content:** The authors argue that security goals should be explicit and monitored. They distinguish verifying that a plan was executed from validating that it achieved its security objectives; failure in either should trigger remediation. They distinguish leading, concurrent and lagging indicators and note that concurrent measures would be relevant to current-state questions, while also stating that no agreed universal concurrent security metric exists. They caution that compliance-oriented metrics can demonstrate due diligence without showing that threats were actually thwarted.
- **Context:** Evaluating security programs and the effectiveness of controls.
- **Decision / action:** Choose measures that correspond to the stated goal and distinguish deployment/compliance evidence from outcome evidence.
- **Rationale:** Technology implementation and standards compliance do not by themselves establish that the intended security outcome was achieved.
- **Boundaries:** The authors state that a generally accepted measure of security itself is not available in the discussion; the guidebook does not provide one universal metric.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-013, EX-016.

### EX-013 — Executive commitment, business alignment and security theater

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 87–89.
- **Evidence anchor:** Executive commitment and business alignment shape effective security policy.
- **Knowledge type:** Leadership; judgment criteria; failure mode.
- **Analyst synthesis (not source wording):** Evaluate controls by protective value and business fit, not visible restrictiveness.
- **Boundary:** No single leadership style is prescribed.
- **Cross-references:** 011, 014, 015.

 Executive commitment, business alignment and security theater

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 87–89 (printed pp. 69–71).
- **Knowledge type:** Judgment criteria; leadership responsibility; failure mode; trade-off.
- **Source content:** The authors distinguish formal policy from management's commitment to it. They warn that security decisions made within individual business units can have unintended organization-wide consequences and that crisis-driven policies may conflict with enterprise strategy. They argue that security strategy belongs within business, system or mission planning rather than being isolated as an IT-only function. They describe security theater as visible activity that does not produce the intended protective outcome, and say risk-based judgments should remain consistent with defined policy.
- **Context:** Executive oversight and enterprise security decision-making.
- **Decision / action:** Evaluate controls by their actual intended outcome and fit with business risk, not by how restrictive or visible they appear; keep local decisions aligned with enterprise policy and strategy.
- **Rationale:** Ineffective or disruptive controls can undermine business operations, invite workarounds and damage management credibility.
- **Boundaries:** The book does not prescribe one universal leadership style or one single correct way to communicate policy.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-011, EX-014, EX-016.

### EX-014 — Treating policy development as a managed project

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 90–91.
- **Evidence anchor:** Policy development is iterative, monitored and stakeholder-led.
- **Knowledge type:** Procedure; feedback loop.
- **Analyst synthesis (not source wording):** Assign roles, articulate risk, review drafts, validate measures, approve and monitor.
- **Boundary:** Role titles and project timing are examples, not mandatory templates.
- **Cross-references:** 011, 013, 016.

 Treating policy development as a managed project

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 90–91 (printed pp. 72–73).
- **Knowledge type:** Procedure; decision sequence; feedback loop; role assignment.
- **Source content:** The authors connect security management to an observe–orient–decide–act–observe cycle. They say policy creation should be managed as a project, begin with goals/objectives and follow business or enterprise strategy. Their example sequence assigns work across executive decision-makers, CISO, stakeholder review team and operations: articulate strategy and risks, assemble reviewers, draft policy, review risks and the draft, specify verification/validation metrics, iterate, accept and approve the policy, then monitor implementation and changing risks.
- **Context:** Establishing or revising an enterprise cyber security policy.
- **Decision / action:** Treat policy creation as a coordinated, iterative project with named roles, risk articulation, metrics, stakeholder review, executive approval and ongoing monitoring.
- **Rationale:** Policy must communicate desired outcomes and be integrated with the organization's broader program and mission.
- **Boundaries:** The figure is an example project sequence; the authors do not state that every organization must use identical role titles or durations.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-011, EX-013, EX-017.

### EX-015 — Establishing goals from assets, business processes and risk

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 92–94.
- **Evidence anchor:** Set goals from critical assets, business processes and organizational risk.
- **Knowledge type:** Knowledge audit; scoping questions.
- **Analyst synthesis (not source wording):** Start with mission and business processes, then check regulatory coverage.
- **Boundary:** The questions are prompts, not a complete risk-assessment standard.
- **Cross-references:** 012, 014.

 Establishing goals from assets, business processes and risk

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 92–94 (printed pp. 74–76).
- **Knowledge type:** Knowledge audit; decision criteria; scoping questions.
- **Source content:** The authors recommend identifying assets required for operations, critical infrastructure, information that must be restricted, internal/external release criteria, threat exposure, legal liabilities, vendor/third-party dependencies, business continuity and crisis-communication needs. They recommend involving operations, financial and technology staff. They caution against beginning with regulation as the foundation for strategy; instead, strategy should protect the business process and then be checked against regulatory needs. They also state that security goals are guideposts rather than expectations of 100% achievement.
- **Context:** Executive goal-setting and enterprise policy design.
- **Decision / action:** Start with the organization's mission, critical assets and business processes; involve stakeholders who understand operations; then verify regulatory coverage.
- **Rationale:** Business processes differ, and regulations may not keep pace with industry change; a process-focused strategy may cover regulatory requirements more efficiently.
- **Boundaries:** The listed questions are prompts, not a complete risk-assessment standard. The authors do not claim that regulation can be ignored.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-010, EX-012, EX-014.

### EX-016 — Distinguishing policy outcomes from implementation detail

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 94–96.
- **Evidence anchor:** Policy defines outcomes; standards, procedures and guidelines define implementation.
- **Knowledge type:** Documentation hierarchy; role boundary.
- **Analyst synthesis (not source wording):** Keep outcome requirements separate from implementation choices and assign ownership clearly.
- **Boundary:** Organizations may draw document boundaries differently.
- **Cross-references:** 010, 011, 014, 015.

 Distinguishing policy outcomes from implementation detail

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 94–96 (printed pp. 76–78).
- **Knowledge type:** Design principle; documentation hierarchy; role boundary.
- **Source content:** The authors say policy should state measurable outcomes without dictating every implementation mechanism. They distinguish policy statements (higher-level management objectives), standards (technology-specific implementation details), procedures (step-by-step instructions) and guidelines (awareness, advice and options). They describe security specialists as technical advisors who can translate executive goals into policy, while executive decision-makers own and approve the policy and its impact on organizational strategy.
- **Context:** Writing policy and related implementation documents.
- **Decision / action:** Put outcome requirements in policy and implementation details at the appropriate lower document level; involve executive and operational stakeholders in setting goals and specialists in translating them.
- **Rationale:** Multiple technical methods may achieve the same policy outcome; separating levels allows suitable implementation choices while maintaining accountability.
- **Boundaries:** Organizations may draw the line between policy and standards differently; the book describes common distinctions rather than a mandatory universal template.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-011, EX-014, EX-015.

### EX-017 — Policy issue taxonomy and context-dependent evaluation

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 101–109.
- **Evidence anchor:** Policy domains interconnect; trade-offs depend on organizational context.
- **Knowledge type:** Taxonomy; context dependency.
- **Analyst synthesis (not source wording):** Classify the issue, identify dependencies and test feasibility and enforcement.
- **Boundary:** The catalogue is representative, not exhaustive.
- **Cross-references:** 010, 013, 015.

 Policy issue taxonomy and context-dependent evaluation

- **Source:** `cybersecurity/Cyber Security Policy Guidebook.pdf`.
- **Location:** PDF pp. 101–109 (printed pp. 83–91).
- **Knowledge type:** Taxonomy; decision framework; context dependency; limitation.
- **Source content:** The authors explain that the catalogue is intended to classify recurring policy issues and decision criteria, not to provide a complete permanent list. They focus on conditions that allow cyber events to become security issues, rather than only on unpredictable events. The catalogue groups issues into governance, user, conflict, management and infrastructure domains. They warn that the domains are interconnected, that organizational requirements differ, and that a position viewed as beneficial by one organization may be harmful to another. They also state that expected benefits depend on feasible strategy implementation and enforcement.
- **Context:** Examining policy alternatives and understanding how decisions in one domain affect others.
- **Decision / action:** Classify the issue, identify relevant stakeholders and dependencies, examine pros and cons in the organization's context, and test whether the proposed policy can actually be implemented and enforced.
- **Rationale:** The taxonomy helps decision-makers see broader conditions and consequences rather than reacting only to the latest incident.
- **Boundaries:** The authors state that the lists are representative, not exhaustive; the domains are not independent silos.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-010, EX-013, EX-015.

| Extraction ID | Source | Location | Status |
|---|---|---|---|
| EX-009 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF p. 19 | Recorded |
| EX-010 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 22, 25 | Recorded |
| EX-011 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 29–31 | Recorded |
| EX-012 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 63–64, 67–68 | Recorded |
| EX-013 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 87–89 | Recorded |
| EX-014 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 90–91 | Recorded |
| EX-015 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 92–94 | Recorded |
| EX-016 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 94–96 | Recorded |
| EX-017 | `cybersecurity/Cyber Security Policy Guidebook.pdf` | PDF pp. 101–109 | Recorded |\n\n### 4.4 Cross-source comparison — initial and provisional

This comparison is based only on the inspected pages of these three books. It is not yet a model of the full Cybersecurity Kit.

| Dimension | *Black Hat Python* (EX-001–EX-008) | *Cyber Security Policy Guidebook* (EX-009–EX-017) | *Applied Network Security Monitoring* (EX-018–EX-025) |
|---|---|---|---|
| Primary level | Practitioner/tool-building | Enterprise/public-sector policy and governance | Defensive security operations and network monitoring |
| Main decision context | Immediate technical task, protocol, operating system, privileges and runtime assumptions | Mission, business process, governing body, constituency, risk, stakeholders, feasibility and enforcement | Organizational threats, impact/probability, visibility, evidence sources, collection cost and analyst capacity |
| Main reasoning emphasis | Select a technical method that fits the environment and task; recognize assumptions and failure signals | Define goals, align policy with strategy, assess trade-offs, validate outcomes and maintain feedback | Prioritize organizational threats, map them to evidence, refine collection and feed analysis lessons back into operations |
| Treatment of outcomes | Rapid execution is prioritized for quick penetration-testing tools; examples may omit robustness | Security goals should be monitored; implementation evidence must be distinguished from outcome validation | NSM success is assessed through detection, analysis and escalation; collection is refined through feedback |
| Boundaries | Narrow offensive-security/tool-building source; dated Python 2.7 examples | Broad policy/governance guidebook; dated 2012 context and representative, non-exhaustive taxonomy | Defensive NSM source; dated 2014 tooling and practice context; ACF is described as a loose framework |

**Shared patterns visible in the three sources:**
- Decisions depend on context and constraints; none presents one method that fits every situation.
- Prerequisites and scope matter: platform/privilege/runtime for tool-building; authority/constituency/business goals for policy; threat priorities/data visibility/cost for NSM.
- Feedback matters: tool output informs technical investigation; policy monitoring informs remediation; NSM analysis feeds back into collection.
- Activity alone is not enough: the policy guidebook distinguishes implementation verification from outcome validation, while the NSM book emphasizes detection/analysis/escalation effectiveness and the Python book identifies assumptions that can cause quick scripts to fail.

**Complementary levels visible in this sample:**
- The policy guidebook starts from organizational purpose, risk, stakeholders and governance.
- The NSM book translates organizational threats into prioritized collection, detection and analysis work through the ACF.
- The Python book illustrates technical tool-building choices that may support particular tasks, but it is a narrow offensive-tooling source rather than the general operating model.

**Apparent metric tension requiring care:** the policy guidebook warns that no universal metric directly measures security and that compliance metrics may not prove outcomes (EX-012). The NSM book gives an impact-times-probability score for prioritizing threats, while explicitly calling the ratings subjective and recommending committee agreement and periodic review (EX-023). These statements are not necessarily contradictory: the numeric score is presented as a local threat-prioritization aid, not as a universal measure of security effectiveness. This is a provisional interpretation to be tested against further sources.

**Important context distinction:** the first author's willingness to trade stability for speed applies to quick penetration-testing scripts. The other two sources discuss enterprise policy and defensive monitoring programs with ongoing operational responsibilities. Do not generalize the quick-tool philosophy to enterprise security operations.

**Current synthesis boundary:** these three sources support a provisional layered picture—organizational purpose and governance, operational threat/risk prioritization, and task-level technical execution. They do not establish how the Cybersecurity Kit's own agent combines these layers; no agent-routing/runtime instructions have yet been found.

### 4.5 Additional what-if probes for the policy/governance source (analysis, not source statements)

1. **What if an executive's only goal is “be secure”?** The guidebook argues that this is too vague for meaningful policy. The analytical follow-up is to identify critical assets, business processes, information requirements and acceptable operational impact before deriving measurable goals.
2. **What if a program reports that every required control is deployed, but the intended security outcome is still not achieved?** The source's verification/validation distinction says deployment evidence and outcome evidence answer different questions; the inspected pages do not offer one universal outcome metric.
3. **What if a policy is restrictive but does not reduce the relevant risk and creates workarounds?** The guidebook's security-theater discussion suggests testing actual protective value, business usability and consistency with defined risk-based policy.
4. **What if a supplier is expected to comply with an enterprise policy but has no binding contractual relationship?** The source says policy scope cannot simply be presumed to extend to that supplier; authority and obligation must be established.
5. **What if a policy's expected benefits depend on an implementation or enforcement capability the organization does not have?** The source warns that expected benefits are unlikely without feasible implementation and enforcement. The policy's assumptions must therefore be tested before adoption.
6. **What if the organization begins with a compliance checklist rather than its own business process and mission?** The authors caution that this can produce a mismatch; they recommend starting from business processes and then checking regulatory coverage.
7. **What if a policy decision in one domain affects another domain, such as user privacy affecting conflict-related policy?** The source says the taxonomy's domains are interdependent; the decision should be assessed for downstream and unintended consequences rather than treated as isolated.

### EX-018 — NSM scope and threat-centric defense

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 37–47.
- **Evidence anchor:** NSM combines collection, detection and analysis; prevention alone is insufficient.
- **Knowledge type:** Defensive philosophy; concept distinction.
- **Analyst synthesis (not source wording):** Build visibility and response capability around relevant threats, not only known vulnerabilities.
- **Boundary:** The source argues against prevention-only reliance, not against prevention.
- **Cross-references:** 019, 021, 022.

 NSM scope and threat-centric defense

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`, *Applied Network Security Monitoring*, Sanders et al.
- **Location:** PDF pp. 37–47 (Chapter 1; selected pages).
- **Knowledge type:** Defensive philosophy; concept distinction; decision orientation.
- **Source content:** The author defines network security monitoring (NSM) as collection, detection and analysis of network security data. He places NSM primarily in the Detect domain of computer network defense, alongside Protect, Respond and Sustain. He distinguishes traditional vulnerability-centric intrusion detection from threat-centric defense and argues that prevention eventually fails, so defenders need visibility, collection, detection and response capability. The threat-centric perspective asks who may target the organization and why, rather than focusing only on how a known vulnerability is exploited.
- **Context:** Defensive network security and detection program design.
- **Decision / action:** Do not rely exclusively on prevention or known-vulnerability signatures; build visibility and detection/response capability around relevant threats.
- **Rationale:** The author argues that motivated attackers may bypass preventive controls and that organizations need to detect and respond to compromises.
- **Boundaries:** This is the author's stated NSM philosophy. The source does not claim that prevention is useless; it argues against relying on prevention alone.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-019, EX-021, EX-022.

### EX-019 — Collection, detection and analysis as a feedback cycle

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 50–52.
- **Evidence anchor:** Collection, detection and human analysis form a feedback cycle.
- **Knowledge type:** Process model; feedback loop.
- **Analyst synthesis (not source wording):** Use investigation lessons to refine later collection and detection.
- **Boundary:** The author keeps human analysis central.
- **Cross-references:** 018, 020, 025.

 Collection, detection and analysis as a feedback cycle

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 50–52.
- **Knowledge type:** Process model; feedback loop; data categories; human/tool roles.
- **Source content:** The NSM cycle has three phases: collection, detection and analysis. Collection generates, organizes and stores data for detection and analysis; the author identifies full-content, session, statistical, packet-string and alert data. Detection examines collected data and generates alerts through signature-, anomaly- or statistical-based methods, with some manual retrospective detection. Analysis is performed by a human who interprets alerts, investigates related data and may use OSINT, packet analysis, network/host forensics or malware analysis. Lessons from detection and analysis feed back into collection strategy.
- **Context:** Operating an NSM capability.
- **Decision / action:** Treat the phases as a continuous loop; use analysis findings to refine what data is collected.
- **Rationale:** The feedback loop builds organizational intelligence and improves later detection.
- **Boundaries:** The source says analysis is the most time-consuming phase; it does not imply that automated detection replaces human analysis.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-018, EX-020, EX-025.

### EX-020 — Analyst responsibility and NSM success criteria

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 55, 58–60.
- **Evidence anchor:** Analysts validate alerts, investigate evidence and escalate incidents.
- **Knowledge type:** Human judgment; role progression.
- **Analyst synthesis (not source wording):** Match investigation responsibility to analyst capability; measure detection-to-escalation effectiveness.
- **Boundary:** The L1–L3 role model is a starting point, not universal staffing law.
- **Cross-references:** 019.

 Analyst responsibility and NSM success criteria

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 55, 58–60.
- **Knowledge type:** Human judgment; role progression; performance criterion; organizational capability.
- **Source content:** The analyst interprets alert data, investigates it with related evidence and decides whether an event is a false positive or requires further investigation. The book describes L1, L2 and L3 analyst levels with increasing baseline skills, specialization, mentoring, manual investigation, complex-case guidance and capability development. It argues that NSM success should be judged by how effectively compromises are detected, analyzed and escalated, not simply by whether a compromise occurs. It also emphasizes analyst experience, training, teamwork and a learning culture.
- **Context:** Staffing, developing and evaluating an NSM team.
- **Decision / action:** Match responsibility to analyst capability; empower human analysis; assess detection-to-escalation performance rather than treating every compromise as proof that NSM failed.
- **Rationale:** The author considers the human analyst central to interpreting evidence and making sound decisions.
- **Boundaries:** The L1–L3 model is presented as a useful starting point, not a model that necessarily fits every organization.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-019, EX-025.

### EX-021 — Applied Collection Framework (ACF)

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF p. 75.
- **Evidence anchor:** ACF: identify threats, quantify risk, select feeds, refine collection.
- **Knowledge type:** Procedure; framework.
- **Analyst synthesis (not source wording):** Use the four stages to justify what data is collected and why.
- **Boundary:** The author calls it a loose framework, not a rigid standard.
- **Cross-references:** 022–025.

 Applied Collection Framework (ACF)

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF p. 75.
- **Knowledge type:** Procedure; framework; collaboration requirement.
- **Source content:** The ACF is described as four phases: identify organizational threats, quantify risk, identify relevant data feeds, and refine the useful elements. The author says it should not be performed in isolation and requires senior-leadership collaboration from the start.
- **Context:** Designing data collection for an NSM program.
- **Decision / action:** Use the four ACF phases to decide what data to collect and at what level of detail.
- **Rationale:** A structured collection plan reduces irrelevant data, complexity, storage pressure and analyst/tool overload.
- **Boundaries:** The author describes the ACF as a loose set of steps, not a rigid universal standard.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-022–EX-025.

### EX-022 — Define threats from organizational goals and survivability

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 76–77.
- **Evidence anchor:** Threats derive from organizational goals and survivability.
- **Knowledge type:** Threat scoping; stakeholder decision.
- **Analyst synthesis (not source wording):** Start with business-critical outcomes, then map them to technical assets and evidence.
- **Boundary:** Examples are illustrative, not a complete threat taxonomy.
- **Cross-references:** 015, 021, 023.

 Define threats from organizational goals and survivability

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 76–77.
- **Knowledge type:** Knowledge audit; threat scoping; stakeholder decision.
- **Source content:** The author says to define threats specific to organizational goals rather than starting with generic threat-actor labels. He recommends beginning with the worst-case scenario for organizational survivability, with the answer coming from senior leadership. Threats can be framed around confidentiality, integrity and availability. The analyst then maps the business threat to underlying technology, assets, access, data paths and stakeholders.
- **Context:** First phase of ACF and collection planning.
- **Decision / action:** Ask what outcome would most threaten the organization's ability to survive or meet its goals; prioritize those organizational threats before selecting technical data sources.
- **Rationale:** Threats differ by organization; the same technical event may have different business consequences in different environments.
- **Boundaries:** The book's examples are illustrative and do not form a complete enterprise threat taxonomy.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-015, EX-021, EX-023.

### EX-023 — Risk prioritization using impact and probability

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 78–79.
- **Evidence anchor:** Risk weight = impact × probability; ratings remain subjective.
- **Knowledge type:** Decision criterion; prioritization.
- **Analyst synthesis (not source wording):** Use consistent stakeholder ratings and revisit rankings as conditions change.
- **Boundary:** The numeric scale is local and explicitly subjective, not universal.
- **Cross-references:** 012, 021, 022.

 Risk prioritization using impact and probability

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 78–79.
- **Knowledge type:** Decision criterion; prioritization method; uncertainty caveat.
- **Source content:** The author describes risk weight as impact multiplied by probability. In the example, each is rated on a 1–5 scale, producing a 1–25 score with low/medium/high bands. Impact includes potential financial loss, data recovery and time to resume operations; probability considers exposure, attack surface and access conditions. The author says the ratings are subjective, should be generated by a committee using the same group for all threats, and should be revisited because probability rankings are time-dependent.
- **Context:** Prioritizing organizational threats before identifying collection sources.
- **Decision / action:** Rank threats using agreed impact and probability criteria, apply the same assessment group consistently, and revisit rankings as conditions change.
- **Rationale:** Collection effort should be prioritized around the threats posing the greatest risk to business goals.
- **Boundaries:** The numeric scale is an example method from this book, not a universal risk standard. The authors explicitly acknowledge subjectivity.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-012, EX-021, EX-022.

### EX-024 — Select data feeds from the highest-priority threat

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 79, 83–89.
- **Evidence anchor:** Select feeds where evidence of prioritized threats will be visible.
- **Knowledge type:** Evidence mapping; sensor/data-source choice.
- **Analyst synthesis (not source wording):** Map priority threats to systems and paths, then choose relevant network and host data.
- **Boundary:** Feed examples depend on the scenario.
- **Cross-references:** 019, 021–023.

 Select data feeds from the highest-priority threat

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 79 and 83–89.
- **Knowledge type:** Decision point; evidence mapping; sensor/data-source selection.
- **Source content:** After threats are prioritized, the author recommends starting with the highest-risk threat and identifying where evidence of its manifestation would be visible. The examples consider network-based and host-based feeds, application and system logs, firewall data, packet/session data and detection alerts. Sensor placement follows the relevant assets and network paths that need visibility.
- **Context:** Third phase of ACF and the book's online-retailer case study.
- **Decision / action:** Map each prioritized threat to the systems, paths and data sources that could reveal it; select feeds that provide visibility into those points.
- **Rationale:** Data collection should be justified by the evidence needed to detect and investigate the organization's highest-priority threats.
- **Boundaries:** The example lists are scenario-specific and are not universal collection requirements.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-019, EX-021–EX-023.

### EX-025 — Narrow collection by value, cost and operational need

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 80–82.
- **Evidence anchor:** Balance investigative value against storage, processing and staffing cost.
- **Knowledge type:** Trade-off; retention planning.
- **Analyst synthesis (not source wording):** Define operational minimum and ideal collection levels; document sacrifices and revisit.
- **Boundary:** No fixed retention duration or universal cost threshold is prescribed.
- **Cross-references:** 019–024.

 Narrow collection by value, cost and operational need

- **Source:** `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf`.
- **Location:** PDF pp. 80–82.
- **Knowledge type:** Trade-off; cost-benefit criterion; retention planning; feedback.
- **Source content:** The author recommends reviewing each data source for investigative value against storage, processing, management, hardware, software and staffing costs. He distinguishes an operational minimum needed for near-real-time detection from an operational ideal preferred for retrospective detection and analysis. Where budget limits prevent ideal collection, the organization should document what can be sacrificed and why. Collection plans should be revisited as detection, analysis and the network evolve.
- **Context:** Fourth phase of ACF and ongoing NSM operations.
- **Decision / action:** Retain data sources and detail levels whose value justifies their operational cost; define minimum and ideal collection/retention levels; maintain a documented sacrifice plan.
- **Rationale:** Indiscriminate collection can create complexity and cost without providing useful detection or analysis value.
- **Boundaries:** The book does not prescribe one fixed retention duration or universal cost threshold.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-019–EX-024.

| Extraction ID | Source | Location | Status |
|---|---|---|---|
| EX-018 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 37–47 | Recorded |
| EX-019 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 50–52 | Recorded |
| EX-020 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 55, 58–60 | Recorded |
| EX-021 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF p. 75 | Recorded |
| EX-022 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 76–77 | Recorded |
| EX-023 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 78–79 | Recorded |
| EX-024 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 79, 83–89 | Recorded |
| EX-025 | `cybersecurity/Applied Network Security Monitoring Collection, Detection, and Analysis.pdf` | PDF pp. 80–82 | Recorded |\n\n### 4.6 Third-source knowledge audit and decision map

The NSM source adds an operational bridge between the policy/governance layer and technical collection work:

- **Strategic input:** organizational goals and survivability define which threats matter (EX-022).
- **Prioritization:** impact and probability rank threats, with the author explicitly acknowledging subjectivity and requiring consistent committee participation (EX-023).
- **Evidence planning:** the highest-priority threat determines which network, host, application and infrastructure data feeds may reveal it (EX-024).
- **Operational refinement:** collection is narrowed according to investigative value, cost, storage, processing, staffing and minimum/ideal retention needs (EX-025).
- **Operational feedback:** detection and analysis findings feed back into collection strategy (EX-019).

Additional decision points:
- **DP-018 — Prevention-only or threat-centric posture:** the source argues for detection/response capability because prevention eventually fails (EX-018).
- **DP-019 — What data enters the NSM cycle:** select full-content, session, statistical, packet-string or alert data according to organizational need, architecture and resources (EX-019).
- **DP-020 — Which threat gets collection priority:** start with organizational survivability and business goals, then rank by impact and probability (EX-022, EX-023).
- **DP-021 — Where to collect evidence:** map the highest-priority threat to the network paths, hosts, applications and logs where evidence would be visible (EX-024).
- **DP-022 — How much data to retain:** compare value against storage, processing and staffing costs; set operational minimum and ideal levels and document sacrifices (EX-025).
- **DP-023 — How to assess NSM success:** evaluate detection, analysis and escalation effectiveness rather than treating the existence of a compromise as automatic program failure (EX-020).

### 4.7 Third-source what-if probes (analysis, not source statements)

1. **What if the collection plan starts from whatever tools or logs are already available?** The ACF warns against ad-hoc collection; first map organizational threats and risk, then select evidence sources.
2. **What if a threat is technically likely but has little impact on the organization's goals, while another is less likely but could stop the business?** The source's impact/probability method is intended to compare both dimensions; its ratings remain subjective and require consistent stakeholder judgment.
3. **What if the highest-risk threat has no visibility in the currently collected data?** The ACF points to identifying relevant data feeds and sensor visibility; the source does not promise that existing feeds will be sufficient.
4. **What if the organization cannot afford its ideal collection plan?** The author recommends documenting operational minimums and a playbook for what can be sacrificed, tied to business goals and continuity.
5. **What if analysis repeatedly needs a data source that is not being collected?** The NSM feedback loop implies revisiting collection strategy based on investigative lessons.
6. **What if an alert is generated but the analyst cannot distinguish a false positive from a real event?** The source assigns that interpretation to the human analyst and expects escalation when evidence supports an incident; it does not treat alerts as incidents automatically.
7. **What if a compromise occurs despite preventive controls?** The source says NSM success should be evaluated by detection, analysis and escalation effectiveness, not only by whether compromise occurred.

### EX-026 — Forensic reasoning, scientific method and examiner impartiality

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 32–35.
- **Evidence anchor:** Digital artifacts are interpreted scientifically; examiners must remain impartial.
- **Knowledge type:** Principle; evidence interpretation.
- **Analyst synthesis (not source wording):** Follow evidence rather than preconceived conclusions; make findings explainable and repeatable.
- **Boundary:** Introductory 2012 account of a developing discipline.
- **Cross-references:** 027, 033, 034.

 Forensic reasoning, scientific method and examiner impartiality

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`, *The Basics of Digital Forensics*, John Sammons.
- **Location:** PDF pp. 32–35 (printed pp. 7–10).
- **Knowledge type:** Principle; evidence interpretation; professional judgment.
- **Source content:** The author relates Locard's exchange principle to digital artifacts such as registry keys and log files. The book presents digital forensics as a developing scientific discipline whose methods require standards, testing and refinement. It describes the examiner's responsibility to work without bias, follow the evidence rather than preconceived conclusions, and explain findings clearly to a judge or jury.
- **Context:** Digital evidence examination and expert communication.
- **Decision / action:** Treat artifacts as potential evidence to be interpreted through a disciplined process; avoid assumptions about what the evidence will show.
- **Rationale:** The author connects reliability and admissibility to scientific methods, validation, repeatability, reporting and impartial interpretation.
- **Boundaries:** The author notes that digital forensics was still developing and lacked the long track record of older forensic sciences in the book's 2012 context.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-027, EX-033, EX-034.

### EX-027 — Laboratory security, SOPs and quality assurance

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 56–59.
- **Evidence anchor:** Lab security, SOPs, QA and tool validation support defensible results.
- **Knowledge type:** Governance control; quality gate.
- **Analyst synthesis (not source wording):** Require controlled access, documented procedures, validation and review before case work.
- **Boundary:** Current accreditation requirements need separate verification.
- **Cross-references:** 030, 031, 033.

 Laboratory security, SOPs and quality assurance

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 56–59 (printed pp. 31–34).
- **Knowledge type:** Governance control; process; quality gate; evidence-integrity criterion.
- **Source content:** The author recommends restricting examination and evidence-storage areas to authorized, vetted personnel and maintaining access/check-in/check-out audit trails. Laboratory evidence should be securely stored and protected from unauthorized access and environmental hazards. Policies and standard operating procedures should govern evidence handling, examinations, records and facility security; SOPs must balance consistency with flexibility for unusual cases. The book describes quality assurance through documented protocols, technical and administrative reviews, personnel competency checks and validation of each tool before case use.
- **Context:** Operating a digital-forensics laboratory.
- **Decision / action:** Use controlled access, audit trails, documented SOPs, quality assurance and tool validation as prerequisites for reliable case work.
- **Rationale:** These controls support the integrity, accuracy and defensibility of the examination.
- **Boundaries:** The examples and tool environment are from 2012; current laboratory standards and accreditation requirements require separate verification.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-030, EX-031, EX-033.

### EX-028 — Secure and document the scene before examination

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 70–77.
- **Evidence anchor:** Secure and document the scene before disturbing devices.
- **Knowledge type:** Procedure; evidence preservation.
- **Analyst synthesis (not source wording):** Record device state, connections and observations before taking action; separate observation from interpretation.
- **Boundary:** Legal authority and case context affect the process.
- **Cross-references:** 029, 030, 034.

 Secure and document the scene before examination

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 70–77 (printed pp. 45–52).
- **Knowledge type:** Procedure; evidence preservation; observation discipline.
- **Source content:** The author says to secure the scene and evidence against accidental or intentional compromise, survey the devices and resources present, and document the scene with photographs, notes, video or sketches. Device type, make/model, serial number, power state and connections should be recorded. The author recommends photographing the scene before disturbing it and keeping notes focused on actions and observations rather than early interpretations or speculation.
- **Context:** Initial response to a scene containing digital evidence.
- **Decision / action:** Secure first, survey, document before disturbance, and separate observed facts from later analysis.
- **Rationale:** The scene may not be available again, and accurate documentation supports later reconstruction and testimony.
- **Boundaries:** The author notes that the intensity of scene handling may differ by criminal, civil or administrative context; legal authority must be established.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-029, EX-030, EX-034.

### EX-029 — Order of volatility and collection priority

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF p. 74.
- **Evidence anchor:** Collect volatile evidence before less transient sources.
- **Knowledge type:** Prioritization rule; time sensitivity.
- **Analyst synthesis (not source wording):** Prioritize evidence likely to disappear, while adapting to the actual system and case.
- **Boundary:** The order is the book's 2012 presentation; current practice needs validation.
- **Cross-references:** 028, 032.

 Order of volatility and collection priority

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF p. 74 (printed p. 49).
- **Knowledge type:** Prioritization rule; sequence; time-sensitivity.
- **Source content:** The author presents an order of volatility from the most transient data (CPU/cache/registers, routing and process information, and memory) through temporary file systems/swap, hard-disk data, remotely logged data and archival media.
- **Context:** Deciding what evidence to collect first when multiple sources may be available.
- **Decision / action:** Prioritize evidence that is most likely to disappear or change before less volatile evidence.
- **Rationale:** Digital evidence can be lost through power changes, device activity or time.
- **Boundaries:** The listed order is the book's 2012 presentation; the correct acquisition plan still depends on the device, incident and current validated practice.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-028, EX-032.

### EX-030 — Chain of custody and evidence identity

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 56–57, 77.
- **Evidence anchor:** Chain of custody records identity, access and every transfer.
- **Knowledge type:** Integrity control; recordkeeping.
- **Analyst synthesis (not source wording):** Maintain an auditable evidence history from collection through examination.
- **Boundary:** Forms and legal requirements depend on jurisdiction and organization.
- **Cross-references:** 027, 028, 031.

 Chain of custody and evidence identity

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 56–57 and 77 (printed pp. 31–32 and 52).
- **Knowledge type:** Integrity control; recordkeeping; admissibility criterion.
- **Source content:** The author says every transfer of evidence between people, locations and storage/examination stages should be documented. Evidence should be marked with identifying details and collection information; suitable items should be sealed, with the seal initialed and dated. Laboratory access and evidence-storage check-in/check-out records continue the chain of custody.
- **Context:** Handling evidence from initial collection through laboratory examination and court.
- **Decision / action:** Maintain an auditable record of identity, custody, movement, access and sealing throughout the evidence lifecycle.
- **Rationale:** The record supports proof that the item presented is the same item that was collected and that its handling is accountable.
- **Boundaries:** The exact forms and legal requirements depend on the jurisdiction and organization.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-027, EX-028, EX-031.

### EX-031 — Forensic cloning, write blocking and integrity verification

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 77–81.
- **Evidence anchor:** Use write protection, forensic clones and hash checks.
- **Knowledge type:** Procedure; preservation control.
- **Analyst synthesis (not source wording):** Protect the source, examine a verified copy where possible and confirm image compatibility.
- **Boundary:** Legacy algorithms/tools in the book are not current recommendations.
- **Cross-references:** 027, 029, 030, 032, 033.

 Forensic cloning, write blocking and integrity verification

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 77–81 (printed pp. 52–56).
- **Knowledge type:** Procedure; preservation control; compatibility trade-off.
- **Source content:** The author defines a forensic clone as a bit-for-bit copy and explains that ordinary file copying does not preserve unallocated space and other non-active data. The source drive should be protected from writes during acquisition, and examinations should normally be performed on a clone rather than the original. The destination media must be adequate, the imaging format must be readable by the intended tools, and source/clone hashes should match to verify successful cloning.
- **Context:** Acquiring and preserving digital storage evidence.
- **Decision / action:** Prefer a verified forensic image/clone and protect the source from modification; check image-format compatibility with the analysis tools.
- **Rationale:** Altering the original can compromise integrity; a clone allows examination while preserving the original as a reference.
- **Boundaries:** The author acknowledges exceptional cases where examination of the original may be unavoidable. The source's named hash algorithms and tools reflect its 2012 context and are not a current algorithm recommendation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-027, EX-029, EX-030, EX-032, EX-033.

### EX-032 — Live-versus-dead acquisition as a trade-off

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 81–84.
- **Evidence anchor:** Live acquisition trades volatile evidence preservation against system alteration.
- **Knowledge type:** Decision point; trade-off.
- **Analyst synthesis (not source wording):** Choose using evidence value, alteration risk, tools, training and examiner competence.
- **Boundary:** The author reports no consensus in the 2012 discussion.
- **Cross-references:** 028, 029, 031.

 Live-versus-dead acquisition as a trade-off

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 81–84 (printed pp. 56–59).
- **Knowledge type:** Decision point; trade-off; escalation criterion.
- **Source content:** The author describes disagreement about whether to power off a running system or perform live acquisition. Powering off avoids further interaction but can destroy volatile RAM evidence, remove access to data available only while the system is running, or damage data. Live acquisition can preserve volatile evidence but changes the system and requires tools and training. The author says to assess whether the volatile evidence is valuable, whether resources and expertise are available, use the least invasive approach, document every interaction and seek help when necessary.
- **Context:** A running computer is encountered during evidence collection.
- **Decision / action:** Choose between live and dead acquisition based on evidentiary value, volatility, alteration risk, available validated tools and examiner competence.
- **Rationale:** Neither option is universally safe; the choice balances potential evidence loss against changes caused by interaction.
- **Boundaries:** The author explicitly says there was no consensus in the community at the time of writing. This 2012 discussion must not be treated as a current universal rule.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-028, EX-029, EX-031.

### EX-033 — Hashing, reporting and reproducibility

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 84–87.
- **Evidence anchor:** Hash checks support integrity; reports should be reproducible and clear.
- **Knowledge type:** Integrity verification; documentation.
- **Analyst synthesis (not source wording):** Record integrity checks and explain actions/findings for technical and nontechnical readers.
- **Boundary:** Algorithm names in the book are dated.
- **Cross-references:** 026, 027, 031.

 Hashing, reporting and reproducibility

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 84–87 (printed pp. 59–62).
- **Knowledge type:** Integrity verification; documentation; communication criterion.
- **Source content:** The author explains that matching hash values can verify that a clone matches the source and can provide an integrity check during evidence exchange. Hash values should be recorded and included in the final report. The final report should explain what was done, what was found and what conclusions were reached; it should include a narrative detailed enough for another examiner to reproduce the procedure and should be understandable to nontechnical readers. Tool-generated reports alone are not considered sufficient.
- **Context:** Evidence verification and communicating forensic findings.
- **Decision / action:** Record integrity checks and produce a clear, reproducible narrative report for the intended audience.
- **Rationale:** Evidence must be both technically defensible and understandable to decision-makers.
- **Boundaries:** The specific hash algorithms named are dated; this extraction records the integrity role, not an endorsement of legacy algorithms.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-026, EX-027, EX-031.

### EX-034 — Legal authority and jurisdiction boundary

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 78, 128–140.
- **Evidence anchor:** Legal authority is jurisdiction-specific and precedes search/seizure.
- **Knowledge type:** Legal prerequisite; boundary.
- **Analyst synthesis (not source wording):** Confirm authority and scope before acquisition; escalate legal uncertainty.
- **Boundary:** The book's discussion is U.S.-focused and not Nigerian legal guidance.
- **Cross-references:** 026, 028, 030.

 Legal authority and jurisdiction boundary

- **Source:** `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf`.
- **Location:** PDF pp. 78 and 128–140 (printed pp. 53 and 103–115).
- **Knowledge type:** Legal prerequisite; boundary; escalation criterion.
- **Source content:** The author states that legal authority is required before searching or removing a computer from its premises and discusses search/seizure rules, the U.S. Fourth Amendment, warrants, privacy expectations and eDiscovery. The book advises consulting appropriate legal counsel before searching or seizing digital evidence when questions arise.
- **Context:** Forensic investigations and evidence collection within the U.S. legal framework described by the book.
- **Decision / action:** Establish appropriate legal authority before search, seizure or off-site acquisition; obtain legal advice where authority or scope is uncertain.
- **Rationale:** Evidence gathered outside applicable legal authority may be challenged or excluded.
- **Boundaries:** This is a 2012 U.S.-law discussion. It must not be applied as a statement of Nigerian law or current law in another jurisdiction.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-026, EX-028, EX-030.

| Extraction ID | Source | Location | Status |
|---|---|---|---|
| EX-026 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 32–35 | Recorded |
| EX-027 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 56–59 | Recorded |
| EX-028 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 70–77 | Recorded |
| EX-029 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF p. 74 | Recorded |
| EX-030 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 56–57, 77 | Recorded |
| EX-031 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 77–81 | Recorded |
| EX-032 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 81–84 | Recorded |
| EX-033 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 84–87 | Recorded |
| EX-034 | `forensics/Syngress.The.Basics.Of_Digital.Forensics.Mar.2012.ISBN.1597496618.pdf` | PDF pp. 78, 128–140 | Recorded |\n\n### 4.8 Fourth-source knowledge audit and decision map

The digital-forensics source adds a case-based evidence-integrity workflow:

- **Authority and scope:** establish legal authority and the investigation context before search or seizure (EX-034).
- **Scene preservation:** secure the scene and document devices, state and connections before disturbing them (EX-028).
- **Acquisition priority:** use volatility and evidentiary value to decide what must be collected first (EX-029, EX-032).
- **Custody and integrity:** maintain identity and transfer records; use write protection, forensic cloning and hash verification where applicable (EX-030, EX-031, EX-033).
- **Quality and repeatability:** use documented SOPs, validated tools, technical review and reproducible reporting (EX-027, EX-033).
- **Human judgment:** choose live or dead acquisition based on evidence value, risk of alteration, resources and competence; do not force one answer for every scene (EX-032).

Additional decision points:
- **DP-024 — Establish authority and scope:** determine whether the examiner has legal authority for the intended search, seizure and off-site work (EX-034).
- **DP-025 — Secure and document the scene:** determine device state, connections, available expertise and resources before acting (EX-028).
- **DP-026 — Order collection:** prioritize the most volatile evidence while considering the value and risk of each source (EX-029, EX-032).
- **DP-027 — Live or dead acquisition:** balance potential volatile evidence loss against alteration caused by interacting with a live system (EX-032).
- **DP-028 — Clone or examine original:** prefer a verified clone and write protection, except where the source describes exceptional circumstances (EX-031).
- **DP-029 — Accept the tool and result:** require validation, documentation, technical review and hash checks as relevant to the procedure (EX-027, EX-031, EX-033).
- **DP-030 — Report findings:** choose the level of technical detail and explanation needed for a reproducible report that the intended audience can understand (EX-033).

### 4.9 Fourth-source what-if probes (analysis, not source statements)

1. **What if legal authority or scope is unclear?** The source treats authority as a prerequisite and recommends consulting legal counsel; the U.S. legal discussion is not a substitute for the applicable jurisdiction's law.
2. **What if investigators interact with the scene before documenting it?** The source warns that the scene may not be available again and that actions/observations should be recorded before disturbance.
3. **What if the evidence item changes hands without a custody record?** The chain-of-custody rationale is weakened because identity, movement and access can no longer be fully accounted for.
4. **What if the examiner powers off a running system without considering volatile evidence?** Potential RAM and running-state evidence may be lost; the source requires weighing evidentiary value and live-acquisition capability.
5. **What if an examiner performs live acquisition without adequate tools or training?** The source warns that interaction changes the system and recommends least-invasive action, preparation and escalation when competence/resources are insufficient.
6. **What if the source drive is modified during cloning?** The book treats writes to the source as a threat to integrity and admissibility; write blocking and hash comparison are the relevant controls.
7. **What if the examiner relies only on a tool-generated report?** The source says this is insufficient; a narrative should explain actions, findings and conclusions in reproducible language for the intended audience.
8. **What if the evidence points away from the investigator's initial theory?** The examiner should follow the evidence without preconceived conclusions, as recorded in EX-026.

### 4.10 Cross-source comparison update — four sources

The fourth source makes a useful distinction between two kinds of collection:

- **Continuous operational collection (NSM):** collect data to detect threats, investigate alerts and improve future visibility; analysis feeds back into the collection strategy (EX-019–EX-025).
- **Case-based forensic acquisition:** preserve a particular scene and evidence item, maintain custody, acquire a defensible copy, analyze it and report reproducible findings (EX-027–EX-034).

These approaches share a concern for reliable evidence, but their purposes and constraints differ. NSM optimizes ongoing visibility and operational detection; digital forensics emphasizes preservation, provenance, lawful authority and defensible examination of specific evidence. Do not collapse them into one undifferentiated collection procedure.

The four-source sample now supports a provisional sequence across levels: organizational purpose and policy (EX-009–EX-017), operational threat/risk and monitoring (EX-018–EX-025), case-based evidence preservation and examination (EX-026–EX-034), and task-level technical tooling (EX-001–EX-008). This is a cross-source synthesis, not a sequence explicitly prescribed by any single book.

### EX-035 — Cryptographic security claims require precise goals and assumptions

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 1–3.
- **Evidence anchor:** Cryptographic security needs precise goals, models and proofs under assumptions.
- **Knowledge type:** Principle; proof boundary.
- **Analyst synthesis (not source wording):** Do not equate ordinary testing with a security proof; record assumptions and scope.
- **Boundary:** Version 0.5 draft; completeness and references are limited.
- **Cross-references:** 036, 039, 040.

 Cryptographic security claims require precise goals and assumptions

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`, *A Graduate Course in Applied Cryptography*, Dan Boneh and Victor Shoup.
- **Location:** PDF pp. 1–3.
- **Knowledge type:** Principle; reasoning method; proof boundary.
- **Source content:** The authors describe cryptography as brittle: a single specification or programming error can undermine a system. They say that unit testing alone cannot establish cryptographic security. Instead, security claims are based on mathematical models and proofs showing that a construction satisfies a precise security goal under plausible assumptions.
- **Context:** Designing or evaluating cryptographic constructions.
- **Decision / action:** State the security goal and assumptions explicitly, then analyze whether the construction meets that goal; do not equate passing ordinary tests with a proof of security.
- **Rationale:** A cryptosystem can fail because of subtle design/specification errors that ordinary testing may not expose.
- **Boundaries:** The authors' proof framework depends on the assumptions and model chosen; a proof is not a claim of security outside those assumptions.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-036, EX-039, EX-040.

### EX-036 — Model an attacker and define a security game

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 29–34.
- **Evidence anchor:** Semantic security models attacker distinguishing power through a formal game.
- **Knowledge type:** Formal method; adversary model.
- **Analyst synthesis (not source wording):** Specify attacker capabilities, queries, message constraints and success before evaluating security.
- **Boundary:** Semantic security is confidentiality, not every security property.
- **Cross-references:** 035, 037, 039.

 Model an attacker and define a security game

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 29–34.
- **Knowledge type:** Formal method; decision criterion; adversary model.
- **Source content:** The authors define semantic security through an attack game between a challenger and an adversary. The adversary selects two messages of the same length, receives an encryption of one selected by the challenger, and tries to distinguish which message was encrypted. Security requires that every efficient adversary's distinguishing advantage be negligible. The text uses the model to make the security claim precise and to discuss what information, such as message length, may still be revealed.
- **Context:** Evaluating confidentiality of an encryption scheme against a specified class of attackers.
- **Decision / action:** Define the attacker's capabilities, allowed queries, message constraints and success condition before claiming that an encryption scheme is secure.
- **Rationale:** A precise game turns an informal security claim into a property that can be analyzed and proved.
- **Boundaries:** Semantic security is a particular confidentiality goal; it does not automatically establish integrity, authentication or key establishment.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-035, EX-037, EX-039.

### EX-037 — Encryption alone has a limited security scope

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 18–19.
- **Evidence anchor:** Encryption alone does not ensure integrity or key establishment.
- **Knowledge type:** Scope boundary; concept relationship.
- **Analyst synthesis (not source wording):** List confidentiality, integrity, authentication and key establishment as distinct requirements.
- **Boundary:** The chapter deliberately presents a simplified starting point.
- **Cross-references:** 036, 038–040.

 Encryption alone has a limited security scope

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 18–19.
- **Knowledge type:** Scope boundary; concept relationship; failure mode.
- **Source content:** The authors explicitly state that the basic single-message encryption techniques in the chapter do not solve all secure-communication problems. They provide secrecy but do not by themselves provide integrity against ciphertext modification, support multiple messages under the same key, or establish a shared key between parties.
- **Context:** Choosing cryptographic components for a communication system.
- **Decision / action:** Identify which properties the application needs; add appropriate integrity, multi-message and key-establishment mechanisms rather than treating encryption as a complete secure channel.
- **Rationale:** Confidentiality, integrity and key establishment are distinct requirements.
- **Boundaries:** The chapter deliberately introduces a simplified starting point; later chapters develop the additional properties.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-036, EX-038, EX-039, EX-040.

### EX-038 — Reuse and malleability risks in stream encryption

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 67–68.
- **Evidence anchor:** Keystream reuse leaks plaintext relationships; malleability needs integrity controls.
- **Knowledge type:** Failure mode; design constraint.
- **Analyst synthesis (not source wording):** Prevent keystream reuse and require integrity when modifications must be detected.
- **Boundary:** Conceptual failure modes only; not an implementation guide.
- **Cross-references:** 037, 039.

 Reuse and malleability risks in stream encryption

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 67–68.
- **Knowledge type:** Failure mode; design constraint; security property.
- **Source content:** The stream-cipher chapter shows that reusing the same keystream for multiple messages leaks a relationship between the plaintexts. It also explains that encryption without an integrity mechanism can be malleable: an attacker may alter ciphertext so that the decrypted plaintext changes in a predictable way without detection.
- **Context:** Using stream ciphers and evaluating what encryption does or does not protect.
- **Decision / action:** Do not reuse a keystream across messages; separately require integrity/authentication when ciphertext modification must be detected.
- **Rationale:** Confidentiality alone does not prevent an adversary from exploiting repeated keystream or modifying ciphertext.
- **Boundaries:** This record captures the conceptual failure modes, not a complete stream-cipher implementation guide.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-037, EX-039.

### EX-039 — Authenticated encryption and composition choice

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 366–369, 376–378.
- **Evidence anchor:** Authenticated encryption combines confidentiality and ciphertext integrity.
- **Knowledge type:** Security definition; design decision.
- **Analyst synthesis (not source wording):** Prefer vetted AE; if composing primitives, preserve key separation, full-ciphertext authentication and verify-before-release.
- **Boundary:** Proofs depend on the stated assumptions; historical protocol examples are dated.
- **Cross-references:** 035–038.

 Authenticated encryption and composition choice

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 366–369 and 376–378.
- **Knowledge type:** Security definition; design decision; implementation failure modes.
- **Source content:** The authors define authenticated encryption as requiring both confidentiality (CPA security) and ciphertext integrity. They show that CPA security alone does not prevent ciphertext tampering. In generic composition, encrypt-then-MAC is secure for every CPA-secure cipher and secure MAC under the stated assumptions, while MAC-then-encrypt is not generally secure. The text identifies implementation mistakes including reusing the same key for encryption and MAC, failing to authenticate all ciphertext components, and releasing plaintext before verifying the integrity tag. It recommends using authenticated-encryption modes provided by cryptographic libraries rather than implementing the combination independently.
- **Context:** Selecting or implementing symmetric encryption for real applications.
- **Decision / action:** Prefer a vetted authenticated-encryption construction; if composing primitives, preserve the required independent keys, authenticate the full ciphertext and verify integrity before releasing plaintext.
- **Rationale:** Confidentiality without ciphertext integrity permits active tampering and chosen-ciphertext attacks.
- **Boundaries:** The proof applies under the assumptions stated for the underlying cipher and MAC; the text's protocol/version examples are historical.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-035–EX-038.

### EX-040 — Authenticated key exchange and ephemeral-state protection

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 809–816, 846.
- **Evidence anchor:** Authenticated key exchange depends on identity binding and ephemeral-state protection.
- **Knowledge type:** Protocol design; forward secrecy.
- **Analyst synthesis (not source wording):** Evaluate identity binding, session-key establishment, ephemeral secrets and later compromise together.
- **Boundary:** Claims apply to the analyzed constructions and assumptions.
- **Cross-references:** 035–039.

 Authenticated key exchange and ephemeral-state protection

- **Source:** `cryptography/A Graduate Course in Applied Cryptography.pdf`.
- **Location:** PDF pp. 809–816 and 846.
- **Knowledge type:** Protocol design; authentication; forward-secrecy criterion; key-management boundary.
- **Source content:** The authors describe authenticated key exchange as a way for parties to establish a secure channel over an insecure network. Their protocol analysis binds identities and protocol messages to keys, uses CCA-secure encryption and secure signatures under stated assumptions, and discusses attacks caused by weak protocol variations. They stress securely erasing ephemeral data because later exposure of ephemeral values may reveal session keys or even long-term signing keys. They define forward-secret key exchange through a formal adversary game that considers later compromise of long-term keys.
- **Context:** Designing and evaluating authenticated session-key establishment.
- **Decision / action:** Evaluate the complete protocol and attacker model, bind identities to the exchange, protect ephemeral secrets, and assess forward secrecy rather than judging only the underlying encryption primitive.
- **Rationale:** Secure communication depends on protocol composition, identity binding, key lifecycle and compromise behavior, not encryption alone.
- **Boundaries:** The protocols and assumptions are specific to the constructions analyzed in the draft; they do not establish that every deployed key-exchange protocol is secure.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-035–EX-039.

| Extraction ID | Source | Location | Status |
|---|---|---|---|
| EX-035 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 1–3 | Recorded |
| EX-036 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 29–34 | Recorded |
| EX-037 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 18–19 | Recorded |
| EX-038 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 67–68 | Recorded |
| EX-039 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 366–369, 376–378 | Recorded |
| EX-040 | `cryptography/A Graduate Course in Applied Cryptography.pdf` | PDF pp. 809–816, 846 | Recorded |\n\n### 4.11 Fifth-source knowledge audit and decision map

The cryptography source adds a formal security-analysis layer:

- **State the property:** identify whether the application needs confidentiality, integrity, authentication or key establishment (EX-036, EX-037).
- **Model the adversary:** specify what the attacker can observe, modify, query or compromise, and how success is measured (EX-036, EX-039, EX-040).
- **Prove under assumptions:** use mathematical definitions and reductions to show the construction meets the stated property under explicit assumptions (EX-035, EX-036).
- **Check composition:** verify that the combination of encryption, MAC, signatures and key exchange preserves the required properties (EX-039, EX-040).
- **Protect key lifecycle:** consider key reuse, nonce/keystream reuse, ephemeral-state exposure and later long-term key compromise (EX-038–EX-040).

Additional decision points:
- **DP-031 — Define the required security property:** determine whether confidentiality alone is sufficient or whether integrity, authentication and key establishment are also required (EX-037).
- **DP-032 — Define the attacker model:** specify adversary capabilities and success conditions before evaluating the scheme (EX-036).
- **DP-033 — Select a construction based on the model:** compare the scheme's proven properties and assumptions with the application's required security goal (EX-035, EX-036).
- **DP-034 — Choose an authenticated-encryption composition:** prefer a vetted AE mode or a composition with a proof under the stated assumptions; do not assume all encryption/MAC orderings are secure (EX-039).
- **DP-035 — Evaluate protocol-level security:** include identity binding, session-key establishment, ephemeral secrets and later compromise in the analysis (EX-040).

### 4.12 Fifth-source what-if probes (analysis, not source statements)

1. **What if a system is confidential but accepts modified ciphertext without detection?** The source says confidentiality alone is insufficient for secure communication; integrity must be modeled separately.
2. **What if the attacker can distinguish which of two equal-length messages was encrypted?** Under the source's semantic-security game, that is evidence against the stated confidentiality property.
3. **What if a design passes unit tests but has no formal argument for its cryptographic security?** The authors say testing alone cannot establish the security of a cryptosystem; the precise goal and assumptions still need analysis.
4. **What if a stream-cipher keystream is reused?** The source demonstrates that the relationship between plaintexts can leak; the reuse condition must be prevented.
5. **What if a MAC is applied to only part of the ciphertext, or plaintext is released before verification?** The source identifies these as implementation pitfalls that can undermine authenticated encryption.
6. **What if a long-term key is later compromised but ephemeral secrets were retained?** The source's key-exchange discussion warns that retained ephemeral state may expose session keys; secure erasure is part of the protocol's security boundary.
7. **What if the encryption primitive is secure but the protocol fails to bind the peer identity to the exchanged key?** The source's protocol examples show that protocol-level composition and identity binding must be analyzed, not inferred from primitive security alone.

### 4.13 Fifth-source cross-source connection

The cryptography source provides a formal foundation for several ideas appearing in earlier sources:

- The forensics book uses hashes as evidence-integrity checks (EX-031, EX-033); the cryptography book explains that cryptographic security properties must be defined precisely and that a primitive's intended property cannot be assumed to imply another property (EX-035–EX-039).
- The policy guidebook's distinction between implementation verification and outcome validation (EX-012) is analogous in structure—not identical in content—to the cryptography book's distinction between informal claims and formally defined security games (EX-036).
- The NSM and forensics sources rely on collection, analysis and human judgment; the cryptography source adds formal attacker models and proof obligations for the cryptographic components used by those systems.
- The cryptography draft's formal security claims are explicitly conditional on assumptions. This reinforces the need to record assumptions and scope rather than label a component simply “secure.”

These connections are analytical synthesis across the inspected sources, not claims that the authors cite or endorse one another.

### 4.14 Cross-source tensions, boundaries and unresolved points

These are not silently resolved. They record where the inspected sources differ in purpose, assumptions or stated limits.

1. **Risk scoring versus security measurement:** the policy guidebook says there is no universal measure of security and warns that compliance measures do not prove outcomes (EX-012). The NSM book uses an impact-times-probability score to prioritize threats, but calls the ratings subjective and recommends consistent committee assessment (EX-023). The current interpretation is that one is a local prioritization aid and the other concerns outcome measurement; additional sources should test whether this distinction holds.
2. **Prevention and detection:** the NSM source argues that prevention eventually fails and that detection/analysis/escalation must be measured (EX-018, EX-020). The policy guidebook emphasizes governance, risk-based controls and policy enforcement (EX-011–EX-016). These are complementary layers in the inspected material, not evidence that prevention and detection are alternatives.
3. **Continuous monitoring versus forensic acquisition:** NSM collects data continuously to detect and investigate threats (EX-019–EX-025); digital forensics preserves and examines specific evidence under chain-of-custody and legal constraints (EX-028–EX-034). Their collection methods cannot be collapsed into one generic procedure.
4. **Speed versus defensibility:** *Black Hat Python* prioritizes rapid execution for short penetration-testing scripts and explicitly accepts limited robustness in that context (EX-001, EX-002). The forensics source requires validated tools, documentation, repeatability and evidence integrity (EX-027, EX-031, EX-033). These apply to different tasks; do not transfer the quick-script trade-off into forensic or enterprise production work.
5. **Live versus dead forensic acquisition:** the forensics book itself records a lack of consensus and competing risks: interaction changes a live system, while powering it off may destroy volatile evidence or access to encrypted data (EX-032). No universal choice is inferred.
6. **Cryptographic proof versus operational validation:** the cryptography draft requires precise security definitions and proofs under assumptions (EX-035, EX-036); the forensic source requires tool validation, QA and reproducible case procedures (EX-027, EX-033). These are different assurance activities, not substitutes for each other.
7. **Jurisdiction and date:** the forensics book's legal discussion is U.S.-focused and dates from 2012 (EX-034). It is not a statement of Nigerian law. The other technical books also contain dated tools, versions and standards. Current practice and legal requirements remain to be verified independently before operational use.
8. **Draft completeness:** the cryptography source is a Version 0.5 draft and its preface says the final two chapters and references were forthcoming (EX-035). The absence of material in the draft must not be treated as proof that the subject is unimportant or absent from the wider knowledge base.

These points are provisional cross-source analysis. They are not additional statements attributed to any one source.

## 5. P2 work queue

- [x] Establish a reliable selective Git LFS retrieval method and verify it against one actual PDF.
- [x] Establish a safe content-inspection handoff for one selected PDF using encrypted transfer; no plaintext PDF or extracted full text was uploaded as an Actions artifact.
- [x] Read the selected PDF's copyright page: it states © 2015 and all rights reserved; no redistribution permission is established. Keep outputs to derived analysis and source pointers.
- [x] Verify the selected manifest LFS object against the retrieved PDF hash.
- [x] Inspect selected sections of the first source and confirm its narrow offensive-tooling / penetration-testing scope.
- [x] Record initial page-referenced extraction items (EX-001 to EX-008).
- [x] Perform an initial knowledge audit and map source-supported decision points, cues, environment constraints and failure signals.
- [x] Inspect a second justified source from a different knowledge area; confirm its enterprise policy/governance scope from actual contents.
- [x] Add cross-source comparison between the technical/offensive-tooling source and the enterprise policy/governance source, keeping their different levels of analysis distinct.
- [x] Apply what-if probing to the policy/governance source and label probes as analysis, not source statements.
- [x] Inspect a third source from defensive operations/monitoring and add its collection–detection–analysis model and Applied Collection Framework.
- [x] Extend the cross-source comparison to technical/tooling, governance and defensive operations levels.
- [x] Apply what-if probing to the third source and keep probes separate from source statements.
- [x] Inspect a fourth source from the forensics category and add its evidence-preservation, chain-of-custody, acquisition, validation and reporting material.
- [x] Extend the cross-source comparison to distinguish continuous NSM collection from case-based forensic acquisition.
- [x] Apply what-if probing to the fourth source and label probes as analysis.
- [x] Inspect a fifth source from the cryptography category and add its security-goal, adversary-model, proof and composition reasoning.
- [x] Extend the cross-source connection to cryptographic assumptions, integrity and protocol-level security.
- [x] Apply what-if probing to the fifth source and label probes as analysis.
- [ ] Inspect additional sources (e.g. web security, Linux/network security or a formal standard) to test which patterns recur across the wider collection.
- [x] Apply initial what-if probing to test stated conditions and boundaries; label probes as analysis, not source quotations.
- [x] Record observed cross-source tensions, differing scopes and unresolved boundaries without silently resolving them.
- [ ] Continue searching for additional sources that can confirm, qualify or contradict these provisional patterns.
- [ ] Prepare the P2 basis and source pointers for the three independent judges.

## 6. Stop / resume checkpoint

P2 is authorized by the user. Five PDFs have been retrieved, hash-verified and partially inspected. EX-001–EX-008 cover selected pages from the offensive-tooling book; EX-009–EX-017 cover selected pages from the enterprise policy/governance book; EX-018–EX-025 cover selected pages from the defensive NSM book; EX-026–EX-034 cover selected pages from the digital-forensics book; EX-035–EX-040 cover selected pages from the cryptography draft. None has been read cover to cover. Four state all rights reserved; no redistribution permission is established for any source, including the draft with no licence identified. Cross-source tensions and limits are recorded in §4.14. The five-source synthesis remains provisional and does not represent the entire Cybersecurity Kit. On resume, inspect further justified source types, preserve page-level traceability and keep the source catalogue read-only.
