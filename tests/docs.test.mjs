import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const skill = join(root, 'skills/folio') + sep
const read = file => readFileSync(file, 'utf8')

test('study thumbnails and research notes match the current catalog', () => {
  execFileSync(process.execPath, [join(root, 'scripts/studies.mjs'), '--check'])
})

test('local documentation links, thumbnails and section jumps resolve offline', () => {
  const files = [root, skill, join(skill, 'references')].flatMap(dir =>
    readdirSync(dir).filter(name => name.endsWith('.md')).map(name => join(dir, name)),
  )
  const headings = new Map()
  for (const file of files) {
    const ids = [...read(file).matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) =>
      title.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-'),
    )
    headings.set(file, new Set(ids))
  }
  for (const file of files) {
    const links = read(file).matchAll(/\]\(([^)]+)\)|(?:src|href)="([^"]+)"/g)
    for (const [, markdown, html] of links) {
      const link = markdown || html
      if (link.startsWith('https://')) continue
      const [path, id] = link.split('#')
      const target = path ? resolve(dirname(file), decodeURIComponent(path)) : file
      const label = file + ' → ' + link
      // Installed copies only contain the skill subtree.
      assert.ok(target.startsWith(file.startsWith(skill) ? skill : root), label)
      assert.ok(statSync(target, { throwIfNoEntry: false })?.isFile(), label)
      if (id) assert.ok(headings.get(target)?.has(id), label)
    }
  }
})
