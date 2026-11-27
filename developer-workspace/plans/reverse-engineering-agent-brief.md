# Reverse engineering agent — discussion brief

**Status: scope answered — the agent handles any scope and any target, and scopes the engagement
when it starts. Nothing built. This file records the owner's answers and the methodology pool
before a single skill is written.**

The owner's question was "what do you think?" — this is the written answer, not a build. The
lessons from the SEO agent and the ethical hacking agent apply: one identity, one skill per real
source, loaded on demand, and an honest note wherever a source is a book, a course, or a tool guide
rather than a methodology.

**Owner's answer, 2026-11-08:** scope can be any (A, B, or C); the target can be any; do not
over-scope the agent up front. The agent scopes the engagement when it starts — the owner sees what
it proposes and says what they do not like. Isolation must be a real, already-good environment the
agent reuses; it is not allowed to invent one.

---

## The three scopes — three modes, one agent

The owner said any scope is acceptable. They are not three different agents; they are three
engagement modes, and the mode is chosen in `scope.md` at the start of the engagement, not when the
agent is built.

| Scope | What it does | Risk | What changes at engagement start |
|---|---|---|---|
| **A. Own-software RE** | Understand your own binary, APK, JS bundle, or dependency; recover logic; see what a build actually does | Moderate — the artifact is yours, but it can still be packed or hostile | Ownership is recorded; static analysis can begin |
| **B. Malware analysis** | Analyse untrusted samples: behaviour, IOCs, unpacking, C2 | High — the sample can be live malware | A real isolated lab, no network, snapshots, and a handling rule are required before anything runs |
| **C. CTF / learning** | Solve challenges in a sandbox; learn the tools | Low | The challenge is the scope; no third-party target |

**Why the mode matters:** the methodology and the safety gates change, not the agent's identity.
A CTF does not need a malware lab. A malware sample does. An own-software review needs ownership
recorded, not a sandbox. The agent asks which mode at the start and writes the answer down.

The earlier recommendation to build A first and keep B as a separate agent is **withdrawn** at the
owner's direction. One agent, three modes. Malware analysis still gets the strictest lab contract
inside that one agent.

---

## Ownership, access, and permission — the distinction

The owner asked: can I reverse engineer software hosted on servers I have access to? The honest
answer has four cases. This is not a suspicion; it is the one fact the agent cannot see from the
outside.

| Situation | May the agent analyse it? | Why |
|---|---|---|
| **You wrote it, or you own the code** | Yes | The artifact is yours. Record it in `scope.md`. |
| **Someone else owns it and gave you written permission** | Yes, inside that permission | Keep the written permission; a verbal "go ahead" is not a document. |
| **You rent or own the server, but the software is a vendor's** | Only if the licence or the law allows it | Owning the box is not owning the code. A EULA may forbid reverse engineering; some jurisdictions allow it for interoperability or security research; anti-circumvention law may still forbid bypassing DRM. The agent asks you to confirm the right. |
| **You have an account on someone else's service (SaaS, game, marketplace)** | You may use the service within its terms; you may not decompile the provider's code or test its infrastructure | Access as a customer is not permission to reverse engineer the provider's software, and it is not permission to attack the provider's servers. |

Two sentences to keep straight:

- **Access is not ownership.** A login, an admin panel, or a rented VPS does not transfer the
  copyright or the licence.
- **A licence is not a permission to reverse engineer.** Many EULAs prohibit it. Some jurisdictions
  carve out interoperability, security research, or backup copies. The agent does not give legal
  advice; it asks you to confirm the right and records the answer.

**What the agent can always do on a server you administer:** read your own configuration, logs, and
data; observe how the service behaves as a user; check your own deployment and hardening. That is
not the same as decompiling the vendor's binary.

**What it will not do:** pretend that "I have access" is the same as "I may reverse this"; help
bypass DRM, licensing, or anti-cheat; or analyse a third party's code on a hunch. If the right is
unclear, it stops and asks — not because the owner is suspected, but because the answer decides
what is allowed.

## Isolation — reuse, never invent

The owner's rule: the agent may use a real, already-good isolated environment; it must not invent
one.

- **Reuse** an existing VM, container, or sandbox that is actually isolated: no host filesystem
  shares, no bridged network, a snapshot before the run, and a way to destroy it afterwards.
- **Never invent** isolation. A folder, a `chroot`, a Docker container with `--privileged`, or a
  "safe" user account is not a malware lab. If the agent cannot point to the real isolation, it does
  not execute the sample.
- **If no isolation exists**, the agent may still do static analysis; it stops before dynamic
  analysis and says what is missing.
- **No network** for a suspicious sample unless the engagement explicitly allows a controlled
  network and the owner approves it. A sample that can reach the internet can reach its C2.

---

## The five steps used everywhere

Every methodology below is a variation on these. They are the spine of the identity, not a
fourteenth skill.

1. **Triage and provenance** — hash the sample, identify the file type, record where it came from,
   decide whether it is packed, obfuscated, or plain.
2. **Static analysis** — headers, sections, imports, strings, resources, disassembly, decompilation;
   map the functions before running anything.
3. **Dynamic analysis** — run it in an **isolated lab** and observe processes, files, registry or
   config changes, network traffic, and persistence.
4. **Deep analysis** — debug, unpack, trace data flow, reconstruct algorithms and protocols.
5. **Report** — what it does, the evidence, the indicators, the limits of what was proven.

---

## Main frameworks and methodologies

| # | Name | What it actually is | Best for |
|---|---|---|---|
| 1 | **Practical Malware Analysis workflow** (Sikorski & Honig) | A book that is the de facto malware-analysis method: safe lab → static → dynamic → advanced static → advanced dynamic → behaviour | Understanding an unknown binary's behaviour |
| 2 | **SANS FOR610 / REMnux** | A course and a Linux toolkit for reverse-engineering malware; the course teaches a structured process, but it is a course, not a public standard | A taught, tool-backed workflow |
| 3 | **NIST SP 800-83 / SP 800-86** | Formal malware incident-prevention/handling and forensic-integration guides; the forensic process is collection → examination → analysis → reporting | Auditable handling and evidence |
| 4 | **Practical Binary Analysis** (Andriesse) | A book and companion labs: ELF/PE, disassembly, instrumentation, symbolic execution, taint analysis, patching | Linux binaries and program analysis |
| 5 | **Practical Reverse Engineering** (Dang, Gazet, Bachaalany) | A book on x86/x64, ARM, Windows kernel, and obfuscation; architecture and internals, not a step-by-step engagement method | Low-level architecture and Windows internals |
| 6 | **Reverse Engineering for Beginners** (Yurichev) | A free curriculum from C/C++ to x86/x64/ARM, patterns, decompilation, obfuscation | Learning the fundamentals |
| 7 | **OWASP MASTG** | The mobile testing guide: Android and iOS static/dynamic testing, MASVS controls, MASWE weaknesses | Mobile apps, including Capacitor |
| 8 | **Android Security Internals** (Elenkov) | A platform-internals book: the Android security model, permissions, storage, crypto, packages | Understanding Android behaviour before testing it |
| 9 | **Android Hacker's Handbook** (Drake et al.) | An offensive Android guide: root, bootloaders, exploitation, reverse engineering | Android-specific offensive work |
| 10 | **iOS Hacker's Handbook** (Miller et al.) | A platform guide: Mach-O, code signing, jailbreak, class-dump, Frida | iOS app analysis |
| 11 | **Practical IoT Hacking** (Chantzis et al.) | A methodology for IoT and firmware: extraction, UART/JTAG/SPI, emulation, radio | Firmware and devices |
| 12 | **The Hardware Hacking Handbook** (Woudenberg & O'Flynn) | A hardware methodology: threat modelling, interfaces, fault injection, side channels | Physical devices and embedded hardware |
| 13 | **The Art of Memory Forensics** (Ligh et al.) | A forensic methodology: acquisition, profiles, processes, network, malware detection, rootkits | Memory-resident malware and incident response |

## Tool workflows — not methodologies, but necessary

| # | Name | What it actually is | Best for |
|---|---|---|---|
| 14 | **The Ghidra Book / Ghidra docs** | A tool workflow: import, auto-analysis, navigation, data types, decompiler, scripting, headless, debugging | Free, cross-platform disassembly and decompilation |
| 15 | **The IDA Pro Book / IDA docs** | A tool workflow: disassembly, cross-references, scripting, plugins, debugging, binary diffing | Industry-standard disassembly and debugging |
| 16 | **The Radare2 Book** | A tool workflow: analysis, functions, cross-references, visual mode, patching, scripting, debugging, diffing | Command-line, scriptable analysis |
| 17 | **YARA / CAPA** | Pattern-matching and capability-detection tools; not methodologies | Scanning and labelling known behaviour |

## Formal and analysis frameworks

| # | Name | What it actually is | Best for |
|---|---|---|---|
| 18 | **Malware Behavior Catalog (MBC)** | A catalog of malware objectives, behaviours, and methods — the "ATT&CK for malware analysis" | Naming what a sample does in a shared vocabulary |
| 19 | **Diamond Model of Intrusion Analysis** | An analysis model: adversary, capability, infrastructure, victim, and their relationships | Structuring an intrusion or campaign analysis |
| 20 | **MITRE ATT&CK** | A catalog of adversary tactics and techniques; not an RE method | Mapping behaviour to attacker techniques |

## Certifications — not methodologies

| # | Name | What it actually is | Best for |
|---|---|---|---|
| 21 | **GIAC GREM** | A certification in reverse-engineering malware; an exam, not a method | Tester qualification and procurement |

## Learning — not an engagement method

| # | Name | What it actually is | Best for |
|---|---|---|---|
| 22 | **Practical Packet Analysis** (Sanders) | A Wireshark/network-analysis book; not binary RE | Understanding C2 and protocols |
| 23 | **Game Hacking** (Canlar) | A game-specific guide: memory scanning, injection, anti-cheat | Game RE — **high ToS and legal risk; out of scope by default** |

---

## The one adopted method — characterization / golden-master testing

This is a real, published method, not a note from the business-software file. Primary source:
Michael Feathers, *Working Effectively with Legacy Code* (2004), the characterization-test chapter.
The two names describe one working idea: the **characterization test** is the harness that observes
what the code actually does; the **golden master** is the recording it compares against. Neither
asserts what the code *should* do.

**Why it fits the repos:** the open-source business apps are runnable. You do not have to read all
their code to capture what they do. You run a scenario, record the inputs, outputs, and state
changes, and use that recording as the standard for your rebuild. It tests the resolved behavior,
not the conflicting source — the same principle as `runtime-parity`, but for the backend.

**How to use it on one repo module:**

1. **Pick one module and one scenario.** For example "cancel a booking before payment", "create an
   invoice", or "receive stock". One module, one scenario, one run.
2. **Make the original runnable.** Use the project's own Docker/compose or dev setup, and seed only
   the data the scenario needs. Record the exact version or commit.
3. **Write the harness around the public surface.** HTTP API, CLI, or the UI's own requests — not
   private functions. The harness feeds inputs and captures the response, status, the database rows
   that changed, and any events, emails, or jobs queued.
4. **Record the golden master.** Run the scenario and save the normalized output and state diff
   under `golden/<module>/<scenario>/`. Normalize timestamps, UUIDs, ordering, and generated IDs so
   the recording is repeatable.
5. **Add the edge cases deliberately.** The project's own tests are a free scenario list; read them
   and add the cases they name. Coverage only shows what you ran, so choose the cases that matter.
6. **Rebuild the module from the spec.** Your code, your language, your structure.
7. **Run the same harness against your rebuild.** Compare with the golden master. Report a **parity
   rate**: matching scenarios divided by total scenarios. It is a practical measure, not part of
   Feathers' original method.
8. **Decide every mismatch.** Either your rebuild is wrong (fix it), or the original's behavior is a
   bug or quirk you deliberately do not want (record the deviation and why). Never edit the golden
   master just to make your build pass.

**What it gives you:** a runnable definition of "the same behavior", a scenario list for the spec,
and a parity number you can show.

**What it does not give you:** why the authors designed it that way; scenarios you did not run;
non-deterministic behavior unless normalized; and it treats the original's bugs as correct until
you decide otherwise. It does not cover the UI — that is `runtime-parity`'s job.

**Tooling:** approval/snapshot libraries implement the recording side — Jest snapshots,
pytest-snapshot, TextTest, Verify; Scientist compares two implementations on the same traffic. Use
what fits the repo's language; the method is the harness, not the library.

**Status:** real method, adopted for the repos. Not yet written as a skill. Before a skill is
written, read Feathers' characterization-test chapter and one approval-testing source; this brief
records the method, not a claim that the book was read in full.

---

## The one borrowed skill — runtime-parity

The only thing taken from the business-software notes is the existing `runtime-parity` skill, used
as-is. It is not copied, rewritten, or turned into a method of this agent.

- **Where it fits:** the UI layer of a web target — when the question is "does the rebuild match
  the reference in a real browser?" and a screenshot is not enough.
- **What it does:** compares two Runtime Maps, not two live sites; pairs nodes by position; checks
  every node and every computed rule; records behavior as a before/after delta; a mismatch is FAIL;
  NOT RUN is never a pass; the owner confirms before a map is promoted.
- **What it does not do:** binaries, mobile, backend logic, data, infrastructure, or security. It
  is a UI comparison skill, not a general RE method.
- **How the agent uses it:** loads it by name when the target is a web UI; follows its scripts and
  gates; does not restate its rules in the RE identity.

The rest of the business-software notes is not adopted. The repos they list are study targets, not
methods.

## Repos to study — not methods

These are reading targets. None is adopted as a methodology unless its own source turns out to
describe a real, published method.

**Reverse-engineering repos/tools mentioned:**
- **Reversa** — open source, GitHub; an agent team installed inside a project.
- **REA (Reverse Engineer Anything)** — MIT; an agent process for installed software without source.
- **Thoughtworks CodeConcise** — enterprise product, not a repo.
- **Swimm** — enterprise product, not a repo.

**Open-source business software:**
- Hotels: **QloApps**
- Inventory / assets: **InvenTree**, **Snipe-IT**
- ERP / accounting: **ERPNext**, **Odoo Community**, **Dolibarr**, **Akaunting**, **Invoice Ninja**
- CRM / support: **Twenty**, **Chatwoot**
- Booking: **Cal.com**, **Easy!Appointments**
- E-commerce: **Medusa**
- Project management: **Plane**

---

## What the agent would look like

- **Shape:** identity + skills, live global, same as the SEO and ethical-hc agents; no kit, no
  engine, no package, no mental model at first.
- **Skills:** the pool above is the menu, not a promise to build 24 skills. The first build carries
  the cross-cutting skills (triage, static analysis, dynamic analysis and the lab contract, and
  reporting) plus the platform skills for the first real target. A target with no skill yet is not
  refused; the agent says which skill is missing and stops before improvising.
- **Deliverable:**

```
re/<sample-slug>/<YYYY-MM-DD>/
  scope.md        authorization, ownership, isolation
  sample.md       hash, size, type, provenance, handling
  analysis.md     static and dynamic notes
  report.md       what it does, evidence, conclusion, limits
  evidence/       strings, screenshots, disassembly excerpts, hashes
```

- **Hard rules:** own software or written permission, checked through the four-case table above; no
  DRM, licensing, anti-cheat, or access-control bypass; no keygens or cracks; never execute an
  untrusted sample on the host; reuse a real isolated environment, never invent one; never upload a
  sample without permission; never modify the original; never distribute a patched third-party
  binary; stop on live malware or C2; no weaponization; plain-language report with uncertainty
  stated.

## The honest source problem

The canonical RE sources are **books**, not live standards like the web docs used for the SEO
agent. Before a skill is written, its source must actually be read — official tool docs, free books
(Yurichev, the Radare2 Book, the Practical Binary Analysis companion), NIST PDFs, and MASTG (already
read on 2026-11-06 for the ethical-hc agent). A book-only claim will be marked as such. I will not
pretend to have read a 500-page book in one session.

---

## Open questions — the remaining ones

The first four are answered: any scope, any target, scoped at engagement start; isolation is reused,
never invented. What is left is the first engagement, not the agent's shape.

1. **What is the first target?** The agent can handle any, but the first build needs one real target
   to test against — Android/Capacitor, native ELF, Windows PE, JS/Electron, .NET/Java, firmware,
   other.
2. **What is the goal** — security review, understanding your own code, interoperability, learning?
3. **Static only, or may the agent execute the sample** inside the reused lab?
4. **Report only, or also a patched/rebuilt artifact?** (Recommendation: report only; no patching.)
5. **Which tools are installed** — Ghidra, radare2/rizin, gdb, jadx, apktool, Frida, binwalk,
   Wireshark, Volatility?

The agent's shape is settled. These five decide the first engagement and which skills are built
first.

---

## Decision log

- **2026-11-08** — file created. A/B/C open. No skills written. The methodology list is a pool of
  candidates, not a final skill set; sources are marked as read or unread in the plan before build.
- **2026-11-08** — owner answered: any scope, any target, scope at engagement start; reuse a real
  isolation setup, never invent one. The "build A first / keep B separate" recommendation is
  withdrawn. No skills written yet.
- **2026-11-08** — owner ruling: nothing from the business-software notes is adopted as a method;
  the repos are study targets. The only borrowed asset is the existing `runtime-parity` skill, used
  as-is for web UI parity. No new skills written yet.
- **2026-11-08** — characterization / golden-master testing adopted as the one real method for the
  repos (Feathers). `runtime-parity` remains the one borrowed skill for the UI layer.
