# Methodology — Footage Perception Materials

## ADDED Requirements

### Requirement: Agent reasons from footage-understanding material

The knowledge base SHALL contain source materials that describe mechanisms for the
agent to understand video content — what is visually and audibly in the footage — before
planning an edit.

#### Scenario: Perception material addresses visual content
- **WHEN** the agent needs to know what is happening in a video's frames (objects,
  actions, scenes, spatial relationships)
- **THEN** a knowledge-base material describes a mechanism for that perception

#### Scenario: Perception material addresses visual quality
- **WHEN** the agent needs to judge how visually good a frame or sequence looks
- **THEN** a knowledge-base material describes a mechanism for scoring visual/aesthetic quality

#### Scenario: Perception material addresses raw-footage-to-script mapping
- **WHEN** the agent works with raw takes and a script of dialogue-driven footage
- **THEN** a knowledge-base material describes how to segment, label, and select clips
  (speaker, speaker-visibility, sentiment, framing) against the script

#### Scenario: Perception material addresses visual structuring (scene/cut boundaries)
- **WHEN** the agent needs to structure a raw, continuous video file into discrete shots —
  finding scene/cut boundaries (hard cuts and gradual transitions) and emitting them as
  structured shot lists (frame indices and timestamps)
- **THEN** a knowledge-base material describes the methodology of shot-boundary
  detection — the categories of edits (hard cut, fade, dissolve), the feature/algorithm
  families used, how to reduce false detections under camera motion, lighting change, or
  whip pan, and how detected boundaries are represented as shot segments — with at least
  one survey-level source and one named tool implementation

#### Scenario: Perception material addresses audio / speech
- **WHEN** the agent needs to understand a video's audio track (what is said, when it is
  said, who is speaking, linking speech to characters)
- **THEN** a knowledge-base material describes a mechanism for that audio/speech
  perception, and tool-dependency facts are recorded as context rather than restrictions

#### Scenario: Perception material addresses audio timing / energy / prosody
- **WHEN** the agent needs to perceive the timing and energy of the audio — where silence,
  breath, pause, emphasis, emotional tone, and vocal energy sit — to make editorial
  judgments about pacing, trimming dead air, or choosing an expressive/energetic take
- **THEN** a knowledge-base material describes a mechanism for that timing/energy/prosody
  perception (e.g., breath/pause detection, speech-emotion recognition, or a structured
  representation of pitch/intensity/duration features)

### Requirement: Materials are wired in without bias

The knowledge base index SHALL record each added material by **what it addresses**, not
by a quality or strength ranking, so that later ontology and mental-model construction
builds from all materials neutrally.

#### Scenario: No strength ranking recorded
- **WHEN** the knowledge base index lists the added materials
- **THEN** no material is ranked as stronger or weaker than another