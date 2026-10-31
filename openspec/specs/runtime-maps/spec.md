# runtime-maps Specification

## Purpose

Defines the Runtime Map — the saved record of a page, or of part of a page, in every state — as an artifact that can be trusted later. A map is a standard only once the owner has confirmed it; anything captured but unproven is evidence, not a standard.

## Requirements

### Requirement: Saved maps live in the project they describe

Saved Runtime Maps SHALL live in the project itself, in one folder such as `runtime-maps/`, committed with the code. There SHALL be one file per page or section, named by what it covers. The gate always finds them beside the code it checks, and git history keeps older versions for free.

#### Scenario: A map is written
- **WHEN** a confirmed map is captured for a page
- **THEN** it is written as one file under the project's `runtime-maps/` folder, named for what it covers

### Requirement: The file has a header, a Captured part, a Watch list and a notes area

Each map file SHALL open with the route, the state and the date the owner confirmed it, then carry the Captured part — every node, every rule on it, every state, and the behavior changes — filled in by the machine from the real runtime. The Watch list SHALL be plain text, one line per item, always the same fields: an ID, what to check, what is expected, and the last result. A free-text notes area SHALL sit at the bottom. The skill SHALL update capture and results but SHALL never overwrite the owner's watch-list items or notes.

#### Scenario: The owner adds a watch item
- **WHEN** the owner writes a new item into the Watch list
- **THEN** a later run preserves the item exactly as written and reports its result

#### Scenario: A capture is re-run
- **WHEN** a confirmed map is captured again
- **THEN** the Captured part is refreshed while the Watch list and the notes area are left untouched

### Requirement: Watch items are checked and answered in one word

Every watch item SHALL be evaluated on each run in scope and reported as PASS, FAIL or NOT RUN with evidence. A watch item is machine-checkable — an action to drive plus an expectation — and an item that cannot be driven SHALL be NOT RUN with a reason, never a silent pass.

#### Scenario: A new item is added
- **WHEN** the owner adds a watch item to a map
- **THEN** the next run reports it as PASS, FAIL or NOT RUN with evidence, and nothing else

### Requirement: A map is taken only from a confirmed state, and twice

A map SHALL be captured only from a state that has been confirmed working. Each state SHALL be captured twice; anything that changes between the two captures — animations, generated ids, timestamps — SHALL be proven unstable and kept out of the comparison, so it cannot cause a false failure.

#### Scenario: A broken state is never captured
- **WHEN** a state the owner has not confirmed working
- **THEN** no map is captured from it, because a map of a broken state would later pass a broken standard

#### Scenario: A page with a running animation is captured
- **WHEN** a state is captured twice and an animation or a timestamp moved between the captures
- **THEN** what moved is excluded from the comparison and no false failure is reported

### Requirement: Only a confirmed map is a standard

Scenario 2 (the before-pushing gate) SHALL use only maps whose header records the owner's confirmation. A map with no recorded confirmation date SHALL be refused as the standard for that run, and the refusal SHALL name the map.

#### Scenario: An unconfirmed map is offered
- **WHEN** the gate is pointed at a map with no recorded owner confirmation
- **THEN** it refuses to compare against that map and says so

### Requirement: The map's scope follows the edit

In scenario 3 the captured map SHALL cover only what the edit changed — a section, a page or a component — not the whole site by default.

#### Scenario: One section is edited and confirmed
- **WHEN** the owner confirms an edit to one section
- **THEN** the captured map covers that section, not the whole page
