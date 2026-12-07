# Cybersecurity Kit — P2 Extraction Log

- **Subject:** Cybersecurity Kit Knowledge Base
- **Phase:** P2 — Extract
- **Status:** IN PROGRESS — 3 PDFs partially inspected; 26 page-traceable extraction records created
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

- Three PDFs have been retrieved, hash-verified and partially inspected.
- Selected sections from all three books have page-traceable extraction records below; none has been read cover to cover.
- All three books state copyright and all rights reserved; no permission to reproduce or redistribute any of them has been established.
- The retrieval handoff used encrypted transfer; each temporary retrieval workflow was removed after its successful run, and the encrypted artifacts have one-day retention.
- The sample now covers offensive tool-building, enterprise policy/governance, and defensive network security monitoring. It remains a small, non-exhaustive sample of the Cybersecurity Kit.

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

## 4. Extraction records

The following are initial records from the selected pages only. They are not claims about uninspected sections of the book.

### EX-001 — Author's working philosophy and intended reader path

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
- [ ] Inspect additional sources (e.g. forensics, cryptography, web security or a formal standard) to test which patterns recur across the wider collection.
- [x] Apply initial what-if probing to test stated conditions and boundaries; label probes as analysis, not source quotations.
- [ ] Record contradictions, missing information, and cross-source relationships without silently resolving them.
- [ ] Prepare the P2 basis and source pointers for the three independent judges.

## 6. Stop / resume checkpoint

P2 is authorized by the user. Three PDFs have been retrieved, hash-verified and partially inspected. EX-001–EX-008 cover selected pages from the offensive-tooling book; EX-009–EX-017 cover selected pages from the enterprise policy/governance book; EX-018–EX-025 cover selected pages from the defensive NSM book. None has been read cover to cover. All three state all rights reserved. The third source connects organizational threat/risk prioritization to evidence collection, detection and analysis. Initial cross-source comparison is still provisional and does not represent the entire Cybersecurity Kit. On resume, inspect further justified source types, preserve page-level traceability and keep the source catalogue read-only.
