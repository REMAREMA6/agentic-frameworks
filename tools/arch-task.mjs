const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const DENIED_TOOLS = {
  write: false,
  edit: false,
  bash: false,
  task: false,
  webfetch: false,
  websearch: false,
}

const MERGE = (e) => `[${e?.code || ""}] ${e?.message || "unknown error"}`.trim()

export async function runExplore(client, promptText, directory) {
  let id
  const deadline = Date.now() + 180000
  try {
    const session = await client.session.create({
      query: directory ? { directory } : undefined,
      body: { title: "architecture-investigation" },
    })
    if (session.error || !session.data) {
      return { ok: false, error: `session.create: ${MERGE(session.error)}` }
    }
    id = session.data.id

    const resp = await client.session.prompt({
      path: { id },
      body: {
        agent: "explore",
        parts: [{ type: "text", text: promptText }],
        tools: DENIED_TOOLS,
      },
    })
    if (resp.error || !resp.data) {
      return { ok: false, error: `session.prompt: ${MERGE(resp.error)}` }
    }
    const messageID = resp.data.info.id

    while (Date.now() < deadline) {
      await sleep(1500)
      const cur = await client.session.message({ path: { id, messageID } })
      if (cur.error || !cur.data) {
        return { ok: false, error: `session.message: ${MERGE(cur.error)}` }
      }
      if (cur.data.info.time.completed) {
        if (cur.data.info.error) {
          return { ok: false, error: `explore message failed: ${cur.data.info.error.name || "error"}` }
        }
        const parts = cur.data.parts
          .filter((p) => p.type === "text" && !p.ignored && !p.synthetic)
          .map((p) => p.text)
        return { ok: true, findings: parts.join("\n") }
      }
    }
    return { ok: false, error: "explore timed out" }
  } catch (e) {
    return { ok: false, error: String(e?.message || e) }
  } finally {
    if (id) {
      try {
        await client.session.abort({ path: { id } })
      } catch {}
    }
  }
}