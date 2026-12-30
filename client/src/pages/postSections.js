// Helpers for posts with `interactive: true`.

export function slugify(text) {
  return text.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// Give every <h2> an id so it can be linked to, and return the list of sections.
export function withSectionIds(html) {
  const sections = []
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_, text) => {
    const id = slugify(text)
    sections.push({ id, text })
    return `<h2 id="${id}">${text}</h2>`
  })
  return { html: out, sections }
}

// Split post HTML at markers:
//   <!--notes-viewer:DRIVE_ID:Label-->  -> { viewer: { id, label } }
//   <!--widget:name-->                  -> { widget: name }
// Returns a list of { html } chunks with those parts in between.
export function splitAtViewers(html) {
  const parts = []
  const re = /<!--(?:notes-viewer:([\w-]+):([^>]*?)|widget:([\w-]+))-->/g
  let last = 0
  let m
  while ((m = re.exec(html))) {
    parts.push({ html: html.slice(last, m.index) })
    if (m[3]) parts.push({ widget: m[3] })
    else parts.push({ viewer: { id: m[1], label: m[2] } })
    last = m.index + m[0].length
  }
  parts.push({ html: html.slice(last) })
  return parts
}
