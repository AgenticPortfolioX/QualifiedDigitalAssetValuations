---
name: qdav-seo-aeo-updates
description: Use when changing qdav.mba content, metadata, schema, or llms.txt files. Runs prebuild, enforces the repo SEO/AEO audit gate, deploys, and verifies the live HTML rather than the local build.
---

# qdav.mba SEO & AEO Updates

## Trigger
"Fix the meta on /for-cpas/" / "add an FAQ block" / "make this page answer-shaped for AI search."

## Inputs
- Repo `/home/umbrel/qdav_site` (branch `main`, clean tree required before starting)
- `scripts/build-static.mjs` (prerender) and `scripts/seo-audit.mjs` (gate)
- `src/data/site-config.json` — canonical URLs, GA4 ID `G-LWDXZEWDHE`, org/person identity
- `public/llms.txt` and `public/llms-full.txt` — must link to each other
- Live checks against `https://qdav.mba`

## Standing rules from the repo history
- `<title>` ≤ 60 characters, meta description ≤ 155, both preserved keywords over truncation
- Twitter/X tags use `name=`, not `property=`
- Article schema author is the Person node `Justin Gramke, MBA, CAMS` (`/about-appraiser/#person`);
  the Organization stays publisher
- Feature images render inline near the top of the body with descriptive alt text and explicit
  width/height (CLS)
- llms.txt ↔ llms-full.txt cross-links must stay intact
- `public/*/index.html` service pages are generated but tracked; blog post HTML is gitignored

## Procedure
1. `cd ~/qdav_site && git pull --rebase && git status --porcelain` — must be empty. Rebase, never
   force-push: another agent pushes to this repo.
2. Make the edit at the source (`src/`, `public/llms*.txt`, `site-config.json`), not in `dist/`.
3. `npm run prebuild && npm run build && npm run audit`. The audit must pass; if it fails, fix the
   cause, never the assertion.
4. `git add -A && git commit -m "<scope>: <what changed>" && git push origin main`.
5. Verify **live**, not local: `curl -s https://qdav.mba/<path>/ | grep -o '<title>[^<]*</title>'`,
   check the length, and grep for the specific string you added. Assert the GitHub Pages run for
   that commit is `success` before reporting done.

## AEO specifics
- One page answers one question. State the answer in the first 60 words, then the support.
- Every factual claim gets a visible source line; no unattributed statistics.
- FAQPage schema only for questions actually rendered on the page.
- Keep `llms.txt` a plain map of what the site knows; do not stuff keywords into it.
- Never claim IRS approval, an audit outcome, or a valuation result in copy — see AGENTS.md limits.

## Outputs
- Commit on `main`, live URL, and a one-line log entry: path, what changed, verification output
- Screenshots not required; the curl assertion is the artifact

## Verification
Three asserts, all must pass: live title/description lengths within limits, target string present in
live HTML, Pages run for the commit reported success. If a CDN serves stale HTML, wait for the
deploy and re-assert — do not report the local build as the result.

## Refuses
- Editing `dist/` or any generated file directly
- Force-pushing, or rebasing away another agent's commits
- Copy that makes a tax, legal, or valuation claim
- Adding schema for content that is not visible on the page
