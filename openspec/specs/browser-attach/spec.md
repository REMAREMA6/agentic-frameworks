# browser-attach Specification

## Purpose

Defines the one standalone browser procedure every agent attaches through. It says how to reach the single live Chrome and behave inside it — never how to compare anything. Any agent may use it on its own, without `runtime-parity` and without any comparison work in view.

## Requirements

### Requirement: Attach to the one Chrome on 9222, never launch

The skill SHALL attach to the single visible Chrome already listening on debugging port 9222. Port 9222 is the only fixed number in it. It SHALL never launch a browser: when none is attached it SHALL stop and say so. It SHALL be never headless, and it SHALL confirm the browser is ours — the automation-controlled marker present, no `Headless` token in the user agent — before navigating.

#### Scenario: No Chrome is listening
- **WHEN** the skill is invoked and nothing answers on 9222
- **THEN** it stops with a clear message and launches nothing

#### Scenario: Chrome is present
- **WHEN** the one Chrome is attached
- **THEN** it proves the browser is ours before navigating, and it is never headless

### Requirement: The Chrome count never goes up

The skill SHALL count real Chrome processes before and after each use; the count SHALL stay within the guard and SHALL not increase. On finishing it SHALL detach, leaving the window and its tabs open for the owner to watch and click.

#### Scenario: Detaching
- **WHEN** a run finishes
- **THEN** the skill detaches, the window and its tabs stay open, and the Chrome process count equals the count before the run

#### Scenario: The count would grow
- **WHEN** a run would open a second browser or a new tab
- **THEN** it is refused and the run stops rather than growing the count

### Requirement: Tabs are reused, never added

Two sites: exactly two tabs, one for the reference and one for the build, reused every run. One site (a saved-map gate or a scenario 3 check): exactly one tab, reused every run. The skill SHALL never open a new tab on top of existing ones. When a tab it needs is missing it SHALL stop and say so, and the tab count SHALL never grow between runs.

#### Scenario: Two sites are driven
- **WHEN** the caller has a reference and a build open
- **THEN** every run uses the same two tabs and adds no third

#### Scenario: One site is driven repeatedly
- **WHEN** the skill is run several times against a single site
- **THEN** the same one tab is reused each time

### Requirement: Site ports are chosen, never written

No port number for a served site SHALL be written into the skill or into any harness. The skill SHALL see which ports are already in use, choose a free one, and keep the chosen port for the whole job so the tabs always point at the same address.

#### Scenario: The usual port is taken
- **WHEN** a port a previous job used is occupied
- **THEN** the skill picks a free port, names it, and keeps it for the whole job

### Requirement: No screenshots; the owner looks by hand

The skill SHALL create no screenshot files. Attaching, reading, driving and detaching are its whole surface; the owner checks the look by hand.

#### Scenario: A run completes
- **WHEN** any run of the skill ends
- **THEN** no screenshot file was created, and the evidence produced is the browser's own state, not an image of it

### Requirement: The skill is standalone

The skill SHALL be usable by any agent that needs to attach to a browser, without `runtime-parity` and without a comparison in scope. Its rules SHALL be the only browser rules an agent is given.

#### Scenario: Another agent needs the browser
- **WHEN** an agent with no parity work loads the skill
- **THEN** it attaches, guards, drives and detaches by these rules alone
