#!/usr/bin/env node
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { library } from '../references/library.mjs'
import { rank } from './search.mjs'
import { existsSync } from 'node:fs'
import { products } from './products.mjs'

const help = `Find a local UI reference
  node find.mjs --real "booking" [--mobile|--web|--desktop] [--limit 4] [--json]
  node find.mjs --real --all
  node find.mjs "booking calendar" [--mobile|--web] [--limit 4] [--json]
  node find.mjs --all

Use --real for direct product links and notes matching all terms.
Without --real, search local images and show missing terms on partial matches.
Search makes no network requests.`

function sourceResult({ item }) {
  const { id, name, title, platform, category, kind, url, observed, checked } = item
  const path = new URL('../references/previews/' + id + '.jpg', import.meta.url)
  return { id, name, title, platform, category, kind, url, observed, checked,
    preview: existsSync(path) ? fileURLToPath(path) : null }
}

function main() {
  const { values: args, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      mobile: { type: 'boolean' },
      web: { type: 'boolean' },
      desktop: { type: 'boolean' },
      real: { type: 'boolean' },
      limit: { type: 'string' },
      json: { type: 'boolean' },
      help: { type: 'boolean' },
      all: { type: 'boolean' },
    },
  })
  if (args.help) return console.log(help)
  const catalog = args.real ? products : library
  const limit = Number(args.limit ?? (args.all ? catalog.length : 4))
  if (args.desktop && !args.real) throw new Error('Use --desktop with --real for desktop applications.')
  if ([args.web, args.mobile, args.desktop].filter(Boolean).length > 1 || !Number.isSafeInteger(limit) || limit < 1)
    throw new Error('Choose one platform and a positive whole number for the limit.')

  const device = args.mobile ? 'Mobile' : args.web ? 'Web' : args.desktop ? 'Desktop' : ''
  const list = rank(catalog, positionals.join(' '), device, Boolean(args.real)).slice(0, limit)
  const result = args.real ? list.map(sourceResult) : list.map(({ item, platform, screen, missing }) => ({
    name: item.name,
    category: item.category,
    style: item.style,
    platform,
    partial: missing.length > 0,
    missing,
    idea: screen.idea,
    check: screen.check,
    source: item.url || 'Original Folio study',
    research: item.research,
    files: Object.fromEntries(
      Object.entries(item.screens).map(([device, s]) => [
        device,
        fileURLToPath(new URL('../references/screens/' + s.filename, import.meta.url)),
      ]),
    ),
  }))

  if (args.json) return console.log(JSON.stringify(result, null, 2))
  if (!result.length) return console.log('No matches. Try one task word or --all.')
  for (const r of result) {
    if (args.real) {
      console.log([r.name, r.title, r.platform, r.kind].join(' · '))
      console.log([r.observed, r.url, 'Checked ' + r.checked, r.preview].filter(Boolean).join('\n') + '\n')
      continue
    }
    console.log(
      [r.name, r.platform, r.category, r.style !== r.category && r.style].filter(Boolean).join(' · '),
    )
    if (r.partial)
      console.log('Partial match · missing ' + r.missing.map((word) => '“' + word + '”').join(', '))
    console.log([r.files[r.platform], r.idea, r.check, r.source].join('\n'))
    if (r.research) {
      const label = { comparison: 'Compared after design', revision: 'Informed the revision', origin: 'Informed the design' }
      console.log(label[r.research.kind])
      for (const { product, observed, url } of r.research.sources)
        console.log('  ' + product + ' — ' + observed + ' ' + url)
      console.log('Try elsewhere — ' + r.research.transfer)
    }
    console.log()
  }
}

try {
  main()
} catch (error) {
  console.error(error.message + '\n' + help)
  process.exitCode = 2
}
