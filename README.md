# JERMIZA. — Personal Portfolio & Online Resume

Static portfolio and interactive online resume for **Niko Jermizashvili** (`https://jermiza.github.io`).

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React Icons
- Motion for React
- Self-hosted Inter & JetBrains Mono variable fonts (`@fontsource-variable/*`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Customization

- **Portfolio content**: Edit the centralized TypeScript data modules in `src/data/`:
  - `src/data/profile.ts` — bio, availability toggle, contact email, social links, languages
  - `src/data/experience.ts` — work history and responsibilities
  - `src/data/projects.ts` — projects, categories, status labels, live links
  - `src/data/skills.ts` — categorized technical stack and proficiency tiers
  - `src/data/navigation.ts` — navigation anchors
- **Portrait photo**: Place your portrait at `public/images/profile.webp`. If missing, an editorial monogram placeholder (`NJ.`) is displayed automatically.
- **CV download**: Replace `public/Niko-Jermizashvili-CV.pdf` at any time to update the downloadable resume.
- **GitHub Pages deployment**: Deployed from the `gh-pages` branch to `https://jermiza.github.io`. Run `npm run deploy` after making edits to rebuild `dist/` and publish the updated site.
