# Task Registry

**One entry per agent. Twelve entries. One is worked at a time, finished properly, then the next.**

**No entry touches two agents. They are standalone, which is the whole point.** An entry means **the agent is finished, all of it** — not that one small thing about it was fixed.

**Built on v8 of the architecture plan** (`/home/lordwhitefire/Downloads/documentation-framework-review.md`, §9C). Under v8 the shape is the same for every agent:

| | Where |
|---|---|
| **The CLI** — the machine that does the work | **global, never in a workspace** |
| **The instructions** — skills, commands, and the mental model | **per workspace** |
| **The data** — empty folders, filled by the agent afterwards | **per workspace** |

**Judgement is tunable per project**, because the model is one of the instructions.

**The agentic-framework folders are the MIRROR** — for reading, changing, and pushing to GitHub. Not where work happens.

---

---

## The twelve, in the order they get worked

**1 — Ontology Manager** · `ontology/`
Keeps the map of the system's own concepts. **Strongest of the twelve.** Identity correct and standalone; exact mirror now in the shared place; mental model real (1,810 lines); own skills; own register. **Still to do:** the 35 checks were approved and never done · one fix was never double-checked · **the identity file has a wrong line in it — it says the ontology cannot hold linked ideas, and you have ruled that it can. That line must go.** · there is no program, and the instructions were written by hand. **Done when:** the 35 checks are done under the same rule without the rule being made easier, the fix is double-checked, the wrong line is gone, and it runs from its own program.

**2 — Video editing agent** · `video-editing-methodology-framework/`
Does the editing. **The one the owner named as becoming confusing** — so v8's uniformity is aimed here. Identity correct; mental model real (425 lines); 24 skills; own register. **Wrong:** its mirror sits inside the video framework, and **17 paths in its own instruction files point at a folder that is not there**, so it is told to open files that do not exist. **Done when:** the mirror is in the shared place, every path resolves, and it works when the CLI sets it up.

**3 — Documentation agent** · `documentation/`
Writes the documentation. **The most complete on judgement, the emptiest on instructions.** Identity correct; exact mirror already in the shared place; mental model real (1,123 lines); own register. **Wrong under v8:** it has **no skills at all**. Its instructions are the thing v8 puts in every workspace, and this agent has none. **Done when:** it has the instructions it needs, per workspace, and works when the CLI sets it up.

**4 — CBR agent** · `cbr/`
Keeps the case bank — solved errors recorded so the same mistake is not repeated. Identity correct; exact mirror already in the shared place; mental model real (752 lines). **Wrong under v8:** it has **no skills of its own** — its error-lesson method is a 64-line stand-in sitting in the video framework, and its working mechanics still read from there. The full 256-line method exists in its own folder and is unused. **That method is an instruction, so it belongs per workspace and must work anywhere.** **Done when:** its methods are its own, the full one is what runs, and it works when the CLI sets it up.

**5 — Software assurance agent** · `software-assurance/`
The one that tests work. Identity correct; 7 skills; own register. **Wrong:** **no mirror anywhere**, and **no mental model at all** — and under v8 the model is an instruction, so its judgement cannot be tuned per project. **Done when:** the mirror is in the shared place, and it has a real model built from real sources.

**6 — Product management agent** · **does not exist**
Does product work. **Nothing exists** — no file, no workspace, no model, no instructions. The only one of the twelve being built from nothing. **Done when:** it exists, stands on its own, and has a brain **built from real source material — if the sources do not exist, that is a finding to report, not a gap to fill with something plausible.**

**7 — Architect** · `openspec-architect/`
Decides what should exist. **The only agent that makes decisions**; other agents build. Identity correct and standalone; own boundaries skill; own register. **Wrong:** **no mirror anywhere**, **no mental model**, and it is the only agent that can be run but not borrowed — every other one can do both. **Done when:** the mirror is in the shared place, it has a real model, and it works the same as the other eleven.

**8 — Mental model agent** · `mental-model-agent/`
Builds brains from source material. **The builder** — it carries no model of its own, on purpose. Identity correct and names nobody; its gate skill is in place; own register. **Wrong:** its mirror sits inside its own folder instead of the shared place. **Done when:** the mirror is in the shared place and it still works exactly as before.

**9 — Decision agent** · `decision/`
The consultant. It reads other agents' models and hands the decision back. **Carries none of its own, on purpose.** Identity correct and names nobody; own register. **Wrong:** **no mirror anywhere**, and **no skills** — and under v8 this is the agent that turns a model into a decision, so its instructions matter more than most. **Done when:** the mirror is in the shared place, it has the instructions it needs, and a decision still comes back the same way.

**10 — Judge: traceability** · **no workspace**
Answers one question: does the work trace back to a real line of the source? A verdict writer. **Wrong:** the judges have **no workspace between them**, and all three mirrors sit inside the video framework. **Under v8 a shared folder is wrong** — each judge is standalone, so each gets its own. **Done when:** it has its own workspace, its mirror is in the shared place, and it still answers one question and writes one verdict.

**11 — Judge: cognitive content** · **no workspace**
Answers one question: is this real expert thinking, or a fact written differently? **Same work as entry 10, for this judge alone.** **Done when:** its own workspace, its mirror in the shared place, unchanged behaviour.

**12 — Judge: domain relevance** · **no workspace**
Answers one question: is this about the expert's actual job? **Same work as entry 10, for this judge alone.** **Done when:** its own workspace, its mirror in the shared place, unchanged behaviour.

---

**Rule:** one entry is finished — and independently checked — before the next begins. **Nothing is ever carried back.**

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**
