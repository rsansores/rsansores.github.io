# Magic Crates: the site

The page that presents my Rust crates and npm packages: <https://rsansores.github.io/>.
Built with Astro; every page is static HTML.

| To change | Edit |
|---|---|
| Any text, link, colour or requirement | `src/data/acts.ts` |
| The sample screens, bare and then dressed in two styles | `src/data/looks.ts` |
| A poster's drawing | `src/components/Art.astro` |
| A crate's animated story | `src/data/scenes.ts` |
| The services in the vanishing trick | `src/data/rivals.ts` |
| The closing scene, where the crate opens | `src/scripts/unbox.ts` |
| The logo (`public/logo.svg`), split into parts | `src/data/logo.ts` |
| The curtain | `src/scripts/curtain.ts` |
| The vanishing trick | `src/scripts/trick.ts` |

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm versions   # reads current versions from crates.io and npm
pnpm build
OG=1 pnpm astro build --outDir .og && pnpm og   # redraws the social cards
```

To add a project: an entry in `acts.ts`, a drawing in `Art.astro`, a new social card.

Pages live under `/crates/` and `/tools/`, because `/magic_sync/` and the like
belong to the demos of each repository.

To publish: push to `main` of a public repository named `rsansores.github.io`,
with Settings → Pages → Source set to "GitHub Actions".
