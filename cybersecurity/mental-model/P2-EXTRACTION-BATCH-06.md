# Cybersecurity Kit — P2 Extraction Batch 06

- **Phase:** P2 — Extract
- **Batch:** `kb-inspection-06-session-encrypted`
- **Status:** CONTENT RETRIEVED AND HASH-VERIFIED; 22 new page-traceable records drafted; independent P2 gate PASS (run 47990159815)
- **Actions run:** [47989177761](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47989177761)
- **Encrypted artifact:** `cybersecurity-kb-inspection-batch-02-encrypted`, artifact ID `16136560525`, 280,927 bytes
- **Source boundary:** upstream `Mr-Infect/cyber-security-books`, branch `master`; target repository catalogue remains read-only
- **Selection:** ten catalogue entries from the 651-entry manifest; selected pages only
- **Extraction method:** page-indexed `pdftotext -layout`; initial pages, explicit ranges and search-hit context
- **Integrity:** all ten retrieved PDFs matched the SHA-256 values in the request manifest. The encrypted artifact was decrypted with the matching session-held key. No plaintext PDFs or private key were committed.
- **Confidentiality:** only the encrypted extraction archive was uploaded to Actions artifacts.
- **Reuse boundary:** this file contains derived notes and page pointers, not source-book reproduction.

## 1. Retrieval and inspection coverage

| ID | Exact upstream path | PDF pages | Inspected pages | Bytes | SHA-256 |
|---|---|---:|---|---:|---|
| SRC-051 | `darknet/A Framework for More Effective Dark Web Marketplace Investigations.pdf` | 17 | 1–8, 10–17 | 4,871,580 | `a41f650c95c9e0afeb49044701337163f2bac1e6990a6f47e3b51c0f7cc6a059` |
| SRC-052 | `cybersecurity/Darknet as a Source of Cyber Threat Intelligence.pdf` | 222 | 1–30, 75–87, 93–105 | 2,263,163 | `08a7773b1b437c511f52fdeb7a29f8eef541dbe5584441d433b72762d64e8af5` |
| SRC-053 | `network/Zero trust networks building secure systems in untrusted networks.pdf` | 295 | 1–25, 30–42, 45–57, 85–97 | 6,450,284 | `e3cd9a209a2b044d66fb6ab1bbb0ff58098e5f52143b27ddbcdeb33c53e5d19f` |
| SRC-054 | `cybersecurity/Practical Cloud Security A Guide for Secure Design and Deployment.pdf` | 195 | 1–32, 46–58, 151–163 | 6,920,670 | `c97673eb11c284b27a6d3164e338bdb9d25dab25f039e1fcc2bb1a25985c42cb` |
| SRC-055 | `cybersecurity/OWASP_Code_Review_Guide_v2.pdf` | 220 | 1–40 | 2,425,255 | `fae4b215c116fb9745cde72a725921bb8c8d6fb19c4ca20981f5b10e151ca190` |
| SRC-056 | `cybersecurity/Collaborative cyber threat intelligence detecting and responding to advanced cyber attacks on national level.pdf` | 447 | 1–30 | 8,803,146 | `35ff4981337b91a64459d3e34ff2e8f8aa2fe2acad52e3f0df2193ad61d4d62d` |
| SRC-057 | `cybersecurity/Practical Linux Security Cookbook.pdf` | 512 | 1–8, 14–32 | 13,552,836 | `307d6c726a4058d3213b511aaf21197f90bcfd4938f632f79dd557784f00c87a` |
| SRC-058 | `network/Virtual WiFi - Bring Virtualization from Wired to Wireless.pdf` | 41 | 1–34 | 576,286 | `756a698fc065a1f4428def2f20e64f2f0aa5870bbbc866fe2c8445b49e57b946` |
| SRC-059 | `cybersecurity/OWASP Cheat Sheets.pdf` | 315 | 1–28, 34–46, 154–166 | 1,163,172 | `7d805a1fa614678ddfeb9c38ec5fbeaddf491c433799fc1007ef77c86c05bfe6` |
| SRC-060 | `forensics/2021-data-breach-investigations-report.pdf` | 119 | 1–30 | 8,672,498 | `77dcc766de6a3c25ff06b88199ae174fb6d447ed5925ffe944ec000d679c8a35` |

All ten SHA-256 values are copied from the Actions-generated `inspection-metadata.json` after successful retrieval and verification.

## 2. Source integrity exclusions

Three other candidate PDFs were rejected because the bytes retrieved from upstream did not match their manifest Git LFS object IDs. They were not used to create extraction records and their hashes were not silently re-baselined.

| Candidate path | Manifest LFS OID | Retrieved-byte SHA-256 | Decision |
|---|---|---|---|
| `cybersecurity/Hacking Exposed Linux Security Secrets And Solutions, 3rd Edition.pdf` | `11b9cea078fb5842450776be17887d9efc60284f3943b716977383a3543a2a3a` | `639783f1e879e3707c05e4164a49c0f8c2c2dfe2bc9b9463d1d803facea214c4` | Reject; upstream object mismatch |
| `cybersecurity/Bulletproof Wireless Security - GSM, UMTS, 802.11, and Ad Hoc Security (Communications Engineering).pdf` | `b7a60f78d3f33b6671527655b4db4fd44ea21edb691a0aa569e17830cdd56c08` | `00eb0d74b309f0aee530d210618b2e9626d3457c582d6fe48d6e4b17ba596936` | Reject; upstream object mismatch |
| `linux/The Art of Memory Forensics - Detecting Malware and Threats in Windows, Linux, and Mac Memory.pdf` | `3cabd2914a61ee8fc7aa1f1b1816c72f20b39a86aabdaf31138f4508a766f099` | `a7c5e4034c689ee7dcc171dca363c9f6d82922606154432c269de6c44ba77690` | Reject; upstream object mismatch |

These are upstream data-integrity failures, not reasons to change the expected digest. Revisit only after the upstream LFS objects are repaired and independently verified.

## 3. Extraction records

### EX-064 — Dark-web investigations require a defined legal and evidentiary boundary

- **Source:** SRC-051, *A Framework for More Effective Dark Web Marketplace Investigations*.
- **Location:** PDF pp. 1–8.
- **Knowledge type:** Boundary; procedure; evidence handling.
- **Source content:** The paper frames marketplace analysis as an investigative activity for public/private investigators and researchers. It identifies restricted access to tools and investigative data as a problem, and notes that existing tools may have limited authorization or maintenance. It emphasizes that the research method and collected data need to be understandable to investigators.
- **Context:** Defensive or authorized research into illicit online marketplaces.
- **Decision / action:** Establish legal authority, purpose, target scope and handling rules before collecting data. Preserve the origin, timestamp, collection context and transformations applied to evidence. Keep investigative collection separate from conclusions about a person's identity or culpability.
- **Rationale:** Investigative data is only useful when its origin and meaning can be evaluated. A tool being publicly available does not grant authority to use it against a target or prove the truth of the data it returns.
- **Boundaries:** The paper is a 2018 case study. The operational collection mechanics are intentionally not reproduced here. The page range does not establish a general legal procedure or a universal chain-of-custody standard.
- **Evidence status:** Directly stated for investigation context and tool/access limitations; evidence-handling safeguards are analyst-derived controls.
- **Cross-references:** EX-065, EX-066, EX-069, EX-083.

### EX-065 — Automated investigative data needs validation, provenance and human interpretation

- **Source:** SRC-051.
- **Location:** PDF pp. 4–8, 10–17.
- **Knowledge type:** Failure mode; criterion; reasoning pattern.
- **Source content:** The paper describes tool-maintenance and availability limitations, and distinguishes automated collection from the subsequent analysis of collected information. It presents the collected data as input to further investigation, not as a self-proving conclusion.
- **Context:** Investigative use of data collected from rapidly changing online sources.
- **Decision / action:** Record the collection tool/version and time; preserve raw evidence separately from normalized or correlated data; validate important claims through independent sources; have a human reviewer assess identity and attribution claims.
- **Rationale:** Tool changes, source changes, incomplete collection and data transformation can affect the result. Automated association is not the same as verified identity or culpability.
- **Boundaries:** The validation safeguards above are analyst-derived from the paper's stated collection and tool limitations. The paper's specific marketplace case is not representative of every darknet source.
- **Evidence status:** Directly stated for tool and collection limitations; derived for the validation controls.
- **Cross-references:** EX-064, EX-066–EX-068, EX-083.

### EX-066 — Passive darknet sensors provide a view of unsolicited traffic, not a complete view of attacker intent

- **Source:** SRC-052, *Darknet as a Source of Cyber Threat Intelligence*.
- **Location:** PDF pp. 75–78, 101.
- **Knowledge type:** Concept; cue; limitation.
- **Source content:** The thesis describes passive observation of traffic sent to monitored unused address space and surveys use of such observations for worm and botnet research. It classifies observed packets into scanning traffic, backscatter and misconfiguration.
- **Context:** Network threat intelligence and passive monitoring.
- **Decision / action:** Treat a darknet observation as a signal requiring classification and context. Separate likely probing from backscatter and misconfiguration before assigning meaning.
- **Rationale:** Unsolicited packets can arise from several causes; the packet itself does not prove a successful compromise, a specific actor or a target's exposure.
- **Boundaries:** The thesis relies on 2011–2014 datasets and historical protocols/attacks. Its traffic proportions and port rankings must not be reused as current baselines.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-067, EX-068, EX-083.

### EX-067 — Darknet intelligence depends on temporal, protocol and sensor-viewpoint context

- **Source:** SRC-052.
- **Location:** PDF pp. 75–78, 101–105.
- **Knowledge type:** Procedure; cue; limitation.
- **Source content:** The thesis describes profiling observed traffic by time, protocol, source/destination distribution and targeted service. It also reviews time-series and clustering work for understanding worm and botnet behavior, and notes that the observation viewpoint affects how traces should be grouped.
- **Context:** Turning passive traffic into a useful intelligence signal.
- **Decision / action:** Compare observations across time windows and relevant dimensions; document sensor coverage and vantage point; do not generalize one sensor's traffic distribution to the whole internet.
- **Rationale:** Temporal patterns and observation placement change what is visible. A single snapshot or sensor can overstate or miss a campaign.
- **Boundaries:** The specific protocol and port frequencies in the thesis are historical. No current prevalence or attack attribution is established.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-066, EX-068, EX-083.

### EX-068 — Botnet and campaign detection benefits from correlation, but correlation needs validation

- **Source:** SRC-052.
- **Location:** PDF pp. 76–78.
- **Knowledge type:** Reasoning pattern; technique family; criterion.
- **Source content:** The thesis surveys research using time series, clustering and cross-source correlation to identify related botnet activity. It discusses the value of grouping traffic with shared patterns and the importance of the observation viewpoint.
- **Context:** Distinguishing coordinated activity from unrelated background traffic.
- **Decision / action:** Correlate multiple indicators and time windows; validate a cluster against independent evidence; account for sensor placement and false-positive risk before treating a group as one campaign.
- **Rationale:** A single indicator is often ambiguous. Correlation can increase confidence, but it can also merge unrelated events if the features or observation context are weak.
- **Boundaries:** This is a survey of historical research approaches, not a validated current detector or a production threshold specification.
- **Evidence status:** Directly stated for the surveyed methods; validation rule is a derived criterion.
- **Cross-references:** EX-065–EX-067, EX-069.

### EX-069 — Cyber threat intelligence sharing is a multi-stakeholder coordination problem

- **Source:** SRC-056, *Collaborative Cyber Threat Intelligence: Detecting and Responding to Advanced Cyber Attacks on National Level*.
- **Location:** PDF pp. 1–30.
- **Knowledge type:** Concept; organizational boundary; evidence gap.
- **Source content:** The title, abstract and introductory pages frame threat intelligence as a collaborative problem involving national-level actors and the exchange of relevant information between government, private industry, international partners and the public.
- **Context:** National and cross-sector threat intelligence coordination.
- **Decision / action:** Treat intelligence sharing as a governance and coordination problem, not just a technical feed integration problem. Define who may contribute, consume and act on shared information.
- **Rationale:** The introduction identifies the need for cooperation across organizations and sectors.
- **Boundaries:** Only front matter and introductory pages were inspected. The detailed sharing architecture, trust model, data schema, classification rules and response workflow are not established by this batch.
- **Evidence status:** Directly stated at a high level; detailed operational model unavailable in inspected pages.
- **Cross-references:** EX-066–EX-068, EX-083.

### EX-070 — Network location alone is not a sufficient basis for trust

- **Source:** SRC-053, *Zero Trust Networks: Building Secure Systems in Untrusted Networks*.
- **Location:** PDF pp. 13–17.
- **Knowledge type:** Principle; failure mode.
- **Source content:** The book states that network locality is insufficient to determine trust and that devices, users and network flows should be authenticated and authorized. It criticizes implicit trust inside traditional network zones and describes distributed enforcement as a way to move policy toward the resource.
- **Context:** Enterprise network architecture with users, devices and resources distributed across locations.
- **Decision / action:** Do not grant access solely because a request originates from an internal network or VPN. Authenticate and authorize the subject and device for the resource being requested.
- **Rationale:** Network location does not reliably identify the user, device or security state, and internal zones may contain compromised systems.
- **Boundaries:** The book is an architectural argument, not a universal standard or a complete deployment guide. Its criticism of VPNs is an author position and should not be generalized to all VPN use.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-071–EX-073, EX-074–EX-076.

### EX-071 — Zero-trust access separates policy decision from data-plane enforcement

- **Source:** SRC-053.
- **Location:** PDF pp. 15–16, 30–42.
- **Knowledge type:** Architecture; process model; control loop.
- **Source content:** The book describes a control plane that authenticates and authorizes a user and device, applies fine-grained policy using contextual inputs, and dynamically configures the data plane to accept traffic for the approved client/resource relationship.
- **Context:** Access to protected enterprise resources.
- **Decision / action:** Separate the policy authority from the enforcement point; define the attributes that affect authorization; limit an approved connection to the specific client and resource; protect the control plane as a privileged system.
- **Rationale:** A centralized or coordinated policy decision can be enforced close to the resource without granting broad network trust.
- **Boundaries:** The source presents a design pattern, not evidence of a specific vendor implementation or a formal safety guarantee.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-070, EX-072–EX-073, EX-076.

### EX-072 — PKI trust anchors and private-key custody are foundational to device identity

- **Source:** SRC-053.
- **Location:** PDF pp. 45–57.
- **Knowledge type:** Principle; trust boundary; failure mode.
- **Source content:** The book describes certificates as identity bindings for users, devices and applications, emphasizes the privileged role of certificate authorities, and discusses keeping private keys close to the entity they identify. It compares public and private PKI in the context of an organization-controlled zero-trust network.
- **Context:** Certificate-based identity and authentication across many devices and services.
- **Decision / action:** Protect CA signing authority; define certificate issuance and rotation; keep private keys protected and close to the device or user identity they represent; consider the trust and governance implications of external CAs.
- **Rationale:** Compromise of a trusted CA or an entity's private key undermines the identity binding on which authorization depends.
- **Boundaries:** The book's recommendations are an architectural position from its publication period. PKI choices depend on current ecosystem, scale, interoperability and operational requirements.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-070–EX-071, EX-073, EX-080–EX-082.

### EX-073 — Hardware-backed keys and measured boot improve device assurance but do not eliminate all key-theft paths

- **Source:** SRC-053.
- **Location:** PDF pp. 93–97.
- **Knowledge type:** Control; mechanism; limitation.
- **Source content:** The book describes TPM-backed key storage, platform configuration registers and remote attestation. It explains how a TPM quote can bind a device identity to measured software state, and explicitly notes that a key protected on disk may still be exposed from memory or misused by a privileged attacker who can ask the TPM to perform operations.
- **Context:** Device identity and assurance of endpoint configuration.
- **Decision / action:** Distinguish certificate identity from hardware-backed key protection and measured-state attestation. Evaluate where keys exist during use, what software state is measured, and what the verifier trusts.
- **Rationale:** A certificate can identify a key without proving that the key is securely bound to a physical device or that the device is in an approved state.
- **Boundaries:** The book's TPM and attestation examples reflect the technology and standards of its publication period. They are not a current device-attestation implementation guide.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-070–EX-072, EX-079–EX-082.

### EX-074 — Cloud responsibility follows the service boundary, but customer data access remains a customer control

- **Source:** SRC-054, *Practical Cloud Security: A Guide for Secure Design and Deployment*.
- **Location:** PDF pp. 14–24.
- **Knowledge type:** Principle; decision; boundary.
- **Source content:** The book explains the shared responsibility model across IaaS, PaaS and SaaS, emphasizing that the exact boundary depends on what the provider supplies. Physical infrastructure and virtualization are provider responsibilities; customer network configuration, operating systems in IaaS, applications and data access permissions remain customer responsibilities in relevant service models.
- **Context:** Designing and operating systems on cloud platforms.
- **Decision / action:** Map each control to the provider or customer responsibility for the specific service. Verify what the provider actually operates. Retain customer ownership of data classification and access policy.
- **Rationale:** Assuming that a provider secures customer data or customer-configured access can leave a control unowned.
- **Boundaries:** The book is from 2019 and its examples are provider-specific and time-bound. Current service responsibility matrices must be checked for each provider and service.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-075–EX-077, EX-086.

### EX-075 — Cloud risk treatment should be explicit, documented and approved

- **Source:** SRC-054.
- **Location:** PDF pp. 23–24.
- **Knowledge type:** Decision; criterion; process.
- **Source content:** The book frames risk using likelihood and impact and identifies four treatment choices: avoid, mitigate, transfer or accept. It states that known risks and chosen actions should be documented, and that acceptance should have stakeholder agreement.
- **Context:** Cloud security risk management and control planning.
- **Decision / action:** Record the risk, its known likelihood/impact assumptions, treatment choice, residual exposure and required stakeholder approval.
- **Rationale:** A risk that is not known or is accepted without weighing consequences and stakeholder agreement is not being managed deliberately.
- **Boundaries:** The book presents a high-level conceptual model, not a calibrated quantitative risk engine or a universal scoring scale.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-074, EX-076, EX-084–EX-085.

### EX-076 — Cloud asset and data inventory is a pipeline with multiple failure points

- **Source:** SRC-054.
- **Location:** PDF pp. 26–32, 46–58.
- **Knowledge type:** Process; architecture; failure mode.
- **Source content:** The book recommends identifying and classifying data, including credentials and API keys, then tracking cloud assets and applying consistent tags. It describes an asset-management pipeline with procurement, processing, tooling and findings stages; a leak at any stage can leave resources untracked, unchecked or unresolved.
- **Context:** Cloud asset inventory and security control coverage.
- **Decision / action:** Identify data and cloud assets; standardize and automate tags; inventory nested resources and templates/images; connect asset inventory to scanners and monitoring; ensure findings are reviewed and dispositioned.
- **Rationale:** Security tools cannot assess assets they do not know about, and discovered findings provide no protection if nobody reviews them.
- **Boundaries:** Cloud provider APIs, tag coverage and product examples are from 2019 and may have changed. The pipeline is a conceptual model, not a complete current cloud asset-management implementation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-074–EX-075, EX-077, EX-086.

### EX-077 — Cloud incident detection needs environment-specific telemetry and disciplined log handling

- **Source:** SRC-054.
- **Location:** PDF pp. 151–163.
- **Knowledge type:** Procedure; cue; trade-off; control.
- **Source content:** The book recommends choosing logs and metrics based on the threat model and assets. It distinguishes detailed logs from lower-cost metrics, calls out privileged-user activity, cloud service logs, operating-system logs, secrets-server activity and application events, and emphasizes time synchronization, aggregation and retention.
- **Context:** Detecting, responding to and recovering from cloud security incidents.
- **Decision / action:** Decide which events matter for the environment; verify each source actually emits and forwards them; monitor privileged access and sensitive operations; synchronize timestamps; centralize and retain logs; ensure alerts lead to an investigation or response.
- **Rationale:** Unfocused telemetry can create noise and cost, while missing or unsynchronized logs undermine correlation and incident reconstruction.
- **Boundaries:** The book's cloud-service and product examples date from 2019. The source does not prescribe one universal log set or retention duration.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-066–EX-068, EX-074–EX-076, EX-083–EX-085.

### EX-078 — Secure code review adds context and risk judgment to code inspection

- **Source:** SRC-055, *OWASP Code Review Guide v2*.
- **Location:** PDF pp. 10–14.
- **Knowledge type:** Principle; procedure; criterion.
- **Source content:** The guide says secure code review evaluates whether security and logical controls are present, work as intended and are invoked in the right places. It distinguishes secure code review from ordinary code review and emphasizes human understanding of application context, business impact and likely attack paths. It describes review as complementary to automated testing and penetration testing.
- **Context:** Secure software development and application assurance.
- **Decision / action:** Understand the application, its components and configuration before interpreting a code finding. Prioritize high-risk areas and use reviewers with suitable security knowledge. Combine manual contextual review with automated testing and penetration testing.
- **Rationale:** Automated tools can identify patterns, but a reviewer must understand the relevance and business impact of the code path to prioritize remediation.
- **Boundaries:** The guide is a historical OWASP reference and does not define a complete modern SDLC process or current toolchain.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-079–EX-082, EX-084–EX-085.

### EX-079 — Threat modeling makes code review more systematic and ties threats to countermeasures

- **Source:** SRC-055.
- **Location:** PDF pp. 35–40.
- **Knowledge type:** Process; reasoning pattern; decision.
- **Source content:** The guide describes decomposing an application into components, applying threat categories such as STRIDE or an application-security framework, exploring attack paths and root causes, considering use and abuse cases, and mapping threats to countermeasures. It describes likelihood and impact as a conceptual risk model and warns that review scale and metrics require judgment.
- **Context:** Planning and prioritizing a secure code review.
- **Decision / action:** Identify components and trust boundaries; enumerate relevant threat categories; trace plausible paths and root causes; determine which countermeasures exist; prioritize review effort by likelihood and impact.
- **Rationale:** A structured threat model makes it easier to find gaps in security controls and to connect a vulnerability to its business consequence.
- **Boundaries:** The guide includes older risk-ranking models and terminology. Its conceptual process is source-supported; its specific scoring and framework choices should not be treated as universal or current defaults.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-074–EX-078, EX-084–EX-085.

### EX-080 — Authentication failures should not reveal whether an account exists

- **Source:** SRC-059, *OWASP Cheat Sheets* (static 2015-era collection).
- **Location:** PDF pp. 12–19.
- **Knowledge type:** Failure mode; criterion; control.
- **Source content:** The Authentication Cheat Sheet discusses account authentication, session management and generic failure responses. It notes that differing messages, HTTP status codes or URLs can reveal whether a username is valid even when the visible error page is generic.
- **Context:** Login and account recovery interfaces.
- **Decision / action:** Use consistent failure messages and response behavior that do not distinguish unknown accounts from incorrect credentials. Review session management and recovery paths as part of the authentication boundary.
- **Rationale:** Observable differences can enable account enumeration and make later attacks more targeted.
- **Boundaries:** The sheet is dated 2015. Password policy, authentication protocol and session guidance must be checked against current OWASP guidance and current platform recommendations.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-070–EX-073, EX-081–EX-082.

### EX-081 — CSRF defenses rely on request intent signals, and XSS can undermine them

- **Source:** SRC-059.
- **Location:** PDF pp. 40–46.
- **Knowledge type:** Control; failure mode; trade-off.
- **Source content:** The CSRF Prevention Cheat Sheet describes synchronizer tokens and double-submit patterns, warns against exposing tokens in URLs, and discusses Origin/Referer checks and challenge-response. It notes that XSS can defeat several CSRF defenses because injected script may access page state and tokens.
- **Context:** Protecting state-changing web application requests.
- **Decision / action:** Use a server-validated anti-CSRF mechanism appropriate to the framework; keep tokens out of URLs; treat Origin/Referer checks as contextual defenses; address XSS because it can bypass token-based protections.
- **Rationale:** A valid authenticated session alone does not prove the user intended a state-changing request; a cross-site request may ride on the browser's ambient credentials.
- **Boundaries:** The document is a static 2015-era sheet. Framework defaults and browser behavior have changed; use current framework and OWASP guidance for implementation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-078–EX-080, EX-082.

### EX-082 — Transport security depends on certificate validation and private-key protection, not just enabling TLS

- **Source:** SRC-059.
- **Location:** PDF pp. 154–166.
- **Knowledge type:** Control; failure mode; temporal caveat.
- **Source content:** The Transport Layer Protection Cheat Sheet emphasizes protecting private keys and terminating connections when certificate validation fails. It discusses protocol and cipher configuration, but its 2015 recommendations include protocol versions that are now obsolete.
- **Context:** Web and service-to-service transport security.
- **Decision / action:** Preserve the principles of certificate validation, private-key protection and refusing invalid peer identities. Do not reuse the sheet's historical protocol-version or cipher recommendations; verify current protocol guidance.
- **Rationale:** An encrypted channel to an unauthenticated or incorrectly authenticated peer does not provide the intended identity assurance.
- **Boundaries:** Static copy last revised in 2015. Its protocol/cipher configuration is not a current baseline.
- **Evidence status:** Directly stated for certificate validation and key protection; current implementation guidance deliberately not inferred.
- **Cross-references:** EX-070–EX-073, EX-080–EX-081.

### EX-083 — Front matter and architecture-only sources must not be promoted into technical security evidence

- **Source:** SRC-056, SRC-057 and SRC-058.
- **Location:** SRC-056 PDF pp. 1–30; SRC-057 PDF pp. 1–8, 14–32; SRC-058 PDF pp. 1–34.
- **Knowledge type:** Evidence boundary; source-quality decision.
- **Source content:** The collaborative CTI document's inspected pages are introductory and do not expose its detailed sharing architecture. The Linux Security Cookbook's inspected pages are largely front matter and table of contents; the actual technical chapters were not inspected. The Virtual WiFi paper describes virtualization and wireless architecture, but the inspected pages do not establish a security model or evaluate security controls.
- **Context:** Selecting sources and deciding what can legitimately enter the mental model.
- **Decision / action:** Keep these sources in the coverage ledger, but do not infer their uninspected content. Reinspect the Linux book's substantive chapter pages and the CTI thesis's detailed framework before promoting additional technical claims. Treat Virtual WiFi as architecture context only unless a later section provides security analysis.
- **Rationale:** A source title, table of contents or architecture diagram is not evidence that a particular security control or judgment method is present.
- **Boundaries:** This is an evidence-quality finding about the inspected page ranges, not a conclusion that the full books lack relevant content.
- **Evidence status:** Directly verifiable from selected page contents.
- **Cross-references:** EX-064–EX-082, EX-084–EX-085.

### EX-084 — Breach reports describe observed distributions, not deterministic predictions

- **Source:** SRC-060, *2021 Data Breach Investigations Report*.
- **Location:** PDF pp. 6–11.
- **Knowledge type:** Evidence; statistical boundary; reasoning criterion.
- **Source content:** The report describes a dataset of 79,635 incidents, 29,207 meeting its quality standards and 5,258 breaches in its 2021 reporting cycle. It explains that the data comes from Verizon investigators, external collaborators and public sources, and explicitly frames the report as describing what is probable in the dataset rather than predicting future events.
- **Context:** Using incident/breach reports to prioritize defensive attention.
- **Decision / action:** State the dataset, collection period, inclusion criteria and source composition before reusing a frequency claim. Treat results as an observed sample, not a universal probability or forecast.
- **Rationale:** Data source, inclusion criteria and reporting bias affect which events are represented.
- **Boundaries:** This is the 2021 report and largely describes 2020 events. It is historical, not a current threat-frequency baseline.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-066–EX-069, EX-075, EX-085.

### EX-085 — Incident patterns can connect actors, actions, assets, CIA impacts and discovery time

- **Source:** SRC-060.
- **Location:** PDF pp. 12–24.
- **Knowledge type:** Analytical framework; cue; reasoning pattern.
- **Source content:** The report organizes analysis around actors and motives, actions, assets, security attributes and incident timelines. It discusses common action varieties such as phishing, use of stolen credentials, ransomware and errors; assets such as servers, people and user devices; confidentiality, integrity and availability impacts; and differences in discovery timelines.
- **Context:** Structuring incident review and translating observed events into defensive questions.
- **Decision / action:** Describe an incident using separate actor, action, asset, impact and timeline dimensions. Use the dimensions to identify which controls, telemetry and reporting paths matter; avoid assuming one dimension proves another.
- **Rationale:** A structured incident description helps distinguish who acted, what happened, what was affected, which security property was harmed and how quickly it was discovered.
- **Boundaries:** The frequencies and examples are from the report's 2020 dataset. They must not be treated as current prevalence, deterministic attack sequences or universal causal relationships.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-066–EX-069, EX-075–EX-082, EX-084.

## 4. Knowledge audit

Batch 06 adds several areas to the sample, but the evidence strength differs by source:

1. **Investigative data and darknet intelligence:** dark-web investigation tooling, passive darknet sensor classification, temporal profiling and cross-source correlation (EX-064–EX-068).
2. **Collaborative intelligence:** the need for cross-sector CTI sharing is visible in introductory pages, but the detailed model remains uninspected (EX-069, EX-083).
3. **Zero-trust identity and policy:** network locality is not identity; access decisions can be separated from data-plane enforcement; PKI, key custody, TPM and attestation introduce additional trust dependencies (EX-070–EX-073).
4. **Cloud responsibility and asset governance:** service boundaries determine control ownership; risk treatment must be explicit; data and cloud assets need inventory, classification, tags and downstream tooling coverage (EX-074–EX-076).
5. **Cloud incident response:** telemetry selection, privileged-access monitoring, log/metric trade-offs, time synchronization and retention are operational dependencies (EX-077).
6. **Secure code review and threat modeling:** contextual review, systematic threat categories, attack paths and countermeasure mapping help prioritize remediation (EX-078–EX-079).
7. **Web authentication and request integrity:** account enumeration, CSRF and transport identity are distinct concerns; static guidance must be dated (EX-080–EX-082).
8. **Breach-pattern analysis:** report data supports structured incident dimensions and sample-aware reasoning, not deterministic prediction (EX-084–EX-085).

## 5. Decision-point map

| Decision point | Cues | Decision/action | Records |
|---|---|---|---|
| Is the investigation authorized and evidence handling defined? | Dark-web source, unclear authority, uncertain provenance | Establish authority and preserve collection context; separate observations from identity conclusions | EX-064–EX-065 |
| What does unsolicited darknet traffic mean? | Passive sensor packet, scan/backscatter/misconfiguration ambiguity | Classify before attributing; compare temporal and protocol context | EX-066–EX-067 |
| Is a cluster a real campaign? | Shared traffic patterns, multiple sensors, time-series correlation | Correlate independent indicators and validate observation viewpoint | EX-068 |
| Who should share threat intelligence? | Cross-sector or national-level coordination | Define contributors, consumers, authority and information-sharing rules; detailed schema remains a gap | EX-069 |
| Should an internal request be trusted by location? | Internal IP, VPN, device or user context | Authenticate and authorize subject/device/resource; do not rely on location alone | EX-070–EX-071 |
| Can a certificate prove device identity? | CA trust, private-key location, device posture | Evaluate key custody, hardware binding and attestation; do not equate certificate presence with healthy device state | EX-072–EX-073 |
| Who owns a cloud control? | IaaS/PaaS/SaaS boundary, data access configuration | Map provider/customer responsibility for the exact service | EX-074 |
| How should a cloud risk be treated? | Known likelihood/impact, stakeholder consequence | Avoid, mitigate, transfer or accept explicitly and document approval | EX-075 |
| Are all cloud assets visible to security tooling? | Untagged resources, nested assets, missing scan coverage, unresolved findings | Repair procurement, processing, tooling and findings pipeline leaks | EX-076 |
| What telemetry is useful for incident detection? | High event volume, privileged access, missing service logs, unsynchronized clocks | Choose signals from threat model; aggregate, synchronize, retain and alert | EX-077 |
| What should a code review prioritize? | Complex code, trust boundaries, high-risk functionality, limited reviewer skill | Threat-model components, trace attack paths and map countermeasures | EX-078–EX-079 |
| Can a login error reveal a valid account? | Different messages, status codes or URLs | Normalize failure behavior | EX-080 |
| Does an authenticated browser request prove user intent? | State-changing request, ambient session, cross-site origin | Apply an appropriate CSRF control and address XSS | EX-081 |
| Does TLS prove the intended peer? | Certificate error, weak key custody, historical protocol config | Validate peer identity and key protection; verify current protocol policy | EX-082 |
| Is a source strong enough to support a model item? | Front matter only, TOC only, architecture without security evaluation | Record the gap; do not promote uninspected or unsupported claims | EX-083 |
| Can breach statistics be used as a forecast? | Historical report, non-random data collection, changed threat environment | Preserve sample/time caveats and treat results as descriptive | EX-084–EX-085 |

## 6. What-if probes (analysis, not source statements)

- If a dark-web investigation tool changes or stops working, can the investigator explain what data was collected, when, by which version and how it was transformed? (EX-064–EX-065)
- If a darknet sensor observes a packet, could it be backscatter or misconfiguration rather than a direct scan? (EX-066)
- If two sensors show similar traffic, do they share coverage or routing bias that could create a misleading correlation? (EX-067–EX-068)
- If a national CTI sharing initiative has no explicit authority, classification or handling rules, can partners share information safely? The inspected introduction identifies the collaboration problem but does not answer the governance design. (EX-069)
- If a request originates from an internal VPN but the device is compromised, what evidence still supports authorization? (EX-070–EX-071)
- If a TPM protects a private key at rest but malware can ask the TPM to use it, what assurance remains? (EX-073)
- If a cloud service is managed by a provider but the customer misconfigures data access, which party owns the resulting exposure? (EX-074)
- If a security tool scans only the assets in its inventory, what happens when procurement or tagging misses a resource? (EX-076)
- If logs are detailed but expensive, can a metric provide an alert signal while logs preserve the context needed for investigation? (EX-077)
- If a code scanner flags a pattern, can the reviewer determine whether the path is reachable and what business asset is affected? (EX-078–EX-079)
- If login errors look identical but response codes differ, can an attacker still enumerate accounts? (EX-080)
- If CSRF tokens are present but an XSS flaw exposes page state, does the token remain a sufficient defense? (EX-081)
- If a static TLS guide recommends a protocol that is now obsolete, should the conceptual rule be kept while the implementation setting is rejected? (EX-082)
- If a source's inspected pages contain only a table of contents, what claims can safely be extracted? (EX-083)
- If the DBIR's data source composition and reporting period are ignored, could historical sample frequencies be misrepresented as current risk? (EX-084–EX-085)

## 7. Cross-source relationships and tensions

1. **Zero trust and cloud shared responsibility:** zero trust explains how to make per-request identity and policy decisions (EX-070–EX-073); cloud shared responsibility explains which organization owns the control implementation (EX-074). A zero-trust design still needs clear service ownership.
2. **Asset inventory and incident observability:** cloud asset pipeline coverage (EX-076) determines which systems downstream scanners and monitoring can see; incident response telemetry (EX-077) cannot observe an untracked or uninstrumented asset.
3. **Darknet and breach-report evidence:** darknet sensors show unsolicited probing patterns (EX-066–EX-068), while DBIR describes a multi-source incident/breach sample (EX-084–EX-085). Neither alone establishes the full attack path or current threat prevalence.
4. **CTI collaboration and evidence provenance:** cross-sector sharing (EX-069) can increase context, but source provenance and validation (EX-064–EX-068) remain necessary when data crosses organizational boundaries.
5. **Code review and zero trust:** code review identifies where authentication, authorization and trust assumptions are incorrectly implemented (EX-078–EX-079); zero trust provides an architectural reason to avoid implicit trust by location (EX-070–EX-071).
6. **CSRF, XSS and transport identity:** CSRF controls (EX-081) depend on token secrecy and request-origin assumptions; XSS can defeat those controls; TLS peer validation (EX-082) protects a different boundary and does not remove application-layer flaws.
7. **TPM attestation and cloud responsibility:** hardware-backed identity (EX-073) can provide stronger device evidence, but responsibility for deploying, configuring and verifying it depends on the cloud service model (EX-074).
8. **Source quality is itself a decision:** the Linux Cookbook TOC and Virtual WiFi architecture pages do not support detailed security claims (EX-083); the model must retain those gaps rather than infer content from titles.

## 8. Evidence gaps and limitations

- Ten PDFs were retrieved and hash-verified; selected pages only were inspected.
- SRC-056 provides only introductory CTI collaboration framing; the detailed model remains uninspected.
- SRC-057 is a 512-page Linux security book, but the retrieved pages are front matter and table of contents. Its technical chapters must be inspected in a later batch before using it for Linux security knowledge.
- SRC-058 is an architecture paper on virtualized WiFi; the inspected pages do not establish a security model.
- SRC-059 is a static 2015-era OWASP cheat-sheet collection. Protocol, password and framework guidance may be obsolete.
- SRC-060 is the 2021 DBIR and describes historical incident/breach data, largely from 2020; it is not a current threat baseline.
- SRC-052 uses 2011–2014 darknet datasets and historical protocol distributions; its methodology is more reusable than its old frequencies.
- SRC-053 is an architectural zero-trust book; its strong claims about VPNs and PKI should not be treated as universal consensus.
- SRC-054 is from 2019; provider-specific examples and service boundaries must be checked against current provider documentation.
- Three candidate LFS objects failed integrity checks and were excluded; the manifest digests were not changed.
- The upstream catalogue's licensing status remains unresolved. Only derived notes and page references are stored in the target repository.

## 9. Batch conclusion

Batch 06 adds 22 records (EX-064–EX-085) from ten retrieved PDFs, with three additional candidates explicitly rejected for LFS integrity mismatch. The batch adds dark-web investigation evidence quality, passive darknet intelligence, zero-trust policy and device identity, cloud shared responsibility and asset governance, cloud incident monitoring, secure code review, web authentication/CSRF/transport boundaries, and historical breach-pattern analysis.

This Batch 06 extraction passed the independent P2 gate in run [47990159815](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47990159815): Traceability PASS, Cognitive Content PASS, Domain Relevance PASS; no missing judges; majority voting prohibited. EX-064–EX-085 are accepted into P3 with their source-specific limitations preserved. No source was read cover to cover; the complete 651-entry catalogue remains IN PROGRESS.


## 10. Independent P2 validation

- Run: [47990159815](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47990159815)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated gate status: PASS

Batch 06 is accepted into the P2 evidence base. Promotion of EX-064–EX-085 into P3 is permitted, with the source-specific evidence boundaries and three LFS integrity exclusions retained.
