# .agents/skills — Folder Plan

Six skills, one per repeatable task. Each is a single `SKILL.md` with frontmatter, procedure,
verification, and an explicit refuses list. No skill may exceed the hard limits in `../../AGENTS.md`.

## Build order (by leverage, not by alphabet)
1. `legal-accounting-directory-profiles` — fastest credibility and referral flow; also produces the
   trust signals every cold email points at.
2. `cpa-attorney-outreach` — quarter-long engine; depends on the directory URLs from #1.
3. `appraisal-lead-triage` — protects conversion once replies arrive; teaches the outreach skill
   which segments actually respond.
4. `qdav-seo-aeo-updates` — compounding inbound; already has an audit gate in the repo.
5. `referral-partner-content` — co-marketing assets for warm partners, not cold traffic.
6. `weekly-pipeline-recap` — the only reporting surface; reads state written by 1–5.

## Folder layout
```
.agents/
  skills/
    PLAN.md                                  ← this file
    cpa-attorney-outreach/SKILL.md
    legal-accounting-directory-profiles/SKILL.md
    qdav-seo-aeo-updates/SKILL.md
    appraisal-lead-triage/SKILL.md
    referral-partner-content/SKILL.md
    weekly-pipeline-recap/SKILL.md
```

## Shared state (single source of truth, no duplicate lists)
All runtime state lives outside the repo so it never deploys:
```
~/umbrel/app-data/syncthing/data/hermes_deliveries/DigitalAssetAppraisal/
  state/targets.json        # CPA/attorney/directory orgs: name, firm, state, segment, status, last_touch
  state/contacts.jsonl      # append-only: person, org_id, channel, sent_at, reply, outcome
  state/leads.jsonl         # inbound appraisal requests with score + routing
  state/directories.json    # directory inventory: url, login owner, fields complete, last_verified
  state/metrics.json        # week-over-week counters read by the recap
  drafts/                   # outbound copy awaiting send, one file per sequence
  assets/                   # co-marketing deliverables
```
Rules for state: append-only for `contacts.jsonl` and `leads.jsonl`; `targets.json` and
`directories.json` are mutated by ID only; every write is followed by a read-back that asserts the
record exists before any send is logged as sent.

## Skill contract (every file must satisfy all six)
1. **Trigger** — one sentence a human would actually say.
2. **Inputs** — exact files, credentials, or URLs consumed.
3. **Procedure** — numbered, with real commands and real endpoints, no "consider" language.
4. **Outputs** — file path and schema of what it writes.
5. **Verification** — a fetch-back step that can fail. If it cannot fail, it is not verification.
6. **Refuses** — the specific requests this skill hands back to Justin.

## Naming convention
`<object>-<verb-or-noun>.md`, lowercase hyphenated, one task per skill. If a skill needs the word
"and" in its name, it is two skills.

## What is deliberately NOT a skill
- Report writing, engagement letters, methodology opinions — out of scope per AGENTS.md.
- Social posting cadence — already covered by the existing QDAV publishing crons.
- CRM hygiene as its own task — folded into `cpa-attorney-outreach`, since a separate skill would
  have no trigger of its own.
