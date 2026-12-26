import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('../skills/folio/scripts/review.mjs', import.meta.url))
function project(t, files) {
  const cwd = mkdtempSync(join(tmpdir(), 'folio-review-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const [name, content] of Object.entries(files)) {
    const path = join(cwd, name)
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, content)
  }
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' })
  function inspect(...args) {
    const { status, stdout, stderr } = run('--json', ...args)
    assert.equal(status, 0, stderr)
    return JSON.parse(stdout)
  }
  return { cwd, run, inspect }
}

test('findings point to the right source line and suggest a manual check', (t) => {
  const { inspect, run } = project(t, {
    'Home.tsx': `/* <img src="ignore">
     */
    <h1>Take your invoicing to the next level</h1>
    <a href="#">Pricing</a>
    <button onClick={() => {}}>Book</button>
    <img src="private.png" />
    <a href="/desk">Read more</a>
    <a href="/oven">Read more</a>
    <a href="/bike">Read more</a>`,
  })
  const { findings } = inspect('Home.tsx')
  assert.deepEqual(
    findings.map(({ line, rule }) => [line, rule]),
    [
      [3, 'generic-heading'],
      [4, 'placeholder-link'],
      [5, 'empty-handler'],
      [6, 'missing-alt'],
      [7, 'repeated-link'],
    ],
  )
  assert.ok(findings.every(({ file, check }) => file === 'Home.tsx' && check.length > 30))
  const result = run('Home.tsx')
  assert.equal(result.status, 0)
  assert.match(result.stdout, /Home\.tsx:6 .*missing-alt/)
  assert.doesNotMatch(result.stdout, /private\.png/)
})

test('targets combinations of styles and skips ordinary gradients and focus styles', (t) => {
  const { inspect } = project(t, {
    'theme.css': `.normal { background: linear-gradient(red,blue); border-radius:50% }
    .label { background-image: linear-gradient(red,blue); -webkit-background-clip:text }
    .orb { border-radius: 50%; position: fixed; filter: blur(85px) }
    :focus {outline: none}
    *:focus-visible { outline: none; box-shadow: 0 0 0 2px salmon }
    input:focus {outline: 0}
    .card { backdrop-filter: blur(90px); position:absolute; border-radius:50% }`,
  })
  assert.deepEqual(
    inspect('.').findings.map(({ line, rule }) => [line, rule]),
    [
      [2, 'gradient-type'],
      [3, 'blurred-orb'],
      [4, 'focus-reset'],
    ],
  )
})

test('flags one run of interchangeable promises, sample copy and a count to verify', (t) => {
  const { inspect, run } = project(t, {
    'landing.html': `<h3>What gets delivered?</h3>
      <article><h3>Lightning-fast performance</h3><p>Details</p></article>
      <article><h3>Powerful analytics</h3></article>
      <article><h3>Seamless integrations</h3></article>
      <article><h3>Enterprise-grade security</h3></article>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <small>Trusted by over
        24,700+ happy customers</small>
      <span>Join 10k+ creators</span>`,
  })
  assert.deepEqual(
    inspect('landing.html').findings.map(({ line, rule }) => [line, rule]),
    [
      [2, 'feature-claims'],
      [6, 'sample-copy'],
      [7, 'audience-claim'],
      [9, 'audience-claim'],
    ],
  )
  assert.doesNotMatch(run('landing.html').stdout, /24,700|ipsum|Powerful analytics/)
})

test('keeps ordinary grids, isolated marketing headings and informational counts quiet', (t) => {
  const { inspect } = project(t, {
    'site.html': `<h2>Seamless integrations</h2><h3>Powerful analytics</h3>
      <h3>Enterprise-grade security</h3><h3>Import pending invoices</h3>
      <h3>Effortless collaboration</h3><p>Join 12 teams for a workshop.</p>
      <span>35,000 active users in March</span>
      <!-- <div>Used by 50K creators</div> -->
      <pre>Trusted by 500+ teams</pre>
      <h3>Powerful analytics</h3><h3>Powerful analytics</h3>
      <h3>Powerful analytics</h3>`,
    'calendar.tsx': '<button><svg/><span>Today</span></button>'.repeat(30),
    'catalog.html': '<div><h3>Invoice</h3><p>Ready to send</p><button>Send</button></div>'.repeat(30),
    'grid.html': '<tr><td>17</td><td>5,500 users</td><td><a href="/stats">Open</a></td></tr>'.repeat(50),
  })
  assert.deepEqual(inspect('.').findings, [])
})

test('distinguishes placeholders from visible, associated and dynamic labels', (t) => {
  const { inspect } = project(t, {
    'details.tsx': `<label>Recipient <input type="email" placeholder="name@example.org" /></label>
      <input placeholder="Address line 1" />
      <input placeholder="Address line 2" id="suite"/><label htmlFor="suite">Unit</label>
      <textarea placeholder="Delivery notes"></textarea>
      <input placeholder="Street" id={streetId} />
      <input placeholder="Postal code" aria-labelledby="postal" />
      <input placeholder="Project name" {...props} />
      <input placeholder="Find" type="search" aria-label="Search orders" />`,
    'details.vue':
      '<input placeholder="Find" :aria-label="searchTitle"><input v-bind="props" placeholder="City">',
    'details.html':
      '<label for="city">City</label><input id="city" placeholder="Rome"><input type="hidden" placeholder="X">',
  })
  assert.deepEqual(
    inspect('.').findings.map(({ file, line, rule }) => [file, line, rule]),
    [
      ['details.tsx', 2, 'placeholder-only'],
      ['details.tsx', 4, 'placeholder-only'],
    ],
  )
})

test('skips comments, labelled images, props, shared links and functioning controls', (t) => {
  const { inspect } = project(t, {
    'templates.vue': `<!-- <h1>Supercharge your day</h1> -->
      <img :alt="name"><img v-bind="props"><a href="#" @click.prevent="open">Open</a>`,
    'Home.tsx': `// <img />
      <img {...props} /><img alt="" src="dot.png" />
      <h2>Remind me when a payment is late</h2>
      <button onClick={() => { save() }}>Save</button>
      <a href="/a">Read more</a><a href="/a">Read more</a><a href="/b">Read more</a>`,
  })
  assert.deepEqual(inspect('.').findings, [])
})

test('bounds folder scans and ignores symlinks, hidden paths, duplicates and generated files', (t) => {
  const bad = '<a href="#">Fake</a>'
  const { inspect, cwd } = project(t, {
    'src/real.html': bad,
    'dist/index.html': bad,
    '.cache/index.html': bad,
    'vendor/old.js': bad,
    'node_modules/lib/index.js': bad,
    'src/a.test.tsx': bad,
    'src/a.min.js': bad,
    'src/large.js': bad + ' '.repeat(512 * 1024),
    'src/data.txt': bad,
    ['src/' + 'd/'.repeat(12) + 'buried.html']: bad,
  })
  symlinkSync(join(cwd, 'src/real.html'), join(cwd, 'src/link.html'))
  const report = inspect('.', 'src/real.html', 'vendor')
  assert.equal(report.files, 1)
  assert.equal(report.findings.length, 1)
  assert.equal(report.truncated, true)
})

test('help, usage and read errors have distinct status codes', (t) => {
  const { run } = project(t, {})
  assert.equal(run('--help').status, 0)
  assert.equal(run().status, 2)
  assert.equal(run('--unknown').status, 2)
  const { status, stdout } = run('--json', 'missing.jsx')
  assert.equal(status, 1)
  assert.match(JSON.parse(stdout).errors[0], /missing\.jsx/)
})

test('caps repetitive findings and preserves markup after MIME wildcards', (t) => {
  const { inspect } = project(t, {
    'upload.html': '<input type="file" accept="image/*">\n' + '<img src="sample.png">\n'.repeat(501),
  })
  const result = inspect('.')
  assert.equal(result.truncated, true)
  assert.equal(result.findings.length, 500)
  assert.equal(result.findings[0].line, 2)
})

test('offers keyboard and transition checks without flagging an ordinary button or named transition', (t) => {
  const { inspect } = project(t, {
    'screen.jsx': `<div onClick={advance}>Next</div>
   <button onClick={advance}>Next</button>
   <span tabIndex={2} onClick={open} onKeyDown={keys}>Open</span>
   <div {...props} onClick={choose}/>
   <input tabIndex="-1">
   <a tabindex="12" href="/summary">Summary</a>`,
    'ui.css': `button {transition: color 120ms ease}
   .menu {color: red; transition: all 350ms}
   .thumb { transition-property: all; }`,
  })
  assert.deepEqual(
    inspect('.').findings.map(({ file, line, rule }) => [file, line, rule]),
    [
      ['screen.jsx', 1, 'click-only'],
      ['screen.jsx', 3, 'tab-order'],
      ['screen.jsx', 6, 'tab-order'],
      ['ui.css', 2, 'transition-all'],
      ['ui.css', 3, 'transition-all'],
    ],
  )
})
