# Architect Toolbox and Write Boundary

## Purpose

Specifies the tools the Architect uses and the machine-enforced boundary that keeps "the Architect never touches application code" true. The Architect can inspect the entire project read-only, delegate research to the Explore agent, and write only its own planning artifacts inside openspec/.

## Requirements

### Requirement: The Architect inspects the whole project read-only

The Architect SHALL be able to read, glob, grep, and list anywhere in the project through native inspection tools, and nothing it does through them SHALL modify files.

#### Scenario: Understanding existing code
- **WHEN** the Architect needs to know what already exists in the project
- **THEN** it reads and searches the project read-only with its inspection tools

### Requirement: Architecture writes are confined to openspec/

architecture-files SHALL allow read, create, update, list, and delete operations only on paths inside the project's openspec/ folder, and SHALL reject absolute paths, ../ escapes, and symlinks that point outside the folder.

#### Scenario: Writing a planning artifact
- **WHEN** the Architect writes the task registry
- **THEN** the write lands inside openspec/ and succeeds

#### Scenario: Attempting a write outside the boundary
- **WHEN** a path points outside openspec/, contains ../, is absolute, or is a symlink escape
- **THEN** the operation is rejected instead of writing

### Requirement: architecture-bash is a controlled read-only analysis shell

architecture-bash SHALL run only allowlisted commands with structured arguments: git inspection subcommands (status, log, show, diff, blame, grep, ls-files, ls-tree, rev-parse), ast-grep queries, tree-sitter parse and query, ctags stdout modes, tsc --noEmit, eslint and ruff without --fix, pyright, mypy, and plain text search. It SHALL reject interpreters, mutating flags, and multi-command syntax, and every command SHALL run with the filesystem read-only outside openspec/ through the sandbox shim.

#### Scenario: Reading git history
- **WHEN** the Architect runs git log through architecture-bash
- **THEN** it gets the history and nothing is written

#### Scenario: A mutating command is attempted
- **WHEN** a command such as git checkout, python, a rewrite flag, or shell syntax is attempted
- **THEN** the tool rejects it and runs nothing

#### Scenario: The sandbox blocks a write anyway
- **WHEN** an allowed command still tries to write outside openspec/
- **THEN** the filesystem returns a read-only error and the write fails

### Requirement: Delegation spawns the Explore agent only

architecture-task SHALL spawn only the Explore agent, which returns investigation findings and modifies nothing. The Architect SHALL not use it to launch the Builder or any other agent.

#### Scenario: Researching an open question
- **WHEN** the Architect needs an open-ended investigation
- **THEN** it delegates to the Explore agent and receives findings back

### Requirement: Language questions are read-only by construction

architecture-lsp SHALL expose only the question-methods — definition, references, symbols, and diagnostics — through a real language server, and SHALL have no edit, rename, format, or code-action method in its code.

#### Scenario: Finding where a symbol is defined
- **WHEN** the Architect asks where a function is defined
- **THEN** the tool returns file:line:column locations from the language server

### Requirement: Dependency analysis only reads import statements

architecture-deps SHALL read import, require, and use statements and report what a file imports and which project files import it, for JS/TS, Python, Go, and Rust.

#### Scenario: Checking what imports a module
- **WHEN** the Architect asks what imports a given file
- **THEN** the tool prints the importers from reading the code