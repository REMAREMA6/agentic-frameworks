# Cybersecurity Kit — P2 Extraction Batch 05

- **Phase:** P2 — Extract
- **Batch:** `kb-inspection-05-session-encrypted`
- **Status:** CONTENT RETRIEVED AND HASH-VERIFIED; 23 records created; independent P2 gate PASS (run 47987453014)
- **Actions run:** [47986480743](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47986480743)
- **Encrypted artifact:** `cybersecurity-kb-inspection-batch-01-encrypted`, artifact ID `16134133938`, 256,245 bytes
- **Source boundary:** upstream `Mr-Infect/cyber-security-books`, branch `master`; target repository catalogue remains read-only
- **Selection:** 10 catalogue entries from 651 manifest entries; bounded retrieval, not a catalogue-wide download
- **Extraction method:** page-indexed `pdftotext -layout`; selected pages and search-hit context only
- **Integrity:** all 10 retrieved PDFs matched the SHA-256 values in the request manifest; all began with the PDF file signature; page counts were read with `pdfinfo`
- **Confidentiality:** plaintext extraction was created in the Actions runner, encrypted to the session-held certificate, and only the encrypted archive was uploaded. The local analysis copy was decrypted with the matching private key.
- **Reuse boundary:** source books are not reproduced here. This file contains short derived summaries, page anchors and analytical notes only.

## 1. Retrieval and inspection coverage

| ID | Exact upstream path | PDF pages | Inspected pages | Bytes | SHA-256 |
|---|---|---:|---|---:|---|
| SRC-041 | `comptia/Comptia Pentest+ Study Guide Exam Pt0-001.pdf` | 521 | 1, 54–89 | 34,870,650 | `7d56f582f2bcc39b681358b532e9db588da19ab48cf4e4b76318d22f4d6013ab` |
| SRC-042 | `cybersecurity/5G System Design Architectural and Functional Considerations and Long Term Research.pdf` | 581 | 1, 253–273 | 8,442,802 | `e4e15b98c18c5c4f7b59eaae180416ecd4710668e8506ed7d352b164c335cc3b` |
| SRC-043 | `cybersecurity/A Practical Introduction to Enterprise Network and Security Management (2017).pdf` | 605 | 1, 487–507, 601–605 | 16,559,267 | `72b69bd3c279ef4dbc9d3854b231ef7f28ea4357736148cc1c2d28baf9933a1b` |
| SRC-044 | `blackhat/Rootkits and Bootkits Reversing Modern Malware and Next Generation Threats.pdf` | 450 | 1, 387–419 | 16,006,720 | `cebbe5c29bf3387699f4c120aec9d1d93e36389cc3b75f6b2f831adb7884914a` |
| SRC-045 | `pentesting/Pentesting Azure Applications The Definitive Guide to Testing and Securing Deployments.pdf` | 273 | 1, 106–126, 162–182, 221–241 | 5,038,442 | `669d35a5975c2f6169b8d1373cf911ac089bbfea4583025dd577e1f835bc356d` |
| SRC-046 | `cybersecurity/Application Security for the Android Platform.pdf` | 112 | 1, 63–103 | 928,386 | `7cf0d100ed04c3817f91d0194519f4b514f24e5a46f49b8a9612a2c835ee156e` |
| SRC-047 | `cryptography/Serious Cryptography A Practical Introduction to Modern Encryption.pdf` | 434 | 1, 64–84, 346–366 | 5,443,765 | `ec49b03b9ccae951af0c8638017837a3caecc2973695a143e93069f115903756` |
| SRC-048 | `network/Nmap Network Scanning.pdf` | 465 | 1, 75–99 | 57,630,335 | `885ea83b8bc0993f8af07bbb4b40dd7ce4905a181cf42e10a511e408dc5ea4c1` |
| SRC-049 | `web/Securing_Enterprise_Web_Applications_at_the_Source.pdf` | 182 | 1, 83–104 | 2,141,749 | `f8eeb0a17bfd9fd9a02466a170cce6d797657adfb1935b8970afca94996f5aba` |
| SRC-050 | `forensics/Digital Forensic Acquisition of Virtual Private Servers Hosted in Cloud Providers that Use KVM as a Hypervisor.pdf` | 172 | 1, 41–70 | 1,334,231 | `1943b41708f00899a7790f698581302a9cade6d5bc35468f33fa9265bb52e97a` |

All ten SHA-256 values above are copied from the Actions-generated `inspection-metadata.json` after successful retrieval and integrity verification. They are not inferred from file size.
 
## 2. Extraction records

### EX-041 — Penetration testing is an authorized, scoped engagement with a defined lifecycle

- **Source:** SRC-041, *CompTIA PenTest+ Study Guide: Exam PT0-001*.
- **Location:** PDF pp. 60, 69–73, 81–82, 88–89.
- **Knowledge type:** Principle; procedure; boundary.
- **Source content:** The source defines penetration testing as an authorized and legal attempt to defeat security controls. It structures the work into planning and scoping; information gathering and vulnerability identification; attacking and exploiting; and reporting and communicating results.
- **Context:** A client-authorized assessment of an organization's systems and processes.
- **Decision / action:** Establish written authorization, scope, rules of engagement and a statement of work before testing. Use reconnaissance findings to guide later testing. Keep exploitation within agreed boundaries. Finish with clear, actionable recommendations.
- **Rationale:** The source says scope and authorization separate legitimate testing from hacking and set client expectations. Reconnaissance findings provide a roadmap for subsequent test activity.
- **Boundaries:** This is a certification guide's process model, not a complete legal standard or a substitute for jurisdiction-specific advice. The source's tool references and regulatory examples are time-bound.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-042, EX-043, EX-061.

### EX-042 — The attacker mindset tests whether one path defeats a defensive objective

- **Source:** SRC-041.
- **Location:** PDF pp. 60–63, 82.
- **Knowledge type:** Concept; cue; reasoning pattern.
- **Source content:** The guide maps defender goals—confidentiality, integrity and availability (CIA)—to attacker goals—disclosure, alteration and denial (DAD). It contrasts broad defensive control review with the penetration tester's narrower search for a viable weakness or overlooked scenario.
- **Context:** Assessing whether existing controls resist plausible adversarial paths.
- **Decision / action:** Translate the protected objective into the corresponding failure an attacker would seek; consider how available tool output could be combined into a path through a weakness.
- **Rationale:** The source emphasizes that an attacker may succeed through one viable path even when most attempts are blocked. Tools provide data; human synthesis identifies how that data can be used.
- **Boundaries:** The CIA/DAD correspondence is a teaching model, not an exhaustive threat taxonomy. The source does not provide a universal method for quantifying the likelihood or impact of every path.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-041, EX-043, EX-054.

### EX-043 — Reconnaissance findings must be converted into scoped tests and useful remediation

- **Source:** SRC-041.
- **Location:** PDF pp. 69–73, 77–82.
- **Knowledge type:** Procedure; decision; output criterion.
- **Source content:** Reconnaissance and vulnerability identification follow scope definition and produce information used to prepare exploitation. The final reporting phase is not complete until findings are communicated as actionable recommendations for new or improved controls.
- **Context:** Moving from information collection to exploitation, and from technical findings to client action.
- **Decision / action:** Select later tests based on evidence gathered; do not treat scanning output alone as a completed assessment; report the finding and the recommended mitigation.
- **Rationale:** The guide presents the information-gathering phase as a roadmap for the rest of the engagement and describes useful client-facing remediation as a key requirement of a successful test.
- **Boundaries:** The selected pages describe the phase sequence but do not provide a full report template, severity scoring scheme or remediation service-level standard.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-041, EX-061, EX-055.

### EX-044 — User-plane encryption without integrity leaves a tampering and injection gap

- **Source:** SRC-042, *5G System Design: Architectural and Functional Considerations and Long Term Research*.
- **Location:** PDF pp. 253–255.
- **Knowledge type:** Security property; threat; trade-off.
- **Source content:** The chapter explains that encryption alone does not ensure user-plane integrity. Without integrity protection, data may be modified in transit or rogue data injected even when encryption is enabled. It argues that 5G radio access should support confidentiality, authenticity and integrity, with activation selected according to use case and protection needs.
- **Context:** 5G user-plane security, including low-latency or battery-constrained device scenarios.
- **Decision / action:** Evaluate confidentiality and integrity separately. Select the protection layer and activation policy with regard to the scenario's security requirements and performance constraints.
- **Rationale:** The source describes bearer-level integrity as a possible compromise where transport- or application-layer protection conflicts with latency or battery constraints.
- **Boundaries:** The chapter discusses architectural design and standards context circa 2017–2018. It does not establish current 3GPP release requirements or a current deployment configuration.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-047, EX-057, EX-058.

### EX-045 — User-plane DoS controls need indicators and selective response

- **Source:** SRC-042.
- **Location:** PDF pp. 254–255.
- **Knowledge type:** Threat; cue; decision; control concept.
- **Source content:** The chapter describes bogus traffic that can congest shared paths even if a network node later filters the packets. It also notes that coarse overload controls may block legitimate devices along with malicious ones. It proposes investigating measurable security indicators, anomaly patterns and selective actions.
- **Context:** Network availability and signaling/resource exhaustion in 5G.
- **Decision / action:** Monitor relevant traffic and access-request patterns; consider thresholds and anomaly indicators; prefer selective mitigation over indiscriminate blocking where the system can distinguish suspicious devices.
- **Rationale:** Filtering at a later network node does not undo congestion already imposed on the path. Broad overload controls can deny service to legitimate users too.
- **Boundaries:** The text proposes areas for investigation; it does not specify a validated detector, threshold, false-positive rate or production response policy.
- **Evidence status:** Directly stated as an architectural proposal.
- **Cross-references:** EX-046, EX-055.

### EX-046 — Automated security can be represented as a monitor–analyze–recommend–enforce loop

- **Source:** SRC-042.
- **Location:** PDF pp. 255–258.
- **Knowledge type:** Process model; architecture; control loop.
- **Source content:** The chapter depicts network status monitoring for preconfigured patterns, analytics reporting suspicious patterns and configuration to a policy manager, a policy manager selecting resources/actions, and orchestration enforcing the recommendation on physical or virtualized resources.
- **Context:** Automated security management in cloud-based, software-defined and virtualized telecom infrastructure.
- **Decision / action:** Separate observation, analysis, policy decision and enforcement responsibilities. Protect the management and orchestration plane itself.
- **Rationale:** The chapter argues that increasingly automated attacks and shared, cloud-based infrastructure require proactive, flexible, real-time and automated control. It also warns that control, management and orchestration systems are critical assets requiring protection.
- **Boundaries:** This is a proposed reference architecture, not evidence that a particular deployed system implements it successfully. The chapter does not provide a full safety case for automated enforcement.
- **Evidence status:** Directly stated as a proposed architecture.
- **Cross-references:** EX-045, EX-047, EX-055.

### EX-047 — Abstraction and administrative boundaries shape multi-domain network orchestration

- **Source:** SRC-042.
- **Location:** PDF pp. 261–273.
- **Knowledge type:** Architecture; principle; boundary.
- **Source content:** The chapter describes SDN/NFV abstraction as a way to represent resources through selected common characteristics while hiding irrelevant implementation differences. It describes multi-domain orchestration as coordination across providers or administrative domains, with local controllers exposing abstractions and a global orchestrator coordinating end-to-end services.
- **Context:** Heterogeneous, multi-vendor, multi-technology and multi-operator 5G infrastructure.
- **Decision / action:** Define stable abstractions and interfaces; preserve domain boundaries; distinguish local resource orchestration from cross-domain service orchestration.
- **Rationale:** Vendor-specific interfaces and fragmented administrative domains make service delivery and integration difficult. A global view can coordinate end-to-end paths that individual domain controllers cannot optimize alone.
- **Boundaries:** The material is an architectural overview and includes historical standards/projects. It does not establish current vendor API support or current ETSI/3GPP conformance.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-046, EX-054.

### EX-048 — Enterprise defense maps distinct security requirements to different controls

- **Source:** SRC-043, *A Practical Introduction to Enterprise Network and Security Management*.
- **Location:** PDF pp. 487–489.
- **Knowledge type:** Concept; mapping; criterion.
- **Source content:** The chapter distinguishes confidentiality, integrity, authentication, access control/authorization and availability. It maps these requirements to different classes of technologies, including cryptography, hashing/signatures, ACLs/firewalls, identity management, anti-malware, redundancy and backups.
- **Context:** Enterprise network and information security architecture.
- **Decision / action:** Identify which property a control is intended to provide; do not assume one technology satisfies every security requirement.
- **Rationale:** The source treats confidentiality, integrity, authentication, authorization and availability as separate requirements with different failure modes and countermeasures.
- **Boundaries:** The table is an introductory mapping, not a current control catalogue or a complete architecture standard.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-044, EX-049, EX-060.

### EX-049 — Layering, limiting and simplicity are separate defense-design principles

- **Source:** SRC-043.
- **Location:** PDF pp. 489–492.
- **Knowledge type:** Principle; criterion; trade-off.
- **Source content:** Layering places controls across data, application, host, internal network, perimeter and physical layers. Limiting means users receive only the resources and authority necessary for their duties. Simplicity favors controls that are easy for insiders to understand and use, while not exposing unnecessary simplicity to outsiders.
- **Context:** Planning defense strategies and technical/organizational controls.
- **Decision / action:** Check whether important assets have multiple relevant protection layers; reduce unnecessary privileges; prefer controls that can be operated correctly and consistently.
- **Rationale:** Redundant layers protect assets when a front line is breached; excess privilege magnifies damage after credential compromise; understandable controls reduce operational mistakes.
- **Boundaries:** The chapter is an introductory textbook treatment. It does not define a universal layer count, privilege model or complexity metric.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-048, EX-054, EX-062.

### EX-050 — Rootkit hidden storage must be analyzed as malware-specific evidence

- **Source:** SRC-044, *Rootkits and Bootkits: Reversing Modern Malware and Next Generation Threats*.
- **Location:** PDF pp. 387–398.
- **Knowledge type:** Procedure; failure mode; boundary.
- **Source content:** The chapter explains that advanced malware may use custom hidden filesystems for payload and configuration data. Layouts differ by malware family and can change between versions; data may also be encrypted or obfuscated. Meaningful parsing therefore depends on identifying the malware implementation and reverse engineering its storage logic.
- **Context:** Forensic examination of rootkit/bootkit hidden storage.
- **Decision / action:** Identify the malware family/version before choosing a parser; establish the hidden storage layout and protection scheme; preserve the distinction between raw acquisition and interpretation.
- **Rationale:** A generic filesystem parser may not understand a custom or version-specific format, and encrypted/obfuscated storage cannot be interpreted without the relevant method/key.
- **Boundaries:** The chapter describes specific malware families and a historical research tool. It does not provide a universal parser or guarantee coverage of current malware.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-051, EX-052, EX-063.

### EX-051 — A compromised low-level storage path can falsify what higher-level security tools observe

- **Source:** SRC-044.
- **Location:** PDF pp. 390–396.
- **Knowledge type:** Failure mode; evidence limitation; decision.
- **Source content:** The chapter describes bootkit hooks placed below ordinary disk-I/O monitoring layers. Such hooks can block access to protected regions or return forged data, making higher-level security tools see an incomplete or misleading view.
- **Context:** Forensic analysis of a system suspected of low-level bootkit compromise.
- **Decision / action:** Do not assume that a normal OS-level read or monitoring result is authoritative when the storage stack itself may be compromised. Compare acquisition paths and validate the trust boundary of the tool.
- **Rationale:** A tool operating above a malicious hook may receive the manipulated result rather than the underlying disk contents.
- **Boundaries:** The detailed hook examples are specific to Windows storage-driver architecture and malware families studied in the book; they are not a universal claim about all systems.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-050, EX-052, EX-063.

### EX-052 — Firmware acquisition method must account for a compromised acquisition path

- **Source:** SRC-044.
- **Location:** PDF pp. 399–419.
- **Knowledge type:** Procedure; trade-off; evidence reliability.
- **Source content:** The chapter compares software and hardware approaches to UEFI firmware acquisition. It explains that a software read can be manipulated by already-compromised system-management firmware, whereas physical access to the SPI flash avoids that specific software-path manipulation. It also stresses platform-specific documentation and analysis.
- **Context:** Forensic acquisition of BIOS/UEFI firmware from a suspected compromised platform.
- **Decision / action:** Evaluate whether the acquisition path itself is within the suspected compromise boundary. Match the method to the platform, hardware layout and required assurance; verify acquisition status/error indicators before treating returned bytes as valid.
- **Rationale:** If the firmware being examined controls the software acquisition path, it may be able to falsify the data returned to that software. Hardware acquisition changes that trust boundary but requires physical access and platform-specific knowledge.
- **Boundaries:** The case study is platform-specific and reflects the technology available at publication. It is not a current universal firmware-acquisition procedure.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-050, EX-051, EX-063.

### EX-053 — Cloud storage credentials and access scope are a high-value configuration boundary

- **Source:** SRC-045, *Pentesting Azure Applications: The Definitive Guide to Testing and Securing Deployments*.
- **Location:** PDF pp. 108–114.
- **Knowledge type:** Threat; control; decision.
- **Source content:** The chapter describes storage account keys as powerful credentials shared across services and administrators, and notes that embedding them in source code or committing them to repositories exposes them. It recommends HTTPS-only transfer, private containers by default and scoped Shared Access Signature (SAS) permissions, including time and IP restrictions.
- **Context:** Azure Storage account security and assessment.
- **Decision / action:** Avoid hardcoded storage keys; review source/configuration repositories for accidental exposure; restrict public access; scope temporary access tokens to the required resource, permissions, time and network location; rotate exposed credentials.
- **Rationale:** Broad, long-lived keys increase the consequences of accidental disclosure; scoped access narrows what a token can do and where/when it can be used.
- **Boundaries:** The book uses older Azure tooling and product behavior. Treat the principles as useful, but verify all current Azure settings, APIs and token semantics against current Microsoft documentation before operational use.
- **Evidence status:** Directly stated with a derived defensive application.
- **Cross-references:** EX-056, EX-062.

### EX-054 — Cloud network segmentation must account for paths back into corporate networks

- **Source:** SRC-045.
- **Location:** PDF pp. 164–166, 180–182.
- **Knowledge type:** Architecture; threat; decision.
- **Source content:** The chapter recommends dedicated virtual networks for distinct services, narrowly scoped network security rules, and separation between internet-exposed resources and resources connected to corporate networks. It warns that a compromised public-facing service in a connected virtual network may provide a path into the corporate network.
- **Context:** Hybrid cloud deployments with public services and site-to-site connectivity.
- **Decision / action:** Separate workloads by trust and connectivity needs; restrict unnecessary inbound and outbound traffic; threat-model services that require both public exposure and corporate connectivity; validate the design through authorized testing.
- **Rationale:** Network bridging can turn a cloud workload compromise into a corporate-network exposure. Segmentation limits the path available to an attacker.
- **Boundaries:** The chapter's Azure portal, PowerShell cmdlets and subscription recommendations are dated. The trust-boundary principle remains source-supported; current Azure implementation details require verification.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-047, EX-049, EX-055.

### EX-055 — Cloud security monitoring combines detection, prevention, continuous checks and raw logs

- **Source:** SRC-045.
- **Location:** PDF pp. 223–241.
- **Knowledge type:** Process; cue; control; limitation.
- **Source content:** The chapter separates detection (alerts from events/logs) from prevention (configuration recommendations). It describes centralized log analysis, alert rules and actions, subscription/service posture checks, recurring continuous assurance, and custom log retention/processing. It notes that service logs may be disabled by default and often require explicit per-resource forwarding.
- **Context:** Monitoring cloud workloads and validating that security configuration does not regress.
- **Decision / action:** Determine which resources send logs, which signals are analyzed, who receives alerts, what action follows, and what retention/processing the organization needs. Validate both detection coverage and configuration posture.
- **Rationale:** A central portal cannot detect events it never receives; configuration recommendations and recurring checks can expose drift; raw logs may be needed when built-in products omit relevant events or retention needs differ.
- **Boundaries:** The chapter discusses Azure Security Center/OMS and older Secure DevOps Kit versions. These product names and implementation details are historical; do not treat them as current product guidance without verification.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-045, EX-046, EX-054.

### EX-056 — Mobile data protection must address the key as well as the encrypted data

- **Source:** SRC-046, *Application Security for the Android Platform*.
- **Location:** PDF pp. 65–82.
- **Knowledge type:** Principle; trade-off; failure mode.
- **Source content:** The chapter notes that local or removable storage may be accessible outside the app's normal OS isolation. Encrypting sensitive data is incomplete if the decryption key is stored alongside it or embedded in a reverse-engineerable application. It discusses user-derived keys and off-device key retrieval as alternatives with usability and availability trade-offs.
- **Context:** Android applications storing sensitive data on devices.
- **Decision / action:** Classify the sensitivity and consequences of disclosure/modification/deletion; protect key material separately from ciphertext; select a key lifecycle compatible with the threat model and user experience.
- **Rationale:** An attacker who obtains both ciphertext and its embedded/stored key can bypass the intended protection. The book distinguishes protection against casual storage theft from resistance to a determined attacker.
- **Boundaries:** The examples use Android and cryptographic APIs from an older platform era. The code's static salt/IV and iteration parameters are examples from the source, not safe modern implementation recommendations.
- **Evidence status:** Directly stated; modern implementation choices unresolved by this source.
- **Cross-references:** EX-053, EX-057, EX-058.

### EX-057 — Secure app-server communication requires peer authentication, not encryption alone

- **Source:** SRC-046.
- **Location:** PDF pp. 85–100.
- **Knowledge type:** Principle; decision; failure mode.
- **Source content:** The chapter separates authentication of the communicating entity from confidentiality of transmitted data. It describes certificate and hostname verification, optional client authentication, and token-based user authentication. It also warns that all application input must be treated as untrusted and validated before use.
- **Context:** Mobile client applications communicating with remote services and processing user/network/file input.
- **Decision / action:** Validate server identity and hostname; do not disable certificate verification; consider client authentication where needed; avoid repeatedly transmitting reusable user passwords when a suitable token mechanism exists; validate input before it reaches sensitive operations.
- **Rationale:** Encryption without peer authentication can create an encrypted channel to the wrong party. Unvalidated input can still exploit the application after a secure channel has been established.
- **Boundaries:** Android API classes and TLS examples are historical. The source does not define modern Android Network Security Configuration or current platform defaults.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-056, EX-058, EX-062.

### EX-058 — Cryptographic security claims depend on a defined adversary and resource bound

- **Source:** SRC-047, *Serious Cryptography: A Practical Introduction to Modern Encryption*.
- **Location:** PDF pp. 79–84.
- **Knowledge type:** Concept; criterion; quantitative model.
- **Source content:** The chapter distinguishes informational security (unbreakability even with unlimited resources) from computational security (infeasibility under bounded resources). It introduces a model in which an attacker's operation budget and success probability are explicit, and explains bit security as a logarithmic approximation of attack effort.
- **Context:** Evaluating claims about the strength of cryptographic constructions.
- **Decision / action:** State the security notion, adversary capability and cost measure before calling a construction secure. Do not equate key length with achieved security level or ignore memory, parallelism, precomputation and target count.
- **Rationale:** Security depends on what an attacker can do and what success means; operation counts and practical cost can differ.
- **Boundaries:** The selected pages provide a conceptual model, not a current algorithm-selection policy or a proof for any specific implementation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-044, EX-056, EX-060.

### EX-059 — Cryptographic randomness requires unpredictability and correct API handling

- **Source:** SRC-047.
- **Location:** PDF pp. 64–78.
- **Knowledge type:** Principle; failure mode; implementation criterion.
- **Source content:** The chapter distinguishes cryptographic PRNGs from statistical/simulation PRNGs and warns against using the latter for cryptographic purposes. It discusses OS random sources, error handling and partial reads, low entropy at early boot, and biased sampling when random bytes are reduced modulo a non-power-of-two range.
- **Context:** Generating keys, nonces, tokens and other security-sensitive random values.
- **Decision / action:** Use a platform cryptographic random source; handle errors and incomplete reads; consider initialization/entropy state; use unbiased sampling when mapping random bits into a restricted range.
- **Rationale:** Statistical quality does not imply unpredictability; API misuse can leave buffers uninitialized or incomplete; a sound generator can still be used incorrectly to create biased values.
- **Boundaries:** OS APIs and examples are platform-specific and version-sensitive. Consult current platform cryptographic guidance before implementation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-052, EX-056, EX-060.

### EX-060 — TLS 1.3 binds key agreement, peer authentication and authenticated records

- **Source:** SRC-047.
- **Location:** PDF pp. 346–366.
- **Knowledge type:** Protocol model; security properties; failure mode.
- **Source content:** The chapter describes TLS as a client-server secure-channel suite with a handshake and record protocol. The handshake negotiates parameters, validates certificates/signatures and establishes shared secrets; records protect application data using authenticated encryption. The chapter also discusses sequence-derived nonces, downgrade protection, session resumption/0-RTT, forward secrecy and the need to erase obsolete keys from memory.
- **Context:** Understanding secure transport and the assumptions behind TLS 1.3.
- **Decision / action:** Evaluate certificate-chain and peer-identity validation, algorithm negotiation, record authentication, nonce/key lifecycle, and session-resumption semantics as separate parts of the protocol's security.
- **Rationale:** Encryption alone is not the full channel guarantee; authentication and integrity protect against active modification, while key establishment and lifecycle determine what secrets are exposed and for how long.
- **Boundaries:** The chapter is an abbreviated treatment and does not replace the TLS 1.3 specification. Its cited incidents and implementation examples are historical. It notes that compromised endpoints, compromised CAs and implementation bugs can defeat channel security.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-044, EX-056, EX-057, EX-058, EX-059.

### EX-061 — Host discovery is a scoped reduction step, not proof that unresponsive hosts are absent

- **Source:** SRC-048, *Nmap Network Scanning*.
- **Location:** PDF pp. 77–99.
- **Knowledge type:** Procedure; decision; failure mode.
- **Source content:** The chapter frames host discovery as reducing a large address set to active or interesting hosts before more expensive scanning. It describes varied probe types and notes that ICMP-only discovery can miss hosts because firewalls filter probes. It also documents a list-scan/dry-run option to inspect the target set before scanning.
- **Context:** Authorized network reconnaissance and asset discovery.
- **Decision / action:** Confirm the target range and exclusions before sending probes; use a discovery method appropriate to the network and firewall behavior; interpret no response as inconclusive rather than proof of absence.
- **Rationale:** Scanning every port on every possible address is slow and often unnecessary, but a single probe type can miss active hosts.
- **Boundaries:** The inspected pages cover host discovery, not the whole Nmap book. Many command examples and network conditions are old; use current Nmap documentation and authorized scope.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-041, EX-043, EX-054.

### EX-062 — Web application security depends on threat modeling, least privilege and safe handling of inputs, logs and secrets

- **Source:** SRC-049, *Securing Enterprise Web Applications at the Source*.
- **Location:** PDF pp. 83–104.
- **Knowledge type:** Principle; threat; control; failure mode.
- **Source content:** The paper identifies unauthorized access/privilege elevation, code injection, information disclosure and tampering as important application threats. It discusses role/code authorization, least privilege, input validation, secure exception handling, log protection, secret/key management, SQL input validation, serialization and dynamic code generation.
- **Context:** Design and implementation of enterprise web applications, particularly the legacy .NET Framework model discussed by the paper.
- **Decision / action:** Identify privileged code and trust boundaries; validate untrusted input; avoid hard-coded secrets and sensitive exception/log content; restrict code permissions; validate data passed to unmanaged code; protect serialization and dynamic code paths.
- **Rationale:** Application threats arise when untrusted users/code can invoke privileged operations, inject data into executable contexts, or obtain sensitive implementation information.
- **Boundaries:** The paper is an older .NET Framework discussion and includes APIs and security models that may be obsolete. Do not apply its specific framework prescriptions to modern ASP.NET Core without current documentation.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-049, EX-053, EX-056, EX-057.

### EX-063 — Cloud forensic acquisition must balance evidence quality, privacy, provider dependence and VM state

- **Source:** SRC-050, *Digital Forensic Acquisition of Virtual Private Servers Hosted in Cloud Providers that Use KVM as a Hypervisor*.
- **Location:** PDF pp. 43–51, 52–70.
- **Knowledge type:** Procedure; architecture; trade-off; limitation.
- **Source content:** The thesis describes virtual machine introspection (VMI) as acquisition/monitoring from the hypervisor layer. It distinguishes in-VM, out-of-VM and hybrid approaches; out-of-VM acquisition can collect virtual disk, memory and network evidence without installing an agent inside the guest. Snapshots and suspension can support consistent acquisition, but suspension interrupts service. Provider-side evidence can supplement an investigation but depends on provider cooperation.
- **Context:** Forensic acquisition of VPSs hosted on a KVM virtualization node.
- **Decision / action:** Select a collection method that minimizes changes to the guest and respects other tenants' privacy; prefer selective acquisition of the target VM over indiscriminate host-wide collection; record the state and impact of snapshots/suspension; preserve integrity and repeatability.
- **Rationale:** Installing tools inside a suspect VM can alter evidence or reveal the examination. Hypervisor-level access can collect VM resources directly, while selective acquisition limits unrelated data exposure and analysis volume.
- **Boundaries:** This is a 2018 thesis and an experimental KVM environment using old operating systems and tool versions. The author notes the absence of mature cloud-forensics procedures and limited research on the reliability of some VMI tools. It is not a current legal or provider-specific procedure.
- **Evidence status:** Directly stated within the thesis's scope.
- **Cross-references:** EX-050, EX-051, EX-052, EX-055.

## 3. Knowledge audit

The ten sources add several knowledge domains beyond the first five-source sample:

1. **Authorized assessment lifecycle:** a scoped engagement has prerequisites, a reconnaissance-to-exploitation dependency, and a client-facing reporting obligation (EX-041–043).
2. **Telecom and automated infrastructure security:** user-plane security properties, availability monitoring, automated policy loops and multi-domain orchestration (EX-044–047).
3. **Enterprise defense architecture:** security requirements are distinct; layering, least privilege and simplicity address different failure classes (EX-048–049).
4. **Advanced malware and firmware forensics:** hidden storage and acquisition paths may themselves be manipulated by the malware under examination (EX-050–052).
5. **Cloud security operations:** storage secrets, network segmentation, detection, configuration assessment and log availability are linked but distinct concerns (EX-053–055).
6. **Application and cryptographic engineering:** data-at-rest key custody, peer authentication, input validation, adversary-bounded cryptographic claims, secure randomness and TLS protocol structure (EX-056–062).
7. **Cloud forensic acquisition:** provider trust boundaries, hypervisor-level visibility, tenant privacy and acquisition-induced state changes (EX-063).

The batch does not establish that these sources are representative of the whole 651-entry catalogue. It is a deliberately mixed sample of ten documents and selected page ranges.

## 4. Decision-point map

| Decision point | Cues / conditions in the source | Decision or action | Records |
|---|---|---|---|
| Is a penetration test authorized and bounded? | Written authorization, scope, rules of engagement, statement of work | Do not begin testing outside the agreed scope | EX-041 |
| Which weakness should be tested next? | Reconnaissance results and identified vulnerabilities | Use findings to guide the next test; remain within scope | EX-042–043 |
| What protection does the user plane need? | Confidentiality, integrity, authenticity needs; latency and battery constraints | Choose and enable appropriate security properties/layer | EX-044 |
| How should suspected DoS be handled? | Traffic/access anomalies, shared-path congestion, legitimate-device impact | Use indicators and consider selective mitigation | EX-045–046 |
| How should a multi-domain network be controlled? | Resource heterogeneity, administrative boundaries, end-to-end service needs | Use abstractions and coordinated orchestration while preserving domain boundaries | EX-047 |
| Which defense property is missing? | Confidentiality, integrity, authentication, authorization or availability requirement | Select a control that addresses the actual property | EX-048–049 |
| Can a normal forensic read be trusted? | Rootkit/bootkit may manipulate low-level storage or firmware paths | Assess the acquisition trust boundary and compare methods | EX-050–052 |
| Is cloud storage access too broad? | Shared account keys, exposed code/config, public container, broad SAS scope | Restrict, scope and rotate credentials/access | EX-053 |
| Can a cloud workload reach sensitive networks? | Public exposure plus corporate connectivity | Segment, restrict paths and threat-model the bridge | EX-054 |
| Are security events observable? | Logs not forwarded, missing alerts, unmonitored services, posture drift | Verify sources, routing, alert rules and recurring checks | EX-055 |
| Is sensitive mobile data protected? | Local/removable storage, key stored with ciphertext, reverse-engineerable app | Match protection to risk and separate key custody from data | EX-056 |
| Is a client communicating with the intended server? | Certificate chain and hostname validation, mutual-auth requirement | Authenticate the peer as well as encrypting the channel | EX-057, EX-060 |
| Is a cryptographic claim meaningful? | Defined adversary, success condition, resource bound and operation cost | State the security notion and cost assumptions | EX-058 |
| Is randomness suitable for cryptography? | Security-sensitive value, PRNG source, API errors, initialization state, sampling range | Use cryptographic randomness and correct error/bias handling | EX-059 |
| Is a network host truly absent? | Probe type, firewall filtering, scope/exclusion set | Use suitable discovery probes; treat silence as inconclusive | EX-061 |
| Can application input or code reach privileged behavior? | Trust level, public interfaces, logs, dynamic code, serialization, unmanaged code | Validate, constrain privileges and protect sensitive outputs | EX-062 |
| How should a cloud VM be acquired? | Provider model, hypervisor access, tenant privacy, guest volatility and downtime | Choose selective VMI/snapshot/suspension method and document impact | EX-063 |

## 5. What-if probes (analysis, not source statements)

- If a penetration tester finds a serious vulnerability but cannot show written authorization for the affected asset, the engagement's technical opportunity does not override the scope boundary (EX-041).
- If encryption is enabled on a user-plane channel but integrity protection is absent, the data may still be modified or injected; confidentiality and integrity must be assessed separately (EX-044).
- If an automated detector identifies suspicious traffic but its response blocks all new users, the mitigation may create a denial of service for legitimate devices (EX-045).
- If an orchestration recommendation can modify production network resources, what validation, rollback and authority controls are required? The source describes the loop but does not provide a full safety case (EX-046).
- If an examiner reads disk data through an OS layer that may be hooked by a bootkit, what independent evidence supports trusting that view? The source shows why the acquisition path matters (EX-051).
- If a cloud storage key is exposed in a repository, changing the repository visibility alone does not invalidate the credential; key rotation and access review are still required (EX-053).
- If an internet-facing workload is connected to a corporate network, does the network design unintentionally create a route from the public attack surface into internal assets? (EX-054).
- If an alerting dashboard has no event from a service, is the service safe, or were its logs never enabled/forwarded? (EX-055).
- If a mobile app encrypts local data but embeds the key in the application, what attacker capability does that actually resist? (EX-056).
- If TLS encryption is present but certificate/hostname validation is disabled, what identity assurance remains? (EX-057, EX-060).
- If a cryptographic library uses a statistically uniform but predictable PRNG, can generated keys or nonces be considered secure? (EX-059).
- If Nmap receives no ICMP response, can the host be declared down when TCP or other probes might be filtered differently? (EX-061).
- If a web application logs raw credentials or exception internals, has the logging system created a second disclosure path? (EX-062).
- If a cloud VM must remain online, what evidentiary value is lost or gained by snapshotting versus suspending it? (EX-063).

## 6. Cross-source relationships and tensions

1. **Authorization and technical capability:** PenTest+ frames scope and authorization as prerequisites (EX-041); Nmap's dry-run and target-exclusion practices help reduce accidental scanning beyond that scope (EX-061).
2. **Confidentiality is not integrity or authenticity:** the 5G source (EX-044), enterprise requirements source (EX-048), Android source (EX-057) and TLS source (EX-060) all distinguish these properties. They should not be collapsed into the single statement "encrypted means secure."
3. **Least privilege is a recurring design constraint:** enterprise defense (EX-049), cloud storage access scoping (EX-053), Android key custody (EX-056) and web application authorization (EX-062) all constrain who or what can access a resource.
4. **Visibility depends on the collection path:** cloud monitoring requires log forwarding (EX-055); network discovery depends on probe visibility and filtering (EX-061); forensic acquisition depends on whether the underlying OS/storage/firmware path can be trusted (EX-050–052, EX-063).
5. **Automation requires a protected control plane:** 5G security automation (EX-046) depends on monitoring, analytics, policy and orchestration; the orchestration components themselves are security-critical.
6. **A source of truth may be compromised:** rootkit hooks can falsify storage reads (EX-051), software firmware acquisition can be manipulated by compromised firmware (EX-052), and a compromised application endpoint can expose plaintext before encryption or after decryption (EX-060). Evidence collection must consider the trustworthiness of the measuring path.
7. **Cloud provider participation is helpful but not guaranteed:** cloud forensic readiness data may depend on provider cooperation (EX-063), while selective hypervisor-level acquisition is proposed to reduce dependence and avoid tenant-wide collection. This remains a thesis-level approach, not a universal guarantee.
8. **Historical sources require temporal qualification:** Azure tooling (EX-053–055), Android APIs and cryptographic parameters (EX-056–057), Nmap examples (EX-061), and .NET Framework controls (EX-062) are not current implementation baselines. Their principles can inform questions, but their concrete commands and settings need current verification.
9. **Security trade-offs are local, not universal:** bearer-level integrity for constrained 5G devices (EX-044), mobile key storage and user experience (EX-056), forensic snapshot/suspension impact (EX-063), and collection/alerting costs in Azure (EX-055) each have distinct constraints. A trade-off accepted in one domain must not be generalized to another.

## 7. Evidence gaps and limitations

- All ten PDFs were partially inspected, not read cover to cover.
- The page selection was based on initial page ranges and term search; a search miss does not prove that a topic is absent elsewhere in the book.
- SRC-041 is a 2019 guide; SRC-042 reflects a 2017-era 5G architecture; SRC-044 uses historical malware/firmware examples; SRC-045 uses older Azure interfaces and cmdlets; SRC-046 discusses legacy Android APIs and cryptographic examples; SRC-047 is a draft/versioned cryptography text; SRC-048 contains older Nmap examples; SRC-049 is an older .NET Framework paper; SRC-050 is a 2018 KVM thesis.
- The 5G chapter's automated security framework is proposed architecture, not proof of deployed effectiveness.
- The firmware and cloud-forensics sources are platform/environment specific.
- The Nmap inspection covers host discovery pages only, not the full port-scanning or scripting-engine coverage implied by the book title.
- The Azure source's product names and commands must not be treated as current Microsoft guidance.
- The Android source's static IV, salt and iteration examples are historical demonstrations, not current cryptographic recommendations.
- The enterprise web application source's .NET Framework security model must not be silently generalized to modern ASP.NET Core.
- The upstream catalogue's licence status remains unresolved. This batch stores derived notes and page pointers only, not book text or PDF files in the repository.

## 8. Batch conclusion

This batch expands the inspected sample from five to fifteen partially inspected PDFs and adds EX-041–EX-063 (23 new records). It introduces telecom security/orchestration, enterprise defense architecture, malware/firmware forensics, cloud application/network/monitoring security, Android application security, cryptographic security and TLS, network discovery, enterprise web application security, and cloud virtual-machine forensics.

**This expanded P2 extraction passed its independent three-judge gate** in run [47987453014](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47987453014): Traceability PASS, Cognitive Content PASS, Domain Relevance PASS, no missing judges, majority voting prohibited. The accepted basis is still a partial, non-exhaustive sample of fifteen PDFs and 63 records, not the complete 651-entry catalogue.


## 9. Independent P2 validation

- Run: [47987453014](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47987453014)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated gate status: PASS

Batch 05 is accepted into the P2 evidence base. Promotion to P3 is now permitted for these 23 records, with their individual scope and temporal limitations preserved.
