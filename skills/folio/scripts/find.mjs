#!/usr/bin/env node
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { library } from '../references/library.mjs'
import { rank } from './search.mjs'

const help = `Find a local UI reference
  node find.mjs "booking calendar" [--mobile|--web] [--limit 4] [--json]
  node find.mjs --all

Use a few keywords. Web and mobile terms constrain the screen format.
Partial matches list missing keywords. No network requests.`

function main() {
  const { values: args, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      mobile: { type: 'boolean' },
      web: { type: 'boolean' },
      limit: { type: 'string' },
      json: { type: 'boolean' },
      help: { type: 'boolean' },
      all: { type: 'boolean' },
    },
  })
  if (args.help) return console.log(help)
  const limit = Number(args.limit ?? (args.all ? library.length : 4))
  if ((args.web && args.mobile) || !Number.isSafeInteger(limit) || limit < 1)
    throw new Error('Choose one platform and a positive whole number for the limit.')

  const device = args.mobile ? 'Mobile' : args.web ? 'Web' : ''
  const list = rank(library, positionals.join(' '), device, false)
  const result = list.slice(0, limit).map(({ item, platform, screen, missing }) => ({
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
