// Run against a local preview or an explicitly chosen production origin.
const origin = process.argv[2] || 'http://127.0.0.1:5177'
const expectedOrigin = process.argv[3] || 'https://bookforge.ink'
const pages = ['/', '/services', '/services/manuscript-editing', '/services/ebook-formatting', '/services/book-cover-design', '/portfolio', '/resources/prepare-your-manuscript', '/contact']
let failures = 0
for (const path of [...pages, '/request-a-proposal', '/missing-chapter', '/robots.txt', '/sitemap.xml']) {
  const response = await fetch(origin + path)
  const body = await response.text()
  if (path === '/missing-chapter') {
    if (response.status !== 404) failures++
  } else if (response.status !== 200) failures++
  if (pages.includes(path)) {
    const has = pattern => pattern.test(body)
    if (!has(/<title>[^<]+<\/title>/i) || !has(/<meta\s+name="description"\s+content="[^"]+"/i) || !body.includes(expectedOrigin + path) || !has(/<h1[\s>]/i)) failures++
  }
  if (path === '/request-a-proposal' && !/noindex/i.test(body)) failures++
  console.log(`${response.status} ${path} ${body.length} bytes`)
}
if (failures) {
  console.error(`${failures} SEO response checks failed`)
  process.exitCode = 1
} else console.log('SEO response checks passed')
