// Asks crates.io and npm for the current version of each package. A package
// that cannot be read keeps the version it had, so a build never fails here.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
const file = 'src/data/versions.json'
const src = readFileSync('src/data/acts.ts', 'utf8')
const names = (key) => [...new Set([...src.matchAll(new RegExp(`${key}: \\[([^\\]]*)\\]`, 'g'))].flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1])))]
const out = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const get = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'magic-crates-site' } })
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  return r.json()
}
for (const c of names('crates')) {
  try { out[`crate:${c}`] = (await get(`https://crates.io/api/v1/crates/${c}`)).crate.max_version } catch (e) { console.warn(e.message) }
  await new Promise((r) => setTimeout(r, 1000)) // crates.io asks for one request a second
}
for (const n of names('npm')) {
  try { out[`npm:${n}`] = (await get(`https://registry.npmjs.org/${n}/latest`)).version } catch (e) { console.warn(e.message) }
}
writeFileSync(file, JSON.stringify(out, null, 2) + '\n')
console.log(out)
