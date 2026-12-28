// Rebuild the public product directory from the data shipped with the skill.
import { readFileSync, writeFileSync } from 'node:fs'
import products from '../skills/folio/references/products.json' with { type: 'json' }

const alphabetical = products.toSorted((a, b) => a.name.localeCompare(b.name, 'en'))
const byCategory = Map.groupBy(alphabetical, row => row.category)
const byProduct = Map.groupBy(alphabetical, row => row.name)
const categories = [...byCategory.keys()].sort()
const repeated = [...byProduct].filter(([, pages]) => pages.length > 1)
const anchor = name => name.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
const escape = text => text.replace(/[\\|*_\[\]]/g, '\\$&').replaceAll('<', '&lt;')
const link = (label, url) => '[' + escape(label) + '](' + url.replaceAll('(', '%28').replaceAll(')', '%29') + ')'
const lines = [
  '# Real product references',
  '',
  '[Folio](README.md) · [How we use references](reading-list.md) · [Design skills and websites](skills/folio/references/credits.md) · [Study gallery](studies.md)',
  '',
  products.length + ' pages from ' + byProduct.size + ' products and services. The notes describe what a public site, first-party guide or official store listing shows. We haven’t tested each interaction. See the [source data](skills/folio/references/products.json) for review dates and search terms.',
  '',
  'Search the notes offline from the repository root with `node skills/folio/scripts/find.mjs --real "filters"`. For a wider search, see [where to find more examples](skills/folio/references/discovery.md).',
  '',
  categories.map(name => '[' + escape(name) + ' (' + byCategory.get(name).length + ')](#' + anchor(name) + ')').join(' · '),
]

if (repeated.length) {
  lines.push('', '## Compare tasks within one product', '')
  for (const [name, pages] of repeated) {
    lines.push('- **' + escape(name) + '** — ' + pages.map(row => link(row.title, row.url)).join(' · '))
  }
}
for (const category of categories) {
  lines.push('', '## ' + category, '', '| Product and task | Platform and source | What to look for |', '| --- | --- | --- |')
  for (const { name, title, url, platform, kind, observed } of byCategory.get(category)) {
    lines.push('| **' + escape(name) + '**<br>' + link(title, url) + ' | ' + platform + '<br>' + kind + ' | ' + escape(observed) + ' |')
  }
  lines.push('', '[Back to categories](#real-product-references)')
}

const file = new URL('../products.md', import.meta.url)
const content = lines.join('\n') + '\n'
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== content) throw new Error('Run node scripts/products.mjs to refresh products.md')
} else writeFileSync(file, content)
