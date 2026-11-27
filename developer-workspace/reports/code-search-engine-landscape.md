# Code search engine landscape — what exists, what works, what to reuse

Date: 2026-11-10
Purpose: survey existing repos/tools that search code across many repositories, so the RE agent's search-engine mechanic reuses real working mechanisms instead of being rebuilt from scratch.
Rule applied: a mechanism counts only if it returns real executable code (repo/file/symbol), not docs, prompts, or product procedure.

---

## 1. What the engine must do

Given a needed capability ("code that drives Chrome over CDP", "code that hashes files"), find real working code across many GitHub repos and return:

- exact repo, file path, and symbol/line,
- a code fragment that can be fetched and verified,
- license (SPDX),
- freshness (last push) and repo health (stars, archived).

It must search **many repos**, not only Reversa/REA. It must not install products, drive their CLIs, or depend on paid tiers. Calling public search APIs with our own client code satisfies the "own mechanism" rule.

---

## 2. Live test results (run 2026-11-10, E3 = proven by use)

| Source | What it returned | Auth | Verdict |
|---|---|---|---|
| GitHub MCP `search_code` | 156,928 hits for `drawtext language:python`; exact repo/path/SHA + text fragments; qualifiers `repo:`, `language:`, `path:`, `filename:` | GitHub token (MCP) | **WORKS — primary source** |
| GitHub MCP `search_repositories` | repo discovery by name/description/topics; returns stars, language, topics, `updated_at`, `archived`, `default_branch`; **no license, no `pushed_at`** | GitHub token (MCP) | **WORKS — discovery; metadata needs fill** |
| GitHub REST `/repos/{owner}/{repo}` | `license.spdx_id`, `pushed_at`, `archived`, `size`, `default_branch` — verified on `sourcegraph/zoekt` → Apache-2.0, pushed 2026-11-09 | token | **WORKS — fills the MCP gap** |
| GitHub MCP `get_file_contents` | full file content at a ref | GitHub token | **WORKS — verification fetch** |
| Sourcegraph public streaming API `sourcegraph.com/.api/search/stream` | HTTP 200; matches carry `repository`, `path`, `commit`, line numbers, `language`, `repoStars`, `repoLastFetched` | none required | **WORKS — secondary source, regex/cross-host breadth** |
| grep.app API | HTTP 429, Vercel security challenge (also with browser UA) | none | **BLOCKED — needs a real browser challenge; brittle** |
| searchcode.com API | HTTP 404 — service is being rebooted | none | **DEAD** |

Rate limits measured with our token: `core` 5000/hour, `search` 30/minute (code + repo search share this bucket).

GitHub code search is literal token matching with implicit AND — good for symbols/keywords, not natural language. Sourcegraph accepts regex (`patterntype:regexp`) and richer filters.

---

## 3. Candidate repos found

### A. Hosted, GitHub-wide search — no corpus to build

- **GitHub code search API** (not a repo; behind the new MCP) — exact locations, qualifiers, license/freshness fillable via REST. Primary.
- **Sourcegraph public API** — actual cross-repo engine over public code; repo/path/commit/line precision. Secondary.
- **grep.app** — large index, but bot-challenged. Its clients (`ai-tools-all/grep_app_mcp` ★80, `popovicn/grepgithub` ★61, `msmps/greptui` ★29) inherit the block. Not viable now.

### B. Self-hosted indexers — real engines, but need a corpus

- `sourcegraph/zoekt` ★2,047 (Go, Apache-2.0) — fast trigram engine, the one under Sourcegraph; indexserver can sync from a code host. Best code to study if we ever build our own index.
- `sourcegraph/sourcegraph-public-snapshot` ★10,284 (Go) — the platform, snapshot before going private; Apache until the last Apache commit. Heavy to self-host.
- `oracle/opengrok` ★5,026 (Java) — source search + cross-reference engine.
- `BloopAI/bloop` ★9,476 (Rust) — code search app; Tantivy + Qdrant; local/GitHub sync.
- `livegrep/livegrep` ★2,235 (C++) — interactive indexed grep.
- `boyter/searchcode-server` ★393 (Java) — self-hosted searchcode server; the hosted service is dead.

None of these search "GitHub broadly" out of the box — each requires indexing a corpus first.

### C. Local semantic code search — useful after fetching, not for discovery

`xerj-org/xerj` ★18,714 (Rust, MCP, BM25/vector/hybrid), `zilliztech/claude-context` ★12,683, `MinishLab/semble` ★6,390, `giancarloerra/SocratiCode` ★3,369, `cocoindex-io/cocoindex-code` ★2,974, `kantord/SeaGOAT` ★1,322, `CodeBendKit/codeseek` ★760, `probelabs/probe` ★738, `yjid/kensaku` ★1,539. All index a local codebase; none reach across GitHub.

### D. MCP wrappers

`najva-ai/zoekt-mcp` ★23 (MCP for Zoekt), `ai-tools-all/grep_app_mcp` ★80 (grep.app, currently blocked), `ritchiemwewa/searchcode-python` ★12 (searchcode.com, currently dead). The GitHub MCP we already hold is the working one.

---

## 4. Recommendation

Do not build a crawler or a search index. **Compose the engine over working public search backends** — that is the CDP-style own mechanism: our code calling published APIs, no product installed, no CLI driven.

Proposed composition:

1. **Discovery** — GitHub `search_code` with a built query (capability keywords + language/filename filters), plus `search_repositories` for repo-level discovery.
2. **Second opinion** — Sourcegraph streaming API for regex/symbol breadth and repos outside GitHub.
3. **Metadata** — GitHub REST `/repos/{owner}/{repo}` for `license.spdx_id`, `pushed_at`, `archived`, size. Cache per repo.
4. **Verification (the hard filter)** — fetch each candidate with `get_file_contents`, detect language, parse with tree-sitter/AST, require real functions/classes/imports. Reject `.md`, `README`, `docs/`, prompts, and files that are only config or prose.
5. **Rank and return** — exact repo/file/symbol/lines + fragment + license + pushed_at + stars + source, ranked by symbol match, freshness, and license safety.
6. **Rate-limit discipline** — GitHub search 30/min; queue and cache queries.

The parts we actually build (and the value of the engine): query builder, hard code-vs-procedure filter, metadata enrichment, ranking, and the result contract. The search itself is reused.

Not needed: installing zoekt/livegrep/OpenGrok/bloop, cloning GitHub, grep.app (blocked), searchcode (dead).

---

## 5. Evidence

- E3 (proven today): GitHub MCP `get_me`, `search_code`, `search_repositories`, `get_file_contents`; GitHub REST repo metadata with token; Sourcegraph public streaming API.
- E1 (read): READMEs of grep_app_mcp, searchcode-python, sourcegraph-public-snapshot, bloop, zoekt.
- E0 (claim, not re-verified): the self-hosted indexers' capability claims come from their descriptions.
- No repo was cloned, installed, or executed. No product CLI was driven.
