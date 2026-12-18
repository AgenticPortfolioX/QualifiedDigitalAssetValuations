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

Discard below 6. Never pad the list to hit a number.

**Volume (set 2026-12-13):** up to 30 new qualified contacts per week, not 3. The
quality floor does not move — a target below 6 is still discarded, and the weekly
total falls short rather than padding with contact-form-only firms.

**Geography (set 2026-12-13):** Justin issues IRS-qualified appraisals in all 50 states,
so national CPA and law firms are in scope and appropriate — not just Southeast Michigan.
Any US firm whose clients can hold digital assets qualifies; the `geo` signal scores 3
for any US state. Non-US targets score 0. Do not treat "local" as a requirement.

**Copy preferences (set 2026-12-13, Justin's call — do not "improve" these):**
- Length is not policed. 130 or 170 words both fine; anything past ~220 gets cut.
- "Fixed fee that is never tied to the value" and "48 to 72 hours, or 24 hours for a
  rush" are approved standing language and stay in the first touch.
- One subject line reused across a batch is deliberate: the batch is one campaign with
  one purpose, sent to different recipients. Do not vary subjects for variety's sake.
- No attachment on the first touch. The sample report goes out when someone asks.
- General inboxes (info@, clients@, service@) are valid targets — the goal is to reach
  anyone inside the firm who would know whether clients need the service.
- Fee and turnaround in copy are authorized; the stop-and-ask rule applies to negotiating
  a specific client's fee, not to this standard boilerplate.

## Operating rule — drafts only (set 2026-12-13 by Justin)

Nothing sends on my judgment. Every message is staged into the Zoho Drafts folder and
waits for review. Only after Justin reads the drafts and says send does
`qdav_outreach.py send <id> --approved` run, and only then do I handle the back-and-forth
with the prospect. This overrides any earlier "outbound goes out on my judgment" wording.

## Compliance — CAN-SPAM, non-negotiable

Every commercial email needs: accurate From, non-deceptive subject, a valid physical
postal address, and a clear working opt-out. QDAV is online-only, which does not exempt
it — the requirement is a mailing address, not a public office.

- Postal address lives in `~/.hermes/state/qdav_outreach/config.json`. While it still
  reads `{{POSTAL_ADDRESS}}` the tool refuses to send anything.
- The address appears in every message, so a PO box or a commercial mail receiving
  agency beats a home address. Services are not offered at that address; the site's
  intake stays the only door.
- Opt-out line sits in the same config; "reply stop" is acceptable because a human reads
  the mailbox.
- An opt-out is permanent: set `do_not_contact: true` in `targets.json` and never email
  that domain again.

## Tracking every office — no repeat spam

`~/.hermes/state/qdav_outreach/targets.json` is the ledger of every firm contacted:
firm, named contact, email, city, type, the hook used, source URL, status, subject,
last touch, and `do_not_contact`. Dedupe is enforced on the email domain at `add` time,
so a second address at the same firm cannot slip through.

`contacts.jsonl` is the append-only touch log (staged / restaged / sent / followup,
with timestamps, subject, UID and word count).

Follow-up cadence is computed, not remembered:

```bash
python3 ~/.hermes/scripts/qdav_outreach.py due            # what is due today
python3 ~/.hermes/scripts/qdav_outreach.py due --all      # include future + awaiting-approval
python3 ~/.hermes/scripts/qdav_outreach.py followup       # stage T2/T3 drafts for due targets
```

T2 lands 7 days after the actual send, T3 at day 21, then the target is marked
`sequence-complete`. Nothing restarts the sequence, so a firm is never emailed more
than three times. Anyone who replies is marked `replied` (no further automated
touches), and an opt-out sets `do_not_contact: true` permanently.

## Tooling

```bash
O=~/.hermes/scripts/qdav_outreach.py
python3 $O list                                     # scored targets and status
python3 $O add --firm F --contact "First Last" --email e@f.com --city "Troy, MI" \
               --type estate --hook "one natural sentence citing their own page" --source URL
python3 $O stage --dry-run                          # render previews, write nothing
python3 $O stage                                    # APPEND drafts into Zoho Drafts
python3 $O check                                    # what is blocking a send
python3 $O send <id> --approved                     # human-authorized send only
```

The renderer enforces the message rules mechanically: 130-word cap excluding signature,
one question per email, rotating subject lines per segment, shared inboxes greeted
"Hello," and a real name greeted "Hi <first>,".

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
5. **Handle replies within one business day.** Use the canned reply series in
   `~/.hermes/state/qdav_outreach/REPLY_PLAYBOOK.md` (signature, tone, nine reply types in
   order); draft for Justin, never send unprompted. Route: engagement question →
   `appraisal-lead-triage`; compliance question → Justin; wrong person → ask for the right
   one and update the org record.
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
