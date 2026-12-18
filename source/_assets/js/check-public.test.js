// Run with npm test
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  ALLOW,
  allowedBy,
  findInlineStyles,
  findPricing,
  findPricingInSearchIndex,
  findPrivate,
  findThirdParty,
  findThirdPartyCss,
  findThirdPartyJs,
  findTrustpilot,
  parsePatterns,
} from '../../../scripts/check-public.mjs'

const lines = (findings) => findings.map((finding) => finding.line)
const excerpts = (findings) => findings.map((finding) => finding.excerpt)

// Put together here, so that this file holds no home directory path of its own
const path = (...parts) => ['', ...parts].join('/')

test('a style attribute or a style element in a template is reported with its line', () => {
  const findings = findInlineStyles(
    'source/page.blade.php',
    '<div class="card">\n  <p style="color: red">Hi</p>\n</div>\n<style>p { margin: 0 }</style>'
  )

  assert.deepEqual(lines(findings), [2, 4])
})

test('a variable or a Vue binding named style is not an inline style', () => {
  const script = "const style = attributeValue(tag, 'style')\ninput.style.width = '4ch'"
  const component = '<template><div :style="{ width }" data-style="wide"></div></template>'

  assert.deepEqual(findInlineStyles('source/_assets/js/rules.js', script), [])
  assert.deepEqual(findInlineStyles('source/_assets/js/components/Bar.vue', component), [])
})

test('markup with a style attribute inside a script is reported', () => {
  const script = 'el.innerHTML = `<b style="color: red">New</b>`\nel.setAttribute("style", css)'

  assert.deepEqual(lines(findInlineStyles('source/_assets/js/banner.js', script)), [1, 2])
})

test('a price outside data-pricing is reported, a price inside is not', () => {
  const html = [
    '<p>Free forever.<span data-pricing> Paid plans from $1/month.</span></p>',
    '<ul><li data-pricing><b>$4.50 / month</b> billed yearly</li></ul>',
    '<p>From <span class="currency-symbol">$</span>3 a month, or 36 USD a year.</p>',
  ].join('\n')

  assert.deepEqual(excerpts(findPricing('build_local/index.html', html)), [
    'price $3, 36 USD: From $3 a month, or 36 USD a year.',
  ])
  assert.deepEqual(lines(findPricing('build_local/index.html', html)), [3])
})

test('a link to the pricing page needs data-pricing on it or around it', () => {
  const html = [
    '<a href="/pricing/" data-pricing>Pricing</a>',
    '<span data-pricing>See <a href="/pricing/#shared-plans">the plans</a>.</span>',
    '<p>See <a class="text-link" href="/pricing/">the pricing page</a>.</p>',
    '<a href="https://addy.io/pricing">Compare</a> <a href="/help/pricing-questions/">Help</a>',
    '<a href="https://shop.example/pricing/">Another site</a>',
  ].join('\n')

  assert.deepEqual(excerpts(findPricing('build_local/faq/index.html', html)), [
    'link to /pricing/ "the pricing page"',
    'link to https://addy.io/pricing "Compare"',
  ])
})

test('amounts in code samples and scripts are not read as prices', () => {
  const html = [
    "<pre><code>awk '{ print $1 }' access.log</code></pre>",
    '<script>const label = "$5"</script>',
    '<p>The free plan includes 10MB of bandwidth.</p>',
  ].join('\n')

  assert.deepEqual(findPricing('build_local/help/index.html', html), [])
})

test('a price in the search index is reported', () => {
  const index = JSON.stringify([{ title: 'Plans', content: 'Pro is $3 a month', link: '/plans/' }])

  assert.deepEqual(excerpts(findPricingInSearchIndex('build_local/index.json', index)), [
    'search index content of "Plans", price $3: Pro is $3 a month',
  ])
})

test('everything a page loads from another host is reported', () => {
  const html = [
    '<link rel="preconnect" href="https://fonts.example">',
    '<script src="https://cdn.example/widget.js" defer></script>',
    '<img src="/a.png" srcset="/a.png 1x, //img.example/a@2x.png 2x">',
    '<iframe src="https://video.example/embed/1"></iframe>',
    '<style>@import url("https://fonts.example/css"); body { background: url(/bg.png) }</style>',
  ].join('\n')
  const findings = findThirdParty('build_local/index.html', html)

  assert.deepEqual(lines(findings), [1, 2, 3, 4, 5])
  assert.equal(findings[0].excerpt, '<link rel="preconnect"> https://fonts.example')
  assert.equal(findings[2].excerpt, '<img srcset> //img.example/a@2x.png')
})

test("the site's own files, ordinary links and forms are not third-party requests", () => {
  const html = [
    '<link rel="canonical" href="https://shop.example/page">',
    '<link rel="stylesheet" href="/assets/build/assets/styles.css">',
    '<script type="module" src="https://addy.io/assets/build/assets/main.js"></script>',
    '<img src="http://localhost:3000/assets/img/logo.svg"> <img src="data:image/png;base64,AAAA">',
    '<a href="https://github.com/anonaddy/anonaddy">GitHub</a>',
    '<form action="https://forms.example/subscribe" method="POST"></form>',
    '<meta property="og:image" content="https://shop.example/share.png">',
  ].join('\n')

  assert.deepEqual(findThirdParty('build_local/index.html', html), [])
})

test('stylesheets and scripts are read for the addresses they load', () => {
  const css =
    '@font-face { src: url(/assets/fonts/a.woff2) }\n.b { background: url("https://img.example/b.png") }'
  const js =
    'const s=document.createElement("script");s.src="https://cdn.example/api.js";fetch("/index.json");fetch(`https://api.example/v1`)'

  assert.deepEqual(excerpts(findThirdPartyCss('build_local/a.css', css)), [
    'CSS url() https://img.example/b.png',
  ])
  assert.deepEqual(excerpts(findThirdPartyJs('build_local/a.js', js)), [
    'JavaScript .src = https://cdn.example/api.js',
    'JavaScript fetch() https://api.example/v1',
  ])
})

test('home directory paths are reported without the name in them', () => {
  const text = [
    'first line',
    `cd ${path('home', 'alice', 'sites')} && ls`,
    `open ${path('Users', 'bob')}`,
    'https://shop.example/home/garden',
  ].join('\n')
  const findings = findPrivate('scripts/deploy.sh', text)

  assert.deepEqual(lines(findings), [2, 3])
  assert.deepEqual(excerpts(findings), [
    `home directory path ${path('home', '***')}`,
    `home directory path ${path('Users', '***')}`,
  ])
})

test('local private patterns ignore case and are never printed', () => {
  const { patterns, errors } = parsePatterns(
    '# names\n\nsecret-project\n  staging\\d+\\.example  \n'
  )
  const findings = findPrivate(
    'notes/Secret-Project.md',
    'one\nDeployed to STAGING2.example today',
    patterns
  )

  assert.deepEqual(errors, [])
  assert.deepEqual(
    findings.map((finding) => [finding.line, finding.excerpt]),
    [
      [1, 'file name: matches line 3 of .claude/private-patterns.txt'],
      [2, 'matches line 4 of .claude/private-patterns.txt'],
    ]
  )
})

test('a pattern that is not valid, or that matches empty text, is given by line number only', () => {
  assert.deepEqual(parsePatterns('fine\n(unclosed\nx*\n').errors, [2, 3])
})

test('Trustpilot is reported in text and in file names', () => {
  const text = '<p>What people say</p>\n<p>Rated 4.8 on TrustPilot</p>'

  assert.deepEqual(lines(findTrustpilot('source/index.blade.php', text)), [2])
  assert.deepEqual(excerpts(findTrustpilot('source/assets/img/trustpilot-stars.png', null)), [
    'file name',
  ])
})

test('every allow-list entry gives a reason and lets through only what it names', () => {
  ALLOW.forEach((entry) => assert.ok(entry.rule && entry.reason && (entry.path || entry.match)))

  const allow = [
    { rule: 'third-party', match: /captcha\.example/, reason: 'The sign-up form needs a captcha' },
  ]
  const finding = {
    rule: 'third-party',
    path: 'build_local/index.html',
    line: 3,
    excerpt: '<script src> https://captcha.example/api.js',
    text: '<script src="https://captcha.example/api.js" defer>',
  }

  assert.equal(allowedBy(finding, allow), allow[0])
  assert.equal(allowedBy({ ...finding, rule: 'pricing' }, allow), undefined)
  const other = {
    ...finding,
    excerpt: '<script src> https://cdn.example/x.js',
    text: '<script src="https://cdn.example/x.js">',
  }
  assert.equal(allowedBy(other, allow), undefined)

  // A long text is cut short, so what the entry names may only be in the excerpt
  assert.equal(allowedBy({ ...finding, text: 'The start of a long page' }, allow), allow[0])

  const pricingPage = {
    rule: 'pricing',
    path: 'build_local/pricing/index.html',
    line: 9,
    excerpt: '',
  }
  assert.ok(allowedBy(pricingPage))
  assert.equal(allowedBy({ ...pricingPage, path: 'build_local/features/index.html' }), undefined)
})
