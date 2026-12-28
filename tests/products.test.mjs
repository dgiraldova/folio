import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import rows from '../skills/folio/references/products.json' with { type: 'json' }
import { products } from '../skills/folio/scripts/products.mjs'
import { rank } from '../skills/folio/scripts/search.mjs'

const cli = fileURLToPath(new URL('../skills/folio/scripts/find.mjs', import.meta.url))
const find = (...args) => JSON.parse(execFileSync(process.execPath, [cli, '--real', '--json', ...args]))

test('public product records are dated, searchable and uniquely identified', () => {
  for (const key of ['id', 'url']) assert.equal(new Set(rows.map(r => r[key])).size, rows.length)
  for (const r of rows) {
    assert.match(r.id, /^source-[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(r.name && r.title && r.category && r.tags && r.observed.length > 40, r.id)
    assert.ok(['Site', 'Guide', 'Store listing'].includes(r.kind), r.id)
    assert.ok(['Web', 'Mobile', 'Desktop'].includes(r.platform), r.id)
    assert.equal(new Date(r.checked).toISOString().slice(0, 10), r.checked)
    const url = new URL(r.url)
    assert.equal(url.protocol, 'https:')
    assert.equal(url.username + url.password, '')
    assert.doesNotMatch(r.url, /[?&](utm_\w+|gclid|fbclid|token|email|session|key)=/i)
    assert.doesNotMatch(JSON.stringify(r), /file:|data:image|\/Users\/|\/private\//i)
    assert.ok(rank(products, r.name).some(m => m.item.id === r.id), r.name)
  }
})

test('the browsable directory matches the skill and no source previews are redistributed', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/products.mjs', import.meta.url)), '--check'])
  assert.ok(!existsSync(new URL('../skills/folio/references/previews/', import.meta.url)))
  const directory = readFileSync(new URL('../products.md', import.meta.url), 'utf8')
  const found = find('--all')
  assert.equal(found.length, rows.length)
  for (const [index, item] of found.entries()) {
    assert.equal(item.url, rows[index].url)
    assert.equal(item.observed, rows[index].observed)
    assert.equal(item.preview, null)
    assert.ok(directory.includes('](' + item.url + ')'), item.id)
  }
})

test('product searches work across languages, evidence types and devices without study fallbacks', () => {
  for (const [terms, flag, name, kind] of [
    ['arriendo Medellin', '--web', 'Fincaraíz', 'Site'],
    ['filtros São Paulo', '--web', 'Sympla', 'Site'],
    ['iPhone repair', '--web', 'iFixit', 'Site'],
    ['offline', '--mobile', 'Headspace', 'Guide'],
    ['offline train', '--mobile', 'Where is my Train', 'Store listing'],
    ['timeline', '--desktop', 'Krita', 'Guide'],
    ['booking calendar', '--web', 'The Legian Tokyo', 'Site'],
    ['audio trace', '--web', 'Desmos', 'Guide'],
    ['scatter plot', '--web', 'Tableau Cloud', 'Guide'],
    ['leitor de tela', '--desktop', 'Power BI', 'Guide'],
    ['time series filters', '--web', 'Office for National Statistics', 'Site'],
    ['heading filter', '--desktop', 'NVDA', 'Guide'],
    ['audio label', '--desktop', 'Audacity', 'Guide'],
    ['voz peatones', '--mobile', 'Google Maps', 'Guide'],
  ]) {
    const hits = find(terms, flag)
    assert.ok(hits.some(r => r.name === name && r.kind === kind), terms)
    assert.ok(hits.every(r => r.platform.toLowerCase() === flag.slice(2)))
  }
  assert.equal(find('NTS Radio').length, 2)
  assert.deepEqual(find('booking noSuchTerm'), [])
  assert.deepEqual(find('mobile booking', '--desktop'), [])
  assert.deepEqual(find('desktop timeline'), find('timeline', '--desktop'))
  assert.throws(() => execFileSync(process.execPath, [cli, '--real', '--mobile', '--desktop'], { stdio: 'ignore' }))
})

test('local and English searches distinguish tasks in the same product', () => {
  for (const [local, english, id] of [
    ['ドア 距離', 'door detection', 'source-magnifier-door-detection'],
    ['指差し読み上げ', 'point speak', 'source-magnifier-point-and-speak'],
    ['tradução texto', 'text selection', 'source-vlibras-text-translation'],
    ['dicionário regional', 'regional dictionary', 'source-vlibras-regional-dictionary'],
  ]) {
    for (const query of [local, english]) assert.equal(find(query)[0]?.id, id, query)
  }
})
