# parity-consistency Specification

## Purpose

Defines the state of everything around the rebuilt skill. The rebuild is not finished when the skill alone is rebuilt: procedures, harnesses and the skills folder itself must agree with it, because an agent follows what is present, duplicates and stale rules keep giving opposite guidance.

## Requirements

### Requirement: The skills folder holds one browser procedure

The skills folder SHALL contain exactly one browser procedure — `browser-attach` — and no skill that launches its own Chrome or works from screenshots. The old `browser-testing-with-devtools` skill SHALL be taken out of the skills folder, not relabelled, and parked somewhere kept so another project can still find it; the owner SHALL be told where it went.

#### Scenario: The screenshot skill is parked
- **WHEN** the rebuild completes
- **THEN** `browser-testing-with-devtools` is absent from the skills folder and present in its parked location, and the owner has been told where

#### Scenario: A conflicting browser rule remains
- **WHEN** any agent-visible skill still launches Chrome, goes headless, or takes screenshots
- **THEN** the consistency state fails and the leftover is named

### Requirement: Every living procedure agrees with the rebuilt skill

Every standing project procedure that governs browser checking SHALL agree with `runtime-parity` and `browser-attach`: no "Comparison: none", no wording offering divergence as expected or acceptable, ports chosen not written, the tab rule matching the scenario, and the three scenarios named as the way checks run.

#### Scenario: truespec's procedure is read
- **WHEN** an agent opens `truespec/developer-workspace/procedures/browser-check.md`
- **THEN** it describes the runtime-parity scenarios and the browser-attach discipline, with no "Comparison: none" clause and no hardcoded port

#### Scenario: athletica's and ifedike's procedures are read
- **WHEN** an agent opens `athletica/developer-workspace/ROLL-12/browser-check.md`, `ROLL-13/browser-check.md`, or `ifedike_makuo/developer-workspace/procedures/browser-check.md`
- **THEN** they point at the rebuilt skill and the shared browser procedure, and no longer read the old skill's path

### Requirement: No harness writes a port or imports a retired path

Every living harness SHALL choose a free port at run time and hold it for the job. No harness SHALL import from the old skill's path or reference a served port by a written number. `.saa` registries and tool profiles in truespec that record the old skill's path as their source SHALL be re-pointed to the new skill.

#### Scenario: The harness is read
- **WHEN** any `_lib.mjs` under `truespec/developer-workspace/scripts/` is read after the sweep
- **THEN** it holds no port number, imports the shared browser layer by its new path, and enforces attach-only

#### Scenario: A registry still points at the old path
- **WHEN** a living registry or tool profile names `runtime-divergence` or its scripts
- **THEN** it is re-pointed to the rebuilt skill and its scripts

### Requirement: The rename reaches living files; history keeps its name

The rename SHALL reach every living reference — procedures, harnesses, registries, READMEs. A search for `runtime-divergence`, `runtime-divergence/scripts`, or the written port numbers in living files SHALL return nothing. Closed reports, evidence logs and past task notes SHALL keep the old name as the record of what was done under it, and SHALL not be rewritten to pretend otherwise.

#### Scenario: A search over living files
- **WHEN** living files are searched for the old name, the old script path, or a written site port
- **THEN** nothing is found

#### Scenario: A closed report is read
- **WHEN** a closed truespec task note or `.saa` evidence report is read after the sweep
- **THEN** it still names `runtime-divergence`, as a truthful record of what was done, and nothing in the rebuild required changing it

### Requirement: LAUNCH-001 stands untouched

The LAUNCH-001 release checklist SHALL stay as it is — a hand-written list of expected results, out of this change's scope. Nothing in the rebuild may weaken it, and nothing it says may contradict the rebuilt skill.

#### Scenario: LAUNCH-001 is checked after the rebuild
- **WHEN** LAUNCH-001's checklist and scripts are read
- **THEN** they are unchanged by this rebuild, and any browser rule they use follows `browser-attach`
