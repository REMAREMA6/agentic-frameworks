# Cybersecurity Kit — P2 Extraction Batch 09

- **Phase:** P2 — Extract
- **Batch:** `kb-inspection-09-readable-retry-02`
- **Status:** ACCEPTED P2 EXTRACTION — 14 page-traceable records; unanimous P2 PASS in run 48000000463
- **Initial run:** [47999000803](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47999000803) failed closed on a Linux cross-platform forensics PDF LFS mismatch; no artifact uploaded.
- **Retry 1:** [47999109052](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47999109052) failed closed on a CompTIA Network+ PDF LFS mismatch; no artifact uploaded.
- **Successful retry:** [47999206082](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47999206082); `validate` and `inspect` jobs passed.
- **Artifact:** `cybersecurity-kb-inspection-batch-05`, ID `16139862805`, 421,341 bytes; one-day retention; created 2026-12-08 06:04:55 UTC; expires 2026-12-09 06:04:54 UTC.
- **Artifact digest:** `sha256:0d685277ec097ef55d799504695e80b1f4eb777b2c606ba25f7867910640c8aa`.
- **Source boundary:** upstream `Mr-Infect/cyber-security-books`, branch `master`; target repository catalogue remains read-only.
- **Selection:** eight PDFs successfully retrieved and verified; two candidates rejected for LFS digest mismatch.
- **Extraction:** page-indexed text only, using selected ranges. The artifact contains no source PDFs.
- **Transfer:** readable one-day artifact; no encryption or private-key dependency. No source PDFs or full extracted text were committed.
- **Reuse boundary:** this file contains derived summaries and page anchors, not source-book reproduction.

## 1. Verified source coverage

| ID | Exact upstream path | PDF pages | Inspected PDF pages | Bytes | SHA-256 |
|---|---|---:|---|---:|---|
| SRC-079 | `darknet/Audit of the Federal Bureau of Investigations Strategy and Efforts to Disrupt Illegal Dark Web Activities.pdf` | 58 | 1–50 | 2,420,691 | `cd98c66fad6eaede377b55a6f43d35bb898bbe0fa98504edef3be7eb3d0db58b` |
| SRC-080 | `darknet/A Qualitative Evaluation of Two Different Law Enforcement Approaches on Dark Net Markets.pdf` | 11 | 1–11 | 214,180 | `3eb42ef884a844993e15b006e812c3c5d6282d3352327aeb0017387ed5281e3c` |
| SRC-081 | `ethical-hacking/Messier R. CEH v11 Certified Ethical Hacker Study Guide 2021.pdf` | 701 | 1–8, 10–36, 38–65, 92–120, 219–231, 402–414 | 29,468,613 | `65ce4735e42f1f270576a4c6785a372bf23e720ed45338ad33369b729ed05f4d` |
| SRC-082 | `linux/DevOps Troubleshooting Linux Server Best Practices.pdf` | 235 | 1–45, 61–90 | 3,916,273 | `7df3f14b3b7b7a0d48d2fc187fdefece508fa63d2fc112067e333ae0d8718d78` |
| SRC-083 | `forensics/Forensic analysis of open‑source XMPP Jabber multi-client instant messaging apps on Android smartphone.pdf` | 14 | 1–14 | 2,525,609 | `ba21e64decd3206cdd4f5879c73c5a5ebd4530c2b57b0186f4fef123b4501232` |
| SRC-084 | `cybersecurity/A Comprehensive Guide to Network Security.pdf` | 374 | 1–50, 100–120, 170–182 | 6,654,862 | `89e1cef054b38b0c8da255fba7700731af86e87c176d735482cc5f67e2049a63` |
| SRC-085 | `web/Mockingbird - Defending Against Deep-Learning-Based Website Fingerprinting Attacks with Adversarial Traces.pdf` | 18 | 1–18 | 2,208,122 | `779251bcb91c39eeeb4337e589007b56f7c6dac3db4a1f4ddd0b5d3dd3cf4209` |
| SRC-086 | `python/Applied Text Analysis with Python Enabling Language-Aware Data Products with Machine Learning.pdf` | 332 | 1–8, 20–50, 58–95, 106–118 | 14,645,572 | `d0ae0e08c6398dcb49a919a1d0f1594a939e42245d8776d7e093fac9ccdeadf2` |

All eight SHA-256 values were verified by the successful Actions inspection run. SRC-079 was inspected only through PDF page 50; the requested later range exceeded the 58-page document and was not extracted. The other source-page boundaries are listed exactly above.

## 2. Source integrity exclusions

| Exact path | Manifest SHA-256 | Retrieved SHA-256 | Disposition |
|---|---|---|---|
| `linux/Digital Forensics With Open Source Tools Using Open Source Platform Tools for Performing Computer Forensics on Target Systems Windows, MAC, Linux, Unix, Etc..pdf` | `7e24d6f71bf93db95a376ac8a6078f2603e72393faf84073740e6ba92210732b` | `784469a1cd50d6d05421e3546d05909924d5efd111aa1c99d5c80aa30e4b6a97` | Reject; upstream Git LFS object mismatch. Expected digest unchanged. |
| `network/CompTIA® Network+ N10-007, 6_e.pdf` | `1b6d332a151f8e369b056590eb77a8fcd2335d31a885af07d0c3f7601c1eabd6` | `b3c7b24e4a7070224ba0f134a3ef7a5b038c298b85a82e06e5996a60962bb2bc` | Reject; upstream Git LFS object mismatch. Expected digest unchanged. |

Both mismatches were fail-closed. Neither expected digest was modified or re-baselined. The successful retry removed both candidates and retrieved the remaining eight sources.

## 3. Extraction records

### EX-116 — A multi-unit security strategy needs explicit ownership and coordination

- **Source:** SRC-079, U.S. Department of Justice Office of the Inspector General, *Audit of the Federal Bureau of Investigation's Strategy and Efforts to Disrupt Illegal Dark Web Activities* (Audit Division 21-014, December 2020).
- **Location:** PDF pp. 2–3, 9–20, 22–28.
- **Knowledge type:** Governance; strategy; responsibility boundary.
- **Source content:** The audit found no formal FBI-wide dark-web strategy. Operational units had strategies of varying completeness, and overlapping investigative responsibilities created ambiguity, duplication and inefficiency. The report recommends a coordinated agency-wide approach that still recognizes the distinct operational requirements of individual units.
- **Context:** A large organization with multiple teams investigating the same cross-cutting threat area.
- **Decision / action:** Define the shared strategic objective, assign responsibilities, make overlaps visible and coordinate specialist teams rather than allowing separate strategies to compete or duplicate effort.
- **Rationale:** Decentralized ownership can leave capability gaps while also creating redundant work and unclear accountability.
- **Boundaries:** This is a public, redacted 2020 audit of one U.S. law-enforcement organization. Its recommendations are not automatically a universal organizational design.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-086–EX-087, EX-109.

### EX-117 — Strategy effectiveness requires measurable objectives, capability visibility and centralized learning

- **Source:** SRC-079.
- **Location:** PDF pp. 3, 22–28, 39–43.
- **Knowledge type:** Evaluation criterion; organizational learning; capability management.
- **Source content:** The audit discusses decentralized and fragmented training resources, uncertainty about available training, inconsistent strategies and the need for a coordinated approach. It identifies the need to assess whether resources, tools, training and responsibilities support the stated mission.
- **Context:** Reviewing whether an organization is implementing a strategy rather than merely publishing one.
- **Decision / action:** Link strategic objectives to measurable implementation indicators; make training and tool resources discoverable; review capability gaps and duplication across teams.
- **Rationale:** Without visible capability, ownership and measurable progress, leadership cannot reliably tell whether a strategy is implemented or effective.
- **Boundaries:** The report's recommendations are specific to the FBI audit and redacted scope. Do not invent a numerical performance target that the inspected pages do not provide.
- **Evidence status:** Directly stated for the audit findings and recommendations; measurable-indicator framing is a bounded synthesis.
- **Cross-references:** EX-086–EX-087, EX-116.

### EX-118 — Evaluate law-enforcement interventions with multiple evidence sources and explicit sampling limits

- **Source:** SRC-080, “A Qualitative Evaluation of Two Different Law Enforcement Approaches on Dark Net Markets”.
- **Location:** PDF pp. 1–5, 8–10.
- **Knowledge type:** Evaluation method; evidence quality; causal limitation.
- **Source content:** The study compares discussions surrounding two law-enforcement interventions using posts and comments from two Reddit forums. It combines time-series activity measurements, keyword retrieval, manual inspection and qualitative coding. The authors note deleted/removed content, incomplete datasets, uncertainty about whether forum contributors were actual market users and inability to verify whether comments were truthful.
- **Context:** Evaluating the perceived effects of an intervention in a partially observable online ecosystem.
- **Decision / action:** Combine quantitative activity indicators with qualitative interpretation, document missing data and avoid treating forum discussion as a direct census of actual user behavior.
- **Rationale:** Activity changes and user comments can reveal reactions, but incomplete or unverified discussion data cannot establish the intervention's full causal effect.
- **Boundaries:** The study's Reddit sample and 2016–2017 events are historical. It cannot prove deterrence or quantify the entire market ecosystem.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-107, EX-117.

### EX-119 — A takedown or disruption event is not by itself proof of durable deterrence

- **Source:** SRC-080.
- **Location:** PDF pp. 1, 8–10.
- **Knowledge type:** Outcome distinction; judgment criterion.
- **Source content:** The paper reports that one intervention generated more discussion and appeared to have a greater immediate impact in the sampled forums, while its discussion also describes user expectations that the ecosystem could recover and move to other markets. The authors explicitly state that their data cannot establish whether the operations deterred users or reduced overall activity.
- **Context:** Assessing whether a disruption changes the wider ecosystem rather than only removing one visible service.
- **Decision / action:** Separate immediate service disruption, observed community reaction, displacement to alternatives and durable reduction in harmful activity. Require evidence for each claim.
- **Rationale:** A service closure can be visible and immediate while underlying behavior adapts or migrates.
- **Boundaries:** The paper's observations are forum-based and historical; displacement is not a proven population-wide outcome in the study.
- **Evidence status:** Directly stated for the study's observations and limitations; the four-part outcome distinction is a bounded synthesis.
- **Cross-references:** EX-107, EX-118.

### EX-120 — Ethical security testing must operate within professional and client-defined boundaries

- **Source:** SRC-081, Ric Messier, *CEH v11 Certified Ethical Hacker Study Guide* (2021).
- **Location:** PDF pp. 13, 21–27, 94–95.
- **Knowledge type:** Ethics; security objective; foundational model.
- **Source content:** The introduction frames security testing as a means of identifying issues so they can be remediated, warns that automated scanners can produce false positives, and explains that foundational security decisions must consider confidentiality, integrity and availability. The book's ethical-hacking chapter and objective map explicitly include ethics, methodology and policy.
- **Context:** A professional conducting an authorized security assessment for an organization.
- **Decision / action:** Treat testing as a remediation-oriented professional activity; maintain the agreed scope and communicate findings in a way that supports corrective action. Validate scanner output rather than treating every alert as a confirmed vulnerability.
- **Rationale:** The goal is to improve security, not merely generate findings; false positives and unbounded testing can undermine that goal.
- **Boundaries:** This is a 2021 certification study guide. Its later chapters contain offensive material that is not reproduced here; this record preserves only ethical and defensive framing.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-104, EX-105–EX-106.

### EX-121 — Security planning must balance confidentiality, integrity and availability

- **Source:** SRC-081.
- **Location:** PDF pp. 94–95.
- **Knowledge type:** Foundational security model; trade-off.
- **Source content:** The book describes the confidentiality, integrity and availability triad as three properties that must be considered when developing security plans. It notes that the relative importance of each property varies by system and that not every defense addresses all three equally.
- **Context:** Choosing safeguards for a system or information asset.
- **Decision / action:** Identify which security property a proposed safeguard protects and assess whether the remaining properties are adequately addressed.
- **Rationale:** A control that improves one property may not address the others; the system's purpose determines the required balance.
- **Boundaries:** The CIA triad is a foundational model, not a complete risk framework or a universal ranking of security properties.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-086–EX-087, EX-124.

### EX-122 — Troubleshooting should reduce uncertainty by isolating the problem and testing hypotheses

- **Source:** SRC-082, *DevOps Troubleshooting: Linux Server Best Practices*.
- **Location:** PDF pp. 20–45, 61–90.
- **Knowledge type:** Diagnostic method; decision procedure; failure-mode control.
- **Source content:** The inspected chapters emphasize defining the problem, gathering evidence, dividing a system into smaller areas, using quick tests to narrow the fault domain, checking recent changes and documenting what is known. They caution against changing multiple variables at once because that makes it difficult to identify which change affected the result.
- **Context:** Diagnosing Linux server or service failures.
- **Decision / action:** Establish the symptom and known baseline, divide the system into testable areas, change one variable at a time, record observations and verify the result after a fix.
- **Rationale:** Controlled tests reduce guesswork and preserve the ability to identify the cause rather than merely suppressing a symptom.
- **Boundaries:** The source is an operations/troubleshooting book, not a cybersecurity incident-response standard. Its examples are environment-specific.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-088–EX-089, EX-096, EX-112.

### EX-123 — Mobile messaging forensics must be app-, version- and device-specific

- **Source:** SRC-083, Akinbi and Ojie, “Forensic analysis of open-source XMPP/Jabber multi-client instant messaging apps on Android smartphones” (published 2021).
- **Location:** PDF pp. 1–4, 10–13.
- **Knowledge type:** Forensic evidence source; technical limitation; reproducibility.
- **Source content:** The study examines two Android XMPP clients, Conversations and Xabber, using controlled account and messaging activity on Android 9 devices. It identifies app-specific databases and directories containing account, contact, message, timestamp and activity artifacts. It also reports that local database records may retain message text even when end-to-end encryption is enabled in the app.
- **Context:** Forensic examination of an Android device where a particular XMPP client may have been used.
- **Decision / action:** Identify the exact application and version, preserve the device state, locate app-specific data stores and correlate records with timestamps and other artifacts. Do not assume that E2EE in transit means the local device database is encrypted at rest.
- **Rationale:** Evidence is produced by application behavior and local storage design; encryption properties differ between network transmission and local persistence.
- **Boundaries:** The research covers only two apps and a specific Android 9 test environment. The authors explicitly warn that the findings cannot be generalized to all XMPP/Jabber clients or all versions.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-088–EX-089, EX-096, EX-111.

### EX-124 — Risk analysis begins with assets, likelihood, impact and recovery cost

- **Source:** SRC-084, Chris Brenton and Cameron Hunt, *Active Defense: A Comprehensive Guide to Network Security* (2001).
- **Location:** PDF pp. 14–16.
- **Knowledge type:** Risk-analysis procedure; decision criterion.
- **Source content:** The book's risk-analysis discussion asks how likely a threat is to affect an asset, the immediate cost of compromise, the cost of recovery and how to protect assets cost-effectively. It groups assets into physical, intellectual, time and perception resources and warns against ignoring time and recovery impacts.
- **Context:** Deciding what an organization should protect and how much security is justified.
- **Decision / action:** Identify the assets and resources first, then evaluate threat likelihood, compromise impact, recovery cost and cost-effective safeguards.
- **Rationale:** Risk decisions are incomplete if they count only replacement hardware or direct financial loss and ignore data, time and organizational trust.
- **Boundaries:** This is a 2001 network-security book. Its scoring examples, products and technical assumptions are historical; use the asset-and-impact reasoning, not its old numerical thresholds as a current standard.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-086–EX-087, EX-121.

### EX-125 — Network intrusion sensors have placement-dependent visibility limits

- **Source:** SRC-084.
- **Location:** PDF pp. 175–178.
- **Knowledge type:** Monitoring architecture; blind-spot cue.
- **Source content:** The book explains that in a fully switched environment, a network-based IDS may not see all unicast traffic between internal systems. It discusses host-based IDS as a complementary view and notes that sensor placement and retained log capacity affect what can be investigated over time.
- **Context:** Designing monitoring coverage across network segments and endpoints.
- **Decision / action:** Map which traffic each sensor can actually observe; use host-based or appropriately placed network sensors to address blind spots; retain enough logs for the investigation window.
- **Rationale:** A sensor cannot detect events outside its observation point, and missing telemetry can create false confidence in coverage.
- **Boundaries:** The book's network and product examples date from 2001. Modern switched, virtual and cloud networks require current architecture-specific validation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-097–EX-098, EX-112.

### EX-126 — Website-fingerprinting defenses must be evaluated against an adaptive observer and their overhead

- **Source:** SRC-085, Rahman et al., “Mockingbird: Defending Against Deep-Learning-Based Website Fingerprinting Attacks with Adversarial Traces” (arXiv:1902.06626v5, 2020).
- **Location:** PDF pp. 1–5, 17–18.
- **Knowledge type:** Adversarial model; defense trade-off; evaluation criterion.
- **Source content:** The paper describes website fingerprinting as inference about visited sites from traffic traces, even when traffic uses VPN or Tor protections. It reports that its Mockingbird approach reduced the tested attack classifier's accuracy under adversarial training, while incurring bandwidth overhead. It emphasizes that the attacker may know about the defense and train on representative defended traces.
- **Context:** Evaluating privacy defenses against traffic-analysis classifiers.
- **Decision / action:** Evaluate a defense against an attacker who knows the defense and trains on defended traffic; report both attack accuracy and bandwidth/latency overhead.
- **Rationale:** A defense that works only against an unaware classifier can overstate its protection, and a privacy improvement may impose user-visible performance costs.
- **Boundaries:** The reported values are experimental results for the paper's models and datasets, not guarantees for current Tor/VPN traffic or every attacker.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-108, EX-114.

### EX-127 — A research defense may have deployment blockers even when offline evaluation is promising

- **Source:** SRC-085.
- **Location:** PDF pp. 13–14.
- **Knowledge type:** Deployment limitation; readiness criterion.
- **Source content:** The authors state that they had not found a solution for live packet-by-packet generation of adversarial traces; their method requires the full traffic burst sequence to be known before generating the corresponding trace. They discuss this as an outstanding engineering issue.
- **Context:** Deciding whether a research prototype can be deployed as a live privacy defense.
- **Decision / action:** Separate offline evaluation success from live operational readiness. Identify required data visibility, buffering, latency and deployment dependencies before treating the method as production-ready.
- **Rationale:** A strong offline result does not establish that a system can operate within real-time constraints.
- **Boundaries:** This is a 2020 research prototype; its stated limitation is specific to the paper's design.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-108, EX-112.

### EX-128 — Text analytics is a staged data product pipeline, not just a model choice

- **Source:** SRC-086, Bengfort, Bilbro and Ojeda, *Applied Text Analysis with Python* (2018).
- **Location:** PDF pp. 5–8, 20–50, 58–95.
- **Knowledge type:** Data pipeline; analytical method; provenance.
- **Source content:** The book organizes text analysis into corpus creation and management, document preprocessing, vectorization/feature transformation, model construction, evaluation and operationalization. It treats the corpus and preprocessing stages as explicit components of the data product.
- **Context:** Applying language-aware data analysis to large bodies of text, including security reports, incident notes or threat-intelligence documents.
- **Decision / action:** Define the corpus and its provenance, preprocess documents consistently, make feature transformations explicit, then train and evaluate a model before operational use.
- **Rationale:** Model results depend on the quality and transformation of the input corpus; pipeline stages need to be visible and reproducible.
- **Boundaries:** This is a general text-analytics book, not a cybersecurity-specific manual. Its techniques are transferable to security text only when the corpus, labels and evaluation objective are appropriate.
- **Evidence status:** Directly stated for the general pipeline; cybersecurity application is a transfer, not a claim made by the book.
- **Cross-references:** EX-090–EX-091, EX-110.

### EX-129 — Evaluate text classifiers with cross-validation and class-level metrics, not accuracy alone

- **Source:** SRC-086.
- **Location:** PDF pp. 86–95, 106–115.
- **Knowledge type:** Evaluation criterion; statistical limitation; model-selection trade-off.
- **Source content:** The book explains k-fold cross-validation, reserving held-out folds for evaluation to estimate generalization and reduce overfitting. It notes that overall accuracy can hide class-level performance and describes precision, recall, support and F1 as complementary measures. It also warns that under-represented classes may not have enough examples for reliable scores.
- **Context:** Evaluating classifiers over text corpora, such as categorizing incident reports or security documents.
- **Decision / action:** Use held-out or cross-validation evaluation, inspect class-level precision/recall/F1 and support, and investigate classes with small sample counts. Do not select a model from aggregate accuracy alone.
- **Rationale:** A model can perform well overall while missing a minority class or producing too many false positives for a security use case.
- **Boundaries:** This is a general machine-learning method. It does not provide a validated cybersecurity classifier or universal class thresholds.
- **Evidence status:** Directly stated for text classification; security use is a transfer.
- **Cross-references:** EX-108, EX-110.

## 4. Knowledge audit

| Knowledge area | Directly supported in this batch | Not established by this batch |
|---|---|---|
| Organizational strategy | Clear ownership, coordination, training visibility and evaluation of implementation | A universal law-enforcement strategy template |
| Intervention evaluation | Mixed methods and explicit dataset limitations | Causal proof of durable deterrence |
| Ethical testing | Remediation-oriented purpose, ethics and security foundations | Current legal authorization requirements in every jurisdiction |
| Troubleshooting | Problem decomposition, evidence gathering and controlled tests | A cybersecurity incident-response standard |
| Mobile forensics | App-specific artifacts and local storage behavior | Generalization to all messaging apps or Android versions |
| Risk analysis | Asset, likelihood, impact, recovery and cost reasoning | Current risk-scoring thresholds |
| Network monitoring | Sensor placement affects visibility | Current product configuration guidance |
| Website fingerprinting | Adversarial defense trade-offs and live-deployment limitation | Current real-world Tor/VPN protection guarantees |
| Text analytics | Corpus-to-model pipeline and cross-validation/class metrics | A cybersecurity-specific model or validated threshold |

## 5. Decision-point map

1. **Strategy governance:** Are responsibilities, resources and outcomes coordinated across teams? (EX-116–EX-117)
2. **Intervention evaluation:** Do observed forum reactions support the claimed ecosystem outcome, and what data is missing? (EX-118–EX-119)
3. **Ethical testing:** Is the activity authorized, remediation-oriented and within client-defined boundaries? (EX-120)
4. **Security planning:** Which of confidentiality, integrity and availability is at risk? (EX-121)
5. **Troubleshooting:** What is the smallest testable fault domain, and what changed? (EX-122)
6. **Mobile forensics:** Which app/version/device generated the artifact, and can the finding be reproduced? (EX-123)
7. **Risk assessment:** Which assets, impacts and recovery costs matter? (EX-124)
8. **Monitoring coverage:** What can each sensor actually observe? (EX-125)
9. **Privacy defense:** Does the defense remain effective against an informed attacker, and at what overhead? (EX-126–EX-127)
10. **Text analytics:** Is the corpus representative and is the model evaluated across classes? (EX-128–EX-129)

## 6. What-if probes

- If several teams pursue the same threat objective with overlapping responsibilities, what governance failure can result? (EX-116)
- If an operation closes one service but the evaluation observes only online discussion, what outcome claims remain unsupported? (EX-118–EX-119)
- If a scanner reports a vulnerability, what evidence is needed before treating it as a confirmed finding? (EX-120)
- If a safeguard improves confidentiality but makes a critical service unavailable, which security property has been traded away? (EX-121)
- If multiple system settings are changed during troubleshooting, how will the operator know which change caused the result? (EX-122)
- If an app uses end-to-end encryption, what local artifacts might still remain on the device? (EX-123)
- If a network IDS is outside the path of internal unicast traffic, what evidence will it fail to observe? (EX-125)
- If a website-fingerprinting defense is evaluated only against an attacker unaware of the defense, how could its effectiveness be overstated? (EX-126)
- If a text classifier has high overall accuracy but low recall for a rare incident class, is it fit for triage? (EX-129)

## 7. Cross-source relationships and tensions

1. **Strategy and measurement:** EX-116–EX-117 connect responsibility and capability coordination to measurable implementation; EX-086–EX-087 connect risk analysis to owned controls.
2. **Disruption and resilience:** EX-118–EX-119 show that a visible intervention does not prove durable deterrence; EX-107 shows why process models should identify intervention points and limits.
3. **Testing and remediation:** EX-104 and EX-120 both frame authorized testing as a means to improve security, not as permissionless technical exploration.
4. **Risk and security properties:** EX-124 identifies assets and consequences; EX-121 clarifies the security properties that safeguards are intended to preserve.
5. **Troubleshooting and forensic evidence:** EX-122 emphasizes controlled tests and known changes; EX-123 and EX-088–EX-089 show why evidence provenance and system context matter.
6. **Monitoring and traffic analysis:** EX-125 describes sensor visibility limits; EX-108 and EX-126 describe inference from traffic traces, with distinct goals and limitations.
7. **Automation and analytical pipelines:** EX-112–EX-113 and EX-128–EX-129 show that structured pipelines and repeatable transformations still require validation and evaluation.
8. **Privacy and local evidence:** EX-123 shows local artifacts can persist despite E2EE in transit; EX-114 and EX-126 show network observers may infer behavior without reading message content. These are distinct observation surfaces.
9. **Research performance and deployment:** EX-126 reports offline defensive results; EX-127 shows that live operation can remain blocked by full-trace requirements.

## 8. Evidence gaps and limitations

- Eight PDFs were retrieved and SHA-256-verified; each was partially inspected, with the short research papers inspected across all PDF pages.
- SRC-079 is a redacted December 2020 U.S. DOJ OIG audit. Its findings apply to the FBI units and audit period described.
- SRC-080 uses Reddit discussion as a proxy for community reaction; deleted posts, unknown contributor identities and unverified statements limit causal conclusions.
- SRC-081 is a 2021 certification guide. Offensive technical chapters were not reproduced; only ethical and defensive framing was extracted.
- SRC-082 is an operations troubleshooting book; its examples do not establish a security incident-response standard.
- SRC-083 studies two Android messaging apps on a specific Android 9 test environment; the authors explicitly limit generalization.
- SRC-084 is a 2001 network-security book. Its product, platform and numeric examples are historical and not current implementation guidance.
- SRC-085 is a 2020 research paper; reported performance is experimental, and live packet-by-packet deployment is an acknowledged limitation.
- SRC-086 is a 2018 general text-analytics book. Cybersecurity application is a transfer of method, not a source claim.
- Two additional candidate LFS objects failed integrity checks and remain excluded; their expected digests were not changed.
- The upstream catalogue remains read-only. Licensing remains unresolved; only short derived summaries and page references are committed.

## 9. Batch conclusion

Batch 09 adds fourteen derived records (EX-116–EX-129) from eight hash-verified partial inspections. It broadens coverage into organizational strategy and oversight, intervention evaluation, ethical testing, troubleshooting, mobile forensics, risk analysis, network monitoring, website-fingerprinting privacy defense and text-analytics evaluation.

These are working P2 extractions only until the independent three-judge P2 gate passes. The accepted P2/P3/P4 basis remains 43 PDFs / EX-001–EX-115 until a fresh P2 gate and subsequent P3/P4 extensions pass. The comprehensive 651-entry Cybersecurity Kit reconstruction remains IN PROGRESS.


## 10. Independent P2 gate — PASS

- Run: [48000000463](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48000000463)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated result: **PASS**

EX-116–EX-129 are accepted into the P2 basis for fifty-one partially inspected PDFs. The previous P2/P3/P4 acceptance for 43 PDFs / 115 records remains historical for that smaller basis. This does not imply full-book inspection or full catalogue coverage.
