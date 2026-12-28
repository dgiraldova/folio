// Rebuild the gallery and its provenance notes from the installable catalog.
import { readFileSync, writeFileSync } from 'node:fs'
import { library } from '../skills/folio/references/library.mjs'

const sections = [
  ['origin', 'New studies', 'These products informed the design before the first sketch.'],
  ['revision', 'Revised studies', 'These sources informed a change to an earlier screen.'],
  ['comparison', 'Retrospective comparisons', 'We compared these designs with real products after drawing them. The original images stayed the same.'],
]
const anchor = name => name.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const image = screen => 'skills/folio/references/screens/' + screen.filename
const lines = [
  '# Study gallery',
  '',
  '[Folio](README.md) · [Real products](products.md) · [Research notes](reading-list.md) · [Credits](skills/folio/references/credits.md)',
  '',
  'These ' + library.length + ' original screens use fictional data. Select a thumbnail to jump to its sources, open the full-size image or try the suggested check. The checks describe experiments for a working product.',
  '',
  sections.map(([, title]) => '[' + title + '](#' + anchor(title) + ')').join(' · '),
]

for (const platform of ['Mobile', 'Web']) {
  const items = library.filter(r => r.screens[platform])
  lines.push('', '## ' + platform, '', '<p>')
  for (const [index, item] of items.entries()) {
    const screen = item.screens[platform]
    const width = platform === 'Mobile' ? '23.5%' : index === items.length - 1 && items.length % 2 ? '96.5%' : '48%'
    const alt = escape(item.name + ' · ' + item.category + '. ' + screen.idea)
    lines.push('  <a href="#' + anchor(item.name) + '"><img width="' + width + '" src="' + image(screen) + '" alt="' + alt + '"></a>')
  }
  lines.push('</p>', '', items.map(item => '[' + item.name + '](#' + anchor(item.name) + ')').join(' · '))
}

for (const [kind, title, intro] of sections) {
  const items = library.filter(r => r.research.kind === kind)
  if (!items.length) continue
  lines.push('', '## ' + title, '', intro)
  for (const { name, screens, research } of items) {
    const [[platform, screen]] = Object.entries(screens)
    lines.push('', '### ' + name, '', '[Open full-size ' + platform.toLowerCase() + ' study](' + image(screen) + ') · [Back to gallery](#' + anchor(platform) + ')', '', screen.idea, '')
    for (const source of research.sources) {
      lines.push('- [' + source.product + '](' + source.url + ') — ' + source.observed)
    }
    lines.push('', research.transfer, '', '**Check** — ' + screen.check)
  }
}
const file = new URL('../studies.md', import.meta.url)
const content = lines.join('\n') + '\n'
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== content) throw new Error('Run node scripts/studies.mjs to refresh studies.md')
} else writeFileSync(file, content)
