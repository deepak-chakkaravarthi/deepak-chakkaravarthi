# Deepak Chakkaravarthi’s portfolio

An Astro portfolio for a backend developer, with automatically animated 2D anime figures, project filters, and a public résumé. The Haki intro plays on the first home visit in a tab and gives the crimson lightning time to build before the hero enters. Figure animations play in view and pause offscreen. The site-wide motion control and reduced-motion preference also apply to the scroll reveals, pointer-reactive storm layers, parallax, and intro.

## Run locally

Use Node.js 22.19 or later in the 22.x series.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the static site in `dist/`. Use `npm run preview` to serve that build locally.

## Update content and deploy

- Edit `src/data/portfolio.ts` to update the project list, career history, skills, and contact information.
- Update `public/deepak-chakkaravarthi-resume.pdf` when the public résumé changes. The downloadable edition contains professional history, projects, skills, education, and public contact links.
- To publish from an authorized GitHub repository, select **GitHub Actions** in **Settings → Pages**. The included workflow builds and deploys pushes to `main`. The Astro configuration uses the repository name as the Pages path for project sites.

## Artwork

The source portrait in `public/art/deepak.jpeg` comes from [Deepak’s existing portfolio](https://deepak-chakkaravarthi.github.io/deepak-chakkaravarthi/). The WebP artwork in `public/art/` was produced with the built-in ImageGen tool using the following prompts.

- `deepak-headshot.webp` edits the original photo into a neutral-lit, photographic professional headshot with a charcoal blazer and pale blue Oxford shirt. The prompt preserves Deepak’s features and glasses and uses a transparent background for the hero composition.
- `storm-chart.webp` and `storm-chart-mobile.webp` show a dark nautical chart with copper contour lines, a rising ink-painted wave, and restrained crimson lightning. The prompt leaves quiet placement areas for the text and portrait.
- `deepak-moonlight.webp` edits the source photo into a realistic, mid-chest illustration. It preserves Deepak’s features, glasses, hair, and striped shirt. Golden moonlight, cool navy shadows, and a transparent background place him inside the existing nautical scene.
- `voyage.webp` and `voyage-mobile.webp` show a midnight-navy, hand-inked pirate voyage with a wooden sailing ship, parchment sails, a golden moon, sea spray, and a dark left edge for the heading.
- `luffy-motion.webp`, `chopper-motion.webp`, `levi-motion.webp`, `naruto-motion.webp`, and `deku-motion.webp` each contain six cel-painted poses in a horizontal strip. Their prompts use the original chibi artwork as a reference and specify a hat tip for Luffy, a hop and wave for Chopper, a cape-assisted leap for Levi, a hand sign and dash for Naruto, and a jump into a thumbs-up for Deku.
- `luffy-gum-gum.webp` replaces the hat tip with six poses in which Luffy stretches his arm to catch his windblown straw hat and springs back. `naruto-smoke.webp` is a transparent cel-painted smoke cloud used when Naruto’s two shadow clones appear and disappear.
- `chopper-peek.webp` uses six shy crouching, peeking, and waving poses behind the existing `chest.webp`. `levi-swing.webp` uses six airborne, cape-swept poses with a raised hand for the animated tether. `deku-charge.webp` uses six bracing, charging, and stepping poses with mint-green lightning around his gloves and boots.
- `jiosnap.webp`, `doffay.webp`, `who.webp`, and `compass.webp` come from a four-panel vintage ink atlas. Its panels feature a marine-teal camera iris with floating photos, brass gears over an accounting ledger, a glowing lantern in violet mist, and an antique compass on a sea chart.

The heading font in `src/assets/one-piece.ttf` is Phantom King Graphics’ One Piece typeface, listed as public domain by FontSpace. The font file comes from DaFont Free’s distribution. [FontSpace listing](https://www.fontspace.com/one-piece-font-f16014) · [DaFont Free download page](https://www.dafontfree.io/download/one-piece/)
