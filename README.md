# Vivek Verma · Personal portfolio

Editorial Portfolio (Concept 1): a static Astro site for GitHub Pages.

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

Open the URL printed by Astro (usually `http://localhost:4321/`).

```bash
npm run build
npm run preview
```

## Updating content

All primary copy lives in one place:

- [`src/data/site.ts`](src/data/site.ts): name, bio, experiences, building/exploring, interests, contact, socials, site URL, photo slot
- [`src/content/notes/`](src/content/notes/): Markdown / MDX notes (no fake articles; leave empty until ready)

Social links and email are TBD placeholders until real values exist. Set `contact.email.address` and each social `href` in `site.ts`.

### Photo

1. Add an image under `public/` (for example `public/portrait.jpg`).
2. Set `site.photo` in `src/data/site.ts` to that path (for example `'/portrait.jpg'`).
3. Until then, the hero shows a quiet “Photo slot” placeholder.

### Company links

Verified before shipping:

- Coupa: https://www.coupa.com/
- Crebit: https://www.getcrebit.com/
- Grip Invest: https://www.gripinvest.in/

## Deploy to GitHub Pages

This project is ready for Pages. It does **not** overwrite an existing `*.github.io` repo unless you choose that target.

1. Create a new empty GitHub repository (or use a dedicated project repo).
2. Point this folder at that remote:

```bash
git remote add origin git@github.com:<you>/<repo>.git
git push -u origin main
```

3. In the repo settings: **Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds on every push to `main`.
5. Base path is resolved automatically:
   - `username.github.io` → site root (`/`)
   - any other repo → `/<repo>/`

Override locally if needed:

```bash
SITE=https://example.com BASE_PATH=/ npm run build
```

### Custom domain

1. Add a `public/CNAME` file containing your domain (for example `vivekverma.com`).
2. Set `site.url` in `src/data/site.ts` (and/or `SITE` in the workflow) to `https://your.domain`.
3. Configure DNS with your registrar (A/ALIAS or CNAME per GitHub’s docs).
4. Enable HTTPS in the repo Pages settings after the first successful deploy.

## Design notes

- Palette: ivory `#FAF9F6`, charcoal `#202124`, muted `#737373`, olive `#526D60`, line `#E7E5E0`, panel `#F1F0EC`
- Type: Fraunces (display), Newsreader (body), IBM Plex Sans (UI)
- Light theme only; reduced-motion respected; mobile-first
- Copy rule: no em dashes; use commas, periods, or rephrase

## Deploy target

Public project repo: [`vivekverma1993/vivek-verma`](https://github.com/vivekverma1993/vivek-verma)

- Live URL (after Pages is enabled): https://vivekverma1993.github.io/vivek-verma/
- Default `base` is `/vivek-verma/` (project Pages). The Actions workflow also resolves this automatically.
- Do **not** use or overwrite `vivekverma1993.github.io` or `kavivek.github.io`.

## Remaining content blockers

- Email / social usernames TBD
- Portrait photo TBD
