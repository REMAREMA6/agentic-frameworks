## Purpose

Defines how an engine becomes installable: a private npm package on GitHub Packages, published from the engine's own repo, installable on any machine of the owner's choosing.

## ADDED Requirements

### Requirement: Each engine is published as a private npm package under the owner's name

The package name SHALL be `@<owner>/<agent-name>`, matching the repo and the engine folder name. The registry SHALL be GitHub Packages (`npm.pkg.github.com`). Everything published under one owner.

#### Scenario: A package is named
- **WHEN** an engine is published
- **THEN** its package is `@<owner>/<agent-name>` on GitHub Packages, private, under one owner

### Requirement: Every publishing machine authenticates with a token, written once

Publishing from `~/engines/<agent-name>/` SHALL use the machine's standard GitHub authentication. No token SHALL be committed to the repo, the engine, or agentic-frameworks; secrets live in the environment only.

#### Scenario: A publish runs
- **WHEN** an engine is published from its folder
- **THEN** authentication comes from the machine's environment, and the repo and the package contain no credential

### Requirement: Every installing machine carries the registry line and a read token once

A machine installing engines SHALL have, once: the registry line pointing `@<owner>` at GitHub Packages and a token with package-read permission in its `~/.npmrc`. After that, installs and updates need no further setup.

#### Scenario: A new machine installs its first agent
- **WHEN** a machine that has never installed an engine runs the install
- **THEN** the one-line setup is stated and performed once, and the install then succeeds without further prompting

### Requirement: The engine build is reproducible from its repo

Given the engine's repo, the published package SHALL be rebuildable and re-publishable without agentic-frameworks present. The repo carries everything the engine needs to build and run; the kit home is the development source, not a runtime dependency.

#### Scenario: A repo alone rebuilds the engine
- **WHEN** a clone of `~/engines/<agent-name>` is taken to a machine with no agentic-frameworks
- **THEN** the build publishes cleanly and the engine works
