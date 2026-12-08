# Cybersecurity Kit — Mental Model

- **Subject:** Cybersecurity Kit knowledge base
- **Subject slug:** cybersecurity-kit
- **Phase:** P4 — Represent
- **Status:** working P4 extension for 71 partially inspected PDFs / EX-001–EX-180; prior P4 PASS for 61 PDFs / EX-001–EX-152 in final corrected run 48010304648; expanded P4 gate pending
- **Evidence boundary:** 180 page-traceable extraction records from seventy-one partially inspected PDFs
- **Coverage boundary:** provisional model of the inspected sample; not a model of all 651 catalogue entries or one unified cybersecurity expert.

## IMPORTANT STATUS CORRECTION

This document is a working expanded-sample representation of seventy-one partially inspected source PDFs and 180 extraction records. It is **not** the completed Mental Model requested for the full Cybersecurity Kit knowledge base. The original brief requires comprehensive reconstruction of the Kit's actual knowledge architecture, relationships, procedures, decision logic, judgment criteria, reasoning patterns and agent application. The earlier completion claim was incorrect and has been withdrawn. The expanded P2 gate passes for 71 PDFs / EX-001–EX-180 in run 48015337676, and the expanded P3 gate passes for the same basis in run 48016252720. The final corrected P4 PASS in run 48010304648 remains valid only for 61 PDFs / EX-001–EX-152; the expanded P4 gate is pending. Continue the work from the original source brief and `COMPLETION-CLAIM-ERROR-AND-STATUS-CORRECTION.md`.

## 1. What this model represents

This is a structured representation of the knowledge, decision patterns and judgment criteria present in the sampled Cybersecurity Kit sources. It is a cross-source reconstruction, not a claim that the books describe one person's mind, one professional role or one universal cybersecurity workflow.

The model's central pattern is:

**Frame the authority and objective → define the threat or security property → prioritize → identify observable evidence → choose a context-fit method → preserve and interpret evidence → validate the claim → feed findings back.**

This is an analytical synthesis across different source domains. It is not a sequence prescribed by any single source, and several branches do not apply to every task.

## 2. Cognitive demands table

The table follows the ACTA cognitive-demands representation: difficult cognitive element, why difficult, common errors, and cues/strategies. Cues and strategies are separated for readability. Because this reconstruction is based on written sources rather than direct SME interviews, “why difficult” is an evidence-grounded analytical explanation, not a measured statement about a particular expert's subjective experience. All entries in the common-error column are analyst-inferred failure modes derived from the source constraints and P3 judgment criteria; they are not reported novice observations.

| Cognitive demand | Why difficult / cognitive pressure | Common errors or failure modes | Critical cues | Strategies represented in the sources | Evidence |
|---|---|---|---|---|---|
| **CD-01. Establish authority, scope and operating context** | Organizational policy authority, legal authority, constituency, business scope and investigative permission answer different questions. The applicable boundary may change with the party, asset or case. | **Inferred:** treating an organizational policy as legal authority; assuming a policy binds every party; acting before scope is clear. | Governing body; constituency; binding relationship; legal mandate; critical asset; business process; permitted investigation scope. | Establish who has authority, who is in scope and what obligation applies. Derive security goals from mission, assets, business processes and risk. Keep organizational policy authority distinct from legal search/seizure authority. | EX-010, EX-015, EX-034; P2 lines 312–321, 367–376, 662–671. |
| **CD-02. Translate goals into threats and explicit security properties** | A broad goal such as “be secure” does not specify what must be protected, which threat matters, or what a technical construction must guarantee. Cryptographic claims depend on explicit properties and adversary assumptions. | Choosing controls before defining the goal or threat; treating “secure” as a complete property; evaluating cryptography without an adversary model. | Mission and survivability concerns; critical assets; threat scenarios; confidentiality, integrity, authentication or key-establishment requirement; adversary capabilities and success condition. | Derive threats from organizational goals and survivability. For cryptographic components, state the required property and adversary model before evaluating a construction. | EX-015, EX-022, EX-035–EX-037; P2 lines 367–376, 493–503, 725–757. |
| **CD-03. Prioritize competing threats under uncertainty** | Resources are limited, while impact/probability ratings involve stakeholder judgment. A local ranking is useful for prioritization but does not establish that security outcomes have been achieved. | Presenting subjective scores as objective facts; confusing threat priority with security effectiveness; failing to document or revisit the rating basis. | Competing threats; constrained capacity; disputed impact/probability ratings; changing organizational context. | Use impact and probability as a local prioritization aid. Make stakeholder ratings consistent, document the basis and revisit rankings. Keep threat ranking separate from outcome measurement. | EX-012, EX-023; P2 lines 334–343, 504–514, 840–841. |
| **CD-04. Map priority threats to observable evidence** | A threat may be visible only at particular network paths, hosts, applications, processes or inspection layers. A feed can be incomplete, and an alert needs context and analyst interpretation. | Letting available tools dictate the question; treating absence from one feed as proof of absence; treating an alert as a confirmed incident. | Priority threat; network path; host/application; inspection layer; telemetry coverage; process context; alert quality and analyst context. | Map the threat to systems and evidence sources where it may be observed. Select feeds and inspection depth from the evidence required. Combine process context and keep human analysis in the loop. | EX-003, EX-006, EX-019, EX-020, EX-024; P2 lines 177–185, 210–218, 460–481, 515–525. |
| **CD-05. Balance collection value against operational cost** | Ideal visibility may exceed storage, processing and staffing capacity. Reducing collection can create blind spots; collecting everything can make the programme unsustainable. | **Inferred:** designing an unbounded collection plan; cutting data without recording the investigative sacrifice; failing to revisit collection when investigations expose gaps. | Storage, processing and staffing limits; business continuity; investigative value; recurring requests for data not retained. | Define operational minimum and ideal collection levels. Document sacrifices, relate them to business continuity and investigative value, and revise the plan when feedback exposes visibility gaps. | EX-019, EX-024, EX-025; P2 lines 460–470, 515–535. |
| **CD-06. Select a technical method that fits the environment** | Protocol behavior, inspection depth, operating system, privileges, interface, runtime and tool version constrain whether a method works and what its output means. The sampled tooling examples are dated and context-specific. | Applying an example without checking its assumptions; interpreting profile-dependent errors as valid evidence; transferring a quick demonstration into production or forensic work without validation. | TCP/UDP behavior; IP versus Ethernet visibility; OS; privileges; interface; Python/runtime and tool version; profile/plugin/address-mapping errors. | Match transport and inspection depth to the task. Check platform, privilege and tool compatibility. Establish the analysis profile before interpreting profile-dependent output. | EX-001–EX-008; P2 lines 155–240. |
| **CD-07. Preserve forensic evidence while managing volatility and alteration risk** | Volatile evidence may disappear, but live interaction can alter the source. Scene access may be temporary. The sampled source does not resolve live-versus-dead acquisition as a universal choice. | **Inferred:** interacting before documenting the scene; assuming shutdown is always safest or live acquisition always best; neglecting custody or examiner/tool limitations. | Volatility; live system state; encryption/access state; risk of alteration; scene availability; chain of custody; examiner competence. | Secure and document the scene. Weigh volatility, evidentiary value, alteration risk, tools, training and competence. Maintain evidence identity and custody; use write protection, verified copies and integrity checks where applicable. Validate tools and document actions reproducibly. | EX-026–EX-033; P2 lines 574–660. |
| **CD-08. Match assurance to the claim being made** | Different claims require different forms of assurance. Policy outcomes, monitoring effectiveness, forensic integrity/tool QA and mathematical cryptographic security are related but not interchangeable. | Equating compliance or deployment with security outcomes; treating alert counts as effectiveness; treating a hash match as full forensic defensibility; treating ordinary tests as formal cryptographic proof. | Exact claim being made; implementation versus outcome; alert/analysis/escalation evidence; custody and integrity; cryptographic property and assumptions. | Choose validation that matches the claim. Separate implementation verification from outcome validation; evaluate monitoring through detection, analysis and escalation; use forensic QA and reproducibility; use formal proof only for explicitly modeled properties and assumptions. | EX-012, EX-020, EX-027, EX-033, EX-035–EX-040; P2 lines 334–343, 471–481, 585–594, 651–660, 725–790. |
| **CD-09. Report findings and adapt the next cycle** | Findings can change the threat picture, reveal policy gaps or expose missing telemetry and incompatible tools. The sources describe feedback within different domains, not one universal review cadence. | **Inferred:** treating an alert or investigation as self-explanatory; failing to preserve uncertainty and rationale; repeating a collection or tool failure without revising the approach. | New evidence; unexplained alerts; missing data; policy gaps; tool failures; changes in environment or threat understanding. | Document actions and findings reproducibly. Escalate when evidence supports an incident. Feed monitoring and analysis into remediation, policy review, collection design and reassessment of tool assumptions. | EX-007–EX-008, EX-011, EX-014, EX-019–EX-020, EX-033; P2 lines 221–240, 323–332, 356–365, 460–481, 651–660. |

| **CD-25. Translate risk analysis into accountable controls** | Risk analysis and framework objectives must be converted into repeatable work with an owner, activity and timing; policy language alone does not ensure operation. | **Inferred:** treating a risk assessment as a compliance artifact; leaving controls ownerless; omitting review timing or segregation of duties. | Identified ePHI and critical assets; threat/vulnerability and impact assessment; framework objective; named role; activity; timing; review responsibility. | Connect risk analysis to risk-reduction decisions. Define who performs each control, what activity is required and when; assign ownership, separate approval/execution and monitor fit. | EX-086–EX-087; P2 Batch 07, SRC-061 PDF pp. 17–18, 56–59; P3 CS-25, D-39, JC-30. |
| **CD-26. Preserve and authenticate log evidence across compromised systems** | Logs can be modified, deleted or incomplete; legal and investigative conclusions require provenance, reliable production and corroboration. | **Inferred:** treating a local log as inherently authentic; analyzing originals; relying on one source; ignoring time or collection gaps. | Log source and configuration; timestamps; integrity; remote copies; custodian knowledge; independent firewall/IDS/host records. | Preserve originals, analyze copies, move logs off potentially compromised systems, document production and corroborate across independent records. | EX-088–EX-089; P2 Batch 07, SRC-062 PDF pp. 27–35; P3 CS-26, D-40, JC-31. |
| **CD-27. Assess threat intelligence and inspect active document structure** | Raw indicators are not yet intelligence, and a document's rendered appearance may conceal structured or active content. | **Inferred:** treating every indicator as confirmed threat intelligence; judging a PDF only by its visible page or filename. | Indicator provenance; assessment context; PDF objects, streams, metadata, JavaScript and structural anomalies. | Assess and apply intelligence in context; inspect document structure and active elements where relevant; keep structural signals distinct from a malware verdict. | EX-090–EX-091; P2 Batch 07, SRC-063 PDF pp. 8–11, 174–178; P3 CS-27, D-41, JC-33. |
| **CD-28. Evaluate firewall policy as a deliberate trust decision** | The presence of a firewall does not explain why traffic is allowed; packet interpretation may depend on direction, interfaces and connection history. | **Inferred:** equating NAT with security; accepting broad allow rules without rationale; interpreting a packet using only its address or port. | Permitted traffic; business rationale; packet headers; ingress/egress interface; connection state; NAT mapping. | Review what traffic is deliberately permitted and why. Consider available packet context and history; do not treat NAT alone as a security control. | EX-092–EX-093; P2 Batch 07, SRC-064 PDF pp. 52, 134–138; P3 CS-28, D-42, JC-34. |
| **CD-29. Balance least privilege, defense in depth and workstation exposure** | Privileged accounts have broad reach; workstation physical access and power-state choices create risks not captured by network controls alone. | **Inferred:** granting broad administrative rights; relying on one safeguard; leaving privileged sessions unattended; assuming suspend and hibernation have identical exposure. | Required privilege; privileged session; unattended workstation; lock state; RAM retention; hibernation image; disk encryption. | Grant only task-required privilege, layer safeguards, lock unattended systems and choose power-state behavior with residual data and encryption in mind. | EX-094–EX-095; P2 Batch 07, SRC-065 PDF pp. 16–18, 47–50; P3 CS-29, D-43, JC-35. |
| **CD-30. Reconstruct system state without over-attributing physical events** | Journals and hardware logs provide useful timeline indicators, but a recorded event may have benign or infrastructure causes and does not identify a person. | **Inferred:** treating a USB, lid or Ethernet event as proof of a named person's action or malicious intent. | Boot/sleep/hibernate records; lid state; battery events; network-link changes; removable-media events; authentication and process records. | Correlate system and hardware events with authentication, process and network evidence. State what the record directly shows and what remains an inference. | EX-096, EX-099; P2 Batch 07, SRC-066 PDF pp. 258–266; P3 CS-30, D-44, JC-36. |
| **CD-31. Interpret network-flow evidence with sensor, time and address context** | Flow records are partial observations; sensor location, format, clock skew and NAT affect how records can be correlated and what conclusions they support. | **Inferred:** treating missing flow as no activity; ignoring NAT/time skew; concluding successful access from a flow pattern alone. | Sensor and collector placement; export format; timestamp differences; NAT mapping; flow duration/bytes; host authentication logs. | Validate coverage and format, account for clock and address translation, form bounded hypotheses and corroborate with host/authentication evidence. | EX-097–EX-098; P2 Batch 07, SRC-067 PDF pp. 212–217; P3 CS-26, D-45, JC-32. |
| **CD-32. Establish authorization and scope as part of penetration-test reasoning** | Technical capability does not establish legal authority; third-party ownership, jurisdiction and scope changes can alter what is permitted. | **Inferred:** testing an unconfirmed asset; treating an informal request as authorization; postponing reporting until the end. | Written authority; asset owner; third-party provider; jurisdiction; target list; rules of engagement; scope change; business-risk finding. | Confirm authority, ownership, jurisdiction, scope and rules of engagement before testing; plan reporting around customer business risk. | EX-100–EX-101; P2 Batch 07, SRC-068 PDF pp. 9–14; P3 CS-31, D-46, JC-37. |
| **CD-33. Account for flash-memory architecture when interpreting deletion and recovery** | Logical filesystem state does not fully describe physical flash behavior; wear leveling and device-specific acquisition methods complicate comparison. | **Inferred:** equating logical deletion with physical sanitization; generalizing a single-device result; comparing uncontrolled test states. | Flash translation; wear leveling; overprovisioned capacity; device type; filesystem; baseline image; post-deletion/format image. | Account for device architecture, preserve baseline images and compare controlled before/after states. Bound conclusions to the tested devices and inspected results. | EX-102–EX-103; P2 Batch 07, SRC-069 PDF pp. 25–44; P3 CS-32, D-47, JC-38. |

| **CD-34. Establish written test authority and achievable objectives** | A penetration test must be authorized and aligned to clear, achievable client goals before technical work begins. | **Inferred:** treating a verbal request or technical access as authorization; starting without agreed goals; failing to resolve infeasible objectives during preparation. | Signed authorization; target ownership; scope; objectives; client expectations; feasibility constraints. | Confirm written authority and agree on achievable objectives before testing. Resolve infeasible goals in preparation and document alternatives. | EX-104; P2 Batch 08, SRC-070 PDF pp. 14–15; P3 CS-33, D-48, JC-39. |
| **CD-35. Distinguish web request semantics from demonstrated vulnerability impact** | A GET request may be triggered by ordinary browser behavior; the practical severity of a web flaw depends on its effect and prerequisites. | **Inferred:** treating state-changing GET as harmless; equating a rendering issue with confirmed compromise; omitting user-interaction requirements. | HTTP method; server-side state change; CSRF context; impact; user action; exploit prerequisites. | Treat state-changing GET behavior as a design warning. Assess actual server-side effect, prerequisites and user interaction before prioritizing. | EX-105–EX-106; P2 Batch 08, SRC-071 PDF pp. 97–100, 104–109; P3 CS-34, D-49, JC-40. |
| **CD-36. Use crime-script models as bounded prevention tools** | Process models can reveal stages and intervention points, but a limited literature review cannot establish a universal crime pathway. | **Inferred:** treating one script as representative of all offenders; inventing stages beyond the reviewed evidence; ignoring review search bias. | Script stages; conditions; variations; intervention points; publication dates; terminology and sample limits. | Map the stages supported by the evidence, compare variations and identify prevention opportunities while preserving review limitations. | EX-107; P2 Batch 08, SRC-072 PDF pp. 8–16; P3 CS-35, D-50, JC-41. |
| **CD-37. Evaluate encrypted-traffic classifiers for their dataset and intended target** | Classification quality depends on the target and dataset; false positives and computational cost can matter as much as headline accuracy. | **Inferred:** selecting a classifier from accuracy alone; generalizing results across datasets; describing classification as decryption. | Target granularity; labels; dataset; accuracy; F-measure; TPR/FPR; precision/recall; training time; compute. | Define the target and dataset, compare appropriate metrics and account for operational resource constraints. | EX-108; P2 Batch 08, SRC-073 PDF pp. 2–6; P3 CS-36, D-51, JC-42. |
| **CD-38. Validate automated OSINT entities and relationships** | A multi-stage OSINT pipeline can produce plausible but non-actionable entities when collection scope is small or models are poorly tuned. | **Inferred:** treating extracted names or links as verified identities; confusing a working prototype with reliable intelligence; overlooking data coverage. | Collection scope; data ingestion; entity extraction; model tuning; source context; analyst corroboration. | Separate collection, storage, enrichment and link analysis; validate outputs against source context and record model/data limitations. | EX-109–EX-110; P2 Batch 08, SRC-074 PDF pp. 8–9, 20–24, 39–42; P3 CS-37, D-52, JC-43. |
| **CD-39. Make SSD recovery judgments device-specific** | TRIM, garbage collection, firmware and controller behavior can produce different outcomes across SSDs and over time. | **Inferred:** claiming all deleted SSD data is recoverable or unrecoverable; applying old firmware examples as current guarantees. | Device model; controller; firmware; OS; interface; TRIM support; deterministic read-after-TRIM behavior; timing. | Identify the actual device/system context and bound recovery expectations to the evidence; avoid universal claims. | EX-111; P2 Batch 08, SRC-075 PDF pp. 1–7; P3 CS-38, D-53, JC-44. |
| **CD-40. Design network automation around structured data and repeatable state convergence** | CLI text parsing is fragile; inventory and device differences must be modeled; repeated execution should not create unnecessary changes. | **Inferred:** brittle parsing; duplicated templates; implicit device assumptions; treating idempotence as a substitute for validation. | Structured API; inventory; host/group variables; reusable templates; idempotent tasks; device/vendor differences. | Prefer structured APIs where supported; model inventory and variables; separate templates from device data; use idempotent tasks and validate platform behavior. | EX-112–EX-113; P2 Batch 08, SRC-076 PDF pp. 32–33, 203–204, 379–391; P3 CS-39, D-54, JC-45. |
| **CD-41. Assess browser tracking through persistent identifiers, not IP addresses alone** | Third-party cookies can link browsing activity across changing IP addresses; privacy controls reduce some paths but may not eliminate all linkage. | **Inferred:** assuming IP rotation prevents tracking; treating HTTPS as eliminating every identifier leak; presenting historical prevalence as current. | Third-party cookie; request path; identifier leakage; HTTPS; browser privacy controls; cross-origin unlinkability. | Evaluate persistent identifiers and request behavior alongside transport protections; test controls against the studied linkage mechanism. | EX-114; P2 Batch 08, SRC-077 PDF pp. 1–3, 8–10; P3 CS-40, D-55, JC-46. |
| **CD-42. Separate infrastructure and application-layer DDoS resilience** | Network-level defenses may not stop complex application-layer request floods; origin exposure and observability affect resilience. | **Inferred:** treating a single perimeter control as sufficient; leaving origin paths exposed; omitting request-level visibility. | Attack layer; edge delivery; scaling; request filtering; attack surface; origin protection; logs. | Combine controls matched to infrastructure and application layers, reduce unnecessary exposure, protect the origin and retain visibility. | EX-115; P2 Batch 08, SRC-078 PDF pp. 8–25; P3 CS-41, D-56, JC-47. |

| **CD-43. Coordinate cross-team strategy and capability ownership** | Multiple teams may have overlapping responsibilities and fragmented training/tool resources; a strategy must be implemented, not merely published. | **Inferred:** treating separate team plans as a coordinated strategy; assuming capabilities are available; ignoring duplication or ownership gaps. | Shared objective; unit responsibilities; training and tool resources; overlap; capability gaps; measurable implementation indicators. | Define shared objectives and explicit ownership, make capabilities visible and review duplication and gaps across teams. | EX-116–EX-117; P2 Batch 09, SRC-079 PDF pp. 2–3, 9–20, 22–28, 39–43; P3 CS-42, D-57, JC-56. |
| **CD-44. Separate visible intervention from durable ecosystem effect** | Forum reactions and service disruption are observable but incomplete proxies for actual user behavior and long-term outcomes. | **Inferred:** equating takedown with deterrence; treating online comments as a market census; omitting deleted posts and unknown contributor identity. | Immediate disruption; observed reaction; displacement; long-term activity; sampling and identity uncertainty. | Combine quantitative indicators and qualitative interpretation; separate immediate disruption from durable effect and state what the evidence cannot prove. | EX-118–EX-119; P2 Batch 09, SRC-080 PDF pp. 1–5, 8–10; P3 CS-43, D-58, JC-57. |
| **CD-45. Validate ethical-testing findings and connect them to security properties** | Automated scanners can produce false positives; testing must support remediation and address system-specific CIA needs. | **Inferred:** reporting raw alerts as confirmed vulnerabilities; valuing finding count over remediation; ignoring confidentiality, integrity or availability impact. | Authorization and scope; scanner evidence; false positives; remediation; confidentiality; integrity; availability. | Validate scanner output, keep the work within client-defined boundaries and explain the affected security property. | EX-120–EX-121; P2 Batch 09, SRC-081 PDF pp. 13, 21–27, 94–95; P3 CS-44, D-59, JC-58. |
| **CD-46. Troubleshoot through controlled diagnosis rather than uncontrolled changes** | Multiple simultaneous changes obscure causality; a symptom can disappear without the root cause being understood. | **Inferred:** changing several variables at once; skipping baselines; failing to document or verify the fix. | Symptom; baseline; recent changes; fault domain; one-variable test; observations; verification. | Gather evidence, narrow the fault domain, test one variable at a time, document changes and verify the result. | EX-122; P2 Batch 09, SRC-082 PDF pp. 20–45, 61–90; P3 CS-45, D-60, JC-59. |
| **CD-47. Interpret mobile messaging artifacts in exact app/device context** | Local app storage may preserve information despite E2EE in transit; artifact layout and behavior vary by app/version. | **Inferred:** assuming E2EE prevents local artifacts; generalizing two apps to all XMPP clients; treating a timestamp as complete attribution. | App and version; Android version; local database; message/account metadata; timestamps; controlled test conditions. | Identify the exact client and device, preserve state, examine app-specific data stores and corroborate artifacts. | EX-123; P2 Batch 09, SRC-083 PDF pp. 1–4, 10–13; P3 CS-46, D-61, JC-60. |
| **CD-48. Combine asset-impact risk analysis with sensor visibility limits** | Risk depends on asset value, likelihood, impact and recovery cost; sensors only observe traffic within their visibility boundary. | **Inferred:** considering hardware cost alone; assuming IDS sees all switched internal traffic; ignoring time/trust assets or log retention. | Physical/intellectual/time/perception assets; threat likelihood; impact; recovery cost; sensor placement; switched traffic; host-based telemetry; log retention. | Assess assets and consequences, map sensor observation points and address visibility gaps with complementary monitoring. | EX-124–EX-125; P2 Batch 09, SRC-084 PDF pp. 14–16, 175–178; P3 CS-47, D-62, JC-61. |
| **CD-49. Evaluate privacy defenses against adaptive attackers and deployment constraints** | An attacker may know the defense and train on defended traces; a defense may impose bandwidth overhead or require unavailable real-time data. | **Inferred:** evaluating only against an unaware attacker; omitting overhead; presenting offline results as production-ready. | Attacker knowledge; defended training data; attack accuracy; bandwidth/latency overhead; trace availability; live packet generation. | Test against an informed attacker, report performance and overhead, and assess whether live deployment requirements can be met. | EX-126–EX-127; P2 Batch 09, SRC-085 PDF pp. 1–5, 13–14, 17–18; P3 CS-48, D-63, JC-62. |
| **CD-50. Preserve corpus and transformation provenance when evaluating text models** | Text-model quality depends on corpus construction and preprocessing; aggregate accuracy can conceal poor rare-class performance. | **Inferred:** undocumented corpus; hidden preprocessing; train/test leakage; accuracy-only model selection; unreported low support. | Corpus provenance; preprocessing; vectorization; cross-validation; precision; recall; F1; support; class imbalance. | Make the corpus and transformations explicit, use held-out/cross-validation evaluation and inspect class-level metrics and support. | EX-128–EX-129; P2 Batch 09, SRC-086 PDF pp. 5–8, 20–50, 58–95, 106–115; P3 CS-49, D-64, JC-63. |
| **CD-51. Authenticate public-key identity bindings separately from key secrecy** | A ciphertext can be encrypted to a substituted public key; certificate validation introduces a trust anchor whose compromise or substitution matters. | **Inferred:** assuming a key found in a directory belongs to the intended recipient; treating a certificate authority as infallible; equating encryption with recipient authentication. | Public-key source; identity binding; certificate signature; trust anchor; CA compromise; key substitution. | Verify the identity-to-key binding through an authenticated trust mechanism. Keep cipher/key secrecy distinct from key authenticity and document the trust dependency. | EX-130–EX-131; P2 Batch 10 SRC-087 PDF pp. 4, 7, 15–20; P3 CS-50, D-65, JC-64. |
| **CD-52. Assess cryptographic strength beyond key length** | Mathematical attacks, implementation leakage and social engineering act at different layers; a large key space only addresses exhaustive search. | **Inferred:** presenting key size as complete proof of strength; ignoring side channels or human key handling; comparing symmetric and asymmetric sizes directly. | Best known attack; key space; algorithm disclosure; timing/power/EM leakage; key custody; symmetric/asymmetric distinction. | State the adversary model and best known attack. Assess algorithm, key, implementation and human exposure; treat historical key-size tables as time-bound. | EX-132–EX-133; P2 Batch 10 SRC-088 PDF pp. 10–12; P3 CS-50, D-66, JC-65. |
| **CD-53. Trace brokered-data provenance and test re-identification** | Personal data may pass through several intermediaries and be repurposed; removing direct identifiers does not prevent linkage with other datasets. | **Inferred:** trusting anonymization labels; assuming “open source” means generally public; ignoring intermediaries, buyer purpose or legal basis. | Original collector; tracking firm; broker; intermediaries; buyer; purpose; linkage data; public-availability claim; procurement language. | Reconstruct the data supply chain, assess linkage and re-identification, and verify what “publicly available” means in the actual procurement context. | EX-134–EX-137; P2 Batch 10 SRC-089 PDF pp. 5, 7–14, 15–22; P3 CS-51, D-67, JC-66. |
| **CD-54. Evaluate threshold-share lifecycle when participants are removed** | A removed participant may retain previously issued shares; roster changes do not erase information already learned. | **Inferred:** assuming removal from a server list invalidates all old shares; omitting collusion and refresh assumptions from the threshold model. | Threshold (t); active and removed participants; old shares; refresh; share verification; malicious coalition. | Specify membership transitions, refresh and revocation behavior; evaluate whether old shares remain usable and state the coalition assumptions. | EX-138–EX-139; P2 Batch 10 SRC-090 PDF pp. 1–2, 6–8; P3 CS-52, D-68, JC-67. |
| **CD-55. Evaluate encrypted-traffic classifiers against their actual data and observer model** | Traffic features can remain visible under encryption, but classification quality depends on observer vantage, ground truth, dataset and evaluation design. | **Inferred:** treating classification as decryption; accepting same-dataset cross-validation as external validation; ignoring label quality or false positives. | Local observer; known site set; packet size/timing/volume; capture separation; ground-truth labels; dataset; cross-validation; false positives/negatives. | State what the observer can see, verify labels and capture provenance, and distinguish within-dataset results from external generalization. | EX-140–EX-142; P2 Batch 10 SRC-091 PDF pp. 2–15; P3 CS-53, D-69, JC-68. |
| **CD-56. Distinguish inferred network paths from measured paths and account for availability costs** | AS/IX route prediction may differ from observed paths; path-avoidance rules can reduce adversary exposure while making circuits unavailable. | **Inferred:** treating route inference as ground truth; generalizing old volunteer-relay measurements; ignoring circuit failures when evaluating privacy controls. | AS/IX prediction; traceroute; relay coverage; path independence; guard/exit choice; circuit creation failure; network snapshot. | Compare prediction with measurements, preserve data coverage and time limits, and evaluate privacy benefit alongside service availability. | EX-149–EX-150; P2 Batch 10 SRC-095 PDF pp. 1–15; P3 CS-53, D-70, JC-69. |
| **CD-57. Assess APT resilience through corroborated behavior rather than compliance or isolated indicators** | Targeted actors may adapt tools and leave misleading artifacts; one visible indicator rarely describes the whole intrusion state. | **Inferred:** equating compliance with security; relying only on signatures; declaring containment after removing one obvious artifact. | Unexpected data flows; access patterns; indicator provenance; signature limitations; compliance evidence; corroborating host/network records. | Treat compliance and indicators as partial evidence. Correlate behavior and data flows, investigate alternative explanations and preserve uncertainty until containment is corroborated. | EX-143–EX-144; P2 Batch 10 SRC-092 PDF pp. 13–20; P3 CS-54, D-71, JC-70. |
| **CD-58. Classify virtual-currency systems and identify lawful off-chain evidence** | Ledger visibility does not automatically identify a person; providers, records, intermediaries and jurisdictions vary. | **Inferred:** conflating virtual currency with e-money; treating an address as a real-world identity; using historical legal examples as current law. | Currency type; centralization; exchange/provider; intermediary; off-chain record; jurisdiction; legal authority; record retention. | Classify the system first, map the relevant providers and jurisdictions, identify possible off-chain records and establish legal authority before attribution. | EX-145–EX-146; P2 Batch 10 SRC-093 PDF pp. 8–18, 24–35, 44–56; P3 CS-55, D-72, JC-71. |
| **CD-59. Separate firewall enforcement/logging from dedicated detection and analysis** | A firewall can constrain and log traffic, while IDS and analysis tools provide different observation and interpretation capabilities. | **Inferred:** treating firewall presence as complete monitoring; replacing IDS visibility with packet-filter rules; treating logging and alert analysis as the same function. | Firewall policy; packet logs; IDS sensor; alert analysis; response tool; traffic coverage; tool age/version. | Map enforcement, logging, observation and analysis roles separately. Use firewall telemetry as a complementary layer and time-bound historical tooling claims. | EX-147–EX-148; P2 Batch 10 SRC-094 PDF pp. 9–14, 23–27; P3 CS-56, D-73, JC-72. |
| **CD-60. Separate key validity from trust and manage anonymity leakage in proof disclosure** | A valid key binding does not establish that its owner is trusted; stronger proof of trust may reveal chain structure that identifies the sender. | **Inferred:** treating validity as trust; disclosing chain length or multiple paths without assessing identity leakage; assuming zero-knowledge means no metadata is revealed. | Key validity; signer policy; trust level/transitivity; chain length; recipient key; message hash; partial disclosure; expiration; multiple paths. | Evaluate validity and trust separately. Specify exactly what the verifier must learn, minimize disclosure and assess whether chain structure or length is identifying. | EX-151–EX-152; P2 Batch 10 SRC-096 PDF pp. 2–8, 12–15, 22–24; P3 CS-57, D-74, JC-73. |
| **CD-61. Evaluate firewall performance without losing inspection coverage** | A firewall policy can be logically correct while rule complexity and integrated functions exceed packet-processing capacity. | **Inferred:** treating policy correctness as proof of full inspection; ignoring queues, packet loss, delay or traffic passing without inspection. | Rule count and order; integrated functions; offered traffic rate; throughput; queues; missed inspection; network service requirements. | Evaluate policy complexity and processing capacity together. Test the actual architecture and report both performance and inspection coverage. | EX-153–EX-154; SRC-097 PDF pp. 2–3, 10; P3 CS-58, D-75, JC-74. |
| **CD-62. Distinguish delayed control data, stability and safety** | Authentic control data can arrive too late; a bounded system state may still violate its safe operating range. | **Inferred:** assuming unmodified data is harmless; treating stability as proof of safety; applying a simulated AGC mitigation directly to a live system. | Packet delay; clock synchronization; BIBO stability; safety boundary; system operating point; simulator fidelity; mitigation impact. | Model timing as a threat, assess stability and safety separately and preserve the simulation and clock assumptions behind any mitigation. | EX-155–EX-158; SRC-098 PDF pp. 1–3, 5, 8–11; P3 CS-59, D-76, JC-75. |
| **CD-63. Match message protection and authenticity checks to the user's threat model** | Encryption, authentication, deniability and forward secrecy are distinct properties; interaction can protect high-risk users but excessive prompts create habituation. | **Inferred:** equating encryption with all security properties; treating a valid signature as complete sender authentication; using one warning/default profile for every user. | Threat model; confidentiality; signature/key validity; sender identity; message timestamp; confirmation prompts; warning habituation; email transformation. | State the required properties, match defaults to the threat model and verify sender/key/message context. Handle unexpected message structures conservatively. | EX-159–EX-162; SRC-099 PDF pp. 9–13, 100–103, 110–112; P3 CS-60, D-77–D-78, JC-76–JC-77. |
| **CD-64. Interpret censorship findings within their measurement context** | Blocking behavior changes over time and may vary by geography, relay type and vantage point. | **Inferred:** treating a dated observation as current/global; generalizing from a small deployment; ignoring the measurement window. | Date; country/vantage; bridge vs public relay; blocking duration; scanning behavior; deployed network topology. | Preserve measurement date, vantage point and relay setup; repeat observations before drawing current reachability conclusions. | EX-163–EX-164; SRC-100 PDF pp. 1–7; P3 CS-61, D-79, JC-78. |
| **CD-65. Assess worst-case privacy leakage across repeated guard selections** | A location-dependent relay choice can leak probabilistic information; repeated observations accumulate leakage, and average metrics may conceal worst-case behavior. | **Inferred:** relying only on average entropy; ignoring composition; evaluating routing resilience without privacy leakage or performance. | Client AS; guard-selection distribution; repeated observations; Shannon/min/guessing entropy; Max-Divergence; BGP resilience; network snapshot. | State the adversary model, evaluate worst-case metrics and composition, and compare privacy with routing resilience and performance. | EX-165–EX-167; SRC-101 PDF pp. 1–6, 10–16; P3 CS-62, D-80, JC-79. |
| **CD-66. Preserve SSD evidence under controller-side cleanup** | TRIM and garbage collection depend on the full storage path and can continue internally after external write-blocking. | **Inferred:** assuming a write blocker prevents internal cleanup; applying old OS/device compatibility claims to modern SSDs; equating physical remnants with logical recoverability. | OS; filesystem; interface; controller; firmware; TRIM; garbage collection; DRAT/DZAT; acquisition timing. | Establish the actual host and device configuration before interpreting recoverability. Separate physical persistence from data accessible through the acquisition interface. | EX-168–EX-170; SRC-102 PDF pp. 3–6, 8, 12–19; P3 CS-63, D-81, JC-80. |
| **CD-67. Reason through packet-flow hooks, rule order and connection state** | Tables, chains and hook points describe different dimensions; individual packet matching differs from stateful connection context. | **Inferred:** confusing tables with chains; ignoring default policy or rule order; treating packet filtering as equivalent to connection tracking. | Packet direction; Netfilter hook; table function; chain; rule order; built-in policy; connection state; NAT. | Trace the packet path, identify the table and chain, inspect rule order and end policy, and distinguish packet matches from connection tracking. | EX-171–EX-173; SRC-103 PDF pp. 6–15, 32–34; P3 CS-64, D-82, JC-81. |
| **CD-68. Consider secondary routing and availability effects of defensive controls** | A control intended to reject abusive behavior may change connection acceptance or subsequent route selection. | **Inferred:** assuming the intended effect is the only effect; treating a preliminary poster as production validation; overlooking fallback and availability behavior. | DoS mitigation; connection rejection; client fallback; guard selection; route exposure; study maturity. | Review control side effects on routing and availability; preserve the evidence maturity and test limitations. | EX-174–EX-175; SRC-104 PDF pp. 1–2; P3 CS-65, D-83, JC-82. |
| **CD-69. Evaluate website-fingerprinting defenses with scenario-specific overhead** | Encrypted traffic can retain size, direction and timing signals; defense performance varies by classifier and open/closed-world assumptions, while padding has operational cost. | **Inferred:** treating encryption as metadata privacy; reporting accuracy without scenario/false-positive context; omitting bandwidth and delay overhead. | Observer vantage; packet features; classifier; dataset; open/closed world; TPR/FPR/F1; bandwidth; latency. | State the observable features and scenario; evaluate against the intended classifier and report privacy effectiveness with bandwidth and delay cost. | EX-176–EX-178; SRC-105 PDF pp. 1–4, 10–13; P3 CS-66, D-84, JC-83. |
| **CD-70. Include implementation leakage in cryptographic assurance** | A mathematically strong primitive may leak information through timing, power or processor behavior in a concrete implementation. | **Inferred:** assuming abstract cipher strength proves implementation resistance; ignoring observable correlations and implementation context. | Cipher model; implementation; timing; power; processor state; side-channel observations; attacker capability. | Assess the concrete implementation as well as the abstract primitive. Keep historical examples separate from current assurance standards. | EX-179–EX-180; SRC-106 PDF pp. 1–3, 12–13; P3 CS-67, D-85, JC-84. |


## 3. Domain-specific branches

The cross-source demands above are organizing patterns, not a single procedure. The expanded sampled knowledge separates into sixty-nine branches: sixty-seven source-specific branches and two cross-source synthesis branches:

### 3.1 Offensive tool-building
- Fit the script to the task and required protocol/inspection layer.
- Check platform, privilege, runtime, interface and tool-version assumptions.
- Treat the book's speed-versus-polish approach as a book-specific development trade-off, not a general production or forensic standard.
- Evidence: EX-001–EX-008; Black Hat Python PDF pp. 19–20, 25, 32–33, 58–71, 161–175; P2 lines 155–240.

### 3.2 Enterprise policy and governance
- Establish authority, constituency, policy scope and ownership.
- Align security goals with mission, assets, business processes and risk.
- Use local impact/probability prioritization without claiming universal objectivity.
- Distinguish compliance and implementation activity from achieved outcomes.
- Evidence: EX-009–EX-017; Policy Guidebook PDF pp. 19–109; P2 lines 301–398.

### 3.3 Defensive network security monitoring
- Assume prevention is not sufficient on its own; retain detection, analysis and escalation capability.
- Map threats to evidence feeds and process context.
- Balance collection depth with storage, processing and staffing capacity.
- Treat alerts as analyst inputs, not automatically confirmed incidents.
- Evidence: EX-018–EX-025; Applied NSM PDF pp. 37–89; P2 lines 449–535.

### 3.4 Digital forensics
- Establish legal scope and document the scene.
- Weigh volatility against acquisition-induced change.
- Preserve evidence identity, custody, integrity and reproducibility.
- Validate tools and report actions/findings; do not treat hashing alone as complete defensibility.
- Evidence: EX-026–EX-034; Digital Forensics PDF pp. 32–140; P2 lines 574–671.

### 3.5 Cryptographic foundations
- Define the security property and adversary model.
- Evaluate constructions and composition under explicit assumptions.
- Consider identity binding, key lifecycle and ephemeral-state protection.
- Keep formal cryptographic proof distinct from operational testing and implementation assurance.
- Evidence: EX-035–EX-040; Applied Cryptography PDF pp. 1–3, 18–19, 29–34, 67–68, 366–378, 809–816, 846; P2 lines 725–790.


### 3.6 Healthcare risk governance
- Turn risk analysis into risk-reduction decisions and translate framework objectives into owned, time-bound controls.
- Preserve the distinction between a compliance artifact and an operating control.
- Evidence: EX-086–EX-087; Healthcare Cybersecurity Program PDF pp. 17–18, 56–59; P2 Batch 07.

### 3.7 Network-log evidence and corroboration
- Preserve originals, analyze copies, document log production and corroborate events across independent sources.
- Account for remote preservation and time synchronization; keep historical legal admissibility claims jurisdiction-bound.
- Evidence: EX-088–EX-089; Computer Forensics: Network Intrusions PDF pp. 27–35; P2 Batch 07.

### 3.8 CTI and PDF structural analysis
- Assess indicators before applying them to decisions.
- Consider PDF internal objects and active content rather than relying only on rendered appearance.
- Evidence: EX-090–EX-091; Cyber Threat Intelligence PDF pp. 8–11, 174–178; P2 Batch 07.

### 3.9 Firewall policy and packet context
- Treat allowed traffic as an explicit trust decision; review packet context and connection history where available.
- Do not equate NAT with security.
- Evidence: EX-092–EX-093; Building Internet Firewalls PDF pp. 52, 134–138; P2 Batch 07.

### 3.10 Linux hardening and privileged workstations
- Apply least privilege and layered defenses; protect privileged workstations against unattended physical access.
- Understand the different residual-data properties of suspend and hibernation.
- Evidence: EX-094–EX-095; Linux Hardening PDF pp. 16–18, 47–50; P2 Batch 07.

### 3.11 Linux forensic timelines
- Correlate system journal and hardware-state events to reconstruct machine availability and possible physical interaction.
- Do not treat proximity indicators as person identification or intent.
- Evidence: EX-096, EX-099; Practical Linux Forensics PDF pp. 258–266; P2 Batch 07.

### 3.12 Network-flow forensics
- Validate sensor placement and export format; account for time skew and NAT; corroborate flow hypotheses with host/authentication evidence.
- Evidence: EX-097–EX-098; Network Forensics PDF pp. 212–217; P2 Batch 07.

### 3.13 Authorized penetration testing
- Establish ownership, authority, jurisdiction, scope and rules of engagement before testing.
- Treat customer-focused reporting as part of the engagement value.
- Evidence: EX-100–EX-101; PTES Documentation PDF pp. 9–14; P2 Batch 07.

### 3.14 Flash-memory forensics
- Account for wear leveling and logical/physical storage differences.
- Preserve baseline images and compare controlled states; do not generalize limited study results.
- Evidence: EX-102–EX-103; Flash Memory Forensics PDF pp. 25–44; P2 Batch 07.


### 3.15 Authorized penetration testing
- Confirm written authority and clear, achievable objectives before technical testing.
- Resolve infeasible goals during preparation.
- Evidence: EX-104; Pen Testing and Ethical Hacking Study Guide PDF pp. 14–15; P2 Batch 08.

### 3.16 Web vulnerability review and impact triage
- Treat state-changing GET requests as a design warning; assess actual impact and user-interaction prerequisites.
- Evidence: EX-105–EX-106; Real-World Bug Hunting PDF pp. 97–100, 104–109; P2 Batch 08.

### 3.17 Crime-script analysis
- Use bounded process models to identify intervention points; preserve the review's search and representativeness limits.
- Evidence: EX-107; Crime scripting systematic review PDF pp. 8–16; P2 Batch 08.

### 3.18 Encrypted-traffic classification
- Evaluate the target, dataset, false-positive trade-off and compute cost; classification is not decryption.
- Evidence: EX-108; Tor Encrypted Traffic Monitoring survey PDF pp. 2–6; P2 Batch 08.

### 3.19 Darknet OSINT pipeline quality
- Separate collection, storage, enrichment and link analysis; validate automated entities and relationships against source context.
- Evidence: EX-109–EX-110; Data Mining in the Dark PDF pp. 8–9, 20–24, 39–42; P2 Batch 08.

### 3.20 SSD forensic recovery limits
- Account for TRIM, garbage collection, firmware, controller and timing differences before estimating recoverability.
- Evidence: EX-111; SSD/TRIM article PDF pp. 1–7; P2 Batch 08.

### 3.21 Network programmability and automation
- Prefer structured APIs, explicit inventory, reusable templates and idempotent tasks; validate vendor-specific behavior.
- Evidence: EX-112–EX-113; Network Programmability and Automation PDF pp. 32–33, 203–204, 379–391; P2 Batch 08.

### 3.22 Web tracking privacy
- Assess third-party identifiers and request behavior alongside IP addresses and HTTPS; preserve historical-study boundaries.
- Evidence: EX-114; Cookies That Give You Away PDF pp. 1–3, 8–10; P2 Batch 08.

### 3.23 DDoS resilience
- Address infrastructure and application-layer failure modes with complementary controls, origin protection and visibility.
- Evidence: EX-115; AWS Best Practices for DDoS PDF pp. 8–25; P2 Batch 08.


### 3.24 Cross-team strategy governance
- Coordinate shared objectives, explicit ownership, training/tool visibility and evaluation of implementation.
- Evidence: EX-116–EX-117; DOJ OIG FBI dark-web audit PDF pp. 2–3, 9–20, 22–28, 39–43; P2 Batch 09.

### 3.25 Intervention outcome evaluation
- Separate immediate disruption, observed reaction, possible displacement and durable effect; preserve sampling and identity limits.
- Evidence: EX-118–EX-119; law-enforcement approaches study PDF pp. 1–5, 8–10; P2 Batch 09.

### 3.26 Ethical testing and CIA security foundations
- Validate scanner findings, keep testing remediation-oriented and explain confidentiality, integrity and availability impact.
- Evidence: EX-120–EX-121; CEH v11 guide PDF pp. 13, 21–27, 94–95; P2 Batch 09.

### 3.27 Operational troubleshooting
- Gather evidence, isolate fault domains, change one variable at a time and verify the result.
- Evidence: EX-122; DevOps Troubleshooting PDF pp. 20–45, 61–90; P2 Batch 09.

### 3.28 Mobile messaging forensics
- Interpret local artifacts in the context of the exact app, version and device; do not equate E2EE in transit with local encryption at rest.
- Evidence: EX-123; XMPP Android forensics study PDF pp. 1–4, 10–13; P2 Batch 09.

### 3.29 Asset risk and monitoring coverage
- Consider asset type, likelihood, impact and recovery cost; map the traffic each sensor can observe.
- Evidence: EX-124–EX-125; Active Defense PDF pp. 14–16, 175–178; P2 Batch 09.

### 3.30 Website-fingerprinting privacy defense
- Evaluate defenses against informed attackers, report overhead and identify live deployment constraints.
- Evidence: EX-126–EX-127; Mockingbird PDF pp. 1–5, 13–14, 17–18; P2 Batch 09.

### 3.31 Text analytics and model evaluation
- Preserve corpus and transformation provenance; evaluate class-level performance and sample support.
- Evidence: EX-128–EX-129; Applied Text Analysis with Python PDF pp. 5–8, 20–50, 58–95, 106–115; P2 Batch 09.

### 3.32 Firewall performance and inspection coverage
- Evaluate policy complexity and processing capacity together; distinguish rule correctness from traffic actually inspected.
- Evidence: EX-153–EX-154; SRC-097 PDF pp. 2–3, 10; P2 Batch 11.

### 3.33 Cyber-physical timing and safety
- Model delayed control data as a threat; distinguish stability from safety and preserve the simulation assumptions behind mitigation.
- Evidence: EX-155–EX-158; SRC-098 PDF pp. 1–3, 5, 8–11; P2 Batch 11.

### 3.34 GnuPG message protection and authenticity
- Separate encryption from authentication and other properties; match user interaction to threat model and verify sender/message context.
- Evidence: EX-159–EX-162; SRC-099 PDF pp. 9–13, 100–103, 110–112; P2 Batch 11.

### 3.35 Tor censorship and bridge reachability
- Preserve observation date, geography, relay type and measurement conditions when evaluating blocking.
- Evidence: EX-163–EX-164; SRC-100 PDF pp. 1–7; P2 Batch 11.

### 3.36 Privacy-preserving guard selection
- Evaluate worst-case information leakage and repeated-observation composition alongside routing resilience.
- Evidence: EX-165–EX-167; SRC-101 PDF pp. 1–6, 10–16; P2 Batch 11.

### 3.37 SSD forensic acquisition
- Establish the host/storage path and controller behavior before estimating deleted-data recoverability.
- Evidence: EX-168–EX-170; SRC-102 PDF pp. 3–6, 8, 12–19; P2 Batch 11.

### 3.38 Linux packet filtering and connection tracking
- Trace Netfilter hooks, tables and chains; inspect rule order and policy; distinguish packet matches from connection state.
- Evidence: EX-171–EX-173; SRC-103 PDF pp. 6–15, 32–34; P2 Batch 11.

### 3.39 Application-layer routing and defensive-control side effects
- Consider how denial-of-service controls may affect route selection and availability; retain the poster's preliminary status.
- Evidence: EX-174–EX-175; SRC-104 PDF pp. 1–2; P2 Batch 11.

### 3.40 Website fingerprinting and RBP
- Distinguish encrypted payloads from observable traffic metadata; evaluate the proposed defense with scenario-specific overhead.
- Evidence: EX-176–EX-178; SRC-105 PDF pp. 1–4, 10–13; P2 Batch 11.

### 3.41 Side-channel cryptanalysis and implementation security
- Assess observable implementation leakage separately from the mathematical primitive.
- Evidence: EX-179–EX-180; SRC-106 PDF pp. 1–3, 12–13; P2 Batch 11.

## 4. Relationships and non-equivalences

1. **Authority precedes action:** scope and authority frame policy enforcement and case-based forensic acquisition. Organizational policy authority is not legal search/seizure authority.
2. **Goals precede prioritization:** define the protected mission/assets and relevant threat before ranking threats or choosing telemetry.
3. **Threat priority is not security effectiveness:** impact × probability is a local prioritization aid, not an outcome metric.
4. **Visibility constrains inference:** absence from a selected feed does not establish absence of the threat; alerts require context and analysis.
5. **Collection is a value/cost trade-off:** operational minimum and ideal collection levels should be explicit and revisited.
6. **Method follows context:** technical examples are constrained by protocol, platform, privilege, runtime and inspection depth.
7. **Forensic acquisition is case-dependent:** live and dead acquisition involve competing volatility and alteration risks; the sample does not resolve every case.
8. **Integrity is necessary but not sufficient:** a hash match does not independently establish authority, custody, tool validation or reproducibility.
9. **Assurance follows the claim:** implementation verification, outcome validation, operational QA and formal proof answer different questions.
10. **Feedback is domain-specific:** monitoring, policy review, investigation and tool compatibility inform later decisions, but no single review cadence is established.

11. **Investigation data needs provenance:** tool output and automated correlation are not proof of identity; collection authority, source/time/version and independent validation matter (EX-064–EX-065).
12. **Passive observation is not attribution:** darknet sensors provide a limited viewpoint; classify traffic and validate correlation before assigning campaign or actor meaning (EX-066–EX-068).
13. **CTI sharing is a trust/governance relationship:** data exchange requires contributor authority and handling rules, not merely a technical feed (EX-069).
14. **Identity assurance has layers:** certificate identity, private-key custody, device attestation and resource authorization are different claims (EX-070–EX-073).
15. **Cloud ownership and visibility are separate:** shared responsibility assigns controls, asset inventory determines what is known, and telemetry determines what is observable (EX-074–EX-077).
16. **Automated review and contextual review are complementary:** scanners identify patterns; threat modeling and human review interpret reachability, business impact and countermeasures (EX-078–EX-079).
17. **Application controls protect different boundaries:** authentication behavior, CSRF intent, XSS resistance and TLS peer identity are not interchangeable (EX-080–EX-082).
18. **Source quality constrains the model:** a historical dataset is descriptive; front matter, architecture-only pages and integrity-failed sources cannot support claims about uninspected technical content (EX-083–EX-085).
 

19. **Risk analysis and operating controls are separate stages:** risk analysis identifies what matters; named roles, activities and timing make selected controls executable (EX-086–EX-087).
20. **Log availability is not log authenticity:** provenance, preservation and corroboration determine what can responsibly be inferred from logs (EX-088–EX-089).
21. **Threat intelligence is assessed information:** raw indicators and PDF structural features are evidence inputs, not self-sufficient incident conclusions (EX-090–EX-091).
22. **Firewall presence is not policy quality:** explicit allow decisions shape the trust boundary; NAT and packet context have distinct roles (EX-092–EX-093).
23. **Host hardening includes physical exposure:** least privilege and layered controls must be paired with workstation/session safeguards (EX-094–EX-095).
24. **System-state traces are not attribution:** Linux journal/hardware events can establish state transitions, but do not independently identify a person or intent (EX-096, EX-099).
25. **Flow telemetry is viewpoint-dependent:** sensor placement, format, time skew and NAT constrain correlation; host evidence is needed for stronger claims (EX-097–EX-098).
26. **Testing authorization precedes testing capability:** ownership, scope and rules of engagement are independent constraints; reporting connects findings to business risk (EX-100–EX-101).
27. **Logical deletion is not physical sanitization:** flash translation and wear leveling require device-aware acquisition and controlled comparison (EX-102–EX-103).


28. **Authorization precedes testing:** a client's objective and signed authority are prerequisites, not details inferred from technical reach (EX-104).
29. **Request semantics and impact are separate:** a state-changing GET is a design warning; severity depends on demonstrated effect and prerequisites (EX-105–EX-106).
30. **Crime scripts are bounded models:** intervention points can support prevention, but a limited review does not prove a universal process (EX-107).
31. **Traffic classification is dataset-dependent:** classifier output and resource cost are conditional; classification is not decryption (EX-108).
32. **Automated OSINT output requires validation:** collection and NLP stages can generate plausible but non-actionable results (EX-109–EX-110).
33. **SSD deletion and physical recovery differ:** TRIM and garbage collection make recovery device- and timing-dependent (EX-111).
34. **Automation should converge on intended state:** structured APIs and idempotent tasks reduce fragility but do not remove validation needs (EX-112–EX-113).
35. **IP addresses are not the only web identifier:** third-party cookies can support cross-site linkage even when addresses change (EX-114).
36. **DDoS layers require distinct defenses:** infrastructure protection does not replace application-layer controls (EX-115).


37. **Strategy requires implementation governance:** published objectives do not guarantee coordinated responsibilities, capabilities or measurable progress (EX-116–EX-117).
38. **Disruption is not durable deterrence:** immediate service removal and forum reaction do not establish long-term ecosystem change (EX-118–EX-119).
39. **Scanner output is not confirmed vulnerability evidence:** validate alerts and connect findings to the system's CIA priorities (EX-120–EX-121).
40. **Symptom removal is not root-cause diagnosis:** controlled one-variable tests and verification preserve causal understanding (EX-122).
41. **E2EE in transit is not local at-rest protection:** mobile app databases may retain artifacts under specific versions and device conditions (EX-123).
42. **Sensor presence is not complete visibility:** topology and placement determine what a network IDS can observe (EX-125).
43. **Offline privacy performance is not live readiness:** adaptive attacker evaluation and operational constraints matter (EX-126–EX-127).
44. **Aggregate accuracy is not class-level reliability:** cross-validation and support reveal weak minority-class performance (EX-128–EX-129).


45. **Cryptographic secrecy and identity authenticity are different properties:** a public algorithm can remain secure while key authenticity still fails through substitution or a compromised trust anchor (EX-130–EX-133).
46. **Anonymization and public availability require provenance checks:** data-broker supply chains and linkage risks can defeat assumptions based only on removed identifiers or procurement labels (EX-134–EX-137).
47. **Participant removal is not information erasure:** a threshold system must account for retained old shares and collusion after membership changes (EX-138–EX-139).
48. **Encrypted content and observable metadata are different:** local-observer traffic fingerprinting and AS/IX path observation expose different information and require separate threat models (EX-140–EX-142, EX-149–EX-150).
49. **Prediction is not measurement:** route inference and controlled traffic classification both require explicit data provenance and limits before results are generalized (EX-141–EX-142, EX-149).
50. **Compliance and a single indicator are not proof of APT resilience:** behavior, data flows and corroboration matter when assessing targeted intrusion claims (EX-143–EX-144).
51. **Ledger transparency is not identity attribution:** virtual-currency investigation may depend on intermediaries, off-chain records, jurisdiction and lawful access (EX-145–EX-146).
52. **Firewall telemetry is not a substitute for all detection:** filtering, logging, IDS observation and alert analysis are complementary functions (EX-147–EX-148).
53. **Validity and trust are not equivalent:** a key can belong to an identity without the owner being trusted under a recipient's policy (EX-151).
54. **Trust evidence can reduce anonymity:** proof of chain existence and trust level may reveal chain length or path structure (EX-152).

## 5. Boundaries and unresolved questions

- **No single expert:** the catalogue combines different authors, disciplines, genres and purposes. This model does not claim one person's integrated mental model.
- **No direct SME elicitation:** no subject-matter expert interview or simulation interview was conducted. The cognitive-demand explanations and any row marked inferred are analytical reconstructions from written evidence, not observed expert/novice performance.
- **Limited source sample:** sixty-one PDFs were partially inspected; 152 records are not a representative sample of all 651 catalogue entries. The other 588 catalogue PDFs remain outside this sample.
- **Uneven domain coverage:** the Linux Security Cookbook remains only inspected at front matter/contents level; the new Linux Firewalls sample covers only its introductory pages. Detailed CTI sharing, incident response, identity governance and other catalogue areas require further justified sampling.
- **Dated/limited material:** sources include historical Python/runtime tooling, 2003/2010 cryptography introductions, 2007 Linux firewall tooling, 2014 virtual-currency legal context, 2015 Tor/threshold research, U.S.-focused 2021 data-broker analysis, 2015 OWASP cheat sheets, 2019 cloud guidance and 2021 breach data. Current settings and legal claims require current verification.
- **No operational prescription:** this model is not a current incident-response playbook, legal opinion, configuration baseline, cryptographic implementation guide or compliance standard.
- **No agent-runtime model:** the inspected boundary did not establish the Cybersecurity Kit's own agent prompt, runtime, routing or source-selection behavior.
- **Licensing remains unresolved:** upstream catalogue licensing was not stated; no bulk retrieval or republication of source books is authorized by this model.

## 6. Provenance

The Mental Model is synthesized from the three expanded P3 analysis models, which group accepted P2 extraction records EX-001–EX-152 from sixty-one partially inspected PDFs. Each cognitive-demand row points to exact P2 record IDs and page locations. Batch 10 records EX-130–EX-152 are in P2-EXTRACTION-BATCH-10.md; the prior records and batch reports are indexed in P2-EXTRACTION-LOG.md.

Primary evidence paths:
- cybersecurity/mental-model/P2-EXTRACTION-LOG.md
- cybersecurity/mental-model/P2-EXTRACTION-BATCH-05.md
- cybersecurity/mental-model/P2-EXTRACTION-BATCH-06.md
- cybersecurity/mental-model/P2-EXTRACTION-BATCH-10.md
- cybersecurity/mental-model/P3-CUE-STRATEGY-MODEL.md
- cybersecurity/mental-model/P3-DECISION-MODEL.md
- cybersecurity/mental-model/P3-JUDGMENT-CRITERIA-MODEL.md

## 7. Representation method note

The table shape follows the ACTA cognitive-demands-table approach described by Laura G. Militello and Robert J. B. Hutton, *Applied Cognitive Task Analysis (ACTA): A Practitioner's Toolkit for Understanding Cognitive Task Demands* (1998), which recommends consolidating difficult cognitive elements, why they are difficult, common errors, and cues/strategies. This citation supports the representation format only; it is not cybersecurity evidence.


| **CD-10. Authorize and bound adversarial testing** | Written authority, target scope, exclusions and stop conditions must be clear before testing. Reconnaissance and discovery outputs must be interpreted within that boundary. | **Inferred:** treating technical reachability as permission; scanning ambiguous ranges; continuing beyond an exclusion. | Written authorization; statement of work; target range; exclusions; rules of engagement; reconnaissance output. | Establish authorized assets and exclusions before testing. Use reconnaissance to guide only in-scope tests and report actionable remediation. Confirm target lists before scanning. | EX-041–EX-043, EX-061; P2 Batch 05 lines 34–72, 294–306; P3 CS-10, D-16, D-26, JC-15. |
| **CD-11. Separate confidentiality, integrity and peer authenticity** | Encryption does not automatically provide integrity or authenticate the intended peer. Use-case constraints may affect where and how protections are enabled. | **Inferred:** treating encryption as a complete guarantee; assuming a protected channel authenticates the correct peer; omitting integrity without evaluating the use case. | Required security property; latency/battery limits; integrity activation; certificate chain and hostname validation; adversary model. | State the property required. Evaluate confidentiality, integrity, authentication and availability separately. Validate peer identity and authenticated records; explain any use-case trade-off. | EX-044, EX-048, EX-057–EX-060; P2 Batch 05 lines 73–85, 125–150, 242–293; P3 CS-11, D-17, D-25, JC-16. |
| **CD-12. Build an observable monitor–analyze–policy–enforce path** | Monitoring, analysis, policy and enforcement are separate functions. Missing telemetry and indiscriminate mitigation can create blind spots or collateral denial of service. | **Inferred:** assuming a dashboard sees every service; treating an alert as a confirmed incident; blocking legitimate users; leaving the management plane unprotected. | Traffic anomalies; missing service logs; detection rules; policy recommendation; legitimate-user impact; management/orchestration exposure. | Verify telemetry collection. Separate monitoring, analysis, policy and enforcement. Use selective mitigation where feasible and protect the control plane. | EX-045–EX-046, EX-055; P2 Batch 05 lines 86–111, 216–228; P3 CS-12, D-18, JC-18. |
| **CD-13. Constrain access and reach across trust boundaries** | Network paths, credentials, application privileges and administrative domains create different routes to sensitive resources. | **Inferred:** public workloads bridge into corporate networks; shared storage keys are overbroad; applications hold unnecessary privilege; controllers expose unnecessary detail. | Public/private workload placement; network rules; corporate connectivity; storage-key and SAS scope; application privilege; administrative-domain boundary. | Segment workloads, restrict network paths, scope tokens, avoid embedded secrets and apply least privilege. Use abstractions that enable necessary coordination without erasing administrative boundaries. | EX-047–EX-049, EX-053–EX-054, EX-062; P2 Batch 05 lines 112–150, 190–215, 307–319; P3 CS-13, D-19, D-20, JC-19. |
| **CD-14. Determine whether the evidence-acquisition path can be trusted** | The operating system, storage stack, firmware or guest environment may itself be compromised or altered by collection. | **Inferred:** trusting OS-level reads despite a suspected bootkit hook; trusting software firmware reads when firmware may be compromised; installing guest tools without accounting for modification. | Suspected rootkit/bootkit; low-level storage hooks; firmware acquisition layer; guest-agent requirement; hypervisor access; tenant privacy; snapshot/suspension impact. | Identify the acquisition layer and whether it lies inside the suspected compromise boundary. Prefer an independent path where feasible. Keep acquisition selective and document state changes and operational impact. | EX-050–EX-052, EX-063; P2 Batch 05 lines 151–189, 320–332; P3 CS-14, D-21, D-22, JC-17. |
| **CD-15. Protect key custody and cryptographic assumptions** | Data encryption, key storage, randomness, peer validation and protocol lifecycle are separate dependencies. | **Inferred:** embedding keys; using predictable random values; skipping peer validation; assuming protocol security protects compromised endpoints. | Key location; application reverse-engineering; random-source quality; API errors; TLS peer validation; nonce/key lifecycle; adversary budget. | Separate key custody from ciphertext. Use cryptographic randomness with correct error handling. Validate peer identity. State adversary and protocol assumptions; distinguish channel guarantees from endpoint security. | EX-056–EX-060, EX-062; P2 Batch 05 lines 229–293, 307–319; P3 CS-15, D-23–D-25, JC-20. |
| **CD-16. Qualify recommendations by source age, platform and inspection coverage** | A concept may remain useful while its commands, APIs or defaults become obsolete. Selected-page inspection cannot establish whole-book coverage. | **Inferred:** applying historical commands as current defaults; generalizing one platform-specific case; treating a search miss as proof of absence; treating a proposal as deployed evidence. | Publication era; platform/runtime; API/tool version; exact pages inspected; proposed versus implemented status; licence and reuse constraints. | Preserve date, platform and page-range caveats. Verify current implementation details before operational use. Treat uninspected pages as evidence gaps. | EX-044–EX-063; P2 Batch 05 lines 73–332, 398–410; P3 CS-16, D-27, JC-21. |
| **CD-17. Preserve authority, provenance and human validation in investigative data** | Investigative sources are volatile and tools may change; automated associations do not prove identity or culpability. | **Inferred:** collecting without clear authority; missing tool/version/time; treating a normalized association as verified identity. | Legal authority; investigative scope; source; timestamp; tool/version; transformation; independent corroboration. | Define the investigative boundary; record source and transformation metadata; preserve raw evidence separately; validate attribution independently. | EX-064–EX-065; P2 Batch 06 lines 46–71; P3 CS-17, D-28, JC-22. |
| **CD-18. Classify passive network intelligence before correlation or attribution** | Unsolicited traffic can be scanning, backscatter or misconfiguration; sensor viewpoint and time window shape what is visible. | **Inferred:** attributing a campaign from one packet or one sensor; treating historical traffic frequencies as current. | Passive darknet observation; protocol/time distribution; sensor coverage; multiple correlated indicators; possible false positives. | Classify observations, compare temporal/protocol/sensor context, correlate independent indicators and validate before attribution. | EX-066–EX-068; P2 Batch 06 lines 72–110; P3 CS-18, D-29, JC-23. |
| **CD-19. Treat collaborative CTI as a governed trust relationship** | Cross-sector sharing requires contributor authority, consumer roles and information-handling rules; technical feed integration alone is insufficient. | **Inferred:** assuming that sharing endpoints establish trust; inventing a detailed sharing model from introductory pages. | Government/industry/partner participants; contributor and consumer roles; authority; classification/handling rules. | Define roles and handling boundaries before exchange; keep unsupported schema details open until substantive evidence is inspected. | EX-069; P2 Batch 06 lines 111–123; P3 CS-19, D-30, JC-24. |
| **CD-20. Evaluate zero-trust identity, policy enforcement and device assurance separately** | Network location, certificate identity, private-key custody and measured device state provide different forms of assurance. | **Inferred:** trusting internal location; treating a certificate as proof of healthy hardware; assuming TPM prevents runtime misuse. | Subject/device identity; resource policy; policy decision and enforcement; CA keys; TPM-backed key; measured state/attestation. | Authenticate subject and device, authorize the specific resource, separate policy decision from enforcement, protect trust anchors and understand attestation limits. | EX-070–EX-073; P2 Batch 06 lines 124–175; P3 CS-20, D-31–D-32, JC-25. |
| **CD-21. Connect cloud responsibility, asset inventory and incident telemetry** | Provider/customer control boundaries vary by service; unknown assets and missing logs create gaps in both ownership and observability. | **Inferred:** assuming the provider owns customer data access; accepting undocumented risk; scanning only known assets; interpreting missing logs as no event. | IaaS/PaaS/SaaS service boundary; risk treatment; data classification; resource tags; asset pipeline; log/metric coverage; time synchronization. | Map control ownership; document risk treatment; inventory/classify assets; connect inventory to tooling; choose and verify useful telemetry and retention. | EX-074–EX-077; P2 Batch 06 lines 176–227; P3 CS-21, D-33–D-34, JC-26. |
| **CD-22. Use contextual threat modeling to focus secure code review** | Automated findings require reachability, business context and an understanding of application components and trust boundaries. | **Inferred:** treating scanner output as a complete review; spreading effort evenly; applying one risk score mechanically. | Application architecture/configuration; components; trust boundaries; threat categories; attack paths; root causes; countermeasures. | Decompose the application, trace plausible paths, map threats to countermeasures and combine manual review with automated testing. | EX-078–EX-079; P2 Batch 06 lines 228–253; P3 CS-22, D-35, JC-27. |
| **CD-23. Separate authentication, request intent and transport identity** | Login responses, browser ambient credentials, XSS, CSRF tokens and TLS peer validation protect different boundaries. | **Inferred:** relying on generic page text while response codes differ; assuming CSRF tokens defeat XSS; treating TLS enablement as peer authentication. | Authentication error behavior; session; state-changing request; CSRF token; XSS; certificate validation; private-key protection; protocol age. | Normalize failure behavior; apply current CSRF controls; address XSS; validate certificate identity; verify current protocol configuration. | EX-080–EX-082; P2 Batch 06 lines 254–292; P3 CS-23, D-36, JC-28. |
| **CD-24. Qualify statistical and technical claims by source quality and coverage** | A report's dataset may be historical and selective; a title, preface or table of contents does not establish technical content. | **Inferred:** presenting historical frequencies as forecasts; inferring uninspected chapters; using integrity-failed source bytes. | Dataset year/composition; inclusion criteria; inspected page ranges; front matter only; architecture-only material; hash mismatch. | State sample and period; use historical data descriptively; promote only page-supported claims; preserve source-integrity failures and coverage gaps. | EX-083–EX-085; P2 Batch 06 lines 293–331; P3 CS-24, D-37–D-38, JC-29. |

## 8. Additional source-specific branches

### 8.1 Authorized penetration testing
- Establish written authority, target scope and exclusions before testing.
- Use reconnaissance to guide later tests; convert findings into actionable remediation.
- Confirm target lists before scanning and interpret silence in light of probe filtering.
- Evidence: EX-041–EX-043, EX-061; PenTest+ PDF pp. 60–89; Nmap PDF pp. 75–99; P2 Batch 05 lines 34–72, 294–306.

### 8.2 Network discovery
- Confirm target ranges and exclusions before scanning.
- Use discovery probes appropriate to the network; interpret silence in light of filtering.
- Evidence: EX-061; Nmap Network Scanning PDF pp. 75–99; P2 Batch 05 lines 294–306.

### 8.3 5G security and network orchestration
- Evaluate user-plane confidentiality, integrity and authenticity separately.
- Monitor availability threats and avoid indiscriminate mitigation where legitimate devices may be blocked.
- Separate monitoring, analytics, policy recommendation and enforcement; protect the management/orchestration plane.
- Preserve administrative domains while coordinating end-to-end services through abstractions.
- Evidence: EX-044–EX-047; 5G System Design PDF pp. 253–273; P2 Batch 05 lines 73–124.

### 8.4 Enterprise network defense architecture
- Map distinct security requirements to suitable controls.
- Layer controls, limit authority and prefer operable designs.
- Evidence: EX-048–EX-049; Enterprise Network/Security Management PDF pp. 487–492; P2 Batch 05 lines 125–150.

### 8.5 Malware, firmware and acquisition-path forensics
- Treat hidden malware storage as family/version-specific evidence.
- Assess whether storage or firmware acquisition can be manipulated by the suspected compromise.
- Evidence: EX-050–EX-052; Rootkits and Bootkits PDF pp. 387–419; P2 Batch 05 lines 151–189.

### 8.6 Cloud application, network and monitoring security
- Protect storage credentials and scope temporary access.
- Segment public-facing and corporate-connected workloads.
- Verify log forwarding, alert coverage and recurring posture checks.
- Evidence: EX-053–EX-055; Azure Applications PDF pp. 106–126, 162–182, 221–241; P2 Batch 05 lines 190–228.

### 8.7 Mobile application and cryptographic security
- Protect key custody separately from local encrypted data.
- Authenticate the server and validate untrusted input.
- Use cryptographic randomness and reason about TLS key establishment, authenticated records and key lifecycle.
- Evidence: EX-056–EX-060; Android Security PDF pp. 63–103; Serious Cryptography PDF pp. 64–84, 346–366; P2 Batch 05 lines 229–293.

### 8.8 Enterprise web application security
- Identify privileged code and trust boundaries.
- Validate untrusted input, protect logs and secrets, and constrain serialization/dynamic-code paths.
- Evidence: EX-062; Enterprise Web Applications PDF pp. 83–104; P2 Batch 05 lines 307–319.

### 8.9 Cloud virtual-machine forensics
- Consider hypervisor-level selective acquisition to reduce guest modification and tenant privacy impact.
- Document snapshot/suspension trade-offs and provider dependencies.
- Evidence: EX-063; Cloud VPS Forensics thesis PDF pp. 41–70; P2 Batch 05 lines 320–332.



## 9. Batch 06 source-specific branches

### 9.1 Dark-web investigative evidence
- Establish authority and scope; preserve source, timestamp, tool/version and transformations.
- Separate raw observations from normalized data and identity conclusions.
- Evidence: EX-064–EX-065; Dark Web Marketplace Investigations PDF pp. 1–8, 10–17; P2 Batch 06 lines 46–71.

### 9.2 Passive darknet threat intelligence
- Classify scanning, backscatter and misconfiguration before interpreting observations.
- Compare time, protocol and sensor viewpoint; correlate and validate before attribution.
- Evidence: EX-066–EX-068; Darknet CTI thesis PDF pp. 75–78, 101–105; P2 Batch 06 lines 72–110.

### 9.3 Collaborative CTI governance
- Define contributors, consumers, authority and information-handling rules before sharing.
- The detailed architecture remains a gap because only introductory pages were inspected.
- Evidence: EX-069; Collaborative CTI thesis PDF pp. 1–30; P2 Batch 06 lines 111–123.

### 9.4 Zero-trust identity and device assurance
- Do not trust network location alone; authenticate subject/device and authorize each resource.
- Separate policy decision and enforcement; protect CA/private keys and understand TPM attestation limits.
- Evidence: EX-070–EX-073; Zero Trust Networks PDF pp. 13–17, 30–42, 45–57, 85–97; P2 Batch 06 lines 124–175.

### 9.5 Cloud responsibility, asset governance and incident telemetry
- Map provider/customer responsibility for the service; document risk treatment.
- Inventory and classify assets; connect inventory to tools; choose logs/metrics from the threat model.
- Evidence: EX-074–EX-077; Practical Cloud Security PDF pp. 14–32, 46–58, 151–163; P2 Batch 06 lines 176–227.

### 9.6 Secure code review and threat modeling
- Understand application context, decompose components and trust boundaries, trace attack paths and map countermeasures.
- Use automated scans as complements, not replacements, for contextual review.
- Evidence: EX-078–EX-079; OWASP Code Review Guide v2 PDF pp. 10–14, 35–40; P2 Batch 06 lines 228–253.

### 9.7 Web authentication, CSRF and transport identity
- Normalize authentication failure behavior; protect state-changing requests; address XSS; validate TLS peer identity.
- Do not copy protocol settings from static 2015-era guidance.
- Evidence: EX-080–EX-082; OWASP Cheat Sheets PDF pp. 12–19, 40–46, 154–166; P2 Batch 06 lines 254–292.

### 9.8 Breach-pattern analysis
- Describe incidents through actors, actions, assets, security impacts and timelines.
- Treat report frequencies as historical sample descriptions, not deterministic predictions.
- Evidence: EX-084–EX-085; 2021 DBIR PDF pp. 6–24; P2 Batch 06 lines 306–331.

SRC-057's inspected pages are front matter/contents only; SRC-058 is architecture context without an established security model. They remain coverage gaps rather than substantive branches.

## 10. Expanded sample gate results

- P2 expanded sample: [47997579498](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47997579498) — Traceability PASS, Cognitive Content PASS, Domain Relevance PASS for forty-three PDFs / EX-001–EX-115. The earlier P2 runs [47995374804](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47995374804) and [47990159815](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47990159815) remain historical for their smaller bases.
- P3 expanded sample: [47997959187](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47997959187) — Traceability PASS, Cognitive Content PASS, Domain Relevance PASS for forty-three PDFs / EX-001–EX-115. The earlier P3 runs [47995752973](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47995752973) and [47990593708](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47990593708) remain historical for their smaller bases.
- P4 run [47998361957](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47998361957) passed for forty-three PDFs / EX-001–EX-115. Earlier P4 runs [47996137279](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47996137279) and [47992986042](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47992986042) remain historical for 34/103 and 25/85 respectively.
- The current P2/P3/P4 gates accept forty-three partially inspected PDFs and EX-001–EX-115; none of these gates establishes full 651-entry catalogue coverage.


## 11. Batch 07 cognitive-demands extension — P4 PASS

P2 Batch 07 passed unanimously in run [47995374804](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47995374804), and the expanded P3 analysis passed unanimously in run [47995752973](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47995752973). This working P4 extension adds CD-25–CD-33 and nine domain-specific branches for EX-086–EX-103.

The extension preserves ACTA boundaries: cognitive-pressure explanations are evidence-grounded analytical explanations, common errors are inferred rather than observed novice performance, and no SME interview or simulation has been conducted. The previous P4 PASS in run 47992986042 remains historical for twenty-five PDFs / 85 records. The Batch 07 P4 three-judge gate passed for thirty-four PDFs / 103 records in run 47996137279.


## Final P4 gate result — Batch 07

- Run: [47996137279](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47996137279)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated P4 status: **PASS**

The ACTA-style Mental Model at this historical Batch 07 checkpoint covered 34 partially inspected PDFs and EX-001–EX-103. The earlier P4 PASS in run 47992986042 remains historical for the 25-PDF / 85-record basis. Full Cybersecurity Kit reconstruction remains IN PROGRESS.


## 12. Batch 08 cognitive-demands extension — P4 PASS

P2 Batch 08 passed unanimously in run [47997579498](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47997579498), and the expanded P3 analysis passed unanimously in run [47997959187](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47997959187). This working P4 extension adds CD-34–CD-42 and nine source-specific branches for EX-104–EX-115.

The extension preserves ACTA boundaries: cognitive-pressure explanations are analytical reconstructions from written sources; common errors are inferred rather than observed novice performance; no SME interview or simulation has been conducted. The previous P4 PASS in run 47996137279 remains scoped to 34 PDFs / 103 records. The fresh P4 three-judge gate passed for 43 PDFs / 115 records in run 47998361957.


## Final P4 gate result — Batch 08

- Run: [47998361957](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47998361957)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated P4 status: **PASS** for 43 partially inspected PDFs / EX-001–EX-115.


## 13. Batch 09 cognitive-demands extension — P4 gate pending

P2 Batch 09 passed unanimously in run [48000000463](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48000000463), and the expanded P3 analysis passed unanimously in run [48000471431](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48000471431). This working P4 extension adds CD-43–CD-50 and eight source-specific branches for EX-116–EX-129.

The extension preserves ACTA boundaries: cognitive-pressure explanations are analytical reconstructions from written sources; common errors are inferred rather than observed novice performance; no SME interview or simulation has been conducted. The previous P4 PASS in run 47998361957 remains scoped to 43 PDFs / 115 records. A fresh P4 three-judge gate is required for 51 PDFs / 129 records.


## 14. Batch 10 cognitive-demands extension — P4 gate passed

P2 Batch 10 passed unanimously in run [48008154340](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48008154340), and the expanded P3 analysis passed unanimously in run [48009075596](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48009075596). This working P4 extension adds CD-51–CD-60 and nine source-specific branches and one cross-source synthesis branch for EX-130–EX-152.

### 14.1 Cryptographic foundations and key authenticity
- Separate cipher, key, implementation and identity-to-key binding.
- Assess the best known attack and human/implementation weaknesses; do not rely on key length alone.
- Evidence: EX-130–EX-133; SRC-087–SRC-088.

### 14.2 Data-broker privacy and procurement
- Trace collection, intermediaries, broker, buyer and purpose.
- Test re-identification through linkage and verify what “publicly available” means in the actual procurement.
- Evidence: EX-134–EX-137; SRC-089.

### 14.3 Dynamic threshold decryption
- Model membership changes, refresh, revocation and retained old shares separately.
- Do not assume removing a participant erases knowledge already obtained.
- Evidence: EX-138–EX-139; SRC-090.

### 14.4 Tor traffic fingerprinting
- State the local-observer model, candidate-site assumptions, traffic features and ground-truth pipeline.
- Distinguish within-dataset validation from external generalization.
- Evidence: EX-140–EX-142; SRC-091.

### 14.5 APT resilience and defensive evidence review
- Treat compliance and signature matching as partial evidence.
- Correlate behavior and data flows; do not conclude containment from one artifact.
- Evidence: EX-143–EX-144; SRC-092.

### 14.6 Virtual-currency investigation
- Classify the value system before interpreting activity.
- Identify intermediaries, off-chain records, jurisdiction and legal authority.
- Evidence: EX-145–EX-146; SRC-093.

### 14.7 Linux firewall and IDS layering
- Separate filtering, logging, IDS observation and alert analysis.
- Preserve the historical date of the book's named tools.
- Evidence: EX-147–EX-148; SRC-094.

### 14.8 Tor network-path adversaries
- Distinguish predicted paths from measured paths.
- Evaluate path-independence defenses against both adversary exposure and circuit availability.
- Evidence: EX-149–EX-150; SRC-095.

### 14.9 Anonymous webs of trust
- Separate key validity from signer trust.
- Use selective disclosure while assessing chain-length and path-structure leakage.
- Evidence: EX-151–EX-152; SRC-096.

### 14.10 Cross-source identity and privacy trade-offs
- Public-key authenticity, threshold membership, network-path exposure and zero-knowledge trust proofs all depend on explicit adversary and information-disclosure assumptions.
- Do not collapse them into a single generic “cryptography” or “anonymity” control.
- Evidence: EX-130–EX-152; P3 CS-50–CS-57.

The extension preserves ACTA boundaries: cognitive-pressure explanations are analytical reconstructions from written sources; common errors are inferred rather than observed novice performance; no SME interview or simulation has been conducted. P2, P3 and final corrected P4 gates pass for 61 PDFs / EX-001–EX-152 in runs 48008154340, 48009075596 and 48010304648.


## 15. Final P4 gate result — Batch 10

- Final corrected run: [48010304648](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48010304648)
- Traceability: PASS
- Cognitive Content: PASS
- Domain Relevance: PASS
- Missing judges: none
- Majority voting: prohibited
- Consolidated P4 status: **PASS** for 61 partially inspected PDFs / EX-001–EX-152.
- The final corrected run revalidated the exact branch taxonomy: 57 source-specific branches and one cross-source synthesis branch.
- Detailed verdicts and artifact hashes: [P4-GATE-REPORT-BATCH-10.md](P4-GATE-REPORT-BATCH-10.md).

**Batch 10 completion:** P2, P3 and P4 have all passed for the expanded 61-PDF / 152-record basis. The complete 649-PDF catalogue remains IN PROGRESS; 588 PDFs remain outside the partial-inspection sample. Batch 11 has not started.


## 16. New Execution Batch 2 / repository Batch 11 cognitive-demands extension — P4 working model

P2 passed unanimously for 71 partially inspected PDFs / EX-001–EX-180 in run [48015337676](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48015337676). P3 passed unanimously for the same basis in run [48016252720](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48016252720). This working P4 extension adds CD-61–CD-70 and ten source-specific branches plus one cross-source synthesis branch.

### 16.1 Firewall performance and inspection coverage
- Evaluate throughput and policy complexity together; distinguish correct rules from effective inspection under load.
- Evidence: EX-153–EX-154; SRC-097; P3 CS-58, D-75, JC-74.

### 16.2 Cyber-physical timing, stability and safety
- Treat delay as a security threat even when payloads remain intact; assess stability and safety separately.
- Evidence: EX-155–EX-158; SRC-098; P3 CS-59, D-76, JC-75.

### 16.3 GnuPG threat-model and sender-authenticity decisions
- Match user interaction to risk; distinguish encryption from authentication; verify key identity and message context.
- Evidence: EX-159–EX-162; SRC-099; P3 CS-60, D-77–D-78, JC-76–JC-77.

### 16.4 Tor censorship measurement
- Preserve the time, geography, relay type and vantage point of blocking observations.
- Evidence: EX-163–EX-164; SRC-100; P3 CS-61, D-79, JC-78.

### 16.5 Differentially private Tor guard selection
- Evaluate worst-case leakage and repeated observations alongside routing resilience and performance.
- Evidence: EX-165–EX-167; SRC-101; P3 CS-62, D-80, JC-79.

### 16.6 SSD forensic acquisition
- Account for TRIM, garbage collection, controller/firmware and full storage-path dependencies.
- Evidence: EX-168–EX-170; SRC-102; P3 CS-63, D-81, JC-80.

### 16.7 Linux packet filtering and stateful context
- Trace packet-flow hooks and chains; inspect rule order and default policy; separate packet matches from connection state.
- Evidence: EX-171–EX-173; SRC-103; P3 CS-64, D-82, JC-81.

### 16.8 Application-layer defensive-control side effects
- Review whether DoS mitigation affects route selection and availability; preserve the preliminary nature of the evidence.
- Evidence: EX-174–EX-175; SRC-104; P3 CS-65, D-83, JC-82.

### 16.9 Website-fingerprinting defense and overhead
- Assess visible traffic metadata and evaluate the defense in its intended scenario with bandwidth and delay cost.
- Evidence: EX-176–EX-178; SRC-105; P3 CS-66, D-84, JC-83.

### 16.10 Cryptographic implementation leakage
- Assess timing, power and processor-state leakage separately from abstract cipher strength.
- Evidence: EX-179–EX-180; SRC-106; P3 CS-67, D-85, JC-84.

### 16.11 Cross-source observability and control-cost synthesis
- Encryption does not automatically conceal traffic metadata or implementation leakage. Defensive controls can also affect availability, latency, bandwidth and route selection.
- Evidence: EX-153–EX-180; P3 CS-68–CS-69.

The expanded taxonomy now contains **67 source-specific branches and two cross-source synthesis branches (69 total)**. The ACTA boundary remains unchanged: cognitive-pressure explanations are analytical reconstructions from written sources, common errors are inferred rather than observed novice performance, and no direct SME interview or simulation was conducted. Historical source, data, model, device and tool limitations remain explicit.

**P4 gate:** pending independent three-judge validation for 71 PDFs / EX-001–EX-180. The prior P4 PASS in run 48010304648 remains valid only for 61 PDFs / EX-001–EX-152.
