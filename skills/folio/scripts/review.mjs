#!/usr/bin/env node
import { lstatSync, readFileSync, readdirSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'

const help = `Folio • local interface review

  node review.mjs [--json] <file-or-folder> [...]

Reads HTML, JSX, TSX, Vue, Svelte, Astro, JS/TS templates, CSS, SCSS and Less.
Skips symlinks, hidden and generated folders, tests, bundles and files over
512 KiB. Stops at 250 source files, 12 MiB, 5000 entries, 10 levels deep
or 500 findings.
Flags literal cues in copy, claims, controls and CSS for human review.
Inspect the rendered UI before editing. The scan cannot verify a claim,
judge originality or infer authorship.
Use --json for all findings. Exit 0 includes findings, 1 indicates a read
error and 2 indicates incorrect usage.`

const advice = {
  'generic-heading':
    'Try the headline on an unrelated product. If it still fits, name the specific task and what changes for the reader.',
  'feature-claims':
    'Read the adjacent feature headings on their own. Can a buyer tell what each feature does? Try showing one real workflow in place of the repeated promises.',
  'sample-copy':
    'Replace filler with a realistic example before judging line breaks. Try the longest likely name or description at phone width.',
  'audience-claim':
    'Check the stated audience count against a supplied source and date. If it is sample data, identify it as such or omit the claim before publishing.',
  'placeholder-only':
    'Type a value and move focus away. Is the field still identifiable on screen and by its accessible name? Check for an associated label in the rendered form.',
  'repeated-link':
    'Read these links without their surrounding paragraphs. If their destinations differ, put the topic in each link.',
  'placeholder-link':
    'Activate this link with Enter. If it jumps to the top unintentionally, supply the destination or use a button for the action.',
  'empty-handler':
    'Try this control and check the resulting state. Wire the action or remove the control if it has no effect.',
  'missing-alt':
    'Hide the image and reread the screen. Supply the missing information in alt text, or use alt="" for decorative art.',
  'gradient-type':
    'Compare this text with a solid ink color on the actual background. Keep the effect only if it supports the brand and every letter stays legible.',
  'blurred-orb':
    'Hide the blurred shape. If the layout reads just as well, drop it or give that space to product imagery.',
  'focus-reset':
    'Tab through the screen. If this reset hides the current target, restore the browser outline or add a visible focus indicator.',
  'click-only':
    'Check whether this element is an action or a container. For a real action, try Tab, Enter and Space. Prefer a button for commands or a link for navigation.',
  'tab-order':
    'Test the keyboard order as the layout changes. A positive tabindex can move a control ahead of its context. Prefer a logical document order.',
  'transition-all':
    'Change state while resizing or tabbing. If focus, position or size lags behind input, limit the transition to the properties that convey the change and check reduced motion.',
}

// These are cues for a human review. Avoid treating ordinary colors, radii or grids as mistakes.
function inspect(file, source) {
  const blank = (s) => s.replace(/[^\n]/g, ' ')
  const text = source
    .replace(/<!--[^]*?(?:-->|$)|(?<![\w-])\/\*[^]*?(?:\*\/|$)/g, blank)
    .replace(/^[ \t]*\/\/.*$/gm, blank)
  const matches = []
  const mark = (rule, index) => matches.push({ rule, index })
  const repeated = new Map()
  const labels = new Set()
  const fields = []
  let insideLabel = false
  const claims = new Set()
  let level, start
  const tags =
    /<(a|button|img|h[1-6]|title|p|span|small|div|blockquote|\/?label|input|textarea)(?=[\s>])(?:=>|[^<>])*>/g
  for (const tag of text.matchAll(tags)) {
    const [open, name] = tag
    const body = text
      .slice(tag.index + open.length, tag.index + open.length + 240)
      .replace(/\s+/g, ' ')
      .trimStart()
    if (name === 'label' || name === '/label') {
      insideLabel = name === 'label' && !open.endsWith('/>')
      const id = open.match(/\s(?:for|htmlFor)\s*=\s*["']([^"']+)["']/i)?.[1]
      if (id) labels.add(id)
      continue
    }
    if (/^(h[1-6]|title|p|span|small|div|blockquote)$/.test(name)) {
      if (/^lorem ipsum dolor sit amet\b/i.test(body)) mark('sample-copy', tag.index)
      if (
        /^(?:trusted by|join(?= (?:over |more than |[\d,.]+[km+]))|used by) (?:over |more than )?\d[\d,.]*[km]?\+? (?:happy |active )?(?:teams|customers|users|companies|businesses|creators|developers)\b/i.test(
          body,
        )
      )
        mark('audience-claim', tag.index)
    }
    if (/^(h[1-6]|title)$/.test(name)) {
      // A single familiar phrase or a row of ordinary headings is weak evidence.
      const promise = body.match(
        /^(seamless integrations?|lightning[- ]fast performance|enterprise[- ]grade security|powerful analytics|effortless collaboration|built (?:for|to) scale|bank[- ]level security)[.!]?\s*<\/h[1-6]>/i,
      )?.[1]
      if (!promise || !claims.size || name !== level || tag.index - start > 3500) {
        claims.clear()
        level = name
        start = tag.index
      }
      if (promise) {
        const previous = claims.size
        claims.add(promise.toLowerCase())
        if (previous < 3 && claims.size === 3) mark('feature-claims', start)
      }
      if (
        /^\s*(?:unlock (?:your (?:full |true )?potential|the power of)|supercharge your|take your [^<>]{1,45} to the next level|the future of [^<>]{1,45} is here)\b/i.test(
          body,
        )
      )
        mark('generic-heading', tag.index)
      continue
    }
    if (/\{\s*\.\.\.|\bv-bind\s*=/.test(open)) continue
    if (/\stabindex\s*=\s*(?:["']\s*|\{\s*)?[1-9]\d*\s*(?=["'\s}/>])/i.test(open))
      mark('tab-order', tag.index)
    if (
      (name === 'div' || name === 'span') &&
      /\s(?:on:?click|@click|v-on:click)\s*=/i.test(open) &&
      !/\s(?:on:?key(?:down|up|press)|@key(?:down|up)|v-on:key(?:down|up)|aria-hidden\s*=)/i.test(open)
    )
      mark('click-only', tag.index)
    if (name === 'input' || name === 'textarea') {
      if (insideLabel || !/\splaceholder\s*=\s*["'][^"']+["']/i.test(open)) continue
      if (
        /\s(?:hidden\b|(?:v-bind:|:)?(?:aria-label(?:ledby)?|title)\s*=|(?:v-bind:|:)(?:id|type)\s*=)/i.test(
          open,
        )
      )
        continue
      if (
        /\stype\s*=/i.test(open) &&
        !/\stype\s*=\s*["'](?:text|search|email|tel|number|password|url)["']/i.test(open)
      )
        continue
      const id = open.match(/\sid\s*=\s*["']([^"']+)["']/i)?.[1]
      if (id || !/\sid\s*=/i.test(open)) fields.push({ id, index: tag.index })
      continue
    }
    if (name === 'img') {
      if (
        !/\s(?:(?:v-bind:|:)?alt(?:\s*=|\s|>)|\{alt\}|aria-hidden=["']true|role=["'](?:none|presentation))/i.test(
          open,
        )
      )
        mark('missing-alt', tag.index)
      continue
    }
    if (name !== 'a' && name !== 'button') continue
    if (/\sonClick\s*=\s*\{\s*\(\s*\)\s*=>\s*\{\s*\}\s*\}/i.test(open)) mark('empty-handler', tag.index)
    if (name !== 'a') continue
    if (/\shref\s*=\s*["']#["']/.test(open) && !/(?:on|@|v-on:|on:)click|\sdownload\b/i.test(open))
      mark('placeholder-link', tag.index)
    const label = body.match(/^\s*(learn more|read more|click here)\s*<\/a>/i)?.[1].toLowerCase()
    const href = open.match(/\shref\s*=\s*["']([^"']+)["']/)?.[1]
    if (href && label && !/\saria-label(?:ledby)?\s*=/.test(open)) {
      if (!repeated.has(label)) repeated.set(label, new Map())
      repeated.get(label).set(href, tag.index)
    }
  }
  // Explicit labels can follow their fields in the source.
  for (const { id, index } of fields) if (!labels.has(id)) mark('placeholder-only', index)
  for (const destinations of repeated.values())
    if (destinations.size >= 3) mark('repeated-link', destinations.values().next().value)

  for (const block of text.matchAll(/\{([^{}]*)\}/g)) {
    const css = block[1]
    if (/(?:^|;)\s*transition(?:-property)?\s*:\s*all(?:\s|,|;|$)/i.test(css))
      mark('transition-all', block.index)
    if (
      /background(?:-image)?\s*:\s*(?:linear|radial|conic)-gradient\(/i.test(css) &&
      /background-clip\s*:\s*text\b/i.test(css)
    )
      mark('gradient-type', block.index)
    if (
      /position\s*:\s*(?:absolute|fixed)\b/i.test(css) &&
      /border-radius\s*:\s*(?:50%|100%|9999px)/i.test(css) &&
      /(?:^|[;\s])filter\s*:\s*blur\(\s*(?:[6-9]\d|\d{3,})px\)/i.test(css)
    )
      mark('blurred-orb', block.index)
    if (
      /outline\s*:\s*(?:none|0(?:px)?)\s*(?:!important\s*)?(?:;|$)/i.test(css) &&
      /(?:^|[{},])\s*\*?:focus(?:-visible)?\s*$/.test(
        text.slice(Math.max(0, block.index - 100), block.index),
      ) &&
      !/(?:box-shadow|border|background|color)\s*:/i.test(css)
    )
      mark('focus-reset', block.index)
  }
  let offset = 0
  let line = 1
  return matches
    .sort((a, b) => a.index - b.index)
    .map(({ rule, index }) => {
      while (offset < index) if (text[offset++] === '\n') line++
      return { file, line, rule, check: advice[rule] }
    })
}

const excluded =
  /^(?:\.|node_modules$|vendor$|dist(?:-|$)|build$|out$|target$|coverage$|generated$|test(?:s|-results)?$|__tests__$|storybook-static$)/i
const allowed = /\.(?:html?|[mc]?[jt]s|[jt]sx|vue|svelte|astro|s?css|less)$/i
const ignored = /\.(?:min|spec|test|bundle|generated)\.|^vendor\./i

function review(paths) {
  const report = { files: 0, findings: [], errors: [], skipped: 0, truncated: false }
  const seen = new Set()
  const full = () => seen.size >= 5000 || report.files >= 250 || report.findings.length >= 500
  let bytes = 0
  function visit(path, depth) {
    const id = resolve(path)
    if (seen.has(id)) return
    if (full()) {
      report.truncated = true
      return
    }
    seen.add(id)
    try {
      const stat = lstatSync(path)
      if (stat.isDirectory()) {
        if (excluded.test(basename(id))) {
          report.skipped++
          return
        }
        if (depth >= 10) {
          report.truncated = true
          return
        }
        for (const entry of readdirSync(path).sort()) {
          if (full()) {
            report.truncated = true
            break
          }
          if (!excluded.test(entry)) visit(join(path, entry), depth + 1)
        }
        return
      }
      if (!stat.isFile() || !allowed.test(path) || ignored.test(basename(path)) || stat.size > 512 * 1024) {
        report.skipped++
        return
      }
      if (bytes + stat.size > 12 * 1024 * 1024) {
        report.truncated = true
        return
      }
      const source = readFileSync(path, 'utf8')
      bytes += stat.size
      report.files++
      const findings = inspect(path, source)
      const remaining = 500 - report.findings.length
      if (findings.length > remaining) report.truncated = true
      report.findings.push(...findings.slice(0, remaining))
    } catch (error) {
      report.errors.push(`${path} (${error.code ?? 'review failed'})`)
    }
  }
  for (const path of paths) visit(path, 0)
  return report
}

const args = process.argv.slice(2)
const paths = args.filter((arg) => arg !== '--json')
if (args.includes('--help') || args.includes('-h')) {
  console.log(help)
} else if (!paths.length || paths.some((path) => path.startsWith('-'))) {
  console.error(help)
  process.exitCode = 2
} else {
  const report = review(paths)
  const { files, findings, errors, skipped, truncated } = report
  if (args.includes('--json')) {
    console.log(JSON.stringify(report, null, 2))
  } else {
    console.log(
      `Folio reviewed ${files} source ${files === 1 ? 'file' : 'files'}. Skipped ${skipped} ${skipped === 1 ? 'entry' : 'entries'}.`,
    )
    if (truncated) console.log('Scan limit reached. Try a smaller folder.')
    for (const error of errors) console.error(`Could not review ${error}`)
    for (const { file, line, rule, check } of findings.slice(0, 25))
      console.log(`\n${file}:${line}  [${rule}]\n  ${check}`)
    if (findings.length > 25) console.log(`\nUse --json to see all ${findings.length} findings.`)
    if (files && !findings.length) console.log('No matching source patterns.')
    if (files)
      console.log('\nCheck the rendered screen and complete its main task before drawing conclusions.')
  }
  if (errors.length) process.exitCode = 1
}
