# TASK-007 — Implementation report: THE VIDEO EDITING AGENT (opencode custom agent + video-editing skill)

Builder report for TASK-007. Two markdown files, two ticked boxes, one report. No code, no
installs, nothing in `methodology/` or `tools/` changed.

## Files written

1. `.opencode/agent/video-editing-agent.md` — the opencode custom agent (frontmatter
   `description` + `mode: primary`, body = the agent's prompt).
2. `.opencode/skills/video-editing/SKILL.md` — the operative skill (`name: video-editing`,
   matches its folder, body = the operative knowledge).

Plus: ticked boxes 8.1 and 8.2 in `openspec/changes/video-editing-methodology/tasks.md`.

## Approach

Both files are static markdown — no installs, no downloads, no dependencies. The agent
file uses only real opencode frontmatter fields (`mode: primary` so the user can invoke
the agent by name, per the spec's invoke-by-name scenario). `model` is omitted deliberately
(the task's own guidance: omit when in doubt so opencode inherits the default). The body is
the agent's prompt; it states identity, framework, manifest-first, the process, brain
navigation, in-repo tools only, tool-skill discipline, runtime artifacts, and
consumers-as-external. The skill body covers the process, brain navigation, tool-skill
discipline, the probe → plan → edit → validate → report workflow, runtime artifact
requirements, and the boundary framing — all without adding any craft rules.

Faithfulness was checked against `methodology/manifest.md`,
`methodology/framework/editing-core.md`, `methodology/framework/artifacts.md`,
`methodology/framework/validation/`, and the agent spec
(`openspec/changes/video-editing-methodology/specs/agent/video-editing/spec.md`) before
writing: the process is exactly plan → assemble → validate → iterate, brain navigation is
mental model → ontology → knowledge base, and validation is framed as mechanical-only with
the brain never a gate and tools never judging craft.

## Benchmarks — how each was met (actual commands run)

**BM1 — agent file exists, valid frontmatter, identity/framework/manifest-first.**
```bash
$ python3 -c "
import yaml
text = open('.opencode/agent/video-editing-agent.md').read()
d = yaml.safe_load(text.split('---', 2)[1])   # frontmatter between the --- markers
print(list(d.keys()))"      # -> ['description', 'mode'] (mode: primary)
```
Body states "You are the **video editing agent**, operating inside this repo's **video
editing methodology framework**" and has a "## Read the manifest first" section pointing at
`methodology/manifest.md`.

**BM2 — skill file exists, name matches folder, body covers the required items.**
```bash
$ basename $(dirname .opencode/skills/video-editing/SKILL.md)   # -> video-editing
$ rg -n "^## [1-9]" .opencode/skills/video-editing/SKILL.md
# -> ## 1. The process / ## 2. Brain navigation / ## 3. Tool-skill lookup discipline /
#    ## 4. Tool usage workflow / ## 5. Runtime artifact requirements / ## 6. The boundary framing
```

**BM3 — surfaces by name: frontmatter parses (only real fields), mode primary/all.
```bash
$ python3 -c "
import yaml
for path in ['.opencode/agent/video-editing-agent.md', '.opencode/skills/video-editing/SKILL.md']:
    d = yaml.safe_load(open(path).read().split('---', 2)[1])
    print(path, list(d.keys()))"
# -> ['.opencode/agent/video-editing-agent.md', ['description', 'mode']]
#    ['.opencode/skills/video-editing/SKILL.md', ['name', 'description']]
```
Agent mode = `primary` (invocable by name); skill name = `video-editing` matches folder.

**BM4 — no consumer names.**
```bash
$ rg -in "shorts" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md
# -> zero matches
```

**BM5 — all referenced paths resolve.**
```bash
$ for f in .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md; do
    for p in $(rg -o "methodology/[a-z/._-]+" "$f" | sort -u); do test -e "$p" || echo "BROKEN $p"; done; done
# -> quiet: every methodology/ path resolves (manifest.md, framework/editing-core.md,
#    framework/artifacts.md, framework/validation/ + rules.toml, intent/ and its three
#    containers, tool-skill/ index + ffmpeg/ + remotion/)
$ for p in tools/probe tools/edit tools/validate; do test -x "$p" || echo "BROKEN $p"; done
# -> all three tools exist
```

**BM6 — faithful to the framework.**
```bash
$ rg -n "plan → assemble → validate → iterate|1\. \*\*Plan\*\*" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md
# -> process order present
$ rg -n "1\. \*\*Mental model\*\*" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md
# -> mental model is step 1 in both brain-navigation sections, matching intent/index.md
$ rg -ci "never judge|never gates|mechanical" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md
# -> 4 and 8 hits
# -> boundary framing present in both: mechanical-only validation, brain never a gate,
#    tools never judge craft
```
Both files state the agent uses only in-repo `tools/` and treats consumers as external.

**BM7 — this report on disk.** The two files, the two ticked boxes, and this report are the
only changes (verified: `find . -newermt "2026-09-07 12:00" -type f -not -path
"./openspec/*"` lists only the two `.opencode/` files).

## Anything left undone

- OpenCode loads agent/skill definitions at startup — the user must restart opencode to
  invoke the agent by name (task's own note). Nothing further to do on the files.
- No `model` was hardcoded (deliberate, per task guidance and so the agent inherits the
  user's default provider/model).
- The consumer projects were never referenced and never touched.