import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { library } from '../skills/folio/references/library.mjs'
import { rank } from '../skills/folio/scripts/search.mjs'

const cli = fileURLToPath(new URL('../skills/folio/scripts/find.mjs', import.meta.url))
const find = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8' })
const items = [
  {
    name: 'Støne',
    category: 'Landing page',
    style: 'Editorial',
    tags: 'mobile app',
    screens: {
      Web: { idea: 'Keep the countdown visible.' },
      Mobile: { idea: 'Move the sign-in link outside the menu.' },
    },
  },
  {
    name: 'Garden',
    category: 'Sign in',
    style: 'Minimal',
    tags: 'password',
    screens: { Web: {}, Mobile: { check: 'Try a recovery code.' } },
  },
  { name: 'Stars', category: 'Dashboard', tags: 'time chart', screens: { Web: {} } },
]

test('device terms constrain actual screens, including when partial results are enabled', () => {
  for (const strict of [true, false]) {
    assert.deepEqual(rank(items, 'iPhone timer', '', strict), [])
    assert.deepEqual(rank(items, 'mobile dashboard', '', strict), [])
    assert.deepEqual(rank(items, 'web login', 'Mobile', strict), [])
    assert.deepEqual(rank(items, 'mobile login', 'Web', strict), [])
    assert.deepEqual(rank(items, 'web mobile', '', strict), [])
    assert.deepEqual(
      rank(items, 'phone', '', strict).map((r) => r.platform),
      ['Mobile', 'Mobile'],
    )
    assert.deepEqual(
      rank(items, 'desktop', '', strict).map((r) => r.platform),
      ['Web', 'Web', 'Web'],
    )
  }
})

test('browse preserves order, metadata and one best screen for each reference', () => {
  const defaults = rank(items, '')
  assert.deepEqual(
    defaults.map((r) => r.item),
    items,
  )
  assert.deepEqual(
    defaults.map((r) => r.platform),
    ['Web', 'Web', 'Web'],
  )
  assert.equal(rank(items, 'sto')[0].item.name, 'Støne')
  assert.equal(rank(items, 'STONE')[0].item.category, 'Landing page')
  assert.equal(rank(items, 'recovery code')[0].platform, 'Mobile')
  assert.equal(rank(items, 'countdown')[0].platform, 'Web')
  assert.equal(rank(items, 'minimalist log-in')[0].item.name, 'Garden')
})

test('phrase aliases avoid unrelated substring and incidental note matches', () => {
  for (const query of [
    'mobile login',
    'sign in',
    'sign-in',
    'log in',
    'mobile app login screen',
    'iPhone authentication',
  ]) {
    const matches = rank(items, query)
    assert.deepEqual(
      matches.map((r) => r.item.category),
      ['Sign in'],
      query,
    )
  }
  assert.deepEqual(rank(items, 'art'), [])
  assert.deepEqual(rank(items, 'signup'), [])
})

test('personal uploads allow missing fields and retain searchable notes', () => {
  const upload = {
    name: 'Próxima',
    category: 'Unsorted',
    custom: true,
    screens: { Other: { idea: 'Reuse this chart.' } },
  }
  const result = rank([...items, upload], 'proxima chart')
  assert.equal(result.length, 1)
  assert.equal(result[0].platform, 'Other')
  assert.deepEqual(rank([upload], 'undefined'), [])
})

test('full matches outrank partial ones even when a partial title match scores higher', () => {
  const fixtures = [
    { name: 'Local', screens: { Mobile: {} } },
    { name: 'Tall', screens: { Mobile: { idea: 'network unavailable' } } },
    {
      name: 'Short',
      screens: { Web: { idea: 'network unavailable' }, Mobile: { idea: 'network unavailable' } },
    },
  ]
  const matches = rank(fixtures, 'mobile network unavailable')
  assert.deepEqual(
    matches.map((r) => r.item.name),
    ['Tall', 'Short'],
  )
  // A tag plus a note should beat one high-weight match in a title.
  const sample = [
    { name: 'Checkout', screens: { Mobile: {} } },
    { name: 'Steps', tags: 'checkout', screens: { Mobile: { idea: 'Suggest pickup.' } } },
  ]
  const partial = rank(sample, 'checkout pickup', 'Mobile', false)
  assert.deepEqual(
    partial.map((r) => r.item.name),
    ['Steps', 'Checkout'],
  )
  assert.deepEqual(
    partial.map((r) => r.missing),
    [[], ['pickup']],
  )
  assert.equal(rank(sample, 'checkout pickup').length, 1)
})

test('the local catalogue exposes expected categories and variants', () => {
  for (const [query, category] of [
    ['e-commerce', 'Commerce'],
    ['dashboard', 'Dashboard'],
    ['compare pricing', 'Pricing'],
    ['mobile checkout error', 'Checkout'],
    ['mobile booking', 'Booking'],
    ['landing page', 'Landing page'],
    ['mobile timer', 'Timer'],
    ['web no results', 'Search'],
    ['empty state filters', 'Search'],
    ['mobile offline sync', 'Sync'],
    ['retry failed upload', 'Sync'],
    ['PTD Blueprinter', 'Editor'],
    ['destination sign', 'Editor'],
    ['Merlin Sound ID', 'Sync'],
    ['Readwise Reader', 'Reading'],
    ['Capital Bikeshare', 'Pricing'],
  ]) {
    const [first] = rank(library, query)
    assert.equal(first?.item.category, category, query)
    assert.ok(first.screen.filename)
    if (query.startsWith('mobile')) assert.equal(first.platform, 'Mobile')
  }
  assert.deepEqual(rank(library, 'ecommerce'), rank(library, 'e-commerce'))
})

test('a source search distinguishes later comparisons from sources used during design', () => {
  for (const [source, name, kind] of [
    ['Merlin Sound ID', 'Willow Fen', 'revision'],
    ['Typographics', 'Faltwerk', 'comparison'],
    ['PTD Blueprinter', 'Headway', 'origin'],
  ]) {
    const [row] = JSON.parse(find(source, '--json', '--limit', '1'))
    assert.equal(row.name, name)
    assert.equal(row.partial, false)
    assert.equal(row.research.kind, kind)
    assert.ok(row.research.sources.some((s) => s.product === source))
    assert.ok(find(source, '--limit', '1').includes(row.research.transfer))
  }
})

test('CLI lists missing terms in text and JSON, and never returns device-only fallback matches', () => {
  assert.match(
    find('mobile checkout unmatchedkeyword', '--limit', '1'),
    /Partial match .*missing “unmatchedkeyword”/,
  )
  const [partial] = JSON.parse(find('checkout unmatchedkeyword', '--mobile', '--json', '--limit', '1'))
  assert.equal(partial.partial, true)
  assert.equal(partial.platform, 'Mobile')
  assert.deepEqual(partial.missing, ['unmatchedkeyword'])
  const [full] = JSON.parse(find('booking', '--json', '--mobile', '--limit', '1'))
  assert.equal(full.partial, false)
  assert.deepEqual(full.missing, [])
  assert.ok(full.files.Mobile)
  assert.deepEqual(JSON.parse(find('iPhone unmatchedkeyword', '--json')), [])
})
