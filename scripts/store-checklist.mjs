/**
 * Writes docs/STORE-CHECKLIST.md: what every product has and what it is missing, read from the real site config,
 * the files on disk and the live Tebex catalogue. Nothing is ticked by hand, so the list can not go stale.
 * Usage: npm run store:checklist   (the "Store checklist" workflow runs it after every push and once a day)
 * Cfx asset, YouTube and forum ids live in scripts/store-links.json: add them when a product is released.
 */
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer, loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const token = (env.VITE_TEBEX_PUBLIC_TOKEN ?? '').trim()
const links = JSON.parse(await readFile('scripts/store-links.json', 'utf8'))

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
})
const load = (file) => server.ssrLoadModule(file)
const [{ buildCatalog }, { productContent }, { site }, { guides }] = await Promise.all(
  ['/src/lib/catalog.ts', '/src/config/products.ts', '/src/config/site.ts', '/src/content/docs.ts'].map(load),
)
await server.close()

let catalog = null
if (token) {
  const response = await fetch(`https://headless.tebex.io/api/accounts/${encodeURIComponent(token)}/categories?includePackages=1`)
  if (!response.ok) throw new Error(`Tebex returned HTTP ${response.status}`)
  catalog = buildCatalog((await response.json()).data ?? [], productContent, site.categories)
}

const guideIds = new Set(guides.map((guide) => guide.id))
const CHECKS = [
  ['On Tebex', (c, p) => (catalog ? Boolean(p) : null)],
  ['Pinned id', (c) => Boolean(c.tebex?.ident)],
  ['Studio picture', (c) => Boolean(c.heroImage?.startsWith('studio/') && existsSync(`public/media/${c.heroImage}-1600.webp`))],
  ['4+ pictures', (c, p) => (catalog ? (p?.media ?? []).filter((m) => m.type === 'image').length + (c.gallery?.length ?? 0) >= 4 : null)],
  ['Video on site', (c, p) => Boolean(c.video || p?.videoUrl || (c.videoFile && existsSync(`public/${c.videoFile.file}`)))],
  ['YouTube', (c) => Boolean(links[c.key]?.youtube)],
  ['Texts', (c) => Boolean(c.kind && c.tagline && c.summary && c.highlights?.length)],
  ['Needs / can change', (c) => Boolean(c.requirements?.required?.length && c.editable?.length)],
  ['Install guide', (c) => guideIds.has(c.docsGuide)],
  ['Changelog', (c) => Boolean(c.changelog?.length)],
  ['In subscription', (c) => site.subscription.includes.includes(c.key)],
  ['Cfx asset', (c) => Boolean(links[c.key]?.cfx)],
  ['Forum post', (c) => Boolean(links[c.key]?.forum)],
]
/** Checks that do not apply, with the reason. */
const SKIP = {
  subscription: 'all',
  'ms-vdgs': 'all', // comes with MS FlightSim, not sold on its own
  'ms-gamepad': ['In subscription', 'Cfx asset', 'Forum post'],
}

const rows = []
const missing = []
for (const content of productContent) {
  if (SKIP[content.key] === 'all') continue
  const product = catalog?.byContentKey.get(content.key)
  const gaps = []
  const cells = CHECKS.map(([name, test]) => {
    if (SKIP[content.key]?.includes(name)) return '–'
    const ok = test(content, product)
    if (ok === null) return '?'
    if (!ok) gaps.push(name)
    return ok ? '✅' : '❌'
  })
  const name = content.shortName ?? content.key
  rows.push(`| ${name} | ${cells.join(' | ')} |`)
  if (gaps.length) missing.push([name, gaps])
}
missing.sort((a, b) => a[1].length - b[1].length)

const text = `# Store checklist

Made by \`npm run store:checklist\`. Do not edit: it is rebuilt from the real site and the live Tebex store after every push and once a day.

| Product | ${CHECKS.map(([name]) => name).join(' | ')} |
|---|${CHECKS.map(() => ':-:').join('|')}|
${rows.join('\n')}

✅ done · ❌ missing · – does not apply · ? Tebex was not checked

## To do, closest to finished first

${missing.map(([name, gaps]) => `- [ ] **${name}**: ${gaps.join(', ')}`).join('\n') || 'Everything is complete.'}
`
await writeFile('docs/STORE-CHECKLIST.md', text)
console.log(text)
