# Publish Instructions — 2026-12-25

**Post:** The Second Opinion Is Not a Second Appraisal (USPAP Standards 3 and 4)
**Slug / folder:** `2026-12-25-uspap-appraisal-review-standard-3-second-opinion`
**URL after build:** https://qdav.mba/blog/2026-12-25-uspap-appraisal-review-standard-3-second-opinion/
**Pillar:** 9 — Appraiser Standards & Professional Practice
**Archetype:** Sage (clinical, institutional, rule-level citation)

---

## Files that ship (4, flat)

| File | Source in `blog_posts/` | Destination |
|---|---|---|
| `final.md` | `blog_final/final.md` | `public/blog/2026-12-25-uspap-appraisal-review-standard-3-second-opinion/final.md` |
| `feature_image.webp` | `blog_images/feature_image.webp` (1280x720, under 150 KB) | same folder |
| `feature_image.png` | `blog_images/feature_image.png` | same folder (source copy) |
| `sdira_compliance_schema.json` | `sdira_compliance_schema/sdira_compliance_schema.json` | same folder |

**Do not edit** `sitemap.xml`, `feed.xml` or `llms.txt` by hand. `npm run build` runs `scripts/build-static.mjs`, which regenerates the prerendered page, the blog index, the sitemap, the feed and `llms.txt` from whatever is in `public/blog/`.

## Pre-publish checks (all passed before handoff)

- Frontmatter begins at byte 0 with `---`; five keys; `category: "QDAV"`; `author: "QDAV"`.
- Prose-only word count 4,350 (raw 4,606 including the comparison table and frontmatter). Within the 3,000–5,000 QDAV band.
- Zero em dashes. No banned terms. The phrase "IRS-qualified" does not appear.
- 6 outbound primary-source links, all HTTP 200: appraisalfoundation.org (USPAP), ecfr.gov (Treas. Reg. 1.170A-17), law.cornell.edu (IRC 170, IRC 6695A), irs.gov (Form 8283, Instructions for Form 8283).
- 3 internal links: two blog posts (2026-09-29, 2026-11-10) and the `/for-cpas/` CTA. All resolve 200.
- FAQ: 6 visible H3 questions, 6 FAQPage `mainEntity` entries, questions and answer text byte-identical.
- Table integrity: 6 fields per row across the comparison table.
- Schema graph: Article, FAQPage, LocalBusiness, Service.

## Build and deploy

1. Copy the four files into `~/qdav_site/public/blog/2026-12-25-uspap-appraisal-review-standard-3-second-opinion/`.
2. Confirm the `.webp` is under 150 KB and that no stray `.png` over 150 KB remains as the feature image reference (the build prefers `.webp`).
3. Run `npm run build` in `~/qdav_site`; the static generator emits the post page, blog index, sitemap, feed and `llms.txt`.
4. Commit and push to `AgenticPortfolioX/QualifiedDigitalAssetValuations` through the `github-blog-deployment` skill (GitHub App; the app cannot create repos, only push).
5. Wait for the Pages workflow to complete.
6. Verify: `curl -s https://qdav.mba/blog/2026-12-25-uspap-appraisal-review-standard-3-second-opinion/ | head -c 600` must show article text without JavaScript, and `curl -o /dev/null -s -w '%{http_code}'` must return 200.
7. Optional hygiene: run `~/.hermes/scripts/qdav_faq_sync.py --dry-run` to confirm the FAQPage node still matches the page after the build, and `~/.hermes/scripts/qdav_cite_posts.py` to confirm the citation count in the built HTML.

## Post-publish

- Update the content calendar entry `strategy/content_calendar/2026-12-25-uspap-appraisal-review-standard-3-second-opinion.md` from `scheduled` to `published`.
- Archive folder is `blogged/2026-12-25-uspap-appraisal-review-standard-3-second-opinion/` containing exactly the four files.
- Suggested social derivative (LinkedIn, QDAV company page): the practitioner-facing point that a review cannot become a qualified appraisal, with the 60-day/return-due-date timing rule. Do not attach the full text.
