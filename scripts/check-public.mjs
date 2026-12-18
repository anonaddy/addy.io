// Checks the rules this public, privacy-first site has to keep, the way a linter would.
//
//   inline-style  No style attributes or <style> elements. Production's Content-Security-Policy
//                 blocks inline styles
//   pricing       Every price, and every link to /pricing/, sits inside an element with
//                 data-pricing. App Store mode (?ref=appstore) removes those elements
//   third-party   Pages load nothing from a host that is not the site's own. Ordinary links are fine
//   private       No home directory paths, and nothing that matches the optional local patterns in
//                 .claude/private-patterns.txt (one regular expression per line, matched without
//                 regard to case, # starts a comment). That file is never committed
//   trustpilot    No mention of Trustpilot
//
// inline-style, private and trustpilot read the files git tracks or would track. pricing and
// third-party read the built site, so run npm run dev first.
//
// Usage: npm run check:public
//        npm run check:public -- --verbose           every page of a repeated finding, and what the
//                                                    allow-list let through
//        npm run check:public -- build_production    check another build directory
//        npm run check:public -- --source-only       only the rules that read source files; the
//                                                    pre-commit hook runs this
//
// Prints one line per finding (path:line  rule  excerpt) and a summary by rule. Exits with 1 when
// there are findings, 0 when there are none and 2 when it could not run.

import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const RULES = ['inline-style', 'pricing', 'third-party', 'private', 'trustpilot']

// The site's own hosts: production and the address the local build is served from
export const OWN_HOSTS = ['addy.io', 'localhost:3000']

// Justified exceptions. An entry lets one rule pass where `path` (a string or a regular expression)
// fits the file and, if given, `match` is found in the line or tag the finding came from. Every
// entry says why. What it lets through is still counted in the summary. For example:
//   { rule: 'third-party', match: /captcha\.example/, reason: 'The sign-up form needs a captcha' }
export const ALLOW = [
  {
    rule: 'pricing',
    path: /^build_\w+\/pricing\/index\.html$/,
    reason: 'In App Store mode the layout sends /pricing/ to the home page before it is shown',
  },
  {
    rule: 'trustpilot',
    path: 'scripts/check-public.mjs',
    reason: 'This checker has to name what it looks for',
  },
  {
    rule: 'trustpilot',
    path: 'source/_assets/js/check-public.test.js',
    reason: 'Examples for the tests of this checker',
  },
  {
    rule: 'inline-style',
    path: 'source/_assets/js/check-public.test.js',
    reason: 'Examples for the tests of this checker',
  },
]

const PATTERNS_FILE = '.claude/private-patterns.txt'
const NEVER_CHECKED =
  /^(?:\.claude|build_[^/]+|source\/assets\/build)\/|(?:^|\/)(?:node_modules|vendor)\//
const BINARY = /\.(?:avif|eot|gif|gz|ico|jpe?g|mov|mp3|mp4|otf|pdf|png|ttf|webm|webp|woff2?|zip)$/i
const BUILD_INPUT =
  /^(?:source\/|listeners\/|bootstrap\.php$|config[^/]*\.php$|(?:tailwind|vite)\.config\.js$)/

const squash = (text, length = 90) => {
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > length ? flat.slice(0, length - 3) + '...' : flat
}

// The words either side of an offset
const around = (text, offset, margin = 40) => {
  const start = Math.max(0, offset - margin)
  const before = text.slice(start, offset)
  const cut = start > 0 ? before.search(/\s/) + 1 : 0
  return squash(before.slice(cut) + text.slice(offset, offset + margin), 2 * margin)
}

const countNewlines = (text) => {
  let count = 0
  for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) count++
  return count
}

// Gives a function that turns an offset in the text into its line: number, start and text
function lineFinder(text) {
  const starts = [0]
  for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) starts.push(i + 1)

  return (offset) => {
    let low = 0
    let high = starts.length - 1
    while (low < high) {
      const middle = (low + high + 1) >> 1
      if (starts[middle] <= offset) low = middle
      else high = middle - 1
    }
    const end = low + 1 < starts.length ? starts[low + 1] - 1 : text.length
    return { line: low + 1, start: starts[low], text: text.slice(starts[low], end) }
  }
}

// ---------------------------------------------------------------------------------------------
// inline-style
// ---------------------------------------------------------------------------------------------

// A style attribute in markup. Vue's :style binding is left alone: it is applied through the DOM,
// which the policy allows
const STYLE_ATTRIBUTE = /(?<![\w$.:-])style\s*=\s*["']/g
// In scripts and Vue files only the attribute form with no spaces counts, so a variable named style
// is not reported
const STYLE_IN_SCRIPT = /(?<![\w$.:-])style=\\?["'`]|\bsetAttribute\(\s*["'`]style["'`]/g
const STYLE_ELEMENT = /<style\b/gi

export function findInlineStyles(path, text) {
  const markup = /\.(?:php|md|html?)$/i.test(path)
  const script = /\.(?:vue|[cm]?js|ts)$/i.test(path)
  if (!markup && !script) return []

  const lineOf = lineFinder(text)
  const patterns = markup ? [STYLE_ATTRIBUTE, STYLE_ELEMENT] : [STYLE_IN_SCRIPT]

  return patterns.flatMap((pattern) =>
    [...text.matchAll(pattern)].map((match) => {
      const { line, start, text: source } = lineOf(match.index)
      const excerpt = squash(source.slice(match.index - start), 60)
      return { rule: 'inline-style', path, line, excerpt, text: source }
    })
  )
}

// ---------------------------------------------------------------------------------------------
// A small HTML reader for the built pages. It expects closing tags to be written out, as Jigsaw
// and Markdown do
// ---------------------------------------------------------------------------------------------

const VOID = new Set(
  'area base br col embed hr img input link meta param source track wbr'.split(' ')
)
const TOKEN =
  /<!--[\s\S]*?-->|<![^>]*>|<(script|style|textarea)\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/\1\s*>|<(\/?)([a-zA-Z][^\s/>]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi
const ATTRIBUTE = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`]+)))?/g
const ENTITIES = new Map(
  Object.entries({
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: '\u00a0',
    dollar: '$',
    pound: '£',
    euro: '€',
  })
)

function decodeEntities(text) {
  if (!text.includes('&')) return text

  return text.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(\w+));/gi, (entity, decimal, hex, name) => {
    if (name) return ENTITIES.get(name) ?? entity
    const code = decimal ? Number(decimal) : parseInt(hex, 16)
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity
  })
}

function parseAttributes(source) {
  const attributes = new Map()
  for (const [, name, double, single, bare] of source.matchAll(ATTRIBUTE)) {
    const key = name.toLowerCase()
    if (!attributes.has(key)) attributes.set(key, decodeEntities(double ?? single ?? bare ?? ''))
  }
  return attributes
}

// Attributes are only parsed for the tags a rule looks at
const openTag = (name, attributeSource, line, source) => ({
  type: 'open',
  name,
  line,
  source,
  attributeSource,
  void: VOID.has(name) || /\/\s*$/.test(attributeSource),
  get attributes() {
    this.parsed ??= parseAttributes(attributeSource)
    return this.parsed
  },
})

export function* tokenise(html) {
  let position = 0
  let line = 1

  for (const match of html.matchAll(TOKEN)) {
    if (match.index > position) {
      const text = html.slice(position, match.index)
      yield { type: 'text', text, line }
      line += countNewlines(text)
    }

    const [source, rawName, rawAttributes, rawText, closing, name, attributeSource] = match

    if (rawName) {
      // script, style and textarea hold text, never markup
      const tag = rawName.toLowerCase()
      const open = `<${rawName}${rawAttributes}>`
      yield openTag(tag, rawAttributes, line, open)
      yield { type: 'raw', name: tag, text: rawText, line: line + countNewlines(open) }
      yield { type: 'close', name: tag, line: line + countNewlines(source) }
    } else if (name) {
      const tag = name.toLowerCase()
      yield closing
        ? { type: 'close', name: tag, line }
        : openTag(tag, attributeSource, line, source)
    }

    line += countNewlines(source)
    position = match.index + source.length
  }

  if (position < html.length) yield { type: 'text', text: html.slice(position), line }
}

// ---------------------------------------------------------------------------------------------
// pricing
// ---------------------------------------------------------------------------------------------

// An amount of money: a currency sign or code next to a number
const PRICE =
  /(?:US\$|[$£€])[ \u00a0]?\d[\d,]*(?:\.\d+)?|\b\d[\d,]*(?:\.\d+)?[ \u00a0]?(?:[£€]|(?:USD|EUR|GBP)\b)|\b(?:USD|EUR|GBP)[ \u00a0]?\d[\d,]*(?:\.\d+)?/g
// Text runs on through these, so "$" in one span followed by "3" after it reads as one price
const INLINE = new Set(
  'a abbr b bdi bdo cite code data del dfn em i ins kbd mark q s samp small span strong sub sup time u var'.split(
    ' '
  )
)
// Code samples are not read for prices: "$1" there is a shell or pattern variable
const CODE = new Set(['code', 'kbd', 'pre', 'samp'])
// An opening tag closes an open element of the same kind when its closing tag was left out
const IMPLIED_END = new Map(
  Object.entries({
    li: ['li'],
    p: ['p'],
    dt: ['dt', 'dd'],
    dd: ['dt', 'dd'],
    td: ['td', 'th'],
    th: ['td', 'th'],
    tr: ['tr'],
    option: ['option'],
  })
)

export function isPricingLink(href) {
  if (!href || !href.includes('pricing')) return false

  try {
    const url = new URL(href, `https://${OWN_HOSTS[0]}/`)
    return OWN_HOSTS.includes(url.host) && /^\/pricing(?:\/|$)/.test(url.pathname)
  } catch {
    return false
  }
}

// One finding for each line of text that shows a price, naming every price on that line
function priceFindings(path, text, lineAt, label = 'price') {
  const lines = new Map()

  for (const match of text.matchAll(PRICE)) {
    const line = lineAt(match.index)
    if (!lines.has(line)) lines.set(line, { prices: [], context: around(text, match.index) })
    lines.get(line).prices.push(match[0])
  }

  return [...lines].map(([line, { prices, context }]) => ({
    rule: 'pricing',
    path,
    line,
    excerpt: `${label} ${prices.join(', ')}: ${context}`,
    text: squash(text, 400),
  }))
}

// Prices and pricing links in a built page that App Store mode would leave on show
export function findPricing(path, html) {
  const findings = []
  const open = [] // { name, line, hidden, code }
  let hidden = 0 // open elements with data-pricing
  let code = 0 // open code samples
  let run = [] // the visible text since the last block boundary, as { text, line }
  let link = null // a pricing link whose text is still being read

  const flush = () => {
    if (run.length === 0) return
    const pieces = run
    run = []

    const lineAt = (offset) => {
      const piece = pieces.find((piece) => {
        if (offset < piece.text.length) return true
        offset -= piece.text.length
        return false
      })
      return piece.line + countNewlines(piece.text.slice(0, offset))
    }

    findings.push(...priceFindings(path, pieces.map((piece) => piece.text).join(''), lineAt))
  }

  const close = (index) => {
    for (const element of open.splice(index)) {
      hidden -= element.hidden
      code -= element.code
    }
    if (link && open.length <= link.depth) {
      link.finding.excerpt += ` "${squash(link.text, 50)}"`
      link.finding.text += ` ${squash(link.text, 200)}`
      link = null
    }
  }

  for (const token of tokenise(html)) {
    if (token.type === 'text') {
      if (hidden || code) continue
      const text = decodeEntities(token.text)
      run.push({ text, line: token.line })
      if (link) link.text += text
    } else if (token.type === 'close') {
      if (!INLINE.has(token.name)) flush()
      const index = open.findLastIndex((element) => element.name === token.name)
      if (index !== -1) close(index)
    } else if (token.type === 'open') {
      if (!INLINE.has(token.name)) flush()
      if (IMPLIED_END.get(token.name)?.includes(open.at(-1)?.name)) close(open.length - 1)

      const marked = token.attributeSource.includes('data-pricing')
        ? token.attributes.has('data-pricing')
        : false
      const isLink = token.name === 'a' || token.name === 'area'

      if (isLink && !hidden && !marked && isPricingLink(token.attributes.get('href'))) {
        const finding = {
          rule: 'pricing',
          path,
          line: token.line,
          excerpt: `link to ${token.attributes.get('href')}`,
          text: squash(token.source, 400),
        }
        findings.push(finding)
        if (!token.void) link = { finding, text: '', depth: open.length }
      }

      if (token.void) continue
      const element = {
        name: token.name,
        line: token.line,
        hidden: +marked,
        code: +CODE.has(token.name),
      }
      open.push(element)
      hidden += element.hidden
      code += element.code
    }
  }

  flush()

  const unclosed = open.find((element) => element.hidden)
  if (unclosed) {
    findings.push({
      rule: 'pricing',
      path,
      line: unclosed.line,
      excerpt: `<${unclosed.name} data-pricing> is never closed, so the rest of the page was not read`,
      text: '',
    })
  }

  return findings.sort((a, b) => a.line - b.line)
}

// The search indexes feed the search results, which App Store mode shows too
export function findPricingInSearchIndex(path, json) {
  let entries
  try {
    entries = JSON.parse(json)
  } catch {
    return []
  }
  if (!Array.isArray(entries)) return []

  return entries.flatMap((entry) =>
    Object.entries(entry ?? {})
      .filter(([, value]) => typeof value === 'string')
      .flatMap(([key, value]) =>
        priceFindings(
          path,
          value,
          () => 1,
          `search index ${key} of "${squash(String(entry.title ?? ''), 40)}", price`
        )
      )
  )
}

// ---------------------------------------------------------------------------------------------
// third-party
// ---------------------------------------------------------------------------------------------

// Attributes that make the browser fetch something. href on a link is handled below, href on an
// anchor is an ordinary link
const LOADING_ATTRIBUTES = new Map(
  Object.entries({
    a: ['ping'],
    area: ['ping'],
    audio: ['src'],
    body: ['background'],
    embed: ['src'],
    frame: ['src'],
    iframe: ['src'],
    image: ['href', 'xlink:href'],
    img: ['src', 'srcset'],
    input: ['src'],
    object: ['data'],
    script: ['src'],
    source: ['src', 'srcset'],
    track: ['src'],
    use: ['href', 'xlink:href'],
    video: ['src', 'poster'],
  })
)
// <link> relations that only describe the page. Every other relation loads or connects
const DESCRIPTIVE_RELATIONS = new Set(
  'alternate author bookmark canonical help home license me next prev'.split(' ')
)
const CSS_URL = /@import\s*(?:url\(\s*)?(["']?)([^"')\s;]+)\1|url\(\s*(["']?)([^"')]+?)\3\s*\)/gi
// Requests started from JavaScript, where the address is written out in full
const JS_LOAD =
  /(\.src\s*=|\b(?:fetch|import|importScripts)\s*\(|\.sendBeacon\s*\(|\bnew\s+(?:EventSource|SharedWorker|WebSocket|Worker)\s*\(|\.open\s*\(\s*["'`][A-Za-z]+["'`]\s*,)\s*["'`]((?:(?:https?|wss?):)?\/\/[^"'`\s\\]+)/g

// The host an address would be fetched from, or null when it is relative, inline or the site's own
export function thirdPartyHost(address) {
  const value = address.trim()
  if (!/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(value)) return null

  try {
    const { host } = new URL(value.startsWith('//') ? `https:${value}` : value)
    return host && !OWN_HOSTS.includes(host) ? host : null
  } catch {
    return 'unknown host'
  }
}

const thirdParty = (path, line, label, address, text) =>
  thirdPartyHost(address)
    ? [{ rule: 'third-party', path, line, excerpt: `${label} ${squash(address, 80)}`, text }]
    : []

export function findThirdPartyCss(path, css, firstLine = 1) {
  const lineOf = lineFinder(css)

  return [...css.matchAll(CSS_URL)].flatMap((match) => {
    const { line, text } = lineOf(match.index)
    const label = match[2] ? 'CSS @import' : 'CSS url()'
    return thirdParty(path, firstLine + line - 1, label, match[2] ?? match[4], squash(text, 400))
  })
}

export function findThirdPartyJs(path, js, firstLine = 1) {
  const lineOf = lineFinder(js)

  return [...js.matchAll(JS_LOAD)].flatMap((match) => {
    const call = match[1].match(/[.\w ]*\w/)[0].replace(/\s+/g, ' ')
    const label = `JavaScript ${call}${match[1].trim().endsWith('=') ? ' =' : '()'}`
    return thirdParty(path, firstLine + lineOf(match.index).line - 1, label, match[2], match[0])
  })
}

// Everything a built page would fetch from another host
export function findThirdParty(path, html) {
  const findings = []

  for (const token of tokenise(html)) {
    if (token.type === 'raw' && token.name === 'style') {
      findings.push(...findThirdPartyCss(path, token.text, token.line))
    } else if (token.type === 'raw' && token.name === 'script') {
      findings.push(...findThirdPartyJs(path, token.text, token.line))
    }
    if (token.type !== 'open') continue

    const text = squash(token.source, 400)
    const names = LOADING_ATTRIBUTES.get(token.name) ?? []

    for (const name of names) {
      const value = token.attributes.get(name)
      if (!value) continue
      // srcset holds several addresses, each followed by a size
      const addresses =
        name === 'srcset' ? value.split(',').map((part) => part.trim().split(/\s+/)[0]) : [value]
      for (const address of addresses) {
        findings.push(...thirdParty(path, token.line, `<${token.name} ${name}>`, address, text))
      }
    }

    if (token.name === 'link') {
      const relations = (token.attributes.get('rel') ?? '')
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
      const describes =
        relations.length > 0 && relations.every((rel) => DESCRIPTIVE_RELATIONS.has(rel))
      if (!describes) {
        const label = `<link rel="${relations.join(' ')}">`
        findings.push(
          ...thirdParty(path, token.line, label, token.attributes.get('href') ?? '', text)
        )
      }
    }

    if (/\bstyle\s*=/i.test(token.attributeSource) && token.attributes.has('style')) {
      findings.push(...findThirdPartyCss(path, token.attributes.get('style'), token.line))
    }
  }

  return findings
}

// ---------------------------------------------------------------------------------------------
// private
// ---------------------------------------------------------------------------------------------

// /home/<name> and /Users/<name>, and the Windows form. Not a /home/ path inside a web address
const HOME_PATH =
  /(?<![\w.-])\/(?:home|Users)\/[A-Za-z0-9_][\w.-]*|\b[A-Za-z]:\\{1,2}Users\\{1,2}[^\\\s"'<>|]+/g

// Reads the local patterns file. Lines that are not usable are returned by number, never by content
export function parsePatterns(source) {
  const patterns = []
  const errors = []

  source.split(/\r?\n/).forEach((text, index) => {
    const pattern = text.trim()
    if (!pattern || pattern.startsWith('#')) return

    try {
      const regex = new RegExp(pattern, 'gi')
      if (regex.test('')) throw new Error('matches empty text')
      regex.lastIndex = 0
      patterns.push({ line: index + 1, regex })
    } catch {
      errors.push(index + 1)
    }
  })

  return { patterns, errors }
}

// text is null for a file that is not text, where only the name is checked. What matched is never
// printed, only where it is
export function findPrivate(path, text, patterns = []) {
  const checks = [
    {
      regex: HOME_PATH,
      describe: (match) => `home directory path ${match.replace(/[^/\\]+$/, '***')}`,
    },
    ...patterns.map(({ line, regex }) => ({
      regex,
      describe: () => `matches line ${line} of ${PATTERNS_FILE}`,
    })),
  ]
  const findings = []
  const lineOf = text === null ? null : lineFinder(text)

  for (const { regex, describe } of checks) {
    const inName = [...path.matchAll(regex)].find((match) => match[0])
    if (inName) {
      findings.push({
        rule: 'private',
        path,
        line: 1,
        excerpt: `file name: ${describe(inName[0])}`,
        text: path,
      })
    }
    if (text === null) continue

    const seen = new Set()
    for (const match of text.matchAll(regex)) {
      if (!match[0]) continue
      const { line, text: source } = lineOf(match.index)
      if (seen.has(line)) continue
      seen.add(line)
      findings.push({ rule: 'private', path, line, excerpt: describe(match[0]), text: source })
    }
  }

  return findings.sort((a, b) => a.line - b.line)
}

// ---------------------------------------------------------------------------------------------
// trustpilot
// ---------------------------------------------------------------------------------------------

const TRUSTPILOT = /trust[\s_-]?pilot/i

// text is null for a file that is not text, where only the name is checked
export function findTrustpilot(path, text) {
  const findings = []
  if (TRUSTPILOT.test(path)) {
    findings.push({ rule: 'trustpilot', path, line: 1, excerpt: 'file name', text: path })
  }
  if (text === null || !TRUSTPILOT.test(text)) return findings

  text.split('\n').forEach((source, index) => {
    const match = source.match(TRUSTPILOT)
    if (!match) return
    const excerpt = squash(source.slice(Math.max(0, match.index - 30), match.index + 50))
    findings.push({ rule: 'trustpilot', path, line: index + 1, excerpt, text: source })
  })

  return findings
}

// ---------------------------------------------------------------------------------------------
// Allow-list
// ---------------------------------------------------------------------------------------------

const fits = (pattern, value) => {
  if (typeof pattern === 'string') return pattern === value
  pattern.lastIndex = 0
  return pattern.test(value)
}

// The allow-list entry that covers a finding, if there is one
export function allowedBy(finding, allow = ALLOW) {
  return allow.find(
    (entry) =>
      entry.rule === finding.rule &&
      (entry.path === undefined || fits(entry.path, finding.path)) &&
      (entry.match === undefined ||
        fits(entry.match, finding.text ?? '') ||
        fits(entry.match, finding.excerpt ?? ''))
  )
}

function checkAllowList(allow) {
  for (const entry of allow) {
    const usable = RULES.includes(entry.rule) && entry.reason && (entry.path || entry.match)
    if (!usable) {
      throw new Error(
        `Every allow-list entry needs a rule, a reason and a path or match: ${JSON.stringify(entry)}`
      )
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Running it
// ---------------------------------------------------------------------------------------------

// The files git tracks or would track
function sourceFiles(root) {
  let listed
  try {
    listed = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    console.error('Could not list the files with git ls-files. Is this a git repository?')
    process.exit(2)
  }

  return [...new Set(listed.split('\0'))].filter((path) => path && !NEVER_CHECKED.test(path)).sort()
}

function checkSource(root, patterns) {
  const findings = []
  let newest = { path: null, time: 0 }
  let count = 0

  for (const path of sourceFiles(root)) {
    let stats
    try {
      stats = statSync(join(root, path))
    } catch {
      continue // deleted, but still in the index
    }
    if (!stats.isFile()) continue
    count++

    if (BUILD_INPUT.test(path) && !path.endsWith('.test.js') && stats.mtimeMs > newest.time) {
      newest = { path, time: stats.mtimeMs }
    }

    let text = BINARY.test(path) ? null : readFileSync(join(root, path), 'utf8')
    if (text !== null && text.includes('\u0000')) text = null

    if (text !== null) findings.push(...findInlineStyles(path, text))
    findings.push(...findPrivate(path, text, patterns), ...findTrustpilot(path, text))
  }

  return { findings, newest, count }
}

function checkBuild(root, directory) {
  const files = readdirSync(join(root, directory), { recursive: true })
    .map((path) => `${directory}/${path.split('\\').join('/')}`)
    .filter((path) => /\.(?:html?|css|m?js|json)$/i.test(path))
    .sort()
  const findings = []
  let pages = 0

  for (const path of files) {
    if (!statSync(join(root, path)).isFile()) continue
    const text = readFileSync(join(root, path), 'utf8')

    if (/\.html?$/i.test(path)) {
      pages++
      findings.push(...findPricing(path, text), ...findThirdParty(path, text))
    } else if (/\.css$/i.test(path)) {
      findings.push(...findThirdPartyCss(path, text))
    } else if (/\.m?js$/i.test(path)) {
      findings.push(...findThirdPartyJs(path, text))
    } else {
      findings.push(...findPricingInSearchIndex(path, text))
    }
  }

  return { findings, pages }
}

// A finding from a shared layout shows up on every built page. Report it once, with a count
function group(findings, buildDirectory) {
  const groups = new Map()

  for (const finding of findings) {
    const built = finding.path.startsWith(`${buildDirectory}/`)
    const key = built
      ? `${finding.rule}\n${finding.excerpt}`
      : `${finding.rule}\n${finding.path}\n${finding.line}\n${finding.excerpt}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(finding)
  }

  return [...groups.values()]
}

const byRuleThenPlace = (a, b) =>
  RULES.indexOf(a.rule) - RULES.indexOf(b.rule) || a.path.localeCompare(b.path) || a.line - b.line

function main() {
  const started = performance.now()
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const args = process.argv.slice(2)
  const verbose = args.includes('--verbose')
  const sourceOnly = args.includes('--source-only')
  const directory = args.find((arg) => !arg.startsWith('-')) ?? 'build_local'
  const buildDirectory = relative(root, resolve(root, directory)).split('\\').join('/')
  const notes = []

  checkAllowList(ALLOW)

  let patterns = []
  if (existsSync(join(root, PATTERNS_FILE))) {
    const parsed = parsePatterns(readFileSync(join(root, PATTERNS_FILE), 'utf8'))
    if (parsed.errors.length > 0) {
      console.error(
        `${PATTERNS_FILE}: line ${parsed.errors.join(', ')} is not a usable regular expression (it is not valid, or it matches empty text)`
      )
      process.exit(2)
    }
    patterns = parsed.patterns
  }

  const source = checkSource(root, patterns)
  const findings = [...source.findings]
  const skipped = new Set()
  let pages = 0

  if (!sourceOnly && existsSync(join(root, buildDirectory, 'index.html'))) {
    const build = checkBuild(root, buildDirectory)
    findings.push(...build.findings)
    pages = build.pages

    if (source.newest.time > statSync(join(root, buildDirectory, 'index.html')).mtimeMs) {
      notes.push(
        `${buildDirectory}/ is older than ${source.newest.path}. Run npm run dev to check the site as it is now.`
      )
    }
  } else {
    skipped.add('pricing').add('third-party')
  }

  const reported = []
  const allowed = []
  for (const finding of findings) {
    const entry = allowedBy(finding)
    if (entry) allowed.push({ ...finding, reason: entry.reason })
    else reported.push(finding)
  }

  const groups = group(reported.sort(byRuleThenPlace), buildDirectory)
  for (const places of groups) {
    const [first, ...others] = places
    const more = others.length > 0 && !verbose ? `  (+${others.length} more)` : ''
    console.log(`${first.path}:${first.line}  ${first.rule}  ${first.excerpt}${more}`)
    if (verbose) {
      for (const other of others) {
        console.log(`${other.path}:${other.line}  ${other.rule}  ${other.excerpt}`)
      }
    }
  }

  if (verbose && allowed.length > 0) {
    console.log('\nAllowed')
    for (const finding of allowed.sort(byRuleThenPlace)) {
      console.log(
        `${finding.path}:${finding.line}  ${finding.rule}  ${finding.excerpt}  [${finding.reason}]`
      )
    }
  }

  console.log(`${groups.length > 0 || (verbose && allowed.length > 0) ? '\n' : ''}Summary`)
  for (const rule of RULES) {
    const distinct = groups.filter((places) => places[0].rule === rule)
    const places = distinct.reduce((total, found) => total + found.length, 0)
    const letThrough = allowed.filter((finding) => finding.rule === rule).length
    const details = []
    if (places > distinct.length) details.push(`in ${places} places`)
    if (letThrough > 0) details.push(`${letThrough} more allowed`)
    if (rule === 'private') {
      details.push(
        patterns.length > 0
          ? `home directory paths and ${patterns.length} local pattern${patterns.length === 1 ? '' : 's'}`
          : `home directory paths only, there is no ${PATTERNS_FILE}`
      )
    }
    const result = !skipped.has(rule)
      ? distinct.length
      : sourceOnly
        ? 'skipped (--source-only)'
        : `skipped, run npm run dev first (no ${buildDirectory}/)`
    console.log(
      `  ${rule.padEnd(13)} ${result}${details.length > 0 ? `  (${details.join(', ')})` : ''}`
    )
  }

  notes.forEach((note) => console.log(`Note: ${note}`))
  if (allowed.length > 0 && !verbose) {
    console.log('Allowed findings and their reasons are listed with --verbose.')
  }
  const elapsed = Math.round(performance.now() - started)
  console.log(`Checked ${source.count} source files and ${pages} built pages in ${elapsed} ms.`)

  process.exitCode = groups.length > 0 ? 1 : 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main()
}
