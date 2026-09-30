## Purpose

Defines the product-management framework: CIRCLES as the method, the knowledge base that must exist before any mental model, and the rules that keep the framework standalone, procedural and human-signed-off.

## ADDED Requirements

### Requirement: The product-management framework is CIRCLES

The product-management framework SHALL use CIRCLES as its method: comprehend the situation, identify the customer, report the customer's needs, cut through prioritization, list solutions, evaluate tradeoffs, and summarize the recommendation. The framework SHALL be organized in the same layers as the documentation framework — skeleton, intent, tools — and SHALL have its own openspec register inside the product management workspace, which is the agent's own workspace and holds everything about it.

#### Scenario: Product work starts in a workspace

- **WHEN** product work is started in a workspace
- **THEN** the work follows the CIRCLES steps in order, governed by the framework in `product-management/`

#### Scenario: The framework is read

- **WHEN** someone opens the product-management framework
- **THEN** they find a small index that points at the method, the knowledge base and the mental model, without having to read everything

### Requirement: The knowledge base exists before the mental model

A knowledge base of real product-management material — papers and code, fetched as source — SHALL exist before the product-management mental model is built. With no knowledge base, no mental model SHALL be built.

#### Scenario: Someone asks for the mental model first

- **WHEN** the product-management mental model is requested before the knowledge base exists
- **THEN** the request is refused and the knowledge base is built first

#### Scenario: The material does not support a pattern

- **WHEN** a candidate pattern has no supporting line in the knowledge base
- **THEN** it does not ship, and the gap is reported rather than filled with a guess

### Requirement: The framework is procedural, standalone and human-signed-off

The framework SHALL contain the method's steps rather than judgment, SHALL use no video-editing or other field-specific wording, and every change to it SHALL require human sign-off before it is applied.

#### Scenario: The framework is read by an unrelated workspace

- **WHEN** the framework is read outside product management
- **THEN** the wording is generic and contains nothing specific to another framework or workspace

#### Scenario: A framework change is proposed

- **WHEN** a change to the product-management framework is proposed
- **THEN** it is put to the user for sign-off before it is applied
