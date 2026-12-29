// Draws public/og/*.png. Run it after changing a poster or a headline:
//   OG=1 pnpm astro build --outDir .og && pnpm og
import { chromium } from 'playwright-core'
import { globSync, readdirSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
const types = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.js': 'text/javascript' }
const server = createServer(async (q, r) => {
  const f = join('.og', q.url.endsWith('/') ? q.url + 'index.html' : q.url)
  try { const b = await readFile(f); r.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }).end(b) } catch { r.writeHead(404).end() }
}).listen(4399)
const exe = process.env.CHROME ?? globSync(process.env.HOME + '/.cache/ms-playwright/chromium-*/*/chrome')[0]
const b = await chromium.launch({ executablePath: exe })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
for (const s of readdirSync('.og/og-card')) {
  await p.goto(`http://localhost:4399/og-card/${s}/`)
  await p.evaluate(() => document.fonts.ready)
  await p.screenshot({ path: `public/og/${s}.png` })
}
await b.close(); server.close(); rmSync('.og', { recursive: true })
