import assert from 'node:assert/strict'

const origin = 'https://bookforge.ink'
const base = process.argv[2] || origin
async function read(path) {
  const response = await fetch(new URL(path, base), {signal: AbortSignal.timeout(20000)})
  assert.equal(response.status, 200, path)
  return response.text()
}
const robots = await read('/robots.txt')
assert.match(robots, /^Allow: \/\s*$/m)
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
const sitemap = await read('/sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]))
for (const path of ['/', '/services', '/contact', '/portfolio', '/team/adele']) {
  assert.ok(urls.some(url => url.pathname === path), path)
}
const titles = new Set()
for (const url of urls) {
  assert.equal(url.origin, origin)
  assert.doesNotMatch(url.pathname, /^\/(admin|api|request-a-proposal)\b/)
  const html = await read(url.pathname)
  const head = html.split('</head>')[0]
  assert.match(head, /name="robots" content="index, follow"/, url.pathname)
  assert.match(head, /property="og:image"/, url.pathname)
  assert.match(head, /name="twitter:card" content="summary_large_image"/, url.pathname)
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1]
  assert.equal(new URL(canonical).href, url.href)
  const title = head.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), url.pathname + ' missing or repeated title')
  titles.add(title)
  if(url.pathname === '/contact') assert.match(html, /mailto:hello@bookforge\.ink/)
}
assert.match(await read('/request-a-proposal'), /name="robots" content="noindex/)
console.log(base, titles.size, 'indexable pages checked, contact link and brief metadata OK')
