# Target Audience & User Personas

**Document ID:** DOC-03  
**Status:** Draft for Product Owner Review  
**Version:** 1.0  
**Owner:** UX Research & Product Strategy  
**Last updated:** 2026-12-11  
**Supporting Documents:** [PERSONA_COMPARISON_MATRIX.md](./PERSONA_COMPARISON_MATRIX.md) | [JTBD_AND_USER_NEEDS.md](./JTBD_AND_USER_NEEDS.md) | [USER_RESEARCH_VALIDATION_PLAN.md](./USER_RESEARCH_VALIDATION_PLAN.md) | [PERSONA_ASSUMPTIONS_REGISTER.md](./PERSONA_ASSUMPTIONS_REGISTER.md)  
**Upstream Baselines:** [DOC-01 Product Vision](../01-product-vision/README.md) (`PD-001` pending) | [DOC-02 Market Research](../02-market-research/README.md) (`PD-002` pending) | [SOURCES.md](../research/SOURCES.md)

> **Evidence & Persona Honesty Notice:** Personas in this document are **research hypotheses**—analytical tools to guide UX, accessibility, and requirements engineering—not verified real-world customers. No interviews, surveys, user quotes, or demographic statistics have been fabricated. Findings are explicitly tagged as **Research-backed finding**, **Product inference**, **Persona hypothesis**, or **Unanswered question**.

---

## SECTION 01 — Audience Research Executive Summary

Audience research translates Wellness Companion's product vision (`DOC-01`) and market intelligence (`DOC-02`) into concrete human needs, behavioral constraints, and design requirements before writing the Software Requirements Specification (`DOC-04`).

- **What existing research tells us:**
  - *Research-backed finding:* Users without smartwatches already rely on phone-first pedometers and water apps, but face ad overload, aggressive subscription paywalls, forced cloud accounts (Fitbit/Google Health, Samsung Health), and erratic camera PPG readings (`SRC-002`, `SRC-003`, `SRC-015`, `SRC-016`).
  - *Research-backed finding:* High mHealth abandonment is driven by notification fatigue ("app fatigue"), high manual data-entry burden, lack of unobtrusiveness, and privacy fears (`SRC-021`).
  - *Research-backed finding:* Older adults and users with visual/motor impairments face perceptual, motor, and cognitive barriers when apps use small touch targets, deep menus, or non-scalable text (`SRC-019`, `SRC-020`).
  - *Research-backed finding:* In Pakistan, budget and mid-range Android devices dominate local handset assembly (~84–85%), making low-resource offline reliability critical (`SRC-018`).
- **MVP Audience Strategy:** Focus Release 1 MVP design on **everyday, wearable-free Android smartphone users seeking low-friction hydration, step tracking, and gentle routines without ads, accounts, or complexity**—while engineering accessibility (48dp+ targets, font scaling, TalkBack semantics, plain language) as a baseline for all users.
- **Assumptions requiring validation:** Whether a combined multi-habit app retains users better than single-purpose utilities, how users interpret gated camera PPG estimates, and English vs. Urdu language expectations in Pakistan.

---

## SECTION 02 — Total Potential Audience and Market Scope

*(No market-size numbers are invented. Tiers narrow from broad possibility to MVP design focus.)*

1. **Broad Potential Audience:** All Android (and future iOS) smartphone users who care about everyday movement, hydration, or preventive routines. *Not all smartphone users are realistic customers* (e.g., dedicated athletes with Garmin/Apple Watch ecosystems or users requiring clinical/medical monitoring are poorly served by a phone-only wellness app).
2. **Addressable Audience:** Smartphone users who do **not** own or wear a smartwatch daily, prefer free/ad-free tools over subscriptions, dislike mandatory cloud accounts, or need simpler/offline-capable wellness tracking.
3. **Initial Target Audience:** Android smartphone users (Pakistan + international English-speaking users, subject to `PD-002` approval) experiencing fragmented habit apps, ad/subscription fatigue, or inconsistent daily routines.
4. **MVP Priority Audience:** **Everyday wearable-free Android users** who want quick water logging, passive phone step counting, non-intrusive reminders, and a simple daily check-in in an offline-first, zero-login app.

---

## SECTION 03 — Audience Segmentation

*(Age is not used as a proxy for technical ability; segments are defined by behavior, goals, and constraints.)*

| Segment | Description & Goals | Frustrations | Relevant Features | Expected Frequency | Accessibility Considerations | Adoption Barriers | Value & Evidence Level | Priority |
|---|---|---|---|---|---|---|---|---|
| **1. Wearable-free everyday users** | Smartphone-only users wanting steps, water, and occasional pulse checks without buying hardware | Excluded by wearable-centric apps; confused by watch-only metrics | Steps, Hydration, Check-in, Gated PPG (if validated) | Daily | Clear phone-placement & sensor-limit explanations | Phone left on desk undercounts steps | High (`DOC-02`, *Research-backed*) | **MVP** |
| **2. Desk-based professionals & students** | People sitting for long study/work blocks who forget water and movement breaks | Notification fatigue; guilt-tripping apps; subscriptions | Hydration + quiet hours, Sedentary reminders, Eye-strain (R2) | Multiple quick taps/day | Unobtrusive alerts, snooze/dismiss, high-contrast cards | OEM battery savers killing alerts; distraction | High (`SRC-016`, `SRC-021`, *Product inference*) | **MVP** |
| **3. Privacy & account-averse users** | Users refusing mandatory logins, ad SDKs, or cloud health profiling | Forced Google/Samsung accounts; ad trackers; opaque policies | Offline SQLite, No account, Data export/delete | Daily / Weekly | Plain-language permission & privacy controls | Skepticism of camera/motion permissions | High (`SRC-003`, `SRC-016`, *Research-backed*) | **MVP** |
| **4. Budget-conscious Android users** | Users on budget/mid-range Android devices avoiding subscriptions and heavy data use | Paywalled basics, banner ads, heavy battery/RAM drain | Free/ad-free core, Offline-first, Hardware step sensor | Daily | Responsive layouts on smaller screens; low data usage | Low-end device sensor absence or RAM limits | High (`SRC-018`, `SRC-015`, *Research-backed*) | **MVP** |
| **5. Users preferring simple interfaces (incl. many older adults)** | Users wanting calm, readable layouts without athletic jargon or AI clutter | Tiny fonts, complex charts, deep menus, accidental taps | Home cards, Font scaling, Medication (R2), PDF (R2) | Daily | 48dp+ targets, nonlinear font scaling, TalkBack, flat navigation | Digital anxiety; fear of breaking settings | High (`SRC-019`, `SRC-020`, *Research-backed*) | **MVP** (UX baseline) / **R2** (Meds/PDF) |
| **6. Routine & medication managers** | Users managing daily vitamins/medications and preparing checkup notes | Fragmented pill/water apps; paywalled med limits (Medisafe) | Medication reminders (R2), PDF reports (R2), Check-in | Daily | Unambiguous schedule labels, non-color status cues | Risk of missed critical doses if OS kills alarms | Medium-High (`SRC-012`, *Product inference*) | **Later Release (R2)** |
| **7. Wellness-trend & pulse-curious users** | Users wanting resting pulse patterns and sleep/energy correlations | Erratic camera PPG readings; opaque HRV/stress scores | Gated Camera PPG, Resting pulse trends (R2), Correlations (R2) | Weekly / Spot-check | Steady-hand guidance + clear "Estimate" disclaimers | Misinterpreting estimates as medical diagnosis | Medium (`SRC-016`, *Product inference*) | **Gated / R2** |

---

## SECTION 04 — Primary, Secondary and Tertiary Audiences

- **Primary Audience (Drives MVP UX & Scope):** **Everyday wearable-free Android users (including desk workers, students, and budget/privacy-conscious users)** who want simple daily movement, hydration, and gentle reminders without accounts, ads, or subscriptions. *Justification:* Directly addresses `GAP-01` and `GAP-02` (`DOC-02`), relies on high-confidence offline capabilities, and avoids blocking MVP on high-risk R&D.
- **Secondary Audience (Served by MVP Architecture Without Expanding Scope):** **Users with accessibility needs and older adults preferring calm, readable interfaces**, plus **limited-connectivity users**. *Justification:* Designing 48dp+ targets, font scaling, TalkBack labels, and offline SQLite from Day 1 benefits everyone and satisfies `ENGINEERING_STANDARDS.md` without adding feature bloat.
- **Tertiary Audience (Future Releases 2–3):** **Medication/vitamin trackers, eye-strain break seekers, doctor-report sharers (R2), and Health Connect / Apple Health / multilingual users (R3)**. *Justification:* Requires additional reliability safeguards, PDF generation, or platform integrations deferred in `DOC-01` and `DOC-02`.

---

## SECTION 05 — Geographic Audience Considerations

*(Pending `PD-002`: dual-track English Google Play launch in Pakistan + International.)*

- **Pakistan Context:** Locally assembled budget/mid-range Android devices dominate (~84–85%), with expanding 3G/4G broadband (`SRC-018`). *Product inference:* Offline-first local SQLite, small APK size, and graceful handling of missing hardware step sensors are essential. English works for many urban/student users, while Urdu localization is deferred to Release 3 (`PD-006`)—requiring primary local research to verify language barriers.
- **International English-Speaking Context:** High sensitivity to subscription fatigue, ad-free trust, and Google Play Data Safety transparency (`SRC-015`, `SRC-016`).
- **Units, Timing & Culture:** Support both metric (`ml`, `km`) and US customary (`oz`, `mi`) units; support flexible quiet hours and user-defined schedules (accommodating varied workweeks, shift work, or fasting/meal rhythms without assuming a single cultural schedule).

---

## SECTION 06 — Detailed User Personas (7 Personas)

> All 7 personas below are **Persona Hypotheses** derived from `DOC-01`, `DOC-02`, and `SRC-018`–`SRC-021`. They require validation via `USER_RESEARCH_VALIDATION_PLAN.md`.

### Persona P-01: Hamza — The Desk-Bound Early-Career Professional
- **Summary:** Android user working long hours at a computer who forgets to drink water and sit-breaks until evening fatigue sets in.
- **Age range:** Mid-20s to mid-30s (illustrative).
- **Context & routine:** Commutes or works remotely; phone stays on desk during work blocks and in pocket during errands.
- **Goals:** Drink water consistently during workdays; break up 2–3 hour sitting blocks; get a quick daily snapshot without managing 3 apps.
- **Needs:** 1–2 tap water logging, quiet-hours reminders, gentle sedentary prompts, clean dashboard.
- **Frustrations:** Ad-heavy water apps, aggressive notifications during meetings, complex athletic dashboards.
- **Workarounds:** Sticky notes on monitor, setting generic phone alarms.
- **Smartphone & connectivity:** Mid-range Android; reliable Wi-Fi at work/home, intermittent mobile data in transit.
- **Privacy & accessibility:** Dislikes creating accounts for simple utilities; prefers scannable cards and quick snooze.
- **Motivation / Drop-off risks:** Uses app for 1-tap simplicity; quits if reminders nag during quiet hours or battery-savers kill alerts.
- **Most relevant features:** Hydration logging & reminders, Sedentary reminders, Daily dashboard, Steps. *(Not important now: Medication reminders, Cloud sync.)*
- **Scenario:** At 11:30 AM, a quiet-hours-aware gentle notification reminds Hamza to drink water; he taps "+250 ml" in two seconds and sees his daily ring update.
- **Product opportunities:** Quick-action notification buttons; clear OEM battery-optimization setup tip.
- **Evidence level:** *Product inference + Persona hypothesis* (`DOC-02` Gaps `GAP-01`, `GAP-04`).

### Persona P-02: Ayesha — The University Student Building Everyday Habits
- **Summary:** Budget-conscious student without a smartwatch who wants free, calm habit tracking for walking, water, and sleep/energy reflection.
- **Age range:** Late teens to early 20s (illustrative).
- **Context & routine:** Irregular class/study schedule; walks across campus; studies late.
- **Goals:** Hit a realistic daily step and water goal; notice how short sleep affects next-day energy; spend zero money.
- **Needs:** Completely free and ad-free tools, flexible reminder windows, fast evening check-in (< 30s).
- **Frustrations:** Paywalled charts in free apps, guilt-tripping streaks, heavy apps draining battery between classes.
- **Workarounds:** Built-in phone pedometer or abandoning apps after free trials expire.
- **Smartphone & connectivity:** Budget/mid-range Android; switches between campus Wi-Fi and limited mobile data.
- **Privacy & accessibility:** Prefers no-login setup; values dark/warm calm surfaces and plain language.
- **Motivation / Drop-off risks:** Attracted by "free, no ads, no smartwatch"; quits if onboarding is tedious or step count drains battery.
- **Most relevant features:** Steps, Hydration, Wellness check-in (sleep/energy), Basic history. *(Not important: Wearable sync.)*
- **Scenario:** Before bed, Ayesha logs 6 hours of sleep and "moderate" energy in 20 seconds and checks her campus step total offline.
- **Product opportunities:** Zero-login onboarding; forgiving, adjustable daily goals.
- **Evidence level:** *Persona hypothesis* (`SRC-007`, `SRC-015`, `SRC-021`).

### Persona P-03: Tariq — The Privacy-First, Account-Averse User
- **Summary:** Technically aware user who refuses cloud health accounts, ad SDKs, and opaque data-sharing policies.
- **Age range:** Any adult age (illustrative).
- **Context & routine:** Uses Android with strict permission hygiene; avoids Google/Samsung account sign-ins for personal logs.
- **Goals:** Track steps, hydration, and personal notes entirely on-device with full export/deletion control.
- **Needs:** Local SQLite persistence, zero network requirement, transparent permission rationales, verified "Delete All Data".
- **Frustrations:** Mandatory Google/Samsung accounts (`SRC-002`, `SRC-003`), camera/location permission grabs, hidden analytics.
- **Workarounds:** Spreadsheets, plain notes apps, or avoiding health apps entirely.
- **Smartphone & connectivity:** Mid-to-high-end Android; intentionally restricts background network access for apps.
- **Privacy & accessibility:** Highest sensitivity—reads privacy notes and Data Safety labels before installing.
- **Motivation / Drop-off risks:** Installs because of offline-first + no-account + export/delete; uninstalls immediately if forced to sign in or sees unexpected permissions.
- **Most relevant features:** Local storage, Data export/delete, Steps, Hydration, Check-ins. *(Not important: Cloud sync.)*
- **Scenario:** Tariq inspects the onboarding privacy summary, declines optional camera access until needed, and tracks steps/water offline for months, exporting a local JSON/CSV backup periodically.
- **Product opportunities:** Transparent on-device-only architecture and Data Safety clarity.
- **Evidence level:** *Research-backed inference + Persona hypothesis* (`SRC-003`, `SRC-016`, `SRC-021`).

### Persona P-04: Mrs. Siddiqui — The Older Adult Seeking Clarity and Simplicity
- **Summary:** User who values large readable text, predictable navigation, and calm language—and avoids cluttered or jargon-heavy health apps.
- **Age range:** 60+ (illustrative; not a stereotype of all older adults).
- **Context & routine:** Morning walks, regular hydration, daily vitamins/medications (future R2), and periodic doctor visits.
- **Goals:** Track daily walking and water comfortably; later, remember vitamins and bring an organized summary to appointments.
- **Needs:** Large system-scaled text, high contrast, 48dp+ touch targets, flat navigation, explicit text labels (no mystery icons), undoable actions.
- **Frustrations:** Tiny buttons, accidental taps, deep nested menus, confusing biometric jargon (`SRC-020`).
- **Workarounds:** Paper notebook for water/meds; asking family members for help with complex apps.
- **Smartphone & connectivity:** Mid-range Android; uses large system font size; mostly home Wi-Fi.
- **Privacy & accessibility:** Needs strict adherence to `SRC-019` / `SRC-020` (no clipped text at 200% scale, clear labels, TalkBack support).
- **Motivation / Drop-off risks:** Stays if the app feels calm and forgiving; abandons if text clips, menus confuse her, or she fears "breaking" something.
- **Most relevant features:** Simple Home dashboard, Hydration, Steps, History; later Medication reminders & PDF reports (R2). *(Not important: Complex correlations.)*
- **Scenario:** On a morning walk, her phone counts steps passively; at home, large clearly labeled "+1 Glass (250 ml)" buttons let her log water without squinting or swiping.
- **Product opportunities:** Make accessibility a first-class MVP design constraint, not a future patch.
- **Evidence level:** *Research-backed* (`SRC-019`, `SRC-020`).

### Persona P-05: Bilal — The Budget-Android, Limited-Connectivity User
- **Summary:** User on an entry/mid-tier Android phone in a bandwidth-constrained or data-conscious environment.
- **Age range:** Any adult age (illustrative).
- **Context & routine:** Relies on prepaid mobile data; phone may have modest RAM/storage or lack optional sensors.
- **Goals:** Use a lightweight, reliable wellness tracker that works offline without burning data, storage, or battery.
- **Needs:** Small app footprint, 100% offline core, graceful fallback if hardware step counter is absent, zero ad-bandwidth waste.
- **Frustrations:** Apps that stall on loading spinners offline, heavy ad-video preloading, battery drain.
- **Workarounds:** Uninstalling bloated apps after a few days.
- **Smartphone & connectivity:** Locally assembled or budget Android (`SRC-018`); intermittent 3G/4G.
- **Privacy & accessibility:** Prefers straightforward English/simple wording; needs responsive layout on compact screens.
- **Motivation / Drop-off risks:** Values offline reliability and zero ads; drops off if app crashes on low RAM or shows "0 steps" without explanation on unsupported hardware.
- **Most relevant features:** Offline SQLite, Steps (with capability detection), Hydration, Check-in. *(Not important: Cloud sync.)*
- **Scenario:** Even with mobile data turned off all day, Bilal logs water, checks steps, and receives local reminders without a single loading error.
- **Product opportunities:** Capability detection + honest unsupported-sensor fallback (`modules/step-sensors`).
- **Evidence level:** *Research-backed context + Persona hypothesis* (`SRC-018`).

### Persona P-06: Sara — The Everyday Wellness & Routine Maintainer
- **Summary:** User who wants a single, calm daily check-in for movement, water, and energy—without athletic pressure or gamified guilt.
- **Age range:** Late 20s to 40s (illustrative).
- **Context & routine:** Balances household, work, and personal errands; wants gentle consistency rather than extreme fitness goals.
- **Goals:** Keep a light daily rhythm of walking, drinking water, and noting sleep/energy.
- **Needs:** Supportive non-judgmental copy, adjustable goals for busy days, unified view of daily habits.
- **Frustrations:** Fitness apps obsessed with calorie deficits, losing streaks, or wilting virtual pets (`SRC-016`).
- **Workarounds:** Switching between notes, calendar, and separate water/step apps.
- **Smartphone & connectivity:** Mid-range Android; steady home Wi-Fi.
- **Privacy & accessibility:** Appreciates calm botanical palette and minimal cognitive load.
- **Motivation / Drop-off risks:** Stays for calm emotional tone; quits if reminders feel nagging or goals feel punitive.
- **Most relevant features:** Dashboard, Hydration, Steps, Wellness check-in, Trends (R2).
- **Scenario:** On a tiring day, Sara adjusts her step goal downward without losing a "streak" and logs a quick energy note.
- **Product opportunities:** Anti-guilt, sustainable habit design (`DOC-01` philosophy).
- **Evidence level:** *Persona hypothesis* (`SRC-016`, `SRC-021`).

### Persona P-07:Kamran — The Pulse-Curious User Seeking Honest Estimates
- **Summary:** User interested in occasional resting-pulse spot checks on their phone without buying a smartwatch, who needs clear guidance and honest accuracy boundaries.
- **Age range:** 30s–50s (illustrative).
- **Context & routine:** Checks resting pulse occasionally in the morning or after light walks; has seen erratic results in ad-heavy pulse apps (`SRC-016`).
- **Goals:** Get a consistent resting-pulse estimate when calm and seated, and understand trends over time (R2) without being misled.
- **Needs:** Clear finger-placement guidance, real-time signal-quality feedback, rejection of noisy readings, explicit "Wellness Estimate — Not a Medical Device" framing.
- **Frustrations:** Apps that output random BPM numbers on a table or paywall results after a 30-second scan (`SRC-011`, `SRC-016`).
- **Workarounds:** Borrowing a family pulse oximeter or avoiding phone pulse apps.
- **Smartphone & connectivity:** Mid-to-high-end Android with rear camera + flash.
- **Privacy & accessibility:** Needs reassurance that camera frames are processed in-memory and never saved/uploaded.
- **Motivation / Drop-off risks:** Trusts the app *because* it rejects poor-quality scans; loses trust immediately if readings look fabricated or erratic.
- **Most relevant features:** Gated Camera PPG (R1 only if validated), Context tagging, Resting pulse trends (R2).
- **Scenario:** Kamran places his finger too lightly; the app says *"Signal quality insufficient — hold finger gently over camera and try again"* rather than guessing a BPM.
- **Product opportunities:** Turn strict signal-quality gating into a trust differentiator.
- **Evidence level:** *Research-backed problem + Persona hypothesis* (`SRC-016`, `DOC-02`).

---

## SECTION 07 — Persona Comparison Matrix

*(Full matrix with usage guidance in [PERSONA_COMPARISON_MATRIX.md](./PERSONA_COMPARISON_MATRIX.md).)*

| Persona ID | Primary Need | Main Frustration | Most Relevant Feature | Connectivity | Privacy | Accessibility | MVP Priority | Confidence |
|---|---|---|---|---|---|---|---|---|
| **P-01 Hamza** | Desk movement & water cues | Meeting/notification fatigue | Hydration + Sedentary reminders | Intermittent | No-account preferred | Quick-tap / snooze | **Primary** | Moderate |
| **P-02 Ayesha** | Free all-in-one habit log | Paywalls & battery drain | Steps, Hydration, Check-in | Intermittent | No-login | Low clutter, clear UI | **Primary** | Moderate |
| **P-03 Tariq** | Local-only private records | Forced cloud accounts & ads | Offline SQLite + Export/Delete | Offline-first | **Maximum** | Plain privacy labels | **Primary** | High |
| **P-04 Mrs. Siddiqui** | Readable, forgiving UI | Tiny text & deep menus | Dashboard, Hydration, Meds (R2) | Mostly Wi-Fi | Simple clarity | **Critical** (48dp+, 200% text, TalkBack) | **Secondary (UX Baseline)** | High (`SRC-019`, `SRC-020`) |
| **P-05 Bilal** | Lightweight offline reliability | Data-heavy ads & crashes | Offline Steps + Water | **Offline / Low data** | No ad trackers | Compact-screen clarity | **Primary** | Moderate-High (`SRC-018`) |
| **P-06 Sara** | Calm daily reflection | Guilt streaks & fitness pressure | Dashboard + Check-in + Goals | Wi-Fi | Calm trust | Minimal cognitive load | **Primary** | Moderate |
| **P-07 Kamran** | Honest pulse spot-checks | Erratic PPG & paywalls | Gated Camera PPG + Trends (R2) | Offline scan | In-memory camera | Clear placement guidance | **Secondary (Gated)** | Moderate (`SRC-016`) |

---

## SECTION 08 — Jobs to Be Done (JTBD)

*(Full JTBD & needs mapping in [JTBD_AND_USER_NEEDS.md](./JTBD_AND_USER_NEEDS.md).)*

1. **Movement:** *"When I'm going about my normal day without a smartwatch, I want my phone to quietly count my steps offline, so I can see how active I've been without buying extra hardware."* (`P-01`, `P-02`, `P-05`)
2. **Hydration:** *"When I get absorbed in work or study, I want gentle, quiet-hours-aware reminders and 1-tap logging, so I can stay hydrated without annoying pop-ups."* (`P-01`, `P-02`, `P-06`)
3. **Simple Routines:** *"When I want to build basic daily habits, I want one calm place for steps, water, and check-ins, so I don't have to juggle three ad-filled apps."* (`P-02`, `P-06`)
4. **Movement Breaks:** *"When I sit at a desk for hours, I want a respectful prompt to stand and stretch, so I can reduce stiffness without disrupting focus."* (`P-01`)
5. **Reviewing Habits:** *"When I'm winding down or preparing for a checkup, I want to review my sleep, energy, and habit history clearly, so I can notice personal patterns."* (`P-04`, `P-06`)
6. **Account-Free Use:** *"When I install a personal wellness app, I want to start using it immediately without creating an account, so my health routine isn't tied to a cloud profile."* (`P-03`, `P-05`)
7. **Offline Use:** *"When my mobile data is off or unstable, I want every core feature to work normally on my phone, so my tracking never stalls."* (`P-03`, `P-05`)
8. **Honest Pulse Estimates:** *"When I check my pulse with my phone camera, I want clear placement guidance and honest rejection of noisy scans, so I know it's a wellness estimate and not a medical diagnosis."* (`P-07`)

---

## SECTION 09 — User Goals, Needs and Pain Points

*(Detailed functional, emotional, and usability matrix is provided in [JTBD_AND_USER_NEEDS.md](./JTBD_AND_USER_NEEDS.md).)*  
Core synthesis: Users functionally need fast logging (<= 2 taps), reliable passive steps, and offline persistence; emotionally need calm, non-punitive feedback and privacy control; and usability-wise need flat navigation, 48dp+ targets, and scalable typography.

---

## SECTION 10 — Behavioral Patterns and Usage Context

| Time / Situation | Likely Trigger | Interaction Speed Needed | Notification / Offline Notes |
|---|---|---|---|
| **Morning routine** | Waking up, checking phone | Passive / < 10s glance | Reset daily rings locally; optional morning pulse check (`P-07`) |
| **During work / university** | Scheduled hydration/sedentary alert | **Ultra-fast (1–2 taps)** | Quiet hours & unobtrusiveness critical to prevent notification fatigue (`SRC-021`) |
| **During walking / errands** | Phone in pocket/bag | **Zero interaction (passive)** | Hardware step counter runs offline without GPS drain (`SRC-007`) |
| **Before sleeping** | Evening wind-down / check-in prompt | **< 30 seconds** | Quick energy + sleep duration + optional note; quiet hours start automatically |
| **Weekly review** | Weekend reflection / checkup prep | 1–2 min browse | Local SQLite history; R2 trends & PDF export |

*Design hypothesis:* Users disable notifications when alerts arrive during meetings/sleep or feel repetitive (`SRC-021`). Providing inline quiet hours, snooze, and easy per-category toggles prevents full app abandonment.

---

## SECTION 11 — Accessibility and Inclusive Audience Needs

Grounded in Android Accessibility Guidelines (`SRC-019`), MOLD-US / mHealth usability research (`SRC-020`), and [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md):

- **Low vision & larger text:** Use `sp`-equivalent scalable typography supporting up to 200% system scaling without fixed-height clipping; high-contrast Forest Green (`#173D32`) on Warm Off-White (`#F6F4EC`) / White (`#FFFFFF`); never rely on color alone for status.
- **Reduced motor precision:** Minimum **48dp x 48dp** touch targets with generous spacing between buttons; single-tap actions over complex swipes/pinches; easy undo/edit.
- **Screen-reader users (TalkBack / VoiceOver):** Explicit `accessibilityLabel` (action/purpose, not visual icon description), `accessibilityRole`, logical focus order, and text/table alternatives for any future charts.
- **Varying technical literacy & cognitive load:** Flat 4-tab navigation, explicit text labels alongside icons, plain-language disclaimers, and zero hidden gestures.
- **Verification rule:** *The app must NOT be claimed accessible until tested with TalkBack, VoiceOver, and 200% font scaling (`RELEASE_CHECKLIST.md`).*

---

## SECTION 12 — Trust, Privacy and Health Communication Expectations

- **Local storage & no account:** Users expect immediate utility without sign-up and genuine offline operation.
- **Data export & deletion:** Users expect a working, verified way to export their records and permanently delete all local data.
- **Permission transparency:** Explain *why* before requesting Activity Recognition, Notifications, or Camera (never ask for Camera during onboarding if PPG is unused or gated).
- **Camera data minimization:** Explicitly reassure users that PPG frames are processed in-memory and never recorded or uploaded.
- **Health communication:** Estimated pulse readings and hydration targets must **never** be presented as clinical diagnoses or medical prescriptions (`ADR-003`).

---

## SECTION 13 — Adoption Barriers and Drop-Off Risks

| Barrier | Affected Audience | Likely Impact | Prevention Strategy | Validation Method | Priority |
|---|---|---|---|---|---|
| **Onboarding complexity** | All (`P-02`, `P-04`) | First-launch abandonment | 3–4 concise screens, zero login, skippable preferences | Usability test (time & completion) | High |
| **Excessive permissions** | `P-03`, `P-04` | Immediate uninstall | Just-in-time permission requests with plain rationale | Permission-denial QA | High |
| **Battery concerns** | `P-01`, `P-05` | Uninstall / OS restriction | Hardware step counter (no GPS), batched reads | Android battery profiling | High |
| **Inaccurate / phantom steps** | `P-01`, `P-02` | Loss of trust | Hardware sensor tuning + honest limit notes | Walk test on Android matrix | High |
| **Unreliable / killed reminders** | `P-01`, `P-05` | Missed habits, frustration | Clear OEM battery-optimization guidance in settings | Multi-OEM background QA | High |
| **Notification fatigue** | `P-01`, `P-06` | Disabling all alerts / churn | Quiet hours, snooze, customizable intervals | Beta feedback & retention | High |
| **Misleading pulse results** | `P-07` | Safety risk & 1-star reviews | Strict signal-quality rejection + validation gate | Reference pulse-oximeter study | **Critical** |
| **Confusing UI / clipped text** | `P-04` | Exclusion & abandonment | 48dp+ targets, font scaling, flat navigation | TalkBack & 200% scale QA | High |

---

## SECTION 14 — Audience-Specific Feature Relevance

*(Future-release items are explicitly marked and are NOT part of Release 1 MVP.)*

| Feature | `P-01` Desk Pro | `P-02` Student | `P-03` Privacy | `P-04` Older Adult | `P-05` Budget Android | `P-06` Routine | `P-07` Pulse-Curious |
|---|---|---|---|---|---|---|---|
| **Step tracking (R1)** | Essential | Essential | Valuable | Essential | Essential | Essential | Valuable |
| **Hydration logging (R1)** | Essential | Essential | Valuable | Essential | Essential | Essential | Optional |
| **Hydration reminders (R1)** | Essential | Valuable | Optional | Valuable | Valuable | Essential | Optional |
| **Sedentary reminders (R1)** | Essential | Valuable | Optional | Optional | Optional | Valuable | Optional |
| **Wellness check-in / Sleep & Energy (R1)** | Valuable | Essential | Valuable | Valuable | Valuable | Essential | Valuable |
| **Camera PPG (R1 Gated)** | Optional | Optional | Optional | Optional | Optional | Optional | **Essential (Gated)** |
| **Medication/vitamin reminders (R2 — Future)** | Optional | Optional | Optional | **Essential (R2)** | Optional | Valuable (R2) | Optional |
| **Eye-strain reminders (R2 — Future)** | **Valuable (R2)** | **Valuable (R2)** | Optional | Optional | Optional | Optional | Optional |
| **Insights / Trends (R2 — Future)** | Valuable (R2) | Valuable (R2) | Optional | Valuable (R2) | Optional | Valuable (R2) | Essential (R2) |
| **PDF summaries (R2 — Future)** | Optional | Optional | Valuable (R2) | **Essential (R2)** | Optional | Valuable (R2) | Valuable (R2) |

---

## SECTION 15 — MVP Audience Prioritization

- **Who the MVP is designed for:** **Wearable-free everyday Android smartphone users (`P-01`, `P-02`, `P-03`, `P-05`, `P-06`)**, with **accessibility & readability (`P-04`)** built into the UI foundation from Day 1.
- **Who it is NOT specifically optimized for yet:** Athletes needing GPS route/VO2 tracking, patients needing clinical/emergency monitoring, or users requiring medication/PDF workflows (scheduled for Release 2).
- **Why this starting point is practical:** High problem relevance (`GAP-01`, `GAP-02`), strong technical feasibility using `expo-sqlite`, `expo-notifications`, and Android step sensors, low onboarding friction, and zero dependence on unvalidated camera PPG.
- **What must be validated before expanding:** Real-world retention of combined habits, OEM notification reliability, TalkBack/font-scaling usability, and—before promoting PPG—reference-device accuracy (`PD-002`).

---

## SECTION 16 — Research Validation Plan

*(Full interview guide, survey instrument, usability scenarios, and ethics protocol are in [USER_RESEARCH_VALIDATION_PLAN.md](./USER_RESEARCH_VALIDATION_PLAN.md).)*

- **User Interviews:** Exploratory sample of 12–16 participants across primary/secondary segments (explicitly non-statistical) to test habit fragmentation, reminder tolerance, and privacy expectations.
- **Survey:** Short anonymous questionnaire covering current app use, wearable ownership, ad/subscription pain points, offline needs, and accessibility preferences (no fabricated responses).
- **Usability Testing:** Prototype tests for onboarding, 1-tap water logging, step checking, reminder quiet hours, history review, and understanding PPG estimate disclaimers.
- **Ethics:** Informed consent, voluntary participation, and zero collection of personal medical diagnoses.

---

## SECTION 17 — Open Questions and Research Gaps

| Question | Why It Matters | Known | Unknown | How to Investigate | Decision Influenced |
|---|---|---|---|---|---|
| Which segment gets the strongest value from the combined feature set? | Guides Home UI & ASO messaging | Users dislike fragmented ad-heavy apps (`DOC-02`) | Whether desk workers, students, or general users retain best | Exploratory interviews + beta cohort | `DOC-04`, `DOC-18` |
| How much offline functionality do users expect? | Defines sync/backup priority | Core logging/steps work offline | How urgently users need local backup/restore in R1 vs. R2 | Survey + interviews | `DOC-04`, `DOC-13` |
| Which reminder patterns help without causing fatigue? | Prevents churn (`SRC-021`) | Quiet hours & custom intervals are praised | Optimal default frequency for hydration & sedentary alerts | Usability test + beta | `DOC-04`, `DOC-09` |
| How do users interpret camera PPG disclaimers? | Prevents health misinformation | Erratic PPG causes distrust (`SRC-016`) | Whether users understand "estimate" & rejected scans | Prototype usability test | `DOC-14`, `PD-002` |
| Is the strategy equally relevant in Pakistan and international markets? | Validates dual-track English launch | Budget/mid-range Android dominates Pakistan (`SRC-018`) | English vs. Urdu preference across age groups | Local Pakistan interviews | `PD-002`, `PD-006` |

---

## SECTION 18 — Final Audience Strategy and Recommendations

- **Primary Audience:** Wearable-free everyday Android users seeking simple steps, hydration, reminders, and daily check-ins without ads, accounts, or subscriptions.
- **Secondary Audiences:** Users requiring high accessibility/readability (`P-04`) and offline/budget-Android resilience (`P-05`), plus gated pulse-curious users (`P-07`).
- **MVP Boundaries:** Keep Release 1 focused on core daily habits, calm UI, accessibility compliance, and local export/deletion; keep PPG gated and R2/R3 features out of MVP.
- **Implications for `DOC-04` (SRS):** Every functional requirement in `DOC-04` must enforce <= 2-tap primary logging, quiet-hours notification controls, explicit permission rationales, 48dp+ touch targets, 200% font scaling, and honest non-diagnostic copy.
- **Pending Decisions:** `PD-001` (`DOC-01`) and `PD-002` (`DOC-02`) remain pending Product Owner approval.
