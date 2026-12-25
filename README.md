# Tensact Lab brand guidelines

Documentation portal for the Tensact Lab identity: 11 chapters, search, copy actions and a download library.

## Stack
Next.js (App Router), React, TypeScript, global CSS, Framer Motion, Lucide React, Geist Mono via `next/font`.
No database or CMS.

## Commands
Needs Node 22.18 or newer.

    npm install
    npm run dev          # http://localhost:3000
    npm run typecheck
    npm run build        # checks asset paths first
    npm start

Set `NEXT_PUBLIC_SITE_URL` to the public address before building, so Open Graph links are correct.
The first build downloads Geist Mono, so it needs network access.
Commit the `package-lock.json` created by the first install.

## Structure
    src/app/            routes (one folder per chapter)
    src/components/     layout, brand, ui, motion
    src/content/        all documentation text and the asset registry
    src/config/         site settings and page metadata
    src/styles/         tokens, typography, ui, sections
    src/lib, hooks, types
    public/             logos, previews and download packages

## Add a documentation page
1. Add an entry with its sections to `src/content/navigation.ts`. Sidebar, search, page list and previous/next follow from it.
2. Put its text in `src/content/`.
3. Create `src/app/brand/<slug>/page.tsx` using `DocumentationLayout` and `Section`. Section ids must match step 1.

## Add a downloadable asset
1. Copy the file into `public/assets/<category>/`.
2. Add an entry to `src/content/assets.ts`.
3. Rebuild the packs, then run `npm run check:assets`.

        cd public/assets
        rm ../downloads/brand-packages/*.zip
        zip -r -X ../downloads/brand-packages/tensact-lab-brand-assets.zip .
        zip -r -X ../downloads/brand-packages/tensact-lab-logo-pack.zip logos README.txt

## Update brand tokens
CSS values live in `src/styles/tokens.css`. Displayed and calculated values live in `src/content/colours.ts`.
Change both, and update `public/assets/documentation/`.

## Add the wave pattern
Save the official file as `public/images/brand/patterns/pattern-waves.svg`, set `wavePattern` in
`src/config/site.ts`, and add it to the asset registry.

## Pending decisions
- Wave pattern, icon set, panel artwork, photography, illustrations
- Vertical logo; minimum sizes; placement rules
- Wordmark: the specification says Geist Mono 500, the supplied artwork is a different letterform
- Approval of the derived Paper logo files (the supplied black is #000/#0B0A09, not Ink #101110)
- CMYK values, colour ramps, H3 style
- Mission, vision, sub-brands
- Partnership rules (written as a proposal)
- Contact address and terms of use
- Social, presentation and PDF guideline downloads
