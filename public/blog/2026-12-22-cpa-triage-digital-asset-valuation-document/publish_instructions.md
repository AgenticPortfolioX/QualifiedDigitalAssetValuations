# Publishing Instructions — 2026-12-22

**Title:** The Triage Before the Appraisal: How a CPA Sorts a Digital Asset Client Into the Right Valuation Document, the Four Thresholds That Trigger a Qualified Appraisal, and the Five Situations Where No Statute Commands One but the Value Still Has to Hold
**Slug / folder:** `2026-12-22-cpa-triage-digital-asset-valuation-document`
**Pillar:** Client Education for Attorneys & CPAs
**URL after build:** https://qdav.mba/blog/2026-12-22-cpa-triage-digital-asset-valuation-document/

## Files

| File | Purpose |
|---|---|
| `final.md` | Post source. YAML frontmatter (title, date, description, category "QDAV", author "QDAV") supplies the page title, meta description, canonical and Article JSON-LD. |
| `feature_image.webp` | 1280x720 feature image, WebP, under 150 KB. The build prefers .webp and the audit gate fails any leftover .png. |
| `schema.json` | JSON-LD graph: Article + FAQPage + LocalBusiness + Service. Injected into `<head>` at build time. |
| `sdira_compliance_schema.json` | Identical alias. The QDAV registry reads this filename; the site builder reads `schema.json`. Ship both. |
| `publish_instructions.md` | This file. |

## Deploy

1. Push the five blobs to `public/blog/2026-12-22-cpa-triage-digital-asset-valuation-document/` in `AgenticPortfolioX/QualifiedDigitalAssetValuations` on `main`. No `feature_image.png`, WebP only (audit check 13).
2. The Pages workflow runs `npm run build`, which executes `scripts/build-static.mjs` first. That script regenerates the prerendered post page, `/blog/index.html`, `sitemap.xml`, `feed.xml`, `llms.txt`, and the contact block on every page from whatever sits in `public/blog/`.
3. Do NOT hand-edit `sitemap.xml`, `feed.xml`, or `llms.txt`. They are build artifacts and will be overwritten.

## Verify

```bash
curl -s https://qdav.mba/blog/2026-12-22-cpa-triage-digital-asset-valuation-document/ | head -c 600
```

The article text must appear in the raw HTML with JavaScript disabled. Controls: a prior slug must return 200, a nonexistent slug must return 404.

## Notes

- No byline line under the H1 (avoids the setext-H2 rendering bug).
- Three markdown tables (threshold ladder, five no-statute situations, one-page triage) — the QDAV renderer parses GFM tables.
- Six outbound primary-source citations in prose: Instructions for Form 8283, IRC Section 170 (Cornell LII), Treas. Reg. 1.170A-17 (eCFR), Form 706, Form 709, Form 5498. Build adds rel="noopener" target="_blank".
- In-prose internal links (gate armed for posts dated 2026-12-18 and later): `/blog/2026-11-10-qualified-appraiser-seven-tests-section-6695a-appraiser-penalty/`, `/blog/2026-12-18-year-end-digital-asset-gift-delivery-date-deduction/`, and the `/for-cpas/` CTA. Exactly two blog links and one CTA.
- FAQ parity: 6 H3 questions in `final.md`, 6 Question nodes in the FAQPage JSON-LD, text taken from the body.
- No street address or ZIP in any file, per the site-wide scrub gate; LocalBusiness carries city, region, country, phone, email only.
- Rendered QDAV pages carry two `ld+json` blocks (site graph plus post graph). Expected, not a defect.
