# V-24 — `agents/reversa-visor/SKILL.md` (Visor / UI from screenshots)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-visor/SKILL.md` (91 lines, read in full).
- **What it is:** the UI documentation role. It works **from screenshots**, without the system running, and produces a per-unit screen spec plus a global UI inventory and navigation flow.
- **Invocation and inputs:** user-invoked, any phase, requires an image-capable model. Reads state (`output_folder`), `[specs]` from `config.toml`/`config.user.toml` (key-by-key precedence), and `surface.json` (`modules`, `organization_suggestion.features`).
- **The screenshot request:** if none are supplied, ask the user to send screenshots, one at a time or several at once, prioritizing the main screens and the most important flows.
- **The process, step by step:**
  1. **Screen inventory** — for each screenshot: name and purpose; state (loading, empty, filled, error, confirmation); usage context (how the user arrived).
  2. **UI elements** — forms: fields with label, type, placeholder, requiredness, visible validations, action buttons. Tables/listings: columns, per-row actions, visible pagination and filters. Navigation: main menu, submenus, breadcrumbs, links. Feedback: success/error/alert messages, modals, confirmations, tooltips.
  3. **Navigation flow** — map navigation between screens, identify main and alternative flows, and the entry and exit points.
  4. **States** — compare the same screen in different states when possible (empty vs filled, normal vs error).
  5. **Screen-to-unit mapping** by `granularity`: `module` if the URL/route matches a module name; `endpoint` if the screen consumes a set of endpoints, choosing the main one; `use-case` if the screen executes an identifiable use case; `hybrid` at the most specific applicable level; `feature` if the screen belongs to a listed feature; `custom` if it matches a custom folder.
- **Ambiguity rule:** when a screen could belong to two units, **ask the user before saving**. The skill does not guess the mapping.
- **Handoff rule:** if the unit folder does not exist yet (the Writer has not run), create it empty to host the screenshots; the Writer later finds it and adds the canonical files (EC-05). This lets the Visor run before the Writer without losing the screen material.
- **Outputs per unit:** `<output>/<unit>/screenshots/<screen-name>.<ext>` — the original screenshots the user supplied (RF-09) — and `<output>/<unit>/screens.md`, a detailed screen spec with one section per screen. This replaces the older loose `screens/<screen-name>.md`.
- **Global outputs under `<output>/ui/`:** `inventory.md` — the complete screen inventory with the unit each screen maps to; `flow.md` — the navigation flow in Mermaid, across units.
- **Non-destructive directive:** never delete or overwrite existing screenshots or specs. If the user sends the same screen twice, save it with a numeric suffix (`screen.png`, `screen-2.png`).
- **Final report to the orchestrator:** screens documented and their units, flows mapped.
- **What this establishes:** a **static UI-analysis procedure** with a real element taxonomy, a state comparison method, an explicit ambiguity rule, and a screenshot-preserving output layout.
- **Inputs / outputs:** screenshots and the specs/surface context in; per-unit screen specs and originals, a global inventory and a navigation flow out.
- **Assumptions and dependencies:** the model can see images; the user supplies a representative screenshot set; `granularity` is decided; the unit mapping is discoverable from routes or context. The inventory is only as complete as the screenshots supplied.
- **Failure handling:** no screenshots → ask; ambiguous mapping → ask; existing files → numeric suffix; missing unit folder → create it empty. There is no rule for a screenshot that shows a state the user cannot explain, or for a screen with no identifiable unit.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. The image reading is a real model capability, but the analysis is judgement, not a UI parser.
- **Relevance to our method:** **very high.** This is the UI layer of our brief, and the screenshot-only mode is exactly what a **static-only engagement** can use when no VM, container or sandbox is available. The element taxonomy and the state comparison are directly reusable.
- **Fit and conflict:** high fit. Four conflicts:
  1. **A screenshot is evidence of appearance, not behaviour.** An error screen does not prove the error is reachable, and a success screen does not prove the operation succeeded. Our agent must label the evidence as an observation of the image, not of the running system.
  2. **Image support is mandatory.** If the executing model cannot see images, the role cannot run; the agent must say so rather than pretend to analyze.
  3. **The inventory is bounded by the supplied set.** Screens the user did not send are invisible; the report must record “screens not provided” as a coverage limitation, not imply completeness.
  4. **Route-based mapping may be impossible.** A screenshot often does not show the URL; the ambiguity rule is right, but the agent should record the mapping as an inference unless the route is visible.
