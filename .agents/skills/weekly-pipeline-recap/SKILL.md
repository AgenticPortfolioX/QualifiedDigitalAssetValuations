---
name: weekly-pipeline-recap
description: Use every Friday to report acquisition results - contacts touched, replies, calls booked, leads triaged, assets shipped, directory status - computed from state files rather than recalled.
---

# Weekly Pipeline Recap

## Trigger
Friday 12:00 ET, or "where do we stand this week."

## Inputs
- `state/contacts.jsonl`, `state/leads.jsonl`, `state/targets.json`, `state/directories.json`
- `state/metrics.json` (last week's counters, for deltas)
- GitHub commit log for qdav_site (what actually shipped on the site)

## Procedure
1. **Count in code, not by eye.** Load the JSONL files, filter by `sent_at` within the week
   (Mon 00:00 → Sun 23:59 ET), and compute: contacts touched, replies, reply rate, calls booked,
   leads received, leads by route (A/B/C/D), assets delivered, directories live.
2. **Reconcile.** Every contact counted as sent must have a read-back record. Every lead must have
   a route. Report the discrepancy explicitly if any record is malformed — never smooth it over.
3. **Compare to the quarter plan.** 40 contacts / 12 calls / 3 directories / 2 assets per quarter
   means roughly 3 contacts and 1 call per week. State the pace as on-track or behind, with the gap.
4. **Name the single change** for next week. One change, chosen from evidence in the data — a
   segment with no replies gets dropped, a segment with replies gets more.
5. Write the recap, then deliver it to the Buzz QDAV channel and save the file.

## Format
Bullets only, one screen, no tables, no emoji. Numbers first, adjectives never.
```
WEEK <n> — QDAV ACQUISITION
Contacts: 4 sent, 1 reply (25%), 1 call booked
Leads: 3 in — 1 A, 1 B, 1 D
Directories: 2 live, 1 pending, 1 blocked (login)
Assets: 1 delivered (CPA one-pager, in review)
Site: 2 commits, audit passing
Pace: on track for 12 calls / quarter
Next week: push probate attorneys only — 3 of 4 replies came from that segment
Open: <one blocker, if any>
```

## Outputs
- `~/umbrel/app-data/syncthing/data/hermes_deliveries/DigitalAssetAppraisal/recaps/recap-YYYY-MM-DD.md`
- `state/metrics.json` updated with this week's counters and week number
- Buzz post to the QDAV channel

## Verification
Tie every number to a computed value or a commit hash. If a metric cannot be sourced from a file,
print `unavailable` rather than estimating. Re-open the saved file and confirm it renders as one
screen of bullets before sending.

## Refuses
- Estimate or round a count that is available from data
- Report a send, call, or live listing that has no read-back record
- Fold commentary into the numbers — keep the recap dry
