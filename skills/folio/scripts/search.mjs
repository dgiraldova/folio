// Shared by the offline viewer and the CLI. Only the CLI requests partial matches.
export const tidy = (text) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .replace(/[øØ]/g, 'o')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

const devices = new Map([
  ['mobile', 'Mobile'],
  ['phone', 'Mobile'],
  ['iphone', 'Mobile'],
  ['ios', 'Mobile'],
  ['web', 'Web'],
  ['desktop', 'Web'],
])
const filler = new Set('a an and for in of on the to with ui screen screens page pages'.split(' '))
const aliases = new Map()
for (const group of [
  ['login', 'log in', 'sign in', 'signin', 'authentication', 'auth'],
  ['signup', 'sign up', 'register', 'registration'],
  ['commerce', 'ecommerce', 'e commerce', 'shop', 'store', 'retail'],
  ['pricing', 'plans', 'subscription'],
  ['landing', 'landing page', 'homepage', 'home page', 'hero'],
  ['chart', 'plot', 'graph'],
  ['photo', 'photography', 'photographic'],
  ['minimal', 'minimalist'],
  ['compare', 'comparison', 'comparing'],
  ['filter', 'filtering'],
]) {
  for (const word of group) aliases.set(word, group[0])
}

// Keep phrases together. "Sign in" should not match a sentence containing only "in".
function words(value) {
  return tidy(value).match(/(?:sign in|log in|sign up|home page|landing page|e commerce)(?= |$)|\S+/g) ?? []
}

function key(word) {
  let base = word
  if (word.length > 4 && !/(?:ss|us|is|ics)$/.test(word)) {
    base = word.replace(/ies$/, 'y').replace(/sses$/, 'ss')
    if (base === word) base = word.replace(/s$/, '')
  }
  return aliases.get(word) ?? aliases.get(base) ?? base
}

function index(...fields) {
  return new Set(fields.flatMap(words).map(key))
}

export function rank(items, query, device = '', strict = true) {
  const real = items.some((item) => item.real)
  const terms = new Map()
  for (const word of words(query)) {
    // In the study catalog desktop is a viewport. Product sources also
    // include native desktop tools and web repair guides for real phones.
    const format = real && word === 'desktop' ? 'Desktop'
      : real && word === 'iphone' ? undefined : devices.get(word)
    if (format) {
      if (device && device !== format) return []
      device = format
    } else if (!filler.has(word)) {
      terms.set(key(word), word)
    }
  }
  if (terms.size > 1) terms.delete('app')

  // A mention in passing ("keep sign-in outside the menu") should not turn
  // a landing page into a login reference. Keep personal notes searchable.
  const metadata = new Set()
  const records = items.map((item) => {
    const name = index(item.name)
    const labels = index(item.category, item.style)
    const tags = index(item.title, item.tags, ...(item.research?.sources ?? []).map((s) => s.product))
    const prefixes = [item.name, item.title, item.category, item.style].flatMap(words)
    if (!item.custom) for (const word of [...name, ...labels, ...tags]) metadata.add(word)
    return { item, name, labels, tags, prefixes }
  })

  // One result per reference. Prefer a full match, then its strongest matching view.
  const compare = (a, b) => a.missing.length - b.missing.length || b.score - a.score
  const results = []
  for (const { item, name, labels, tags, prefixes } of records) {
    let best
    for (const [platform, screen] of Object.entries(item.screens)) {
      if (device && platform !== device) continue
      const notes = index(screen.idea, screen.check)
      const missing = []
      let score = 0
      for (const [term, word] of terms) {
        if (name.has(term)) score += 6
        else if (labels.has(term)) score += 5
        else if (tags.has(term)) score += 3
        else if (word.length >= 3 && prefixes.some((p) => p.startsWith(word))) score += 2
        else if (notes.has(term) && (item.custom || !metadata.has(term))) score++
        else missing.push(word)
      }
      if (missing.length && (strict || !score)) continue
      const result = { item, platform, screen, score, missing }
      if (!best || compare(result, best) < 0) best = result
    }
    if (best) results.push(best)
  }
  return results.sort(compare)
}
