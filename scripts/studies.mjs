// Rebuild the human-readable study notes from the installable catalog.
import { readFileSync, writeFileSync } from 'node:fs'
import { library } from '../skills/folio/references/library.mjs'

const sections = [
  ['origin', 'New studies', 'These products informed the design before the first sketch.'],
  ['revision', 'Revised studies', 'These sources informed a change to an earlier screen.'],
  ['comparison', 'Retrospective comparisons', 'These examples were evaluated against real products after the original design. The images were retained.'],
]
const lines = [
  '# What the product changed',
  '',
  'Each image is a fictional, static study. The observations below come from public pages, examples and documentation. The checks describe experiments to run in a working product. No third-party UI assets are bundled.',
  '',
  'Use the [design methods](reading-list.md) to challenge a proposed solution. The [skill](skills/folio/SKILL.md) and its offline search include these notes.',
  '',
  sections.map(([, title]) => '[' + title + '](#' + title.toLowerCase().replaceAll(' ', '-') + ')').join(' · '),
]
for (const [kind, title, intro] of sections) {
  const items = library.filter((r) => r.research.kind === kind)
  if (!items.length) continue
  lines.push('', '## ' + title, '', intro)
  for (const { name, screens, research } of items) {
    const [[platform, screen]] = Object.entries(screens)
    const url = 'skills/folio/references/screens/' + screen.filename
    lines.push('', '### [' + name + '](' + url + ') · ' + platform, '', screen.idea, '')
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
