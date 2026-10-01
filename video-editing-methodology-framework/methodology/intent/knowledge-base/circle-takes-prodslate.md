# Circle Takes Explained (prodslate) — the on-set "circle" flag

- **Title:** Circle Takes Explained (What "Circled" Actually Means)
- **Author/Site:** prodslate (Production Slate) — https://www.prodslate.com/blog/circle-takes-explained
- **Source URLs:** https://www.prodslate.com/blog/circle-takes-explained
- **Date accessed:** 2026-09-10

**Capture note:** Full body captured to `/tmp/opencode/gap10/prodslate-circle-takes.html.txt` (6.4 KB extract). The URL in the original source list (provideocoalition.com) 404'd; the correct site is prodslate.com. Vendor/blog content — legitimacy flag: marketing blog, but the definitions match the film-era workflow vocabulary from M-70 (`wikipedia-dailies`) and M-50 (California glossary).

---

## 1. What it says (verbatim excerpts — prodslate.com, Aug 2026)

Definition (opening):

> "A circled take (sometimes called a 'print' take, a holdover term from the film era) is a take the director or DP has flagged during shooting as a likely keeper — the one they'd reach for first when cutting the scene. The name comes from literally circling the take number on the camera or script supervisor's report. It is not a final decision about what makes the cut; it's a filter that tells editorial where to start looking."

The "50-word definition":

> "A circled (or 'print') take is one flagged by the director or DP during shooting as a strong candidate for the edit, marked on the camera log and/or script supervisor's report. It's a recommendation, not a binding choice — editors regularly build a scene from a mix of circled and uncircled takes based on how the cut actually plays."

Why "print" is the older term:

> "Circling dates back to when film negative was processed and printed to work print for editing — printing every take of every setup was expensive, so the director called out which takes were worth spending film stock and lab time on to actually print. Uncircled takes stayed as unprinted negative, effectively archived unless someone later asked for them. Digital production removed the cost barrier (every take gets recorded regardless), but the workflow habit — flag your best takes as you go, so editorial doesn't have to review everything — stuck around, and both terms are still used interchangeably on set today."

Who calls it and when:

> "Usually the director calls a circled take immediately after it's shot, often right off the monitor, sometimes after checking with the DP or script supervisor about a technical issue that would rule it out. The call gets written down in real time — on the camera log by the camera department, and cross-referenced in the script supervisor's daily report alongside continuity notes for that take."

The on-paper example table (abridged):

> "Scene 14, Setup 2, Take 1: NG — Focus soft / Take 2: NG — Boom in frame / Take 3: HOLD — Camera clean, confirm sound / Take 4: CIRCLE — Print — strongest performance. Scene 22B Setup 1: Take 1 CIRCLE — Print — only full take, matches wardrobe; Take 2 CIRCLE — Print — safety, slower pace."

How selects flow (abridged): on set (log immediately) → at wrap (reconcile camera log + script supervisor's report, confirm against lined script) → at ingest (assistant editor tags circled takes so they sort to the top of bins) → in the edit (first assembly pulls primarily from circled takes, then reaches into uncircled takes only if needed).

> "That last step is the important nuance: circling narrows the field, it doesn't lock the outcome. Plenty of finished films use a take nobody circled on the day, because context the director didn't have on set (pacing against the surrounding scenes, a performance that reads differently next to another actor's take) changes the calculus in the edit."

Common misconceptions (abridged):

> "It's not a guarantee the take is usable. … It's not the same as 'print' in a literal digital sense. Nothing is physically printed anymore; every take is already recorded. … It's not the script supervisor's call. The script supervisor logs and cross-checks circles against continuity and coverage, but the creative call belongs to the director (and sometimes the DP)."

## 2. Facts

- A circled take = a take the director/DP flags during shooting as a likely keeper, marked by literally circling the take number on the camera log / script supervisor's report.
- It is a recommendation/filter for editorial, not a binding choice; editors may use uncircled takes.
- The term "print" is older: directors called "print" when film stock/lab cost mattered; uncircled takes stayed as unprinted negative.
- The flag is recorded in real time by camera department + script supervisor, cross-referenced to continuity.
- A single setup can have multiple circled takes with different reasons (performance vs technical safety).
- Workflow: circle on set → reconcile at wrap → tag in NLE at ingest → first assembly from circled, reach into uncircled if needed.

## 3. What it teaches

- The on-set origin of the good/NG flag that appears in ALE files (M-46/47) and FCP XML `good` Boolean (M-62): the circle is the human judgment call logged at capture time.
- Distinguishes "circled / print / NG / HOLD" as separate flag values with different meanings (recommendation vs rejection vs conditional).
- The rationale for dailies review and logging: nobody in the edit room was on set; the flag must survive set→post handoff.
- Directly complements M-70 (Wikipedia "Cut! Print!" circling), M-68 (NG), M-69 (print), M-64 (QTAKE good/NG on set).