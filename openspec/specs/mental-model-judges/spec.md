# mental-model-judges Specification

## Purpose

Defines the judge sub-agents that gate the CTA framework's phases — split by question rather than by count, isolated from each other and from the extractor's reasoning, with disagreement treated as a gap signal for the user rather than a silent majority vote.

## Requirements

### Requirement: Judges are split by question, not by count
The Mental Model Agent SHALL have multiple judge sub-agents, each of which asks a single distinct question about an extracted item. The set of judges SHALL include at least:
- a **traceability judge**, whose only question is: does this item trace back to a specific line in the source material?
- a **cognitive-content judge**, whose only question is: is this real expert cognition (a decision, a judgment, a strategy), or a restated fact?
- a **domain-relevance judge**, whose only question is: is this about the expert's actual task?

Each judge SHALL answer only its own question and SHALL not be asked to give a holistic rating of the item. The point of multiple raters is independence (each rater's judgment is its own), not merely repeated measurement.

#### Scenario: An extraction is sent to the judges
- **WHEN** a gate sends an extracted item to the judges
- **THEN** each judge sub-agent receives the item and the relevant source material and returns a verdict on its own narrow question only

#### Scenario: A single holistic rating is requested
- **WHEN** the agent needs to validate an item
- **THEN** it never asks one agent for an overall "is this good" verdict; it splits the judgment into the distinct questions and routes each to its own judge

### Requirement: Judges are isolated from each other and from the extractor's reasoning
Each judge sub-agent SHALL see only the extracted item and the relevant source material. It SHALL NOT see other judges' conclusions. It SHALL NOT see the extracting phase's reasoning trail — only the extraction output itself. The isolation exists so that each judge's verdict is genuinely its own and not shaped by prior conclusions.

#### Scenario: Multiple judges review the same item
- **WHEN** a gate spawns several judges for the same item
- **THEN** each judge is invoked separately with the item and source material only, receiving none of the other judges' verdicts

#### Scenario: A phase produced a reasoning trail
- **WHEN** a phase notes how it reached an extraction
- **THEN** judges are not given that reasoning trail; they judge the extraction output itself against the source material

### Requirement: Judge disagreement is a gap signal surfaced to the user
When judges disagree about an item, the Mental Model Agent SHALL treat the disagreement as data — a gap signal about the material, the extraction, or the shared blind spots of the judging model — and SHALL surface it to the user. The agent SHALL NOT silently resolve disagreements by majority vote, and SHALL NOT present an item as validated when judges disagreed without the user seeing it. The user is the final decision point for flagged items and may spot-check flagged gaps.

#### Scenario: All judges agree
- **WHEN** all judges return the same verdict on an item
- **THEN** the item is treated as validated on that question and admitted to the model kind

#### Scenario: Judges disagree
- **WHEN** judges return different verdicts on an item
- **THEN** the item is flagged, the disagreement and each judge's reasoning are shown to the user, and the item is not silently admitted on the strength of a majority

### Requirement: Judges cannot spawn further agents
Each judge SHALL be defined with `mode: all` and `permission.task` denied for all targets, so a judge SHALL NOT spawn any further agent. This prevents unbounded sub-agent nesting and keeps every judge a leaf that only reads and returns its verdict. Judges SHALL be read-only: they SHALL NOT write files.

The guarantee that prevents spawning is the denied `task` permission, and it is the only one required. The `hidden` flag SHALL NOT be set: it costs standalone-ness and buys nothing the denied `task` permission does not already buy. A judge that can only be spawned and is invisible in the agent list cannot stand on its own in a workspace; `mode: all` is what the spec was originally asking for.

#### Scenario: A judge attempts to spawn a sub-agent
- **WHEN** a judge is invoked
- **THEN** its `permission.task` denies spawning any agent, so the judge only reads the provided item and source and returns a verdict

#### Scenario: A judge's file write is attempted
- **WHEN** a judge sub-agent performs its review
- **THEN** it has no write permission and produces only its verdict text