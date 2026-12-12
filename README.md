# Patrick Scott Music

Artist website built with Astro and TypeScript. Features upcoming shows, music and video links, a press kit, booking inquiries, and an audience song-request queue.

## Architecture

Astro renders the site into static HTML, CSS, and JavaScript. Content lives in `src/data/`, reusable components in `src/components/`, and design tokens in `src/styles/tokens/`. Source photography lives in `src/assets/photos/`; favicons and social images are generated during the build.

The live request queue uses a Netlify Function and Netlify Blobs. Audience requests are public; stage controls require the server-side `STAGE_KEY` environment variable. Booking submissions use Netlify Forms. Those integrations require a Netlify deployment for end-to-end verification.

## Local development

Use Node.js 24 (also used by CI and Netlify).

```sh
npm ci
npm run dev
```

Open `http://localhost:4321`. Edit the JSON files in `src/data/` to update shows, songs, links, and site content. Keep private imports and account configuration outside the repository.

## Validation

```sh
npm audit
npm test
npm run check
npm run build
```

`npm run build` regenerates assets and writes the production site to `dist/`. `npm run preview` serves that output locally. Static output alone does not provide the live queue or hosted form processing.

The scoped `svgo` override uses patched `css-what` 8.1 until SVGO updates its dependency range. The dependency tests exercise Astro’s SVG optimizer with class, attribute, child, and pseudo-class selectors on the supported Node runtime.

## Design

Use the existing typography, color, and spacing tokens. The text-based design references remain in `docs/`; production photos are maintained in `src/assets/photos/`.
