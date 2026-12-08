# Cybersecurity Kit — P2 Extraction Batch 10

- **Phase:** P2 — Extract
- **Batch:** `kb-inspection-10-ten-materials`
- **Status:** BATCH 10 COMPLETE — P2, P3 and final corrected P4 gates PASS for 61 PDFs / EX-001–EX-152
- **Successful Actions inspection run:** [48006756509](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48006756509)
- **Validation job:** PASS
- **Inspection job:** PASS
- **Artifact:** `cybersecurity-kb-inspection-batch-06`, ID `16144270102`, 226,862 bytes
- **Artifact digest:** `sha256:854574512dd8f4416f1a62476ced9d240b3ae49c4427b7a6146ca3c523eeb1a5`
- **Artifact created:** 2026-12-08 06:59:44 UTC; **expires:** 2026-12-09 06:59:44 UTC
- **Transfer:** readable one-day artifact containing page-indexed text and metadata only. No source PDFs were uploaded or committed.
- **Source boundary:** upstream `Mr-Infect/cyber-security-books`, branch `master`; upstream catalogue remains read-only.
- **Accepted prior basis:** 51 partially inspected PDFs / EX-001–EX-129. P2 PASS run `48000000463`; P3 PASS run `48000471431`; P4 PASS run `48000883909`.
- **Batch 10 additions:** ten hash-verified PDFs and 23 derived extraction records, EX-130–EX-152.
- **Important:** every PDF remains a partial inspection except the short papers explicitly inspected across all their pages. No full-book reading is claimed.

## 1. Verified source coverage

All ten SHA-256 values below were checked by the Actions inspection runner against the target manifest LFS OIDs. The artifact metadata records the actual page count and exact inspected page ranges.

| ID | Manifest line | Category | Exact upstream path | PDF pages | Inspected PDF pages | Bytes | Verified SHA-256 / manifest OID |
|---|---:|---|---|---:|---|---:|---|
| SRC-087 | 10 | cryptography | `cryptography/A Introduction to Modern Cryptography.pdf` | 31 | 1–20 | 130,944 | `1d45e22df27fa62029e3f8d520b054f6c6158a7faa05f83c25b7d57572f1f5a2` |
| SRC-088 | 40 | cryptography | `cryptography/Understanding Cryptography.pdf` | 382 | 1–29 | 7,140,357 | `ddffaf5885836e670f98888b4b2d22ee1791b82cfbb097e98737996f9549ddd6` |
| SRC-089 | 42 | cybersecurity | `cybersecurity/2021-12-08-Legal-Loopholes-and-Data-for-Dollars-Report-final.pdf` | 51 | 1–35 | 8,552,860 | `3ebdcf737e96613c9ef3df1dd05b17eab1663a8330406b7ad77ca6fcd3004df9` |
| SRC-090 | 46 | cybersecurity | `cybersecurity/A Dynamic Threshold Decryption Scheme Using Bilinear Pairings.pdf` | 8 | 1–8 | 294,431 | `081b10ead13449fa3396b132451fd8f3aaf383e6a07d8ac2b57958c2e61bac4a` |
| SRC-091 | 371 | darknet | `darknet/A Model for Detecting Tor Encrypted Traffic using Supervised Machine Learning.pdf` | 15 | 1–15 | 1,497,211 | `a7b752429312aaabbd6d672978eefd54920065e262bd7705a9ffa9d963dca4c7` |
| SRC-092 | 449 | ethical-hacking | `ethical-hacking/Advanced Penetration Testing. Hacking the World’s Most Secure Networks.pdf` | 297 | 1–8, 13–25, 285–297 | 6,601,535 | `aa971f3c1841e3180b2622399a2069ed84b1e59533fde4acc4c592318429b26f` |
| SRC-093 | 491 | forensics | `forensics/A Basic Manual on the Detection And Investigation of the Laundering of Crime Proceeds Using Virtual Currencies.pdf` | 229 | 1–18, 21–38, 44–56 | 2,060,538 | `d72c7178fd5b6030ee6d6c044d1c97200887db0c76b94a489bf7b4896edc8402` |
| SRC-094 | 524 | linux | `linux/Linux Firewalls.pdf` | 338 | 1–27 | 6,328,909 | `3755a77acdb2e37a3bd7c288463808abcc8ac1a832995ae364dbd948b11bc0c4` |
| SRC-095 | 567 | network | `network/Defending Tor from Network Adversaries.pdf` | 17 | 1–17 | 2,221,113 | `234f7111e6e6083d41b7826e60a3619403297dc1c0f8de4201bf6caee6ffdb8c` |
| SRC-096 | 643 | web | `web/Anonymous_Webs_of_Trust.pdf` | 31 | 1–8, 10–31 | 2,096,953 | `2ffaacb1e01bf505744da2ee5bca513ca329a389664bfd5cace8c29bdcd8aba2` |

## 2. Source descriptions and scope boundaries

- **SRC-087 — Steven M. Bellovin, “A Introduction to Modern Cryptography” (AT&T Labs Research slides, 1 March 2003).** Inspected pages introduce cipher/key/plaintext/ciphertext relationships, block and stream ciphers, public-key cryptography, digital signatures and certificates. The slide deck's DES/AES examples are historical and are not current algorithm recommendations.
- **SRC-088 — Christof Paar and Jan Pelzl, *Understanding Cryptography: A Textbook for Students and Practitioners* (Springer, 2010).** Only the first 29 of 382 pages were inspected. The sampled section introduces symmetric cryptography, cryptanalysis, implementation and social-engineering attacks, Kerckhoffs' principle and the limits of key-length reasoning. No claims are made about the uninspected chapters.
- **SRC-089 — Carey Shenkman, Sharon Bradford Franklin, Greg Nojeim and Dhanaraj Thakur, *Legal Loopholes and Data for Dollars* (Center for Democracy & Technology, December 2021).** The report is explicitly licensed CC BY-SA 4.0 (PDF p. 2). The sampled pages describe data-broker supply chains, privacy and legal frameworks, government procurement and examples of brokered data. Its legal analysis concerns U.S. law and the period studied.
- **SRC-090 — Brian King, “A Dynamic Threshold Decryption Scheme Using Bilinear Pairings,” *International Journal of Network Security*, 17(6), 2015, pp. 771–778.** All eight pages were inspected. The paper presents a dynamic threshold-decryption construction, analyzes earlier schemes and describes the security assumptions and efficiency claims of its proposal.
- **SRC-091 — Alaeddin Almubayed, Ali Hadi and Jalal Atoum, “A Model for Detecting Tor Encrypted Traffic using Supervised Machine Learning,” *International Journal of Computer Network and Information Security*, June 2015.** All fifteen pages were inspected. The paper studies local-observer traffic classification using simulated Tor and HTTPS traces and supervised machine learning.
- **SRC-092 — Wil Allsopp, *Advanced Penetration Testing: Hacking the World’s Most Secure Networks*.** Sampled pages cover the author's APT-testing thesis and front/back matter. The book contains detailed offensive material about payload delivery, command-and-control, persistence, stealth and exfiltration. No operational attack procedures are reproduced or extracted; only high-level defensive observations and limitations are retained.
- **SRC-093 — UNODC, *Basic Manual on the Detection and Investigation of the Laundering of Crime Proceeds Using Virtual Currencies* (June 2014).** The inspected sections cover virtual-currency definitions, interfaces with traditional finance, legal context, Bitcoin background, investigative challenges and typologies. The manual is historical and jurisdictional; it is not a current legal authority or a complete investigation procedure.
- **SRC-094 — Michael Rash, *Linux Firewalls: Attack Detection and Response with iptables, psad, and fwsnort* (No Starch Press, 2007).** The inspected pages cover the book's scope, defense-in-depth, iptables, and its stated relationship to dedicated IDS tools. The tools, versions and implementation examples are historical.
- **SRC-095 — Joshua Juen, Aaron Johnson, Anupam Das, Nikita Borisov and Matthew Caesar, “Defending Tor from Network Adversaries: A Case Study of Network Path Prediction,” *Proceedings on Privacy Enhancing Technologies* (2015).** All seventeen pages were inspected. The paper compares inferred Internet paths with traceroute measurements and evaluates AS/IX-level adversaries and path-selection trade-offs.
- **SRC-096 — Michael Backes, Stefan Lorenz, Matteo Maffei and Kim Pecina, “Anonymous Webs of Trust” (conference paper, July 2010).** Pages 1–8 and 10–31 were inspected. The paper proposes zero-knowledge proofs for anonymous authentication and trust-level demonstration in certificate chains, includes a prototype and formal verification, and discusses trust/anonymity trade-offs.

## 3. Integrity and relevance exclusions

| Candidate | Manifest path | Expected / retrieved SHA-256 | Disposition |
|---|---|---|---|
| Rejected candidate 1 | `cybersecurity/A Platform for Confidentiality-Preserving, Trustworthy, and Performant Smart Contracts.pdf` | Expected `2e130343aba35e1d6885dcd86d8490bbbc07f776a34ef4b045e8787de592dc46`; retrieved `97a127a13a066eaf9e5bef21f286c88fd95592f9b3d785be86fc1b5e5ef50430` | LFS mismatch in run `48005715369`; rejected without changing the expected OID. Replaced by SRC-090. |
| Rejected candidate 2 | `linux/A cryptographic file system for unix.pdf` | Manifest OID `4dd791759dc7492712d1e0d863e92fe3bf4f091901f4177c839f2fa57a19eb9b` | Inspection job `48005841367` failed while processing this candidate after six earlier materials; no artifact or verified inspection result was recorded for it. Excluded pending diagnosis. This is not classified as an LFS mismatch. Replaced by SRC-094. |
| Rejected candidate 3 | `network/A Practical Guide to Advanced Networking.pdf` | Expected / verified `5879225755ccf1af7436d9bd318a072b08060b0e75086ebb3977b691b2281148` | Retrieved and hash-verified in run `48006144500`, but the sampled pages (1–22 and 293–305) primarily covered front matter and Juniper router configuration. The listed Network Security chapter was not inspected, so this source was excluded from the cybersecurity evidence set for insufficient direct relevance in the inspected pages. It remains available for later targeted inspection. Replaced by SRC-095. |

The three exclusions are distinct: one integrity mismatch, one inspection failure without a recorded verification result, and one source whose inspected pages did not substantiate the required cybersecurity content. They must not be merged into one generic “bad PDF” category.

## 4. Extraction records

### EX-130 — A cipher is a key-dependent transformation with corresponding encryption and decryption functions

- **Source:** SRC-087, Steven M. Bellovin, “A Introduction to Modern Cryptography.”
- **Location:** PDF pp. 4, 7.
- **Knowledge type:** Concept; system model.
- **Source content:** The slides distinguish the general cryptographic system from its key and define encryption as mapping a key and plaintext to ciphertext, with a corresponding decryption function that recovers plaintext.
- **Context:** Explaining what a cipher does and which inputs determine its behavior.
- **Decision / action:** Identify the plaintext, ciphertext, key and encryption/decryption functions separately when reasoning about a cryptosystem.
- **Rationale:** The key is a parameter of the transformation; it is not the same thing as the cipher system.
- **Boundaries:** This is an introductory 2003 slide deck, not a complete formal security definition.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-132, EX-133, EX-151, EX-152.

### EX-131 — Public-key cryptography shifts the key-distribution problem into a public-key authenticity problem

- **Source:** SRC-087.
- **Location:** PDF pp. 15–20.
- **Knowledge type:** Trust dependency; failure mode; control concept.
- **Source content:** The slides describe separate public and private keys, then show that replacing a recipient's public key in an untrusted directory allows an intermediary to read messages. A certificate uses a trusted party's signature to bind a name to a public key; the slides explicitly ask where the trusted party's public key comes from and what happens if the trusted party's system is compromised.
- **Context:** Publishing and retrieving public keys for encrypted communication.
- **Decision / action:** Verify the binding between an identity and a public key through an authenticated trust mechanism; do not assume that a key retrieved from an untrusted directory belongs to the intended recipient.
- **Rationale:** Encryption to the wrong public key can preserve confidentiality from outsiders while exposing the message to the party controlling the substituted key.
- **Boundaries:** The slide deck introduces certificates at a high level and does not specify a complete certificate-validation or revocation procedure.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-130, EX-132, EX-151, EX-152.

### EX-132 — Cryptographic security must account for the weakest link, not only mathematical cryptanalysis

- **Source:** SRC-088, Paar and Pelzl, *Understanding Cryptography*.
- **Location:** PDF pp. 10–11.
- **Knowledge type:** Principle; threat model; failure-mode classification.
- **Source content:** The book distinguishes classical cryptanalysis (analytical attacks and exhaustive key search) from implementation attacks such as power, electromagnetic and timing side channels, and from social-engineering attacks that obtain keys through people. It states that attackers look for the weakest link and presents Kerckhoffs' principle: a cryptosystem should remain secure when the attacker knows all system details except the secret key.
- **Context:** Evaluating a cryptographic system beyond the abstract cipher algorithm.
- **Decision / action:** Assess algorithmic strength, key protection, implementation leakage and human handling; do not treat secrecy of the algorithm as the security boundary.
- **Rationale:** A strong mathematical construction can still fail through implementation or human compromise.
- **Boundaries:** The book notes that its discussion mainly assumes mathematical cryptanalysis, while acknowledging that implementation and social-engineering attacks matter in practice.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-130–EX-131, EX-133, EX-138–EX-139.

### EX-133 — Key length alone is not a sufficient test of cryptographic strength

- **Source:** SRC-088.
- **Location:** PDF pp. 11–12.
- **Knowledge type:** Judgment criterion; limitation.
- **Source content:** The book states that a large key space is necessary but not sufficient: an analytical attack can defeat a cipher regardless of key-space size, and implementation or social-engineering attacks can bypass a long key. It also notes that symmetric and asymmetric key lengths are not directly comparable.
- **Context:** Comparing cryptographic security claims or key-size arguments.
- **Decision / action:** Determine the best known attack and the security model before using key length as evidence of strength; distinguish symmetric and asymmetric security levels.
- **Rationale:** Brute-force resistance is relevant only when exhaustive search is the best known attack.
- **Boundaries:** The key-size estimates and computational forecasts in this 2010 textbook are historical and must not be reused as current key-size recommendations.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-132, EX-138, EX-151.

### EX-134 — Personal data can pass through an attenuated supply chain before reaching a broker or government buyer

- **Source:** SRC-089, Center for Democracy & Technology, *Legal Loopholes and Data for Dollars*.
- **Location:** PDF pp. 9–14.
- **Knowledge type:** Data-flow model; provenance risk; privacy boundary.
- **Source content:** The report describes data moving from apps and websites through tracking companies, intermediaries and brokers before being sold to downstream buyers. The broker is often not the original collector; data may pass through several firms and be repurposed for a new purpose.
- **Context:** Assessing the provenance and use of commercially acquired personal data.
- **Decision / action:** Trace the data supply chain and identify the original collector, intermediaries, broker, buyer, purpose and applicable privacy terms before treating the data as transparently collected or consented to.
- **Rationale:** Each additional transfer can obscure the original collection context and make notice, consent and accountability difficult to establish.
- **Boundaries:** The report describes the U.S. data-broker market and examples documented up to 2021; it is not a universal map of all data markets.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-135–EX-137, EX-145–EX-146.

### EX-135 — Anonymization claims must be tested against data linkage and re-identification risk

- **Source:** SRC-089.
- **Location:** PDF pp. 10–12.
- **Knowledge type:** Privacy risk; judgment criterion.
- **Source content:** The report explains that data described as anonymized may be re-identified when combined with other datasets. It cites research in which four location data points were sufficient to identify 95% of a cohort of 1.5 million people.
- **Context:** Evaluating the sensitivity of brokered location or behavioral data.
- **Decision / action:** Do not treat removal of direct identifiers as proof that a dataset is non-sensitive; assess what can be inferred by joining it with other data.
- **Rationale:** Sparse location and behavior patterns can be distinctive enough to identify people.
- **Boundaries:** The 95% result is a cited study and cohort-specific finding, not a universal re-identification rate.
- **Evidence status:** Directly stated for the cited study and the report's analysis.
- **Cross-references:** EX-134, EX-136, EX-145–EX-146.

### EX-136 — “Open source” or “publicly available” labels do not establish that brokered data is genuinely public

- **Source:** SRC-089.
- **Location:** PDF pp. 7–8, 15–21.
- **Knowledge type:** Judgment criterion; legal/procurement boundary.
- **Source content:** The report finds that government procurement documents sometimes use “open source” and “publicly available” to describe data collected or tailored by specialist companies for government use. It explains that some agency definitions include commercially purchasable data, while other information may not be available to similarly situated private purchasers.
- **Context:** Reviewing procurement descriptions and claims that sensitive data is public.
- **Decision / action:** Inspect the actual data source, collection method, availability to ordinary purchasers, degree of government-specific tailoring and legal basis; do not accept the procurement label at face value.
- **Rationale:** A broad label can conceal a specialized commercial acquisition and the privacy/legal implications of that acquisition.
- **Boundaries:** The report analyzes U.S. agency terminology and legal doctrine as of 2021. It does not establish how every jurisdiction defines “publicly available.”
- **Evidence status:** Directly stated.
- **Cross-references:** EX-134–EX-135, EX-137.

### EX-137 — Public procurement records provide an incomplete view of the scale of brokered-data use

- **Source:** SRC-089.
- **Location:** PDF pp. 5, 22.
- **Knowledge type:** Evidence limitation; confidence boundary.
- **Source content:** The report says its research reviewed approximately 150 publicly available documents and identified 30 awards valued at approximately $86 million, while emphasizing that this represents a very small proportion of actual transactions because relevant procurement information is difficult to obtain.
- **Context:** Estimating the scale of commercial data acquisition by public agencies.
- **Decision / action:** Treat documented awards as a lower-bound or partial view, and preserve the report's sampling and transparency limitations when citing its figures.
- **Rationale:** Opaque procurement and incomplete public records prevent the observed sample from representing the entire market.
- **Boundaries:** The report's numbers are historical and based on its public-document sample; they are not a current market total.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-134, EX-136.

### EX-138 — A dynamic threshold-decryption scheme must define membership, refresh, verification and efficiency requirements

- **Source:** SRC-090, Brian King, “A Dynamic Threshold Decryption Scheme Using Bilinear Pairings.”
- **Location:** PDF pp. 1–2.
- **Knowledge type:** Security model; design criteria.
- **Source content:** The paper defines threshold secret sharing as a scheme where any authorized set containing at least (t) participants can recover the secret. A dynamic scheme must allow participants to be added or removed and keys to be refreshed without requiring every other participant to modify their share. It also lists share verifiability and efficient computation as requirements.
- **Context:** Designing a distributed decryption service whose authorized server set changes over time.
- **Decision / action:** Specify the threshold, participant-add/remove behavior, key-refresh behavior, share-verification method and computational costs as separate requirements.
- **Rationale:** Dynamic membership is not just a change to the participant list; it affects which shares remain valid and who can reconstruct the secret.
- **Boundaries:** The paper's construction uses a trusted third party and a public bulletin board; user registration and request procedures are explicitly outside its scope.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-132–EX-133, EX-139, EX-151.

### EX-139 — Removing a participant must account for retained or leaked old shares

- **Source:** SRC-090.
- **Location:** PDF pp. 6–8.
- **Knowledge type:** Failure mode; security assumption; revocation criterion.
- **Source content:** The paper describes how a dismissed server may retain old share information and disclose it to fewer than (t) currently active servers, allowing that coalition to reconstruct a decryption capability despite not meeting the active-member threshold. The paper states that once (t) or more servers are malicious, its threshold assumption no longer provides protection.
- **Context:** Revoking a decryption server or changing the authorized membership of a threshold system.
- **Decision / action:** Evaluate whether old shares remain usable after removal and whether a former participant can contribute retained information; make the threat model explicit about active, removed and colluding participants.
- **Rationale:** Removing a participant from the current roster does not erase information already learned by that participant.
- **Boundaries:** This is the paper's analysis of particular dynamic threshold schemes and its proposed construction, not a general proof that all threshold systems fail in the same way.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-138, EX-132, EX-133.

### EX-140 — Encrypted Tor traffic can still expose usage patterns to a local observer

- **Source:** SRC-091, Almubayed, Hadi and Atoum, “A Model for Detecting Tor Encrypted Traffic using Supervised Machine Learning.”
- **Location:** PDF pp. 2–4, 9–10.
- **Knowledge type:** Threat model; privacy risk.
- **Source content:** The paper considers a local network observer who knows the candidate websites in advance and examines encrypted traffic features such as packet sizes, traffic volume and timing. Its objective is to classify Tor flows and fingerprint selected websites without decrypting message content.
- **Context:** Evaluating what a local observer can infer from encrypted traffic in a closed-world setting.
- **Decision / action:** Distinguish content confidentiality from traffic-analysis resistance; document the observer's vantage point, prior knowledge and feature visibility when evaluating privacy.
- **Rationale:** Encryption can conceal message semantics while leaving traffic patterns observable.
- **Boundaries:** The paper's model assumes known candidate sites and a local observer; it does not establish unrestricted identification of arbitrary Tor users or sites.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-142, EX-149–EX-150, EX-152.

### EX-141 — Supervised traffic classification depends on capture separation, feature extraction and correct ground-truth labels

- **Source:** SRC-091.
- **Location:** PDF pp. 5–8.
- **Knowledge type:** Analytical pipeline; data-quality criterion.
- **Source content:** The study generates Tor and regular HTTPS traces in separate virtual machines, captures packet data, converts packets into bidirectional flows, extracts flow statistics and labels each instance as Tor or HTTPS. The authors explicitly describe ground-truth labeling as critical because the classification process relies on the accuracy of those labels.
- **Context:** Building a supervised model to distinguish encrypted traffic classes.
- **Decision / action:** Preserve capture provenance, isolate traffic classes, define flow features and verify labels before training; assess false positives and false negatives as part of the data-quality process.
- **Rationale:** Mislabelled or mixed traffic contaminates the training/evaluation data and undermines the classifier's conclusions.
- **Boundaries:** The study uses a simulated environment, specific software versions and a limited set of browsing behaviors.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-140, EX-142, EX-149.

### EX-142 — High cross-validation accuracy does not establish real-world traffic-classification performance

- **Source:** SRC-091.
- **Location:** PDF pp. 5–15.
- **Knowledge type:** Evaluation limitation; statistical caution.
- **Source content:** The study uses generated traffic for a known set of popular sites, virtual machines and 10-fold cross-validation. It states that the test data comes from the same dataset used for training. It reports high classification results but also notes that comparison with prior work is difficult because datasets and traffic-generation methods differ and the underlying data is not publicly disclosed.
- **Context:** Interpreting reported machine-learning performance for traffic analysis.
- **Decision / action:** Separate within-dataset cross-validation from external generalization; require representative, independent traffic and clear dataset disclosure before treating reported accuracy as operational performance.
- **Rationale:** A model can perform well on a controlled dataset without proving that it generalizes to different users, networks, sites, time periods or adversaries.
- **Boundaries:** Reported rates are the authors' 2015 experimental results, not current Tor performance guarantees.
- **Evidence status:** Directly stated; the external-generalization implication is a bounded methodological inference.
- **Cross-references:** EX-140–EX-141, EX-149.

### EX-143 — Compliance and signature-based defenses do not by themselves establish resilience to targeted APT activity

- **Source:** SRC-092, Wil Allsopp, *Advanced Penetration Testing*.
- **Location:** PDF pp. 13–17.
- **Knowledge type:** Defensive principle; threat-model limitation.
- **Source content:** The author argues that conventional penetration-testing approaches may not expose the risks posed by targeted advanced persistent threats. He notes that skilled actors may build or adapt tools and that signature-based malware detection can be bypassed. He explicitly distinguishes compliance with a security policy from being secure.
- **Context:** Assessing whether an organization's defenses are resilient to a capable, targeted adversary.
- **Decision / action:** Do not treat compliance status, antivirus signatures or routine vulnerability scans as proof of resilience; evaluate the organization's ability to detect and respond to targeted behavior.
- **Rationale:** A control may satisfy a formal requirement while failing against an adaptive adversary.
- **Boundaries:** This is the author's position in an offensive-security book, not a universal empirical result. The source's detailed offensive procedures are not reproduced.
- **Evidence status:** Directly stated as the author's thesis.
- **Cross-references:** EX-144, EX-147–EX-148, EX-149–EX-150.

### EX-144 — Obvious indicators and isolated artifacts are hypotheses, not proof that an intrusion has been found or removed

- **Source:** SRC-092.
- **Location:** PDF pp. 14, 19–20.
- **Knowledge type:** Detection cue; judgment criterion; failure mode.
- **Source content:** The author describes unexpected information flows as a possible sign of compromise and warns that obvious backdoor malware or conveniently discoverable data bundles may be decoys. The book's incident example describes an organization that believed an intrusion had been removed but later learned that data had still been taken.
- **Context:** Reviewing suspected targeted intrusion evidence and deciding whether an incident is contained.
- **Decision / action:** Correlate indicators with system behavior, access history and data flows; do not conclude that an attacker is gone merely because an obvious artifact was removed or a familiar indicator was found.
- **Rationale:** An attacker may manipulate what defenders discover, and a single indicator does not establish the full intrusion state.
- **Boundaries:** The source is an anecdotal and scenario-driven offensive-security book. It does not provide a complete incident-response procedure; operational attack details are excluded.
- **Evidence status:** Directly stated for the author's examples and cautions.
- **Cross-references:** EX-143, EX-147–EX-148.

### EX-145 — Virtual currency, electronic money and digital currency must be distinguished before interpreting financial activity

- **Source:** SRC-093, UNODC, *Basic Manual on the Detection and Investigation of the Laundering of Crime Proceeds Using Virtual Currencies*.
- **Location:** PDF pp. 8–18, 29–35.
- **Knowledge type:** Concept taxonomy; classification prerequisite.
- **Source content:** The manual adopts FATF definitions and distinguishes virtual currency from electronic money and the broader digital-currency category. It explains that a virtual currency is a digital representation of value and that the digital data itself—not the physical storage medium—is the currency. It also distinguishes different virtual-currency types and describes Bitcoin as a decentralized peer-to-peer network with a public transaction ledger.
- **Context:** Classifying a payment or value-transfer system before assessing its regulatory or investigative characteristics.
- **Decision / action:** Identify whether the subject is electronic money, virtual currency or another digital representation; then establish whether the system is centralized or decentralized and how it interfaces with traditional financial institutions.
- **Rationale:** Similar terms can describe materially different systems, legal treatment and investigative evidence sources.
- **Boundaries:** The manual's legal and market descriptions date from 2014 and must not be treated as current regulatory guidance.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-134–EX-137, EX-146.

### EX-146 — Virtual-currency investigations face identity, record-retention, cross-border and evidence constraints

- **Source:** SRC-093.
- **Location:** PDF pp. 24–28, 44–56.
- **Knowledge type:** Investigation limitation; evidence requirement; decision criterion.
- **Source content:** The manual describes how non-face-to-face services, weak identity checks, pseudonymous addresses, multiple accounts, irreversible transactions and intermediaries can complicate the tracing of value. It notes that administrators and exchanges may not retain the same records as traditional financial institutions and states that investigators need both the legal basis and the technical capacity to obtain evidence.
- **Context:** Assessing whether a virtual-currency activity can be investigated using available records and lawful authority.
- **Decision / action:** Establish the relevant service providers and jurisdictions, identify what records may exist, assess the technical evidence available and confirm the legal basis for obtaining it before drawing conclusions.
- **Rationale:** Transaction visibility on a ledger does not automatically identify the real-world person behind an address or provide the off-chain records needed to interpret activity.
- **Boundaries:** The manual is a 2014 guide; its legal examples, service descriptions and case studies are historical and jurisdiction-specific. It does not establish current Nigerian law.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-134–EX-137, EX-145.

### EX-147 — Network defense should use layers; iptables is a supplement to, not a replacement for, dedicated IDS visibility

- **Source:** SRC-094, Michael Rash, *Linux Firewalls*.
- **Location:** PDF pp. 23–27.
- **Knowledge type:** Defensive principle; architecture relationship.
- **Source content:** The book describes defense in depth as the use of multiple defensive mechanisms because no single mechanism can guarantee that attacks never occur. It states that a dedicated network IDS remains valuable and that iptables can supplement the monitoring infrastructure through policy enforcement and detailed packet-header logging.
- **Context:** Designing network controls and monitoring for Linux-based infrastructure.
- **Decision / action:** Combine restrictive traffic policy and firewall logging with dedicated IDS visibility; do not remove the IDS on the assumption that firewall rules alone provide equivalent detection.
- **Rationale:** Different controls observe and constrain different parts of network activity; one layer may limit damage when another fails.
- **Boundaries:** This is a 2007 book and its platform, product and implementation details are historical.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-143–EX-144, EX-149–EX-150.

### EX-148 — Firewall logs can feed analysis and response tools, but the tool roles must remain distinct

- **Source:** SRC-094.
- **Location:** PDF pp. 9–14, 24–25.
- **Knowledge type:** Tool-role map; monitoring workflow.
- **Source content:** The book describes iptables as a packet-filtering and logging mechanism, psad as an iptables-log analyzer with active-response capability, fwsnort as a translator of Snort rules into equivalent iptables rules, and fwknop as an implementation of Single Packet Authorization.
- **Context:** Understanding the architecture presented by the book for combining firewall policy, alert analysis and response.
- **Decision / action:** Distinguish packet filtering/log collection, log analysis/response, rule translation and authorization mechanisms rather than treating them as one interchangeable tool.
- **Rationale:** Each component has a different role in the proposed defensive arrangement.
- **Boundaries:** The record captures the book's stated 2007 tool roles; it is not current installation, configuration or deployment guidance.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-147, EX-143–EX-144.

### EX-149 — Inferred network paths should not be treated as ground truth for Tor adversary exposure

- **Source:** SRC-095, Juen et al., “Defending Tor from Network Adversaries: A Case Study of Network Path Prediction.”
- **Location:** PDF pp. 1, 3–6, 9–10, 14–15.
- **Knowledge type:** Measurement principle; model limitation; threat assessment.
- **Source content:** The study compares inferred autonomous-system and Internet-exchange paths with traceroute measurements from 28 volunteer Tor relays. It reports 17.2 million traceroutes and finds that the set of ASes in measured paths differed from predicted paths 80% of the time. The authors conclude that path-prediction methods can overestimate exposure, especially for IX-level adversaries.
- **Context:** Estimating whether a network-level adversary can observe both ends of a Tor circuit.
- **Decision / action:** Record the path-inference method and its uncertainty; compare predictions with measurements where possible; avoid treating inferred AS/IX exposure as confirmed observation.
- **Rationale:** Routing inference can introduce false positives and false negatives that materially change estimated compromise rates.
- **Boundaries:** Results are based on 2014 measurements from 28 volunteer relays and the study's route datasets; they are not current measurements of today's Internet or Tor network.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-140–EX-142, EX-150.

### EX-150 — Reducing path correlation can trade adversary exposure for circuit availability

- **Source:** SRC-095.
- **Location:** PDF pp. 2, 7–13.
- **Knowledge type:** Trade-off; decision constraint.
- **Source content:** The paper evaluates Tor path selection that attempts to avoid AS/IX adversaries. It reports that path-independence constraints can significantly limit available paths and cause circuit-creation failures, particularly when combined with long-term guard selection. The authors also describe usability constraints such as low bandwidth and low-powered client devices.
- **Context:** Considering network-path defenses in an anonymity system.
- **Decision / action:** Evaluate both adversary exposure and the probability that a usable circuit can be built; do not judge a path-selection defense solely by the reduction in modeled adversaries.
- **Rationale:** A privacy constraint can reduce service availability or make circuit construction fail.
- **Boundaries:** The reported failure rates and simulations depend on the paper's 2014 network snapshots, path-selection model and assumptions.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-140, EX-142, EX-149, EX-152.

### EX-151 — Trust in a key owner and validity of the key-to-identity binding are separate judgments

- **Source:** SRC-096, Backes et al., “Anonymous Webs of Trust.”
- **Location:** PDF pp. 2–4, 22–23.
- **Knowledge type:** Concept distinction; judgment model.
- **Source content:** The paper distinguishes trust (belief that a key owner acts according to one's signing policy) from validity (belief that a key actually belongs to the designated owner). It describes decentralized webs of trust in which participants apply their own policies and trust signatures express both transitivity and trust level.
- **Context:** Evaluating identity claims and transitive trust in a decentralized public-key environment.
- **Decision / action:** Do not infer that a correctly identified key owner is automatically trusted, or that a trusted introducer automatically proves the identity binding; evaluate validity and trust separately.
- **Rationale:** Identity binding and confidence in the introducer's signing policy answer different questions.
- **Boundaries:** The paper's examples use OpenPGP/GnuPG trust concepts and particular trust-calculation conventions; implementation details can vary.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-130–EX-131, EX-138–EX-139, EX-152.

### EX-152 — Zero-knowledge proofs can establish a trust-chain claim while limiting identity disclosure

- **Source:** SRC-096.
- **Location:** PDF pp. 2–8, 12–15, 22–24.
- **Knowledge type:** Privacy-preserving authentication; trade-off; protocol property.
- **Source content:** The paper proposes proving that a valid certificate chain and message signature exist without revealing the sender's identity. In its basic construction, the verifier learns the intended recipient's public key, the message hash and the certificate-chain length/trust level. The paper also describes partial disclosure, key-expiration handling and multiple-chain proofs, while explaining that chain length or intersecting trust paths can reduce anonymity.
- **Context:** Authenticating messages and conveying trust in a decentralized network without exposing the sender.
- **Decision / action:** Specify which properties the verifier needs to learn, which attributes must remain hidden, whether chain length itself is identifying, and whether expiry or multiple-path evidence is required.
- **Rationale:** Stronger trust evidence can reveal more structure about the sender; privacy and trust are not independent objectives.
- **Boundaries:** The paper provides a 2010 prototype and formal model with explicit assumptions. Its implementation is not evidence of current production readiness or a universal trust model.
- **Evidence status:** Directly stated.
- **Cross-references:** EX-131–EX-133, EX-138–EX-140, EX-149–EX-151.

## 5. Knowledge audit

| Knowledge area | Directly supported in this batch | Not established by this batch |
|---|---|---|
| Cryptographic foundations | Cipher/key model, public-key authenticity, certificates, Kerckhoffs' principle, weakest-link reasoning | Current algorithm/key-size recommendations or a complete cryptographic implementation guide |
| Data privacy and procurement | Broker supply chains, re-identification risk, procurement-label ambiguity, U.S. legal concerns | Current global privacy law or a complete view of government data purchases |
| Threshold cryptography | t-of-n threshold definition, dynamic membership criteria, stale-share/revocation failure mode | A general proof that all threshold schemes have the same weakness |
| Traffic analysis | Local-observer Tor fingerprinting, feature/label pipeline, evaluation limitations | Current real-world Tor classification rates |
| APT assessment | Limitations of compliance/signature-only defenses and caution about isolated indicators | A complete incident-response or authorized-testing procedure |
| Virtual-currency investigation | Taxonomy, financial interfaces, identity/record constraints and need for legal basis | Current law, current service-provider practices or jurisdiction-independent procedures |
| Network defense | Defense-in-depth and firewall/IDS complementary roles | Current Linux firewall configurations or product recommendations |
| Network anonymity | AS/IX path measurement limitations and path-selection availability trade-offs | Current route exposure for the live Tor network |
| Trust and identity | Difference between key validity and owner trust; zero-knowledge proof of trust chains | A universal trust policy or production-ready implementation |

## 6. Decision-point map

1. **Cryptographic design:** Is the algorithm public and the key protected? Is the identity-to-public-key binding authenticated? Are implementation and human attack paths considered? (EX-130–EX-133)
2. **Brokered data review:** Where did the data originate, how many intermediaries handled it, what does “publicly available” actually mean, and what legal basis applies? (EX-134–EX-137)
3. **Threshold membership change:** What happens to old shares when a participant is removed, and can a former participant still contribute information? (EX-138–EX-139)
4. **Traffic-analysis evaluation:** What can the observer see, what prior knowledge do they have, how was ground truth labelled, and does the evaluation generalize? (EX-140–EX-142)
5. **APT resilience:** Are defenses being judged by compliance and known signatures, or by observed behavior and response capability? Are indicators corroborated? (EX-143–EX-144)
6. **Virtual-currency investigation:** What kind of value system is involved, what records exist off-chain, which service providers/jurisdictions are involved, and what legal authority supports evidence collection? (EX-145–EX-146)
7. **Network monitoring:** Which layer enforces policy, which component observes traffic, and which component analyzes alerts or responds? (EX-147–EX-148)
8. **Anonymity-network risk:** Are adversary-exposure estimates measured or inferred, and what availability cost follows from path constraints? (EX-149–EX-150)
9. **Trust-aware authentication:** Is the key identity binding valid, is the signer trusted under the recipient's policy, and what can be revealed without identifying the sender? (EX-151–EX-152)

## 7. What-if probes

- If the encryption algorithm becomes public, what secret must remain protected for the cipher to remain secure? (EX-130–EX-133)
- If a public-key directory is compromised, what prevents a substituted key from being accepted as the intended recipient's key? (EX-131)
- If a data broker calls a dataset anonymous, what other datasets could make its records identifiable? (EX-134–EX-135)
- If a government contract labels data “open source,” what evidence establishes that ordinary members of the public could actually obtain it? (EX-136)
- If a threshold server is removed but retains old shares, can the remaining active set still be below threshold in name only? (EX-138–EX-139)
- If a traffic classifier uses the same generated dataset for training and cross-validation, what does its accuracy actually establish? (EX-141–EX-142)
- If a defense passes compliance checks but is bypassed by a targeted actor, which part of the security claim was unsupported? (EX-143)
- If a familiar malware indicator is found, what evidence shows it is the primary intrusion path rather than a decoy or isolated artifact? (EX-144)
- If a virtual-currency ledger exposes transactions but not real-world identities, what off-chain evidence and legal authority are still needed? (EX-145–EX-146)
- If firewall logging is used as a substitute for a dedicated IDS, what visibility or analysis capability may be lost? (EX-147–EX-148)
- If route inference predicts a vulnerable AS but measured paths disagree, which evidence should be treated as the stronger basis for that estimate? (EX-149)
- If a privacy-preserving path-selection rule makes circuits unavailable, has the system improved privacy at an unacceptable availability cost? (EX-150)
- If a certificate chain is valid but its signer is not trusted under the recipient's policy, should the identity be accepted as trusted? (EX-151)
- If a proof reveals chain length or multiple trust paths, could those properties uniquely identify the sender? (EX-152)

## 8. Cross-source relationships and tensions

1. **Key secrecy and trust infrastructure:** SRC-087 and SRC-088 place security on secret-key protection and public algorithm scrutiny; SRC-096 shows that key authenticity and transitive trust require separate judgments and can be proven with selective disclosure.
2. **Distributed cryptographic authority:** SRC-090 distributes decryption capability across threshold servers, while SRC-096 distributes trust decisions across participants. Both depend on explicit membership, trust and compromise assumptions, but they solve different problems.
3. **Encryption versus metadata privacy:** SRC-091 shows how traffic features can reveal usage despite encryption; SRC-095 shows how network-path visibility can expose correlation opportunities. These are distinct observation surfaces and should not be collapsed into one attack model.
4. **Measurement and model uncertainty:** SRC-091's closed-world classification results and SRC-095's route-inference errors both show why experimental accuracy must be interpreted against data provenance, ground truth and external validity.
5. **Defense-in-depth and adaptive attackers:** SRC-092 warns against relying only on compliance or signatures; SRC-094 describes firewall policy/logging as one layer alongside dedicated IDS; neither source supports treating one control as complete protection.
6. **Data provenance and investigation:** SRC-089's broker supply chains and SRC-093's virtual-currency intermediaries both complicate attribution because the visible data or transaction is separated from the original person, collector or service.
7. **Privacy and trust trade-offs:** SRC-096 explicitly trades anonymity against stronger trust evidence; SRC-095 trades route-independence against circuit availability; both require the system designer to state which property is being optimized and what is sacrificed.
8. **Revocation and stale information:** SRC-090 shows that removing a participant does not erase retained shares; SRC-096's key-expiration and certificate-refresh mechanisms show a different way that trust relationships can become stale. Neither source justifies assuming that deletion from a current directory erases previously learned information.
9. **Historical and jurisdictional limits:** The batch combines sources from 2003–2021. Cryptographic examples, firewall tooling, Tor measurements, virtual-currency law and U.S. procurement analysis must retain their original dates and contexts.

## 9. Evidence gaps and limitations

- All ten final source PDFs were retrieved and SHA-256-verified in Actions run `48006756509`.
- SRC-087 and SRC-088 are introductory cryptography material; SRC-088 inspection covers only 29 of 382 pages.
- SRC-089 covers a U.S. policy/legal issue and a 2021 public-document sample; it does not establish current law in Nigeria or elsewhere.
- SRC-090 is an eight-page 2015 research paper; its proposed security properties depend on its formal assumptions and trusted third-party/bulletin-board model.
- SRC-091 is a 2015 controlled traffic-classification study. Its own evaluation uses generated data and same-dataset cross-validation; its accuracy must not be generalized to current Tor traffic.
- SRC-092 contains detailed dual-use/offensive content. Only high-level defensive observations are recorded; no payload, command-and-control, persistence, evasion or exploitation procedure is reproduced.
- SRC-093 is a 2014 UNODC manual. Its legal examples and virtual-currency ecosystem descriptions are historical and jurisdiction-specific.
- SRC-094 is a 2007 Linux firewall book. Its named tools and platform examples are historical, not current configuration guidance.
- SRC-095 is a 2015 Tor network measurement study using 2014 data from 28 volunteer relays. It is not a live measurement of today's routes.
- SRC-096 is a 2010 prototype/formal-methods paper. Its trust model and implementation assumptions are not universal.
- The upstream repository README does not declare a general licence. SRC-089 explicitly carries CC BY-SA 4.0; other sampled front matter contains commercial copyright notices or no clear licence. No redistribution rights are inferred from silence.
- The three excluded candidates remain recorded separately. No expected LFS digest was modified.
- No source PDF or full-book text was committed. Only derived summaries, page references and retrieval metadata are retained.

## 10. Batch conclusion

Batch 10 adds 23 page-traceable extraction records (EX-130–EX-152) from ten hash-verified, partially inspected PDFs. It expands the current sample's evidence across cryptographic design and trust, data-broker privacy and procurement, dynamic threshold decryption, Tor traffic analysis and network-path adversaries, APT assessment, virtual-currency investigation, Linux firewall/IDS layering, and anonymous webs of trust.

The records preserve differences between sources rather than forcing a single universal security model. The independent P2 gate passed unanimously in run `48008154340`: Traceability PASS, Cognitive Content PASS and Domain Relevance PASS; no judges were missing and majority voting was prohibited. P3 passed in run `48009075596` and final corrected P4 passed in run `48010304648`. Batch 10 is complete. Batch 11 has not started and awaits the user's instruction to continue.

**Current accepted P2 basis:** 61 partially inspected PDFs / EX-001–EX-152 (P2 run `48008154340`). The full 649-PDF catalogue remains incomplete; 588 PDF entries remain outside the partial-inspection sample.


## 11. P2 gate result

**Workflow run:** [48008154340](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48008154340)  
**Gate report artifact:** `mental-model-gate-report`, ID `16144341788`  
**Gate report digest:** `sha256:9ee9981238d1ac0030eb53d35e4610c357acd9221cb2ebc0fb35247615d9f798`

| Independent judge | Verdict | Result summary |
|---|---|---|
| Traceability | PASS | Ten source paths, hashes, retrieval run/artifact and EX-130–EX-152 trace to the cited Batch 10 and P2 log content |
| Cognitive Content | PASS | Records contain decisions/actions, rationale, boundaries, decision-point maps, what-if probes and cross-source trade-off reasoning |
| Domain Relevance | PASS | Ten sources and 23 records fit the declared 61-PDF Cybersecurity Kit P2 scope; exclusions are documented |

- Missing judges: **none**
- Majority voting: **PROHIBITED**
- Consolidated gate: **PASS**
- Accepted P2 basis after this gate: **61 partially inspected PDFs / EX-001–EX-152**
- P3 and P4 are still accepted only for the previous 51-PDF / EX-001–EX-129 basis until their expanded gates pass.


## 12. Final P3/P4 gate results

| Phase | Workflow run | Traceability | Cognitive Content | Domain Relevance | Gate |
|---|---|---|---|---|---|
| P2 | [48008154340](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48008154340) | PASS | PASS | PASS | PASS |
| P3 | [48009075596](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48009075596) | PASS | PASS | PASS | PASS |
| P4 | [48010304648](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48010304648) | PASS | PASS | PASS | PASS |

All judges executed independently. No judge was missing. Majority voting was prohibited.

**Batch 10 is complete.** The accepted working sample is 61 partially inspected PDFs / EX-001–EX-152. This is not full catalogue completion: 588 PDF entries remain outside the sample. Batch 11 has not started.
