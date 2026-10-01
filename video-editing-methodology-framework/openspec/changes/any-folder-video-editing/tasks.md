## 1. Tool change

- [x] 1.1 Make `--project` required on `tools/edit`'s `remotion-render` subcommand
      (add `required=True`, keep the clear help text), so the agent always names the folder
- [x] 1.2 Remove the hardcoded default-project auto-detect block in `tools/edit`
      (the `/home/lordwhitefire/shorts-studio` fallback at lines ~421-426)
- [x] 1.3 Rewrite the `--project` help text to name no consumer path and tell the caller
      to point it at any project that has Remotion installed

## 2. Framework content cleanup

- [x] 2.1 Remove the consumer path `/home/lordwhitefire/shorts-studio` from
      `methodology/tool-skill/remotion/official-docs.md` while keeping the installed
      Remotion version note

## 3. Verification

- [x] 3.1 Run `rg -in "shorts|/home/lordwhitefire" methodology/ tools/
      .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` from
      the repo root and confirm zero matches
- [x] 3.2 Run `tools/edit remotion-render --help` and confirm the help text names no
      consumer path and documents `--project` as required
- [x] 3.3 Run `tools/edit remotion-render` without `--project` and confirm it exits
      non-zero with a clear usage message (no fallback)
- [x] 3.4 Run `tools/edit remotion-render --project /tmp/nonexistent ...` (or any project
      without a package.json) and confirm it exits non-zero with the existing clear message
