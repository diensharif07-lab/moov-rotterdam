# MOOV Rotterdam — 2-Week Sprint Plan (May 21 → Jun 3, 2026)

> Wed May 21 (today) → Wed Jun 3. Exams end Jun 1. Move-out peak window opens Jun 13.
> This document is operational — every section should be paste-and-execute, not aspirational.

---

## 0. Situation Snapshot

| Variable | State |
|---|---|
| Site | Live (`movingrotterdam.nl`), multi-step waitlist form → Formspree (`f/mzdoloza` main, `f/xeenbngr` second CTA) |
| Leads in inbox | **9, unresponded** — sat for unknown duration, site promises ≤24h reply |
| Pricing public? | No — biggest single conversion blocker on the site |
| Payment infra | None integrated. Decided: Stripe Payment Links + iDEAL, full upfront |
| Crew | Owner + 1 reliable second mover. Van rented per-job (Bauhaus/Sixt) |
| Storage in scope? | No this window. "Coming Soon" overlay stays — capture interest only |
| Owner availability | Mid exam-period (BIM/QDM/OM run May 12 → Jun 1). Time-boxed to ~45 min/day weekdays |
| Budget for sprint | €100–150 hard cap |
| Peak window | **Jun 13 → Jul 7** (EUR/RSM exchange move-out). 23 days out |

**The thesis:** First-touch on the 9 leads + publishing pricing are the two single highest-EV moves. Everything else (ops, marketing) is downstream of proving the funnel converts at ≥40% paid. If it doesn't, more traffic is wasted spend.

---

## 1. Unit Economics — what makes this work

Before scaling traffic, confirm the model is profitable per move. Numbers in **€**.

### Per-move cost stack

| Item | S (€39) | M (€59) | L (€89) |
|---|---|---|---|
| Van rental, half-day Bauhaus (~€45 split across 2 moves) | 23 | 23 | 23 |
| Fuel + parking, est. | 4 | 5 | 7 |
| Second mover, hourly (€12 × time) | 0 | 18 | 24 |
| Stripe iDEAL fee (~1.2%) | 0.50 | 0.70 | 1.10 |
| **Total variable cost** | **27.50** | **46.70** | **55.10** |
| **Gross margin** | **11.50 (29%)** | **12.30 (21%)** | **33.90 (38%)** |

### Sanity checks

- **L tier is the cash cow.** Push L-fits into L pricing without guilt — the margin pays for the day.
- **M is dangerously thin.** Either bump M to €65 or shorten the included time to 60 min (currently 90).
- **S is a loss leader at scale** (€11.50 margin) — only worth running if it gets stacked with an M or L on the same van trip. Decision rule: never accept a standalone S move that doesn't cluster with another booking in the same building or within 2km.

### Daily P&L target (peak week)

- 2 movers + 1 van, 9-hour day, realistic cap = **4 moves/day** with 30-min buffers.
- Ideal mix per day: 2× L + 1× M + 1× S = €89+89+59+39 = **€276 revenue, ~€105 margin**.
- Daily breakeven (van + 8h second mover + fuel): **€~155 revenue** → 2 paid Ms or 1 L + 1 M.
- Peak window = 25 days × €105 = **€2,625 potential margin if calendar saturates**. Cap on revenue at this crew size: ~€7,000.

**Implication:** the prize for getting this right is real but bounded. Don't over-engineer for €7k topline. Keep the stack manual and cheap.

### Pricing sensitivity check

Test in week 1 by quoting **2 of the 9 leads at +€10** (S→49, M→69). If they convert at the same rate, raise published pricing for week 2. If they push back, hold the line. This is a 2-data-point A/B but better than no signal.

---

## 2. Capacity Model — what can actually be delivered

Hard constraint: **2 movers, 1 van, daily 09:00–18:00 window.**

| Move type | Realistic duration door-to-door | Daily cap (solo crew) |
|---|---|---|
| S (single trip, ≤8 boxes) | 75 min including drive | 6 |
| M (1 trip, small furniture) | 105 min | 4 |
| L (1-2 trips, full apt) | 150 min | 3 |

**Mixed-mode practical cap: 4 moves/day.** Anything beyond requires a second van + crew (defer to post-July).

Cluster moves by source building to compress drive time:
- Xior morning block (09:00–12:00) — 2 moves
- Hatta / Social Hub midday (13:00–16:00) — 2 moves
- 16:00–18:00 reserved for overflow / late starts

**Booking rule:** never accept a 5th move on the same day. The 5th is where injuries, breakages, and refunds happen. Better to upsell to the next available day with a "we want to do your move right" framing.

---

## 3. Part A — The 9 Leads (today, Wed May 21)

Treat these as the highest-EV conversion attempts available. The funnel has zero traffic loss baked in if they all convert — they already self-identified.

### A1. Triage before mass email

Don't blast a single template. Spend 10 minutes scoring each lead:

| Signal | Score |
|---|---|
| Move-out date within Jun 13 – Jul 7 | +3 |
| Building named is one of: Xior, Hatta, Social Hub, OurDomain | +2 |
| Service chosen = full move (not storage-only) | +2 |
| Submitted within last 14 days | +2 |
| Filled name + email + building (vs. minimum fields) | +1 |

**Tier A (≥7 points)**: send personalized email + Stripe link within 1h. Follow up by WhatsApp same day if reply doesn't come in 24h.
**Tier B (4–6)**: send standard template + Stripe link.
**Tier C (≤3)**: send re-engagement only (no Stripe link upfront; ask if they're still moving first).

### A2. Cheat sheet — keep open while writing emails

- **S — solo studio / single load**: €39 (1 mover, 1 van trip, ≤90 min, ≤8 boxes + suitcases)
- **M — small room**: €59 (2 movers, 1 trip, ≤105 min, ≤15 boxes + small furniture)
- **L — big haul / shared apt**: €89 (2 movers, 1–2 trips, ≤150 min)
- Referral: −€10 each side, max 1 referral per booking
- Outside 8km radius from Rotterdam centre: +€0.50/km (quote manually, not on site)
- Same-day booking surcharge: +€15 (defends margin against rush jobs)
- Cancellation: ≥24h = full refund. <24h = no refund (publish on Pricing section)

### A3. First-touch template (Tier A/B)

Subject: `your MOOV slot — [moveout-date] confirmation + price`

```
hey [name],

thanks for signing up via [building] — got you flagged for [moveout-date].

based on what you wrote, you're looking at our [S/M/L] tier — €[39/59/89] all-in.
that's pickup + transport + drop-off, [1/2] movers, fully insured, no surprise fees.

we hold the slot the moment you pay. iDEAL/card link:
👉 [STRIPE PAYMENT LINK]

what happens next:
  1. you get a calendar invite with your arrival window
  2. day-before, WhatsApp confirmation
  3. on the day, we show up, move you, you're done

slots for week of jun 13 are filling — happy to bump you to a different
day if [moveout-date] doesn't work, just reply.

ps — refer a friend, you both save €10. send them:
   movingrotterdam.nl/?ref=[name]

— dien, MOOV
```

### A4. Tier C re-engagement (no link, soft re-open)

Subject: `still moving out of [building]?`

```
hey [name] — dien from MOOV.

quick one — you signed up a while back when we were still in beta.
we're live now and taking bookings for the jun 13 → jul 7 window.

still planning a move? reply and I'll send a tier quote in 5 min.

— dien
```

### A5. Follow-up cadence (D+0 today, D+2 Fri, D+5 Mon)

Track in a Google Sheet — columns: `name | email | tier | sent_d0 | replied | paid | sent_d2 | sent_d5 | move_date | notes`.

**D+2 nudge (Fri May 23):**

```
hey [name] — quick check, did the slot for [date] still fit?
holding it 'til Monday but want to release it if you've sorted other plans.

— dien
```

**D+5 final (Mon May 26):**

```
hey [name] — releasing your jun [date] slot tonight unless I hear from you.
no pressure. if plans changed, just reply N and we'll free it up.

if you still want it: 👉 [STRIPE LINK]

— dien
```

### A6. Success thresholds (decision points)

- ≥4/9 paid by **Wed May 28** → funnel works. Greenlight Part C marketing spend.
- 2–3/9 paid → funnel partly works. Diagnose drop-off (price? slot timing? trust?) before scaling.
- ≤1/9 paid → funnel is broken. Stop. Hard reset on copy, pricing, or trust signals. Do not spend the €50 Meta budget.

---

## 4. Part B — Operational Stack (must be done by Sun May 25)

Goal: cold lead → paid booking → completed move with zero manual chase beyond the WhatsApp confirmations.

### B1. Publish pricing on the site (highest-conversion change, today)

Add a **Pricing** section between the form section (~line 660) and the flyer strip (~line 787) in `/Users/student/Desktop/Moov Rotterdam/index.html`. Three cards:

```
S — €39
"1 person, single load (≤8 boxes + suitcases). Studio mover special."

M — €59
"small room, 2-mover crew. ≤15 boxes + small furniture."

L — €89
"big haul, shared apt, lots of stuff. ≤2 hours, 2 movers."
```

Below the cards, single line:
`+€0.50/km past 8km centre · referral −€10 both sides · cancellation ≥24h = full refund · zero surprise fees`

**Also**: Step 2 of the multi-step form currently shows "Full move / Storage / Both" — swap to "S / M / L" radio set (storage tiers already "Coming Soon", so this is a clean swap). Update post-submit micro-copy to match the new autoresponder body.

### B2. Stripe Payment Links setup

In Stripe dashboard:

1. Create 3 products: `MOOV — S tier (€39)`, `MOOV — M tier (€59)`, `MOOV — L tier (€89)`.
2. Generate Payment Link for each. Enable **iDEAL + card**. Currency EUR. Statement descriptor: `MOOV Rotterdam`.
3. Create 3 referral-discount variants: `MOOV S — referral (€29)`, etc. Don't link these publicly — send only after verifying referral via email/WA.
4. Stripe webhook → Zapier (or Make.com free tier) → Google Sheet `paid` column auto-update. Setup time: ~10 min. Cost: €0 on Stripe free tier.

**Why not Tikkie:** Tikkie requires manual link generation per transaction and has no webhook. Stripe Payment Links are reusable, work for any amount, and the iDEAL support is universal among NL students. Decision: locked.

**Why not deposit + balance:** SetupIntent + saved card + scheduled charge = 1–2 days of engineering for a marginal UX gain. Full upfront is correct for a 2-week window with ≤30 bookings.

### B3. Confirmation → calendar → reminder loop (manual, by design)

Replace the current "we'll email you within 24h" stub. The full loop:

1. **Form submit → Formspree autoresponder** (free tier, flip on in settings):
   ```
   got you. dien will send your tier quote + payment link within 4h.
   urgent? WhatsApp +31 [number].
   ```

2. **Manual Stripe quote email** (within 4h of submit): use template from A3.

3. **After Stripe payment → manual Google Calendar invite** within 1h, template:
   ```
   Title: MOOV — [name] move from [pickup] to [dropoff]
   Time: [date] [arrival_window, 90-min block]
   Location: [pickup address]
   Description:
     hey [name] — confirming your move. arrival window above.
     we'll WhatsApp you the night before with a tighter ETA.
     anything fragile or oversized to flag now? just reply.
     — dien
   ```

4. **Day-before WhatsApp reminder** (saved template):
   ```
   MOOV here — confirming [arrival window] tomorrow at [pickup].
   reply C to confirm or N if anything changed. — dien
   ```

5. **Day-of "we're rolling" ping** (10 min before ETA):
   ```
   on our way — 10 min ETA. lift code or door instructions?
   ```

6. **Post-move ask** (within 2h of completion):
   ```
   hey — done? rate us with 1 click: [Google review link]
   tag @moovrotterdam on IG = €5 back via iDEAL.
   ```

**Why manual:** at ≤30 bookings, building Cal.com / Calendly / Twilio automation costs 2 days. Manual takes ~3 min per booking. Save the engineering for post-July when volume justifies it.

### B4. Day-of logistics SOP

**Night before:**
- Book van: Bauhaus, 9am pickup, single half-day or full-day based on calendar.
- Print/screenshot day's roster: order by time, source building, dropoff, customer phone.
- Confirm second mover availability via WhatsApp by 20:00.
- Build Google My Maps day-route, share link with second mover.

**Morning of:**
- Van pickup 08:30, fuel + dolly + 2 furniture straps + 1 roll tape + tarp.
- WhatsApp ping all customers their tighter ETA window.

**Per move:**
- Photo of pickup spot pre-move (insurance + dispute defense).
- Photo of dropoff post-move.
- 30-second customer signoff: "all good, anything broken?" Note in sheet.

**Insurance / liability** (publish in confirmation email + Pricing section):
- Max liability €500/move.
- Exclusions: electronics, jewelry, fragile items not packed by us.
- Confirm Bauhaus rental includes basic third-party liability — get it in writing before first move.

**Failure modes:**
- Van breakdown → backup is Sixt (have account pre-registered with payment card on file).
- Second mover no-show → reschedule customer with 50% discount on rebooked slot. Don't try to solo an L.
- Lift broken at building → carry up + add 30 min buffer, no surcharge first time, document.

### B5. What we are explicitly NOT building this window

- No user accounts / login
- No admin dashboard
- No Cal.com / Calendly embed (manual GCal invites)
- No storage tier launch (capture interest only behind "Coming Soon")
- No mobile app
- No CRM (Google Sheet IS the CRM)
- No SMS — WhatsApp only
- No multi-city expansion

Anyone proposing these gets the YAGNI hammer until paid bookings ≥50/week.

---

## 5. Part C — 2-Week Marketing Plan

Budget envelope: **€100–150**. Strategy: hyperlocal physical saturation + high-cadence IG/TikTok + trojan-horse partnerships. No paid ads until funnel converts ≥30%.

### Budget allocation (€140 baseline)

| Item | Cost | Why |
|---|---|---|
| 1000 DL flyers reprint (Drukwerkdeal) | €35 | v4 designs already proven on flyer round 1 |
| 200 vinyl stickers (Sticker Mule student deal) | €40 | High-density placement campus + dorms |
| Meta ad reserve (lookalike + EUR radius) | €50 | **Locked behind funnel ≥30% conversion gate** |
| Pizza/snacks for Xior lobby pop-up | €15 | Sat May 24 event hook |
| **Total** | **€140** | |

If Meta budget is killed (conversion <30%), redirect €50 → second sticker batch (200 more) + one micro-influencer reel (€20–30).

### Week 1 (May 21 → 27) — Seed & Saturate

**Wed May 21 (today)** — 3h block
- [ ] Triage + send 9 first-touch emails (Part A1–A3)
- [ ] Order flyer reprint (Drukwerkdeal, 1000 DL, v4 design)
- [ ] Order sticker batch (Sticker Mule, 200 die-cut)
- [ ] Publish Pricing section on site (Part B1)
- [ ] Create Stripe Payment Links (Part B2)
- [ ] Turn on Formspree autoresponder (Part B3.1)
- [ ] Set up Google Sheet "MOOV CRM" with lead tracker schema

**Thu May 22** — 45 min
- [ ] IG launch reel: 60s founder-to-camera, no filter. "hi we're MOOV, here's what we do, here's what it costs, slots filling."
- [ ] Reply to any lead responses from Wed

**Fri May 23** — 45 min
- [ ] D+2 follow-up to non-responders from Wed batch
- [ ] IG reel #2 (POV: move from box to van)
- [ ] Email RSM/EUR student associations (ESN Rotterdam, In Duplo, STAR) — 10% off code for newsletter mention

**Sat May 24 — Xior lobby pop-up (hero moment)** — 4h block
- [ ] 13:00–16:00 at Xior main lobby
- [ ] Pizza box (€15 budget), MOOV-branded box wrap (use mascot from `assets/mascots/`)
- [ ] QR code → site, sticker giveaway
- [ ] Soft pitch: "scan, sign up, save €10 with your roommate"
- [ ] **Capture content for IG**: short reel + 3–5 story slides during the event

**Sun May 25** — 1h
- [ ] Recap reel from pop-up
- [ ] Story poll: "tag 2 friends who hate moving"
- [ ] TikTok mirror of week-1 IG reels (post 3–4 at 21:00–23:00 NL peak)
- [ ] Flyers arrive: sort into 4 batches by neighborhood

**Mon May 26** — 45 min
- [ ] D+5 final nudge to remaining 9-lead non-responders
- [ ] Pull metrics dashboard. **Decision gate**: ≥30% paid conversion?
   - Yes → greenlight Meta budget for Wk2
   - No → diagnose (price? slot? trust signals?) before spending

**Tue May 27** — 45 min
- [ ] Dorm sweep round 1: Xior, Hatta, Social Hub. Floor-by-floor. Flyers under doors where allowed; stickers in common areas (laundry, bike racks, elevators).

### Week 2 (May 28 → Jun 3) — Convert

**Wed May 28** — 45 min
- [ ] Post-exam-prep content: V1 flyer ("you only get so many Rotterdam weekends") as IG carousel
- [ ] If greenlit: launch Meta ad, €50 budget over 5 days, lookalike from signups, 3km from EUR campus, age 18–26

**Thu–Fri May 29–30** — 45 min/day
- [ ] WhatsApp/Telegram outreach (admin permission first):
  - RSM exchange WA chains
  - EUR international student Telegrams
  - Erasmus Buddy program chats
- [ ] One value-add message per group max. Pattern: "hey, MOOV is doing student-rate moves jun 13 – jul 7, €39 starting, link if useful." Not spam.

**Sat May 31** — 45 min
- [ ] "X slots left" scarcity story (real number from sheet)
- [ ] Email 9-lead non-payers final reminder

**Sun Jun 1** — exams end 🎉. 30 min only
- [ ] Recap week, prep week 3 (post-sprint, pre-peak)

**Mon Jun 2 – Wed Jun 3** — 2h/day
- [ ] Second dorm sweep (refresh stickers + flyers)
- [ ] Daily IG reel: testimonial (if first move done) or price card
- [ ] Referral boost: "first 5 paid referrals this week = €15 off both sides" (vs. standard €10)

### Content pillars (rotate daily, never same theme back-to-back)

1. POV/day-in-life — most-saved format with students
2. Meme / relatable pain — repurpose V1/V2 flyer copy
3. Before/after — empty room → full van → empty van → done
4. Testimonial — single satisfied customer, vertical
5. BTS — flyer prep, sticker placement, founder running around
6. Price card — clean S/M/L breakdown, swipeable
7. Process explainer — "here's exactly what happens on move day"

### Tactical menu (deploy where they fit)

- Library bathroom flyers (captive attention, low competition)
- "Move me" referral cards: 5 per paying customer with their referral name
- Bike rack stickers at EUR campus
- Tag every customer on IG, ask re-share. Hashtag `#moovrotterdam`
- 1 micro-influencer reel (1k–10k Rotterdam student creator), budget €0–30 — most will do for a free move
- Late-night posting (21:00–23:00 NL student peak)

### Metrics dashboard (update daily, Google Sheet)

**Lagging (outcomes):**
| Metric | Baseline | Wk1 target | Wk2 target |
|---|---|---|---|
| Paid bookings | 0 | 8 | 25 |
| Revenue | €0 | €450 | €1,500 |
| Conversion (signup → paid) | unknown | 40% | 50% |
| Referral codes used | 0 | 2 | 8 |

**Leading (activity):**
| Metric | Wk1 target | Wk2 target |
|---|---|---|
| Form signups/day | 5 | 10 |
| IG reels posted | 5 | 6 |
| IG followers | +50 | +150 |
| WhatsApp groups posted in | 0 | 5 |

**Kill switches:**
- Wk1 paid conversion <30% → no Meta spend. Diagnose funnel first.
- Wk1 signups <20 total → marketing isn't reaching, double dorm sweep, skip ad spend.
- Any move with damage claim → pause new bookings 24h, write incident note, adjust SOP.

---

## 6. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| 9 leads have all moved on (cold) | Med | High | Triage Tier C separately; soft re-engagement, not hard sell |
| Stripe iDEAL setup delays | Low | High | Backup: Tikkie manual links (slower but live in 5 min) |
| Van unavailable on peak day | Med | High | Pre-register Sixt account as backup before Jun 13 |
| Second mover bails | Med | High | Identify a 3rd person (friend) as standby for peak week |
| Damage claim mid-sprint | Low | High | Photo SOP every move; €500 liability cap in writing |
| Owner exam crunch eats sprint time | High | Med | Calendar-block the daily 45 min; treat as non-negotiable |
| Meta ad gets disapproved (auth issues) | Med | Low | If blocked, redirect to organic only — don't fight the platform |
| Pricing too low → margin trap | Med | Med | Run +€10 A/B on 2 leads in week 1 |
| Pricing too high → no signups | Med | High | Watch Wk1 signup rate; if <3/day post-launch, drop S/M €5 each |
| Building bans flyer distribution | Med | Low | Stickers in common areas (less policed); guerrilla dorm sweep evening hours |

---

## 7. Decision Rules (for ambiguous calls during the sprint)

When in doubt, apply these — don't re-deliberate:

- **Quote ambiguity (between S and M, or M and L):** quote up. Easier to discount on the spot than to swallow margin loss.
- **Same-day request:** quote +€15 surcharge. If they balk, hold the line. Same-day disrupts existing schedule.
- **Out-of-radius (>15km):** decline politely. Refer to a generic mover. Not worth the van time.
- **Stuff that exceeds tier (mid-move discovery of extra furniture):** charge tier upgrade on the spot (S→M €20, M→L €30), pay link via WhatsApp. Don't eat it.
- **Customer wants to pay cash on day:** decline. Stripe link only. The policy IS the moat against day-of chase.
- **IG / TikTok content with no time to film:** post a price card carousel. Always better than no post.
- **Pop-up gets <10 signups Sat May 24:** don't repeat the format. Pivot to dorm-sweep doubling instead.

---

## 8. Critical Files & Resources

**To edit:**
- `/Users/student/Desktop/Moov Rotterdam/index.html` — add Pricing section (~line 660), swap Step 2 form options (Full move/Storage/Both → S/M/L radios), update post-submit micro-copy to match autoresponder
- `/Users/student/Desktop/Moov Rotterdam/copy.html` — 5 flyer designs ready for reprint; stickers derived from V2/V3 (square crop)

**To set up (external):**
- Formspree dashboard — turn on autoresponder + set body
- Stripe Dashboard — 3 Payment Links + 3 referral-discount variants
- Zapier (or Make) — Stripe webhook → Google Sheet
- Google Sheet "MOOV CRM" (new) — schema in §3.A5
- Google My Maps "MOOV routes" (new) — daily routing
- WhatsApp Business templates — 3 saved (day-before, on-route, post-move)
- Sixt account (backup van) — register before Jun 10

**Reusable assets:**
- Flyers v1–v5 in `copy.html` — directly reprintable
- IG/website QR codes in `assets/qr-codes/`
- Cardboard box mascot in `assets/mascots/` — sticker art base
- v4c, v4d flyer PNGs in `assets/flyers/` — production rotation

---

## 9. End-to-End Verification (run before scaling traffic)

Execute in this exact order. Each step must pass before the next.

1. **Funnel test** — submit a test signup on movingrotterdam.nl from a personal email. Pass = Formspree autoresponder fires within 30s, body matches B3.1.
2. **Pricing visibility test** — open the site on iPhone Safari + Android Chrome. Pass = Pricing cards render above the fold of the scroll-to section.
3. **Payment test** — open S-tier Stripe link from phone, complete iDEAL with a €1 test product. Pass = Stripe receipt arrives + Zapier → Sheet `paid` column updates within 60s.
4. **Calendar invite test** — send manual GCal invite to a test email. Pass = invite renders cleanly on Gmail mobile, arrival window phrasing is clear.
5. **First-touch email test** — send Part A3 template to a personal email. Pass = reads naturally on mobile, no broken links, referral URL works.
6. **Day-of SOP dry run** — walk the SOP mentally with the second mover, on WhatsApp or in person. Pass = both can recite the per-move photo + signoff steps.
7. **9-lead recovery checkpoint** (Wed May 28) — ≥4/9 paid = funnel works, scale. <2/9 = stop, diagnose.
8. **Wk1 conversion gate** (Mon May 26) — ≥30% paid conversion across all signups = greenlight Meta budget. Below = redirect spend.

---

## 10. Time Budget (exam-period reality check)

| Date | Block | Focus |
|---|---|---|
| Wed May 21 | 3h | Lead triage + ops setup (heaviest day) |
| Thu–Fri May 22–23 | 45 min/day | Reels, replies, follow-ups |
| Sat May 24 | 4h | Xior pop-up + content |
| Sun May 25 | 1h | Recap, flyer sort |
| Mon May 26 | 45 min | D+5 nudge + conversion gate decision |
| Tue May 27 | 45 min | Dorm sweep |
| Wed–Fri May 28–30 | 45 min/day | Meta launch (if greenlit), WA outreach |
| Sat May 31 | 45 min | Scarcity push, final lead nudge |
| Sun Jun 1 | 30 min | Recap, exam celebration 🎉 |
| Mon Jun 2 | 2h | Dorm sweep round 2 |
| Tue–Wed Jun 3 | 2h/day | Pre-peak re-engagement push |

**Total founder hours in sprint: ~21h over 14 days.** That's the budget. Everything not in the table is overflow and must be cut.

After Jun 1: full court press for move execution week of Jun 13.

---

## 11. Definition of Done (sprint end, Jun 3)

Sprint succeeds if **all** are true:

- [ ] ≥15 paid bookings on the calendar for Jun 13 – Jul 7 window
- [ ] Pricing live on site for ≥10 days
- [ ] Stripe + Zapier + Sheet pipeline working end-to-end with zero manual data entry
- [ ] At least 1 testimonial captured on video
- [ ] At least 2 referrals used (proves loop works)
- [ ] €0 overspend (≤€150 total)
- [ ] Owner did not skip an exam study block for MOOV work

Stretch (would be exceptional):
- [ ] ≥25 paid bookings on calendar
- [ ] First press / association partnership confirmed
- [ ] IG ≥250 followers
