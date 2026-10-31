# runtime-parity Specification

## Purpose

Defines the rebuilt `runtime-parity` skill — the comparison job, renamed and inverted. Parity means equal: a mismatch is a failure to fix, not a finding to report. The skill runs in three scenarios, picks the scenario itself from what it is given, and tells the truth in one word per check: PASS, FAIL or NOT RUN.

## Requirements

### Requirement: The skill compares runtime maps, not sites

In scenario 1 (two sites given) the skill SHALL capture the reference's Runtime Map, capture the build's Runtime Map the same way, and compare the two map files. The two sites SHALL never be compared directly. Both map files are named in the comparison report, so the report names the thing it compared.

#### Scenario: Two sites are given
- **WHEN** the caller hands the skill a reference site and a build site
- **THEN** it captures one Runtime Map per site and compares the maps, and the report names both map files

#### Scenario: The maps are what is compared
- **WHEN** a comparison report is produced
- **THEN** every difference in it cites a paired node and a rule from the two maps, never an observation made of one of the live sites

### Requirement: Nodes are paired by only what every stack reports

Each build node SHALL be paired with one specific reference node using only facts the browser reports no matter how the site was built: place in the tree, tag, visible text or accessible name, and meaningful attributes such as `href`, `type`, `alt` and `src`. Class names, ids and selectors SHALL never enter the pairing. The primary pairing key SHALL be position in the tree; tag and text SHALL cross-check it; where position and text disagree for a node, that disagreement SHALL itself be reported as a failure.

#### Scenario: Two sites with different class names
- **WHEN** the reference is built with Bootstrap and the build with Tailwind, so every class name differs
- **THEN** pairing still succeeds on position and text alone, and no pairing in the report is justified by a class name, id or selector

#### Scenario: Position and text disagree
- **WHEN** the nodes paired by position do not share the expected tag and text on both sides
- **THEN** the report names the disagreement as a failure rather than silently re-pairing the nodes

### Requirement: No rescue matching

When an extra or missing node splits the tree, pairing SHALL NOT be adjusted to hide the split. The report SHALL name the first point the trees split and stop there — everything after it may be shifted and misleading until the split is fixed. A node that sits in a different place in the reference (for example a modal rendered inline there and at the end of the build's document) SHALL be reported as a real difference to fix, not a pairing problem.

#### Scenario: One node is missing
- **WHEN** the build renders one fewer node than the reference at some point in the tree
- **THEN** the report names the first split at that node and stops there rather than re-aligning the remainder

#### Scenario: One node is extra
- **WHEN** the build renders an extra wrapper the reference does not have
- **THEN** the report names the first split at that wrapper and stops there, and the extra wrapper is a failure to fix

#### Scenario: A node is rendered in a different place
- **WHEN** a node exists on both sides but at a different position in the tree
- **THEN** it is reported as a difference to fix, not smoothed over by a smarter match

### Requirement: Every node is kept

Nothing SHALL be dropped before comparing — wrapper elements, framework elements, elements with one child, and script / style / meta elements alike. The node count in the map SHALL equal the browser's own count of elements on the page. A build with fewer nodes than the reference has failed; a lower count is never acceptable as a "framework difference".

#### Scenario: A page with wrappers is captured
- **WHEN** the reference page contains wrapper elements and framework elements
- **THEN** the map reports every one of them, and its node count equals the browser's element count

#### Scenario: A build has a lower count
- **WHEN** the build renders fewer nodes than the reference
- **THEN** the check fails and names the first point the split occurs

### Requirement: Every rule on every paired node is compared, as computed values

The skill SHALL compare every rule on every paired node, repeated nodes included — cards, list items, gallery images — never only the first occurrence. Rules SHALL be compared as computed values, never as names: changing a class name while every computed value stays the same passes; changing one computed value while every name stays the same fails.

#### Scenario: One card in a grid is changed
- **WHEN** a style rule on the third card in the build is changed
- **THEN** the report catches it and names that card

#### Scenario: Only names change
- **WHEN** the build renames classes but every computed value matches
- **THEN** the check passes

#### Scenario: Only a value changes
- **WHEN** one computed value differs while every class name matches
- **THEN** the check fails and cites the paired nodes, the rule, the reference value and the build value

### Requirement: Behavior is recorded as what changed

For hover, click, resize and any other trigger, the Runtime Map SHALL record the page before the trigger, the page after it, and what changed between the two. "The click worked" SHALL never be a verdict on its own; the comparison is of what the click did.

#### Scenario: A hover effect is broken
- **WHEN** the build's control still hovers but its effect does not fire
- **THEN** the report shows what changed in the reference and what did not change in the build

### Requirement: A mismatch is a failure, and the work continues

When maps differ, the build SHALL be fixed and the check re-run until the maps match. No text in the skill SHALL describe divergence as "expected", "rarely identical" or "acceptable". A run that ends in a mismatch ends as FAIL, not as a summary, and no agent SHALL call the work done while a FAIL remains in scope.

#### Scenario: A mismatch remains
- **WHEN** a run ends with a map difference
- **THEN** the verdict is FAIL and the loop continues; the wording nowhere offers the mismatch as an acceptable outcome

### Requirement: The scenario is picked automatically from what is given

The skill SHALL work out which of the three scenarios applies without the caller naming it: two sites given means scenario 1; one site plus a saved map means scenario 2 (the CI/CD gate, whole site against the saved map, run before pushing); an agent's fresh and unconfirmed edit with the claim it works means scenario 3. One site with no saved map means the skill says so and proceeds only through scenario 3's confirmation rule.

#### Scenario: Two sites
- **WHEN** a reference URL and a build URL are handed over
- **THEN** the skill runs scenario 1 without being told

#### Scenario: A site and a saved map
- **WHEN** one build URL and a saved Runtime Map are handed over, for a before-pushing check
- **THEN** the skill runs scenario 2 against that map, covering the whole site the map covers

#### Scenario: An unrelated change elsewhere on the site
- **WHEN** something changed on a page outside the edited part and scenario 2 runs
- **THEN** the change is caught against the saved map

#### Scenario: One site, no map
- **WHEN** the skill is given one site and no saved map
- **THEN** it says so plainly and produces no map except through scenario 3's confirmation rule

### Requirement: Scenario 3 gates an agent's own claim, and the owner confirms

An agent that has edited something SHALL, before looking, write down what it expects to see, load the result in the real browser, and check it against that expectation. If it does not work, no map SHALL exist, the agent SHALL say plainly that it failed, fix it and check again. If it works, the agent SHALL show the owner short evidence — what it expected, what the browser showed, where to look — and stop; it SHALL NOT call the work done. Only after the owner confirms SHALL the agent capture the Runtime Map of just what it changed — a section, a page or a component, not the whole site by default. Silence is not confirmation; the agent's own success is not confirmation; a map SHALL only ever be taken from a state already confirmed working.

#### Scenario: An edit fails in the browser
- **WHEN** the browser does not match the written expectation
- **THEN** no map is captured, the agent reports the failure and fixes it, and the check is run again

#### Scenario: An edit succeeds
- **WHEN** the browser matches the written expectation
- **THEN** the agent shows the evidence to the owner and stops there — no map yet, no done

#### Scenario: The owner has not replied
- **WHEN** the owner has not confirmed the change works
- **THEN** no map exists and the agent waits; silence is never treated as confirmation

#### Scenario: The owner confirms
- **WHEN** the owner says the change works
- **THEN** a Runtime Map of just the edited scope is captured, its header carrying the confirmation date

### Requirement: The skill is cheap to run

Scripts SHALL do the heavy work — capture, pair, compare — and the agent's visible output SHALL be a short report. The agent SHALL never have to read a whole map or a whole tree into its context to use the skill.

#### Scenario: A full run
- **WHEN** a scenario 1 run completes on a full page
- **THEN** the agent's visible output is a short report, and the maps stay in files the scripts compare

### Requirement: Every check ends in one word, with evidence

Every check SHALL end as PASS, FAIL or NOT RUN. NOT RUN SHALL never pass and SHALL carry a reason. Every FAIL SHALL carry evidence: which paired nodes, which rule, the reference value and the build value. Anything that cannot be checked SHALL be listed as not checked, never left out.

#### Scenario: A check cannot be performed
- **WHEN** a check cannot be run safely or at all
- **THEN** it is reported as NOT RUN with its reason, and that reason is not a pass

### Requirement: The browser procedure is borrowed, never copied

The skill SHALL name the `browser-attach` skill as its browser procedure and SHALL carry no second copy of the browser rules, so one place fixes them and they cannot drift apart.

#### Scenario: The skill needs a browser
- **WHEN** `runtime-parity` attaches to Chrome, opens a tab or picks a port
- **THEN** it follows the `browser-attach` skill's rules and invents none of its own
