import { crates, tools, pathOf, type Act } from '../data/acts'
export const GET = ({ site }: { site: URL }) => {
  const line = (a: Act) => `- [${a.name}](${new URL(pathOf(a), site)}): ${a.seoDescription}`
  return new Response(`# Magic Crates\n\n> Free Rust crates and Vue packages that add features usually bought or hosted separately to an app built on Rust and PostgreSQL.\n\n## Crates\n\n${crates.map(line).join('\n')}\n\n## Tools\n\n${tools.map(line).join('\n')}\n`)
}
