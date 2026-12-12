# Maysam Baradiya · Portfolio

Personal portfolio site: plain HTML, CSS and JavaScript, no build step. It runs on GitHub Pages or Vercel as it is.

## Structure

```
index.html          Page layout, SEO tags and the sections
css/styles.css      All styles (palette and IBM Plex Sans at the top)
js/data.js          ALL content: profile, skills, experience, achievements, projects
js/main.js          Renders data.js and opens case studies at #case-<id>
assets/img/         Screenshots (WebP, 480px wide or less)
assets/favicon.svg  Site icon
robots.txt, sitemap.xml, .nojekyll
```

## Add a project

1. Put its screenshots in `assets/img/` (WebP or PNG, about 480px wide).
2. Open `js/data.js`, copy one entry in `PROJECTS`, and change its fields.
   - `featured: true` gives it a card and a full case study at `#case-<id>`.
   - `featured: false` lists it under "More projects".
   - `order` sets its place.
3. Save. That's all.

## Before publishing

- Replace everything in `[square brackets]` in `js/data.js` (email, CV link, your role on team projects, education dates).
- Check every item that shows a pink "To confirm" note, then delete its `confirm` field.
- Get Co.Te.De's OK for the Staff Permissions case study, or set `featured: false` and remove its details.
- In `js/main.js`, set `PREVIEW = false`.
- If the address isn't `https://maysammb.github.io/`, change it in `index.html`, `robots.txt`, `sitemap.xml` and `SITE.url`.

## Deploy to GitHub Pages

1. Create a repo named `MaysamMB.github.io` and push these files to `main`.
2. In the repo, Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://maysammb.github.io/` after a minute or two.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
