import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, lstatSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { library } from '../skills/folio/references/library.mjs'
import { tasks } from '../skills/folio/references/tasks.mjs'

const skill = fileURLToPath(new URL('../skills/folio/', import.meta.url))
const screens = join(skill, 'references', 'screens')
const originals = [
  'availability',
  'booking',
  'checkout',
  'destination',
  'exhibition',
  'fieldlog',
  'folioReader',
  'interval',
  'landing',
  'ledger',
  'nightfall',
  'pricing',
  'records',
  'ticket',
  'timeUse',
  'trail',
]

test('the standalone skill ships with the repository MIT license', () => {
  const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8')
  assert.match(license, /^MIT License\n/)
  assert.match(license, /Copyright \(c\) 2026 dgiraldova/)
  assert.equal(readFileSync(join(skill, 'LICENSE'), 'utf8'), license)
  assert.match(readFileSync(join(skill, 'SKILL.md'), 'utf8'), /^license: MIT$/m)
})

test('every illustrated study records what was observed and how to use it elsewhere', () => {
  const guide = readFileSync(new URL('../studies.md', import.meta.url), 'utf8')
  for (const item of library) {
    const { kind, sources, transfer } = item.research
    assert.ok(['origin', 'revision', 'comparison'].includes(kind), item.id)
    assert.ok(transfer.length > 45)
    assert.ok(sources.length >= (kind === 'comparison' ? 1 : 2), item.id)
    const hosts = new Set()
    for (const { product, url, observed } of sources) {
      const page = new URL(url)
      assert.ok(product && observed.length > 25)
      assert.equal(page.protocol, 'https:')
      assert.equal(page.username + page.password, '')
      hosts.add(page.hostname)
      assert.ok(guide.includes('](' + url + ')'), url)
    }
    if (kind !== 'comparison') assert.ok(hosts.size >= 2)
    assert.ok(guide.includes('screens/' + item.id + '.jpg)'))
  }
})

test('public catalog includes only the approved standalone studies with matching JPEGs', () => {
  assert.deepEqual(library.map((r) => r.id).sort(), originals)
  assert.deepEqual(
    readdirSync(screens).sort(),
    originals.map((id) => id + '.jpg'),
  )
  for (const item of library) {
    assert.equal(item.url, '')
    assert.equal(Object.keys(item.screens).length, 1)
    const [[format, screen]] = Object.entries(item.screens)
    assert.ok(['Mobile', 'Web'].includes(format))
    assert.equal(screen.filename, item.id + '.jpg')
    assert.ok(screen.check.length > 30 && screen.idea.length > 30)
    const path = join(screens, screen.filename)
    assert.ok(lstatSync(path).isFile())
    const bytes = readFileSync(path)
    assert.equal(bytes.readUInt16BE(0), 0xffd8)
    assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9)
  }
})
test('search works from outside the repository and yields usable paths for every study', () => {
  const list = JSON.parse(
    execFileSync(process.execPath, [join(skill, 'scripts/find.mjs'), '--json', '--all'], {
      encoding: 'utf8',
      cwd: dirname(process.execPath),
    }),
  )
  assert.equal(list.length, originals.length)
  for (const row of list) {
    assert.equal(row.partial, false)
    assert.equal(dirname(row.files[row.platform]), screens)
    assert.ok(lstatSync(row.files[row.platform]).isFile())
    assert.deepEqual(row.research, library.find((item) => item.name === row.name).research)
  }
})
test('agent links and decision prompts survive a skill-only install', () => {
  for (const file of ['SKILL.md', 'references/craft.md']) {
    const path = join(skill, file)
    for (const [, link] of readFileSync(path, 'utf8').matchAll(/\]\(([^)]+)\)/g))
      assert.ok(lstatSync(join(dirname(path), link)).isFile(), link)
  }
  assert.equal(new Set(tasks.map((t) => t.id)).size, tasks.length)
  assert.ok(tasks.every((t) => t.question && t.check))
})
