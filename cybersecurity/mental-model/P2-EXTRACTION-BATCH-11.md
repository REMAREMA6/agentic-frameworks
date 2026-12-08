# Cybersecurity Kit — P2 Extraction Batch 11

- **Execution numbering:** New Execution Batch 2
- **Historical repository batch:** Batch 11
- **Phase:** P2 — Extract
- **Date:** 2026-12-08
- **Status:** TEN PDFs RETRIEVED AND SHA-256-VERIFIED; 28 page-traceable working records EX-153–EX-180; independent P2 gate pending
- **Retrieval workflow:** [GitHub Actions run 48013243694](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48013243694)
- **Artifact:** `cybersecurity-kb-inspection-batch-07`, artifact ID `16146985960`, one-day retention
- **Source boundary:** upstream `Mr-Infect/cyber-security-books`, branch `master`; source catalogue remains read-only
- **Previous accepted basis:** 61 partially inspected PDFs / EX-001–EX-152
- **New working basis:** 71 partially inspected PDFs / EX-001–EX-180, pending the independent P2 gate

## 1. Retrieval, integrity and inspection coverage

All ten requested LFS objects were retrieved from the upstream repository. The workflow confirmed non-empty PDF bytes, PDF signatures, readable page counts and exact SHA-256 equality with the manifest OIDs. The page-indexed text and metadata were uploaded as a one-day artifact; source PDFs were not uploaded and extracted text was not committed.

| Source ID | Exact manifest path | PDF pages | Inspected PDF pages | Bytes | Verified SHA-256 |
|---|---|---:|---|---:|---|
| SRC-097 | `cybersecurity/A study of network security systems.pdf` | 10 | 1–10 | 1,524,723 | `ea80ad14891e37d830e86d914a236b4eda9e3762da8ed90688d5141bf4c5638a` |
| SRC-098 | `cybersecurity/Assessing and Mitigating Impact of Time Delay Attack against Cyber-Physical Systems.pdf` | 12 | 1–12 | 3,961,965 | `466a3e638c7f4cf2d1b794871d93d7a0ebe15d9eaa354efc4568cb161759327f` |
| SRC-099 | `cybersecurity/An Advanced Introduction to GnuPG.pdf` | 130 | 1–28, 100–112 | 386,774 | `9acaa3e56a9bde04c01e8e90cd25c6d76ae3d4ef1c92a3c97c50f5a4208448d8` |
| SRC-100 | `darknet/Analyzing China’s Blocking of Unpublished Tor Bridges.pdf` | 7 | 1–7 | 180,549 | `28bd769092b80cdf80a03508cfe63cdb8b30f7c5dd0cf0216a45d68cab20ce3f` |
| SRC-101 | `darknet/DPSelect - A Differential Privacy Based Guard Relay Selection Algorithm for Tor.pdf` | 21 | 1–19 | 3,599,493 | `b48d4ab7c840268b4810605922633c56f11a7df5929050fb964de26e33f29551` |
| SRC-102 | `forensics/SSD Forensics 2014.pdf` | 23 | 1–19 | 1,720,247 | `905c0ffb0c5e930a25c58b8bd8e62020df90755b8b03e0280ab27f7541d81b6d` |
| SRC-103 | `linux/Linux iptables Pocket Reference.pdf` | 97 | 1–35, 51–63 | 1,519,079 | `ef69b001967ffa3c8d02c24b0d16819d3a6637906573b80a230e4313bf432d8a` |
| SRC-104 | `network/Application-Layer Routing Attacks on Tor.pdf` | 2 | 1–2 | 163,283 | `faa2bbbc3f016a91f7cd972d6a4503ffa779c81d9c45cd59750e9ccd807f1428` |
| SRC-105 | `web/RBP_a website fingerprinting obfuscation method against intelligent fingerprinting attacks.pdf` | 15 | 1–15 | 1,513,342 | `7d31993cb2eed2dafa8970cbb2c61d8afca981f7666e0a7830bbd763ffa11c36` |
| SRC-106 | `cryptography/Side Channel Cryptanalysis of Product Ciphers.pdf` | 15 | 1–15 | 205,101 | `815908ec730fd414504efa73b48ac0e1f81cadebdb11b4699f3a0f2751efb726` |

The selected pages are partial inspections. Even where all pages of a short paper were extracted, the batch does not claim to validate the paper's underlying experiments or reproduce its results.

## 2. Source-specific extraction records

### EX-153 — Firewall rule order and policy complexity affect packet-processing cost

- **Source:** SRC-097, Ramy K. Khalil, Fayez W. Zaki, Mohamed M. Ashour and Mohamed A. Mohamed, “A Study of Network Security Systems.”
- **Location:** PDF pp. 2–3.
- **Knowledge type:** Principle; performance constraint.
- **Source content:** The paper describes firewall policy as an ordered list of packet rules, with the first matching rule determining the action. It states that processing time increases as policies become larger and more complex.
- **Context:** The paper's 2010 discussion of network firewalls and Microsoft ISA Server.
- **Decision / action:** Consider rule ordering and policy complexity when assessing firewall processing performance.
- **Rationale:** The paper connects larger rule sets and additional firewall functions with packet-processing delay and network bottlenecks.
- **Boundaries:** The source's technical environment is historical; it does not establish current firewall implementation behavior or a universal rule-optimization method.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-154, EX-171–EX-173.

### EX-154 — Security inspection can become an availability bottleneck

- **Source:** SRC-097.
- **Location:** PDF pp. 2, 10.
- **Knowledge type:** Failure mode; trade-off; design observation.
- **Source content:** The paper states that when a security solution cannot process incoming traffic fast enough, packets may pass without inspection or accumulate in a queue. It concludes that functional parallelism can scale packet inspection, while performance remains dependent on the number of integrated functions and firewall rules.
- **Context:** Experimental comparison of standalone and parallel Microsoft ISA 2006 firewall arrangements, with a fixed 3,000-rule policy and generated traffic.
- **Decision / action:** Evaluate security-function load and throughput together; do not assume that a correct rule policy alone guarantees availability or inspection coverage.
- **Rationale:** A firewall that cannot keep pace may introduce delay, data loss or inspection gaps.
- **Boundaries:** The paper's performance results are tied to its 2010 hardware/software setup and test conditions. They are not a current product comparison or universal architecture recommendation.
- **Evidence status:** Direct source statement with bounded analyst implication.
- **Cross-references:** EX-153, EX-171–EX-173.

### EX-155 — A time-delay attack can disrupt control without changing packet contents

- **Source:** SRC-098, Xin Lou, Cuong Tran Huu, Rui Tan, David K. Y. Yau and Zbigniew T. Kalbarczyk, “Assessing and Mitigating Impact of Time Delay Attack against Cyber-Physical Systems.”
- **Location:** PDF pp. 1, 3.
- **Knowledge type:** Threat model; distinction.
- **Source content:** The paper models an adversary delaying packetized control data by a number of time slots. The packet contents are not modified; the arrival time is changed. It identifies compromised routers and communication-channel jamming as possible ways to introduce delay.
- **Context:** Discrete-time cyber-physical control systems, with the paper's examples centered on power systems.
- **Decision / action:** Include packet timing and communication latency in the threat model, not only payload integrity.
- **Rationale:** Control actions depend on timely delivery; a delayed but unmodified command can still affect system behavior.
- **Boundaries:** The paper assumes synchronized controller/actuator clocks so the delay can be measured. The case where the delay is unknown is left for future work.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-156–EX-158, EX-174–EX-175.

### EX-156 — Stability is necessary for safety, but does not establish safety

- **Source:** SRC-098.
- **Location:** PDF pp. 1, 3.
- **Knowledge type:** Criterion; conceptual distinction.
- **Source content:** The paper distinguishes stability, where system state remains bounded under bounded disturbances, from safety, where state remains within a specified safe range. It states that an unstable system must be unsafe, while a stable system may still be unsafe.
- **Context:** The paper's joint stability-safety assessment for linear time-invariant control systems.
- **Decision / action:** Do not treat a stability result alone as proof that a system remains within its engineered safety limits.
- **Rationale:** Stability describes boundedness; safety imposes an additional quantitative operating range.
- **Boundaries:** The paper uses a BIBO-stability definition and system-specific safety limits; it does not define a universal safety threshold for all CPS.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-155, EX-157–EX-158.

### EX-157 — Separate stability and safety assessment to reduce state-space complexity

- **Source:** SRC-098.
- **Location:** PDF pp. 1–2, 5, 8.
- **Knowledge type:** Method; model design; evaluation criterion.
- **Source content:** The paper proposes offline simulation and Monte Carlo sampling to generate safety-labelled operating points, then uses a machine-learning classifier for online safety assessment. It combines this with a stability classifier in a tandem structure: instability is treated as unsafe; otherwise, a separate safety classification is performed.
- **Context:** The paper's AGC power-grid study and a thermal power-plant control example.
- **Decision / action:** Where full enumeration of a high-dimensional continuous state space is infeasible, the paper's proposed method uses sampled simulation data and a trained classifier, while retaining a separate stability check.
- **Rationale:** The authors identify exponential state-space growth as a barrier to online transient simulation and use the tandem structure to reduce false negatives in unsafe-state detection.
- **Boundaries:** The approach depends on a high-fidelity simulator, training data and the studied system model. The paper's reported error rates and latency are specific to its evaluation.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-156, EX-158.

### EX-158 — Prefer parameter adjustment before load shedding in the studied AGC mitigation

- **Source:** SRC-098.
- **Location:** PDF pp. 1, 8–11.
- **Knowledge type:** Mitigation strategy; trade-off.
- **Source content:** The paper proposes a two-tiered mitigation: tune the AGC control gain first to restore safety, and shed load only if gain tuning is insufficient.
- **Context:** Automatic generation control in the paper's 37-bus power-grid simulations.
- **Decision / action:** In the studied AGC model, attempt gain tuning before load shedding.
- **Rationale:** The paper states that load shedding adversely affects customers and should be avoided where possible.
- **Boundaries:** This is a model-specific research proposal, not an operational procedure for a real power grid or a universal CPS mitigation hierarchy.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-155–EX-157.

### EX-159 — GnuPG supports both message protection and authenticity checks

- **Source:** SRC-099, Neal H. Walfield, *An Advanced Introduction to GnuPG*, dated August 18, 2017.
- **Location:** PDF pp. 2, 9–10.
- **Knowledge type:** Concept; security property.
- **Source content:** The author describes GnuPG as an implementation of OpenPGP used for encryption and authentication. The source also describes signatures being used to verify software integrity, including operating-system updates, commits and package-upload authorization.
- **Context:** OpenPGP use in email, software distribution and organizational workflows.
- **Decision / action:** Distinguish confidentiality through encryption from authenticity/integrity checks through signatures.
- **Rationale:** The source describes both private communication and verification of software copies or authorized actions.
- **Boundaries:** The book is an advanced introduction, not a complete reference manual; the sampled text is from a 2017 work.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-160–EX-162, EX-179–EX-180.

### EX-160 — OpenPGP's usability and protocol properties must be treated as explicit trade-offs

- **Source:** SRC-099.
- **Location:** PDF pp. 11–13.
- **Knowledge type:** Limitation; trade-off; unresolved issue.
- **Source content:** The author identifies usability, deniability and forward secrecy as three major criticisms of OpenPGP. The sampled discussion explains that authentication choices can create usability demands; the forward-secrecy subsection in the inspected pages is not developed beyond its heading/question.
- **Context:** The author's 2017 comparison of OpenPGP with modern real-time messaging protocols.
- **Decision / action:** Do not assume that encryption alone provides deniability, forward secrecy or an easy user experience.
- **Rationale:** The source contrasts OpenPGP's decentralized model with real-time protocols that can negotiate parameters and implement forward secrecy.
- **Boundaries:** The sampled pages do not fully resolve each criticism. The work contains draft-like and incomplete material; no stronger conclusion is inferred from the headings.
- **Evidence status:** Direct source statement plus explicit gap.
- **Cross-references:** EX-161–EX-162.

### EX-161 — Security interaction should reflect the user's threat model

- **Source:** SRC-099.
- **Location:** PDF pp. 100–101.
- **Knowledge type:** Design principle; trade-off.
- **Source content:** The author proposes different user profiles, from very strong security to privacy-preserving use, with different defaults and confirmation requirements. The source warns that excessive prompts can lead to habituation and users clicking through dialogs without reading them.
- **Context:** Design of a mail user agent integrating GnuPG.
- **Decision / action:** Match defaults and interruptions to a stated threat model; preserve clear security status while avoiding needless prompts.
- **Rationale:** The author argues that users with higher security requirements may accept more interaction, while unnecessary dialogs can reduce security by training users to dismiss warnings.
- **Boundaries:** These are the author's design recommendations for a mail user agent, not a universal UX standard or evidence from a controlled user study.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-159–EX-162.

### EX-162 — Message verification requires more than a valid signature

- **Source:** SRC-099.
- **Location:** PDF pp. 110–112.
- **Knowledge type:** Verification criterion; failure mode.
- **Source content:** The author recommends conservative handling of message formats and distinguishes encryption from authentication. The inspected pages state that verification should check whether the signing key is verified, whether the sender's From address matches a verified user ID, and whether the embedded signature timestamp is consistent with the message timestamp.
- **Context:** Reading signed or encrypted email in a GnuPG-enabled mail user agent.
- **Decision / action:** Do not display a message as authenticated based only on a cryptographic signature; validate the signer identity and relevant message context.
- **Rationale:** The author discusses replay and mimicry risks, including reuse of a validly signed message with a changed sender or recipient context.
- **Boundaries:** Mailing lists may rewrite From headers and cause false failures. The source does not provide a universal solution for every mail transport transformation.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-159–EX-161.

### EX-163 — Tor bridge blocking combines protocol identification and active scanning

- **Source:** SRC-100, Arun Dunna, Ciarán O'Brien and Phillipa Gill, “Analyzing China’s Blocking of Unpublished Tor Bridges.”
- **Location:** PDF pp. 1–4.
- **Knowledge type:** Threat observation; measurement result.
- **Source content:** The study reports that China's Great Firewall used deep packet inspection and active probing to identify Tor bridge relays. In the 2018 study, blocking was observed at the IP-address level and lasted about 12 hours.
- **Context:** Measurements from a client vantage point in China and bridge relays deployed in the United States, Canada and the United Kingdom.
- **Decision / action:** Treat censorship and bridge reachability as dynamic network conditions requiring repeated measurement.
- **Rationale:** The paper compares its observations with earlier studies and notes changes in blocking behavior over time.
- **Boundaries:** Results are tied to the study's vantage points, relay deployment and 2018 conditions; they are not a current global measurement.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-164–EX-167, EX-174–EX-178.

### EX-164 — Censorship measurements and circumvention effectiveness are time-dependent

- **Source:** SRC-100.
- **Location:** PDF pp. 1–2, 5–6.
- **Knowledge type:** Evaluation boundary; operational observation.
- **Source content:** The authors report that the Great Firewall's blocking and scanning behavior changed across the 2012, 2015 and 2018 studies. They evaluate pluggable transports and discuss bridge availability as an ongoing arms race.
- **Context:** A bounded 2018 study of Tor public relays and unpublished bridges.
- **Decision / action:** Preserve measurement date, vantage point and deployment assumptions when interpreting censorship or circumvention results.
- **Rationale:** The paper explicitly notes that both Tor and the censor evolve, making the target a moving measurement problem.
- **Boundaries:** This record deliberately omits operational scanner-identification and evasion steps. The inspected paper does not establish present-day effectiveness.
- **Evidence status:** Direct source statement with safety-bounded summary.
- **Cross-references:** EX-163, EX-174–EX-175.

### EX-165 — Location-dependent Tor guard selection can leak probabilistic client information

- **Source:** SRC-101, Hans Hanley, Yixin Sun, Sameer Wagh and Prateek Mittal, “DPSelect: A Differential Privacy Based Guard Relay Selection Algorithm for Tor,” *Proceedings on Privacy Enhancing Technologies*, 2019(2), pp. 166–186.
- **Location:** PDF pp. 1–4.
- **Knowledge type:** Threat model; privacy failure mode.
- **Source content:** The paper argues that guard-selection algorithms which bias relay choice based on client location can reveal probabilistic information about a client's autonomous system (AS). Repeated observations can make a client easier to fingerprint.
- **Context:** Analysis of Tor guard selection and AS-level network adversaries.
- **Decision / action:** Evaluate relay-selection designs for information leaked through repeated choices, not only their resilience to routing attacks.
- **Rationale:** The paper identifies a trade-off between selecting relays resilient to BGP hijacks and preserving randomness in client guard selection.
- **Boundaries:** The primary analysis uses October 2017 Tor consensus and CAIDA topology data, with a focus on the top 93 client ASes.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-163–EX-164, EX-166–EX-167.

### EX-166 — Worst-case privacy loss and repeated observations require explicit metrics

- **Source:** SRC-101.
- **Location:** PDF pp. 4–6.
- **Knowledge type:** Measurement criterion; mathematical property.
- **Source content:** The paper uses Shannon entropy, min-entropy, guessing entropy and Max-Divergence to examine privacy leakage. It explains that Max-Divergence composes across repeated selections, making it useful for bounding worst-case leakage over time.
- **Context:** The paper's analysis of Counter-RAPTOR guard selection.
- **Decision / action:** Do not rely only on average-case entropy when the concern is worst-case client fingerprinting after repeated observations.
- **Rationale:** The paper reports that worst-case behavior can be substantially worse than the average and that repeated selections accumulate information.
- **Boundaries:** The metrics and numerical results depend on the paper's adversary model, data and guard-selection assumptions.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-165, EX-167.

### EX-167 — Differentially private relay selection bounds leakage but retains a resilience trade-off

- **Source:** SRC-101.
- **Location:** PDF pp. 11–16.
- **Knowledge type:** Design strategy; trade-off; evaluation result.
- **Source content:** DPSelect uses the exponential mechanism to place a worst-case bound on its Max-Divergence parameter. The paper reports an 83% decrease in worst-case Max-Divergence relative to Counter-RAPTOR for its October 2017 evaluation, while reporting comparable but slightly lower resilience to BGP hijack attacks.
- **Context:** Comparison of Vanilla Tor, Counter-RAPTOR and DPSelect using 2017 Tor consensus/topology data and Shadow emulation.
- **Decision / action:** Evaluate privacy leakage, routing-attack resilience and performance together when considering client-location-dependent relay selection.
- **Rationale:** A relay-selection change can improve one security property while weakening another.
- **Boundaries:** The reported bound and performance are specific to the paper's parameter choices and 2017 evaluation; they are not a current Tor deployment guarantee.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-165–EX-166.

### EX-168 — SSD write-blocking does not stop internal TRIM and garbage-collection behavior

- **Source:** SRC-102, Yuri Gubanov and Oleg Afonin, *SSD Forensics 2014: Recovering Evidence from SSD Drives: Understanding TRIM, Garbage Collection and Exclusions*.
- **Location:** PDF pp. 3–4, 8.
- **Knowledge type:** Forensic constraint; failure mode.
- **Source content:** The authors explain that TRIM can trigger SSD controller cleanup after file deletion, formatting or partition deletion. They warn that a write-blocking imaging device does not stop an SSD from continuing its internal cleanup process once TRIM has been issued.
- **Context:** Forensic acquisition of SSD media.
- **Decision / action:** Do not assume write-blocking alone preserves deleted SSD data; consider the drive's internal state and acquisition conditions.
- **Rationale:** The source describes controller-side garbage collection as independent of the external write-blocking device.
- **Boundaries:** The paper is dated 2014 and describes SSD technology and examples from that period. It is not a current vendor compatibility guide.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-169–EX-170.

### EX-169 — TRIM behavior depends on the entire storage path

- **Source:** SRC-102.
- **Location:** PDF pp. 4–6, 12–16.
- **Knowledge type:** Environment dependency; exception.
- **Source content:** The source describes TRIM as dependent on operating-system support, filesystem, interface, SSD controller and firmware. It lists historical exceptions involving older operating systems, non-NTFS filesystems, external USB enclosures, NAS and RAID configurations.
- **Context:** Interpreting whether deleted SSD data may have been discarded.
- **Decision / action:** Establish the actual host, filesystem, interface and device configuration before drawing conclusions about TRIM or recoverability.
- **Rationale:** The source shows that the command may not be issued or supported at every layer of the storage chain.
- **Boundaries:** The compatibility examples are from 2014 and must not be used as a current OS/device support matrix.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-168, EX-170.

### EX-170 — SSD evidence recovery is device-dependent, and some logical remnants differ from erased flash pages

- **Source:** SRC-102.
- **Location:** PDF pp. 18–19.
- **Knowledge type:** Exception; forensic limitation.
- **Source content:** The authors distinguish SSD page and erase-block behavior and discuss small-file remnants, NTFS MFT-resident content and the effect of DRAT/DZAT. They note that data may physically remain while being inaccessible through standard acquisition commands.
- **Context:** Forensic recovery from SSDs after deletion or TRIM.
- **Decision / action:** Do not infer physical erasure solely from standard read results, or infer recoverability solely from physical persistence; distinguish logical accessibility from physical media state.
- **Rationale:** SSD controller behavior, block allocation and deterministic post-TRIM read semantics affect what an examiner can acquire.
- **Boundaries:** The source's size thresholds and device examples are model-dependent 2014 observations, not universal SSD behavior.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-168–EX-169.

### EX-171 — iptables separates packet-processing tables from packet-flow chains

- **Source:** SRC-103, Gregor N. Purdy, *Linux iptables Pocket Reference*, first edition, 2004.
- **Location:** PDF pp. 6–10.
- **Knowledge type:** Architecture; conceptual distinction.
- **Source content:** The source describes iptables as the user-space command for configuring Netfilter. Tables group processing functions such as filtering, NAT and packet mangling; chains correspond to packet-flow hook points such as PREROUTING, INPUT, FORWARD, OUTPUT and POSTROUTING.
- **Context:** Linux kernel 2.4 and most of 2.6, with iptables version 1.2.7a.
- **Decision / action:** Identify the packet's path and intended processing function before reasoning about where a rule is applied.
- **Rationale:** Tables and chains represent different dimensions of packet processing; the source cautions against treating them as the same thing.
- **Boundaries:** The source is a 2004 reference for historical kernel/tool versions, not current Linux firewall guidance.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-172–EX-173, EX-153–EX-154.

### EX-172 — Rule order and chain policy determine how unmatched packets are handled

- **Source:** SRC-103.
- **Location:** PDF pp. 10–14.
- **Knowledge type:** Procedure; decision rule.
- **Source content:** Rules are traversed in order. Each rule's match criteria determine whether it applies; if no rule matches, the built-in chain's policy is applied. The source notes that built-in chain policies are ACCEPT or DROP and describes packet and byte counters for matching rules.
- **Context:** The historical iptables packet-filtering model.
- **Decision / action:** When reviewing a ruleset, inspect order, match conditions and end-of-chain policy together.
- **Rationale:** A rule's effect depends on both its position in the chain and the policy applied when no earlier rule matches.
- **Boundaries:** The source documents an old iptables version and does not establish how current nftables-based systems should be configured.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-171, EX-173, EX-153.

### EX-173 — Connection tracking adds stateful context to packet decisions

- **Source:** SRC-103.
- **Location:** PDF pp. 14–15, 32–34.
- **Knowledge type:** Concept; dependency.
- **Source content:** The source describes connection tracking as a way to associate related packets and connections, including protocols whose control and data connections are separate. It also describes NAT behavior using connection-tracking information so packets belonging to a connection remain associated with the same destination.
- **Context:** Stateful packet filtering and network address translation in the historical Netfilter/iptables model.
- **Decision / action:** Distinguish stateless packet matching from decisions that depend on tracked connection state.
- **Rationale:** Connection state supplies context that cannot be inferred from an individual packet alone.
- **Boundaries:** Version-specific descriptions; current firewall implementations and commands require separate verification.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-171–EX-172.

### EX-174 — Application-layer denial-of-service controls can become a routing-attack surface

- **Source:** SRC-104, Katharina Kohls and Christina Pöpper, “Poster: Application-Layer Routing Attacks on Tor.”
- **Location:** PDF pp. 1–2.
- **Knowledge type:** Threat model; design tension.
- **Source content:** The poster describes a research concept in which Tor entry-relay denial-of-service mitigation behavior can affect which guard a client uses, creating a potential route through an adversary-controlled area. The work distinguishes this application-layer mechanism from earlier network- and transport-layer routing attacks.
- **Context:** A two-page research poster about Tor's then-current DoS mitigation subsystem.
- **Decision / action:** Review security controls for secondary effects on routing, availability and user selection behavior, not only their intended abuse-prevention function.
- **Rationale:** A control intended to reject abusive connection behavior can influence subsequent client path selection.
- **Boundaries:** This is a preliminary research poster. Operational triggering details are intentionally not reproduced; the source does not establish a complete or current attack demonstration.
- **Evidence status:** Direct source statement, summarized at a defensive level.
- **Cross-references:** EX-163–EX-167, EX-175.

### EX-175 — The application-layer Tor routing study identifies unresolved validation challenges

- **Source:** SRC-104.
- **Location:** PDF p. 2.
- **Knowledge type:** Limitation; evidence-quality criterion.
- **Source content:** The authors describe their results as preliminary and list open challenges involving attacker capabilities, guard-set behavior and the experimental setup. They state that further experiments are needed to understand the impact.
- **Context:** The authors' minimal private Tor test network and early-stage experiments.
- **Decision / action:** Treat the work as a threat hypothesis and preliminary experiment, not as a mature operational assessment.
- **Rationale:** The poster itself describes the next steps as necessary to establish the behavior more fully.
- **Boundaries:** Two-page poster; limited test topology; no production-scale validation in the inspected source.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-174, EX-163–EX-164.

### EX-176 — Website fingerprinting can infer visited sites from encrypted traffic metadata

- **Source:** SRC-105, Tao Luo, LiangMin Wang, ShangNan Yin, Hao Shentu and Hui Zhao, “RBP: a website fingerprinting obfuscation method against intelligent fingerprinting attacks,” *Journal of Cloud Computing* (2021), 10:29.
- **Location:** PDF pp. 1–4.
- **Knowledge type:** Threat model; privacy failure mode.
- **Source content:** The paper describes website fingerprinting as passive traffic analysis that uses packet features such as size, direction and timing to infer the website visited, including when the traffic is carried over an anonymity network.
- **Context:** The paper's Tor and edge-computing website-fingerprinting model.
- **Decision / action:** Treat encryption of payload contents as distinct from hiding traffic patterns and metadata.
- **Rationale:** The attack uses observable traffic characteristics rather than decrypting the application payload.
- **Boundaries:** The threat model and results are tied to the paper's datasets and classifier setup.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-163–EX-167, EX-177–EX-178.

### EX-177 — RBP uses time sampling and bidirectional padding to alter traffic features

- **Source:** SRC-105.
- **Location:** PDF pp. 1–3, 6–7.
- **Knowledge type:** Defensive strategy; mechanism.
- **Source content:** The paper proposes Random Bidirectional Padding (RBP), combining time sampling with random dummy-packet padding in both directions to obscure inter-arrival-time and packet-sequence features.
- **Context:** The paper's proposed defense against passive website-fingerprinting classifiers.
- **Decision / action:** When evaluating a traffic-obfuscation defense, examine which features it changes and whether both traffic directions are considered.
- **Rationale:** The authors argue that bidirectional randomization can make traffic distributions less distinctive across visits.
- **Boundaries:** This is the authors' proposed defense; the extraction does not establish independent deployment or current effectiveness.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-176, EX-178.

### EX-178 — Traffic-obfuscation effectiveness must be evaluated with bandwidth, delay and scenario-specific metrics

- **Source:** SRC-105.
- **Location:** PDF pp. 10–13.
- **Knowledge type:** Evaluation criterion; trade-off; limitation.
- **Source content:** In the paper's evaluation, RBP reports 270% bandwidth overhead and no delay overhead for real packets. Its closed-world and open-world results differ, and the paper compares it with WTF-PAD and TAMARAW using classifier accuracy, TPR, FPR and F1.
- **Context:** The paper's Tor dataset and tested CUMUL, TF and DF classifiers.
- **Decision / action:** Evaluate privacy defenses across realistic threat scenarios and report both privacy effectiveness and operational overhead.
- **Rationale:** A defense that reduces classifier accuracy may still impose substantial bandwidth cost or behave differently in open-world settings.
- **Boundaries:** The results are specific to the authors' dataset and evaluation; the paper itself notes dataset scale and model limitations. The 270% overhead is not a universal property of RBP.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-176–EX-177.

### EX-179 — Cryptographic implementations can leak information beyond the mathematical algorithm

- **Source:** SRC-106, John Kelsey, Bruce Schneier, David Wagner and Chris Hall, “Side Channel Cryptanalysis of Product Ciphers.”
- **Location:** PDF pp. 1–3.
- **Knowledge type:** Concept; threat model.
- **Source content:** The authors distinguish analysis of a cryptographic primitive as a mathematical object from analysis of its concrete implementation. They define side-channel attacks as using additional information leaked by an implementation and discuss timing, power consumption and processor-state information.
- **Context:** Historical research examples involving IDEA, RC5 and DES product ciphers.
- **Decision / action:** Do not treat mathematical strength as a complete assessment of an implementation; consider observable implementation behavior.
- **Rationale:** An implementation may expose information not represented in the abstract cipher model.
- **Boundaries:** The source is historical and its examples concern older ciphers and implementation environments; it is not a current cryptographic implementation standard.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-159–EX-162, EX-180.

### EX-180 — Even weak implementation correlations can matter to cryptographic assurance

- **Source:** SRC-106.
- **Location:** PDF pp. 12–13.
- **Knowledge type:** Judgment criterion; implementation limitation.
- **Source content:** The authors conclude that side-channel information can be small or noisy and still be useful in cryptanalysis. They argue that implementers should take care to avoid observable correlations between external measurements and internal cryptographic values.
- **Context:** The paper's historical theoretical and experimental analysis of product ciphers.
- **Decision / action:** Include implementation leakage in cryptographic assurance and testing, rather than evaluating only the abstract algorithm.
- **Rationale:** The source argues that implementation data can undermine the assumptions of a mathematical-only analysis.
- **Boundaries:** The paper does not provide a modern countermeasure catalogue or a current standard for side-channel evaluation.
- **Evidence status:** Direct source statement.
- **Cross-references:** EX-179, EX-159–EX-162.

## 3. Knowledge audit

| Knowledge area | What the inspected pages support | Evidence |
|---|---|---|
| Firewall policy and performance | Ordered first-match rules, policy complexity, inspection throughput and parallel processing trade-offs | EX-153–EX-154 |
| Cyber-physical system security | Delay attacks can alter control timing without altering packet content; stability and safety are distinct | EX-155–EX-158 |
| OpenPGP / GnuPG | Encryption, authentication, software signing, key verification, message context and threat-model-sensitive UX | EX-159–EX-162 |
| Tor censorship | DPI, active probing and changing bridge-blocking behavior in a bounded 2018 study | EX-163–EX-164 |
| Privacy-preserving relay selection | Location-dependent guard selection can leak client information; worst-case privacy metrics and differential privacy bound trade-offs | EX-165–EX-167 |
| SSD forensics | TRIM/garbage collection, interface/OS dependencies, and device-specific recoverability limitations | EX-168–EX-170 |
| Linux packet filtering | Netfilter tables, chains, hooks, ordered rules, policies and connection tracking in an older iptables version | EX-171–EX-173 |
| Tor application-layer routing | DoS mitigation can have secondary routing effects; the source is preliminary and incomplete | EX-174–EX-175 |
| Website fingerprinting defense | Encrypted traffic metadata remains classifiable; RBP proposes bidirectional padding with bandwidth/delay trade-offs | EX-176–EX-178 |
| Cryptographic implementation leakage | Side-channel information can undermine assumptions based only on the abstract primitive | EX-179–EX-180 |

## 4. Decision-point map

| Decision point | Cue / question | Source-supported response | Evidence and boundary |
|---|---|---|---|
| Firewall throughput | Can the device inspect the incoming traffic rate without queueing or dropping inspection? | Evaluate policy complexity and integrated-function load alongside throughput; test the actual architecture. | EX-153–EX-154; ISA 2006 experiment, not current product guidance |
| CPS timing | Is control data arriving later than the system can tolerate? | Include timing in the threat model; distinguish delayed data from altered data. | EX-155; synchronized-clock assumption |
| CPS safety | Is the system stable and also within its safe operating range? | Assess stability and safety separately. | EX-156–EX-157; system-specific limits |
| CPS mitigation | Can safety be restored by parameter tuning? | In the studied AGC model, tune gain before considering load shedding. | EX-158; not an operational grid procedure |
| Email security | Does the user need confidentiality, authentication, deniability or forward secrecy? | State the threat model and do not infer one property from another. | EX-159–EX-161; sampled 2017 text leaves some issues unresolved |
| Message authenticity | Does the signer key match the sender and message context? | Check verified key identity, sender field and timestamp; handle ambiguous formats conservatively. | EX-162; mailing-list rewriting is a known caveat |
| Tor censorship | Is the observation current and tied to a relevant vantage point? | Preserve date, location and measurement method; repeat measurement as conditions change. | EX-163–EX-164 |
| Tor guard selection | Does a location-dependent choice reveal information over repeated observations? | Measure worst-case as well as average privacy leakage and account for composition. | EX-165–EX-167; 2017 evaluation |
| SSD acquisition | Was TRIM issued through the complete storage path? | Establish host, filesystem, interface, controller and firmware before interpreting recoverability. | EX-168–EX-170; 2014 compatibility claims |
| Firewall rules | Where in packet flow should a decision apply, and what happens if no rule matches? | Identify table, hook/chain, order and end-of-chain policy. | EX-171–EX-173; historical iptables |
| Tor resilience | Could a defensive DoS control affect client path selection? | Review secondary effects on availability and route selection; treat the poster as preliminary. | EX-174–EX-175 |
| Traffic privacy | Can an observer infer site identity from encrypted traffic patterns? | Evaluate metadata exposure and defense overhead in the relevant scenario. | EX-176–EX-178 |
| Cryptographic assurance | Does the implementation leak information correlated with internal state? | Assess implementation behavior, not only mathematical primitive properties. | EX-179–EX-180; historical ciphers |

## 5. What-if probes

1. **Firewall:** What if a firewall policy is logically correct but packet-processing capacity is insufficient? The paper identifies queue growth or packets passing without inspection as possible failure modes (EX-154).
2. **CPS:** What if the control packet is authentic and unmodified but arrives late? The source treats timing as a distinct attack variable (EX-155).
3. **CPS:** What if a system is stable but its state lies outside the engineered safe range? Stability alone does not establish safety (EX-156).
4. **CPS mitigation:** What if control-gain tuning is insufficient? The studied AGC model proceeds to load shedding, while recognizing customer impact (EX-158).
5. **GnuPG:** What if a signed message uses a valid key but the sender identity or message timestamp does not match? Signature validity alone is insufficient for the author's message-authentication check (EX-162).
6. **Tor censorship:** What if the blocking behavior changes after a study's observation window? The paper warns that censor and circumvention behavior evolve (EX-164).
7. **Tor guard selection:** What if a relay-selection policy improves BGP resilience but makes client choices more predictable over time? Privacy leakage must be evaluated alongside routing resilience (EX-165–EX-167).
8. **SSD forensics:** What if a write blocker is attached after TRIM has already been issued? It does not stop controller-side cleanup (EX-168).
9. **iptables:** What if no rule matches a packet? The built-in chain policy determines the outcome (EX-172).
10. **Website privacy:** What if payload encryption remains intact but packet timing and direction are visible? Website fingerprinting may still infer the visited site (EX-176).
11. **Cryptography:** What if the cipher is mathematically sound but its implementation leaks timing or power information? The implementation remains exposed to a different class of analysis (EX-179–EX-180).

## 6. Cross-source relationships and tensions

- **Confidentiality is not metadata privacy:** GnuPG protects message content and signatures, while website fingerprinting and Tor studies show that traffic patterns and network paths may still reveal information (EX-159–EX-167, EX-176–EX-178).
- **Security enforcement is not unlimited availability:** firewall inspection, rule complexity and additional functions can create throughput bottlenecks (EX-153–EX-154); CPS control timing creates a separate availability/safety concern (EX-155–EX-158).
- **A defensive control can create a new attack surface:** Tor DoS mitigation is intended to reject abusive activity, but the poster describes possible secondary effects on guard selection (EX-174–EX-175).
- **Average privacy is not worst-case privacy:** DPSelect distinguishes average behavior from worst-case leakage and composes information loss over repeated selections (EX-165–EX-167).
- **Logical deletion is not necessarily physical erasure:** SSD TRIM, garbage collection and read semantics make recoverability dependent on device state and acquisition path (EX-168–EX-170).
- **Packet rules are not connection state:** iptables rules may match individual packet fields, while connection tracking supplies context across related packets (EX-171–EX-173).
- **Cryptographic validity is not complete message authenticity:** a signature must be associated with the correct sender identity and message context (EX-162); abstract algorithm strength does not eliminate implementation leakage (EX-179–EX-180).
- **Privacy defenses impose costs:** RBP reports bandwidth overhead while claiming no delay overhead for real packets; DPSelect reports a trade-off between privacy leakage and routing resilience (EX-167, EX-178).

These are analyst cross-source relationships, not claims that the sources share one system or one universal procedure.

## 7. Source limits, unresolved gaps and handling

- None of the ten source PDFs was read cover to cover. The inspected ranges are listed in §1.
- SRC-097 is a 2010 firewall-performance paper using Microsoft ISA 2006 and a historical test setup.
- SRC-098 is a research model and simulation study; its assumptions include synchronized clocks and a high-fidelity simulator.
- SRC-099 is a 2017 advanced introduction. The sampled text identifies OpenPGP criticisms but does not fully develop all of them.
- SRC-100 is a bounded censorship measurement study; its findings are tied to its 2018 vantage points and network conditions.
- SRC-101 uses 2017 Tor consensus/topology data and a specific AS-level adversary model.
- SRC-102 is a 2014 vendor research paper; storage behavior and support claims require current device-specific verification.
- SRC-103 is a 2004 pocket reference for iptables 1.2.7a and Linux kernel 2.4/most 2.6; it is historical, not current configuration guidance.
- SRC-104 is a two-page preliminary poster; its attack concept and results are not a complete or production-validated study.
- SRC-105 is a 2021 paper with dataset- and classifier-specific evaluation; its reported overheads are not universal.
- SRC-106 is historical side-channel research on older product ciphers; it is not a current implementation standard.
- The catalogue README does not state a licence. SRC-099 identifies CC BY 4.0 in its inspected front matter; SRC-105 includes Springer Nature terms on PDF p. 15. Other rights remain unresolved. This report stores only derived summaries and page pointers, not source chapters or full extracted text.
- Offensive or circumvention procedures are not reproduced. The Tor attack material is represented at a defensive threat-model and evidence-quality level.

## 8. Batch 11 final status

- Ten sources retrieved and SHA-256-verified: **10/10** in run [48013243694](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48013243694).
- Accepted P2 records: **28**, EX-153–EX-180; P2 PASS in run [48015337676](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48015337676).
- P3 PASS for 71 partially inspected PDFs / EX-001–EX-180 in run [48016252720](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48016252720).
- Final corrected P4 PASS for the same basis in run [48017948361](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48017948361).
- P4 taxonomy: 70 cognitive demands; 67 source-specific branches and two cross-source synthesis branches, 69 total.
- Missing judges: **none** in the final P2/P3/P4 gates. Majority voting: **prohibited**.
- The first Batch 11 P4 PASS in run 48017363783 was superseded after duplicate domain-summary entries were removed; the corrected model passed fresh independent validation in run 48017948361.
- New Execution Batch 2 / repository Batch 11 is **COMPLETE** for the inspected sample. The complete 649-PDF catalogue remains in progress; 578 PDFs remain outside the partial-inspection sample.
- No PDF was read cover to cover.
