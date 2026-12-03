---
name: cpa-attorney-outreach
description: Use when running the CPA and attorney referral pipeline — building the target list, sending sequenced outreach, handling replies, and logging every touch. Relationship-first: scored on replies and booked calls, never on send volume.
---

# CPA & Attorney Outreach

## Trigger
"Three new referral contacts this week" / "work the pipeline."

## Inputs
- `state/targets.json` — org-level targets: firm name, type (CPA firm / estate attorney / litigator /
  family law / tax controversy), state, size, digital-asset signal, status, last_touch
- `state/contacts.jsonl` — append-only touch log
- Live directory URLs from `legal-accounting-directory-profiles` (the proof link in every email)
- `appraisals@qdav.mba` for sending

## Target qualification (score 0–3 each, keep 6+)
| Signal | 0 | 3 |
|---|---|---|
| Digital-asset exposure | no crypto clients mentioned | publishes or speaks on crypto/tax, or serves HNW with alternative assets |
| Case-type fit | general bookkeeping | estate/probate, gift & estate tax, charitable substantiation, litigation support |
| Reachability | generic contact form only | named partner with public email or LinkedIn |
| Geography | n/a | state with active crypto estate or §170 activity |

Discard below 6. Never pad the list to hit a number. Cap at 3 new qualified contacts per week;
a send that fails qualification is a wasted relationship, not a data point.

## Procedure
1. **Build or refresh the list.** Append to `targets.json` with a stable `id` (slug of firm + state).
   Dedupe on firm domain, not firm name.
2. **One sequence, three touches, 21 days:**
   - T1 (day 0) — specific observation about their practice + one sentence on the gap (e.g. a client
     holds crypto at date of death and the estate needs a defensible date-of-death value) + link to
     the relevant service page. Under 130 words. No attachment on first touch.
   - T2 (day 7) — value add, not a nudge: the probate or §170 checklist for their file, no ask.
   - T3 (day 21) — close the loop: "should I stop reaching out?" Explicit and easy to answer.
3. **Personalize every first touch** with one verifiable detail from their site, bar listing, or
   recent post. If no verifiable detail exists, the target is not qualified — drop it.
4. **Log before and after.** Write the touch to `contacts.jsonl` with status `queued`, send, then
   read the record back and flip to `sent` with the timestamp. Never log "sent" speculatively.
5. **Handle replies within one business day.** Route: engagement question → `appraisal-lead-triage`;
   compliance question → Justin; wrong person → ask for the right one and update the org record.
6. **Suppress** any contact who opts out, bounces hard, or asks to stop — permanent, in
   `targets.json` as `do_not_contact: true`. Check this flag before every send.

## Message rules
- No tax or legal advice, ever. Frame the appraiser's role, not the tax outcome.
- Never state a value, an expected deduction, or "you will save".
- No urgency theater, no fake deadlines, no "circling back" twice in the same week.
- One clear ask per message. No attachments over 2 MB. Plain text over HTML.

## Outputs
- `targets.json` updated by `id`; `contacts.jsonl` appended; `drafts/sequence-<segment>-<date>.md`
- Reply state: `no_reply | replied | call_booked | not_now | do_not_contact`

## Verification
Weekly self-audit: count sends in `contacts.jsonl` and assert each has a matching `targets.json` id,
a `sent_at` inside the window, and no `do_not_contact` flag. If any send lacks a read-back record,
it did not happen — do not count it in the recap.

## Refuses
- Bulk blasts, purchased lists, or scraped personal emails
- Any claim about IRS acceptance, audit outcomes, or deduction amounts
- Sending to a contact with `do_not_contact: true` for any reason
- Quoting fees or turnaround commitments (stop-and-ask)
