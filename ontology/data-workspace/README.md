# The data workspace

In this build kit the folder is called `data-workspace/`. Installed in a project it is called
`ontology/`. Same thing, two names: the kit uses a plainly-named folder, the engine creates
`ontology/` where the work happens.

Empty on purpose. This is where the Ontology Manager's real work happens: the concepts, the relations
between them, and the constraints on them, for a given system.

The engine creates this folder on `om init` and never writes into it. Nothing in here is managed by
the engine, so nothing here is ever overwritten by `om update` or removed as stale.

**There is no data template.** Plan v9 removed the register this agent used to have — there is no
`ontology.yaml`, no `specs/`, no `changes/`, and no `config.yaml`. Those names are not written by any
code path. What goes in `ontology/` is the ontology itself, and it is the agent's own work, not the
engine's.

**`intent/knowledge-base/` is not part of this.** That folder holds the source material the mental
model was built from — the MOBMAS and Uschold & King papers and extracts. It belongs to the mental
model, not to a project's data workspace, and it is never installed.
