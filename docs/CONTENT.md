# Content

Status: Placeholder. Voice/tone section pending extraction from finalized case study copy.

## Site Map

- `/` — homepage
- `/about` — about me
- `/case-studies/[slug]` — case study pages (~3 planned)
- `/playground` or `/lab` — dump of older/experimental projects

## Voice & Tone

(pending — to be extracted once first case study copy is finalized: sentence length, formality, recurring phrasing patterns)

## Content Source of Truth

- Homepage copy lives in `content/home.ts` (header, hero sentence, project cards).
- Case study copy lives in `content/projects/<slug>.ts` (`faircado.ts`, `eco-mio.ts`, `invest-like-a-woman.ts`). eco.mio stores emphasized phrases as `RichSegment[]` (see COMPONENTS.md, `RichText`).
- Invest Like a Woman is always written "ILG" on the site (owner, 2026-12-08). File names, the URL and the `ilw-` color tokens keep the old name.
- GridLink and Impact Hero copy lives in their HTML files, `public/webflow-archive/gridlink.html` and `impact-hero.html`. Crypto is in `crypto.html` in the same folder, with its text taken from the Figma case study.

Page copy should live as structured content (see ARCHITECTURE.md's Content Architecture section), not scattered inline across components.
