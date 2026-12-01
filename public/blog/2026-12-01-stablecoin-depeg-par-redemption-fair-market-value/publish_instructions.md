# Publish Instructions — 2026-12-01

**Post:** Par Is a Claim, Not a Price: How a Stablecoin's Redemption Right, Reserve Composition, and Intraday Secondary-Market Quote Determine Fair Market Value on the Date of Death, the Date of Gift, and the Date of Contribution
**Slug / folder:** `2026-12-01-stablecoin-depeg-par-redemption-fair-market-value`
**Category:** QDAV
**Pillar:** 8 — Digital Asset Types & Tax Treatment

---

## 1. Files in this folder

| File | Destination |
|---|---|
| `blog_final/final.md` | `public/blog/2026-12-01-stablecoin-depeg-par-redemption-fair-market-value/final.md` |
| `sdira_compliance_schema/sdira_compliance_schema.json` | same folder, `sdira_compliance_schema.json` |
| `blog_images/feature_image.png` | same folder, `feature_image.png` |
| `publish_instructions/publish_instructions.md` | same folder, `publish_instructions.md` |

The folder name is the URL. Do not rename it after publication.

## 2. Build behavior (do not hand-edit generated files)

`npm run build` runs `scripts/build-static.mjs` first. That script reads everything in `public/blog/` and regenerates:

- the prerendered post page at `/blog/2026-12-01-stablecoin-depeg-par-redemption-fair-market-value/`, including its own `<head>`, JSON-LD graph, related links and service CTA;
- `/blog/index.html`, `sitemap.xml`, `feed.xml` and `llms.txt`;
- the contact details rendered on every page, normalized from `src/data/site-config.json`.

Never edit `sitemap.xml`, `feed.xml` or `llms.txt` by hand — they are build artifacts and the next deploy overwrites them.

## 3. Pre-publication checklist

- [ ] `final.md` begins with `---` at byte 0 (verified).
- [ ] Frontmatter contains exactly five keys: title, date, description, category, author.
- [ ] `category` reads `QDAV` — not the pillar name (verified).
- [ ] Prose-only word count 4,838 — inside the QDAV 3,000-5,000 range and under the 4,900 ceiling (verified).
- [ ] Three internal links present and resolving 200: `/blog/2026-11-20-price-evidence-hierarchy-valuation-date-principal-market/`, `/blog/2026-11-03-digital-asset-appraisal-intake-file-attorneys-cpas/`, `/for-cpas/` (all verified 200 pre-publication).
- [ ] No `/#blog-post/<slug>` links anywhere (retired route; 307s).
- [ ] FAQ question count in `final.md` (6) equals FAQPage `mainEntity` count in the schema (6).
- [ ] No forbidden terms: to the moon, HODL, fencing, lumber, Restoration.
- [ ] Contact record matches the canonical string: (248) 313-8955 | appraisal@qdav.mba | 2711 Williamsburg Circle, Auburn Hills, MI 48326.

## 4. Post-publication verification

```
curl -s https://qdav.mba/blog/2026-12-01-stablecoin-depeg-par-redemption-fair-market-value/ | head -c 600
```

The article text must appear in raw HTML with JavaScript disabled. If it does not, the static build did not run and the deploy is incomplete.

Then confirm:

```
curl -o /dev/null -s -w '%{http_code}' https://qdav.mba/blog/2026-12-01-stablecoin-depeg-par-redemption-fair-market-value/
curl -s https://qdav.mba/sitemap.xml | grep -c 2026-12-01-stablecoin
```

Both should return 200 and at least one sitemap match respectively.

## 5. Editorial notes for the reviewer

- The post deliberately declines to state a single "correct" value for the March 2023 example. That is the thesis: the determination depends on whether the holder could reach the primary market, and the appraisal must name the hypothetical buyer. A reviewer who wants a hard number should not add one.
- The GENIUS Act and OCC effective-date references are current as of 2026-12-01. The OCC final rule takes effect January 18, 2027; if this post is refreshed after that date, the framing should move from "will apply" to "applies."
- No claim is made that any specific issuer's reserves were impaired beyond what Circle disclosed in March 2023.
