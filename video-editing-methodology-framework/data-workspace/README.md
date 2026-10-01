# The data workspace

In this build kit the folder is called `data-workspace/`. Installed in a project it is called
`edits/`. Same thing, two names: the kit uses a plainly-named folder, the engine creates `edits/`
where the work happens.

Empty on purpose. This is where the agent's real work happens: edit plans, work logs, edit
records, validation reports, and rendered output for a given project.

The engine creates this folder on `vedit init` and never writes into it. Nothing in here is
managed by the engine, so nothing here is ever overwritten by `vedit update` or removed as stale.

Start an edit by writing a record here:

    edits/<decision-id>.json

The path is yours to choose — it is whatever you pass to `--record-path` when you declare.
