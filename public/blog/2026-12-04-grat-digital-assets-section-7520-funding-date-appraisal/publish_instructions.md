# Publishing Instructions — 2026-12-04

**Title:** The Hurdle Is Now 6.0 Percent: How a Grantor Retained Annuity Trust Funded With Digital Assets Is Valued, Why the Funding-Date Appraisal Decides Whether the Annuity Qualifies, and What the 2021 Chief Counsel Advice Warns About a Stale Number
**Slug / folder:** `2026-12-04-grat-digital-assets-section-7520-funding-date-appraisal`
**Pillar:** Estate & Tax Planning
**URL after build:** https://qdav.mba/blog/2026-12-04-grat-digital-assets-section-7520-funding-date-appraisal/

## Files

| File | Purpose |
|---|---|
| `final.md` | Post source. YAML frontmatter (title, date, description, category "QDAV", author "QDAV") supplies the page title, meta description, canonical and Article JSON-LD. |
| `feature_image.webp` | 1280x720 feature image, 248 KB. |
| `schema.json` | JSON-LD graph: Article + FAQPage + LocalBusiness + Service. Injected into `<head>` at build time. |
| `sdira_compliance_schema.json` | Identical alias. The QDAV registry reads this filename; the site builder reads `schema.json`. Ship both. |
| `publish_instructions.md` | This file. |

## Deploy

1. Push the five blobs to `public/blog/2026-12-04-grat-digital-assets-section-7520-funding-date-appraisal/` in `AgenticPortfolioX/QualifiedDigitalAssetValuations` on `main`.
2. The Pages workflow runs `npm run build`, which executes `scripts/build-static.mjs` first. That script regenerates the prerendered post page, `/blog/index.html`, `sitemap.xml`, `feed.xml`, `llms.txt`, and the contact block on every page from whatever sits in `public/blog/`.
3. Do NOT hand-edit `sitemap.xml`, `feed.xml`, or `llms.txt`. They are build artifacts and will be overwritten.

## Verify

```bash
curl -s https://qdav.mba/blog/2026-12-04-grat-digital-assets-section-7520-funding-date-appraisal/ | head -c 600
```

The article text must appear in the raw HTML with JavaScript disabled. Controls: a prior slug must return 200, a nonexistent slug must return 404.

## Notes

- No byline line under the H1 (avoids the setext-H2 rendering bug).
- Two markdown tables (annuity factors, file checklist) — the QDAV renderer parses GFM tables.
- Internal links: 2026-11-20 price evidence hierarchy, 2026-07-24 Form 709 gift tax, `/for-attorneys/`. All returned 200 on 2026-12-04.
- Rendered QDAV pages carry two `ld+json` blocks (site graph plus post graph). Expected, not a defect.
