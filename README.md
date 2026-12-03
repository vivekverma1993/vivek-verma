# Vivek Verma · Personal portfolio

Leader Signal redesign: a calm, sparse Astro site for GitHub Pages.

## Stack

- Astro + TypeScript
- Tailwind CSS v4
- MDX content collections for notes
- GitHub Actions → GitHub Pages

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Astro (usually `http://localhost:4321/vivek-verma/`).

```bash
npm run build
npm run preview
```

## Updating content

All primary copy lives in one place:

- [`src/data/site.ts`](src/data/site.ts): name, hero signal, currently, selected work, thinking, contact, socials, site URL
- [`src/content/notes/`](src/content/notes/): Markdown / MDX notes (no fake articles; leave empty until ready)

Social links and email are TBD placeholders until real values exist. Set `contact.email.address` and each social `href` in `site.ts`.

### Photo

Leave `site.photo` null until a real portrait exists. The Leader Signal layout does not show a photo placeholder.

### Company links

- Coupa: https://www.coupa.com/
- Crebit: https://www.getcrebit.com/
- Grip Invest: https://www.gripinvest.in/

## Deploy to GitHub Pages

1. Push to `main` on [`vivekverma1993/vivek-verma`](https://github.com/vivekverma1993/vivek-verma).
2. Confirm **Settings → Pages → Source: GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds on every push to `main`.

Live URL: https://vivekverma1993.github.io/vivek-verma/

Do **not** use or overwrite `vivekverma1993.github.io` or `kavivek.github.io`.

## Design notes

- Direction B: Leader Signal (large quiet type, wide margins, few rules, almost no panels)
- Palette: paper `#F6F6F4`, ink `#171717`, muted `#5C5C5C`, accent `#2F4F6F` (links only), line `#E4E4E0`
- Type: Source Serif 4 (name / display), Source Sans 3 (UI and body)
- Light theme only; reduced-motion respected; mobile-first
- Copy rule: no em dashes; use commas, periods, or rephrase

## Remaining content blockers

- Email / social usernames TBD
- Portrait photo TBD
