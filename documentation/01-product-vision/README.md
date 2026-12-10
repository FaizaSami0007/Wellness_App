# Product Vision & Strategy

**Document ID:** DOC-01  
**Status:** Draft for Product Owner Review  
**Version:** 1.0  
**Owner:** Product & Strategy Lead  
**Last updated:** 2026-12-11  
**Related Governance:** [PROJECT_TRACKER.md](../../PROJECT_TRACKER.md) | [DECISIONS.md](../../DECISIONS.md) | [Product Decisions](../decisions/DECISIONS.md) | [RISK_REGISTER.md](../../RISK_REGISTER.md)

> **Document Scope & Honesty Notice:** Wellness Companion is currently in the planning and foundation stage. Features described in this document are planned capabilities, not implemented functionality. Targets, market hypotheses, and proposed metrics are explicitly labeled as **Proposed** or **Hypothesis** until validated in subsequent research, prototyping, and physical-device testing phases.

---

## SECTION 01 — Executive Product Overview

### 1.1 Product Identity
- **Product Name:** Wellness Companion *(working name; final commercial branding and app identifiers are pending approval)*
- **Product Category:** Personal Health & Everyday Wellness Mobile Application
- **Initial Target Platform:** Android-first, with an iOS-ready shared React Native + Expo + TypeScript architecture.

### 1.2 Short Product Description
Wellness Companion is a free, ad-free, offline-first personal wellness mobile application that helps everyday smartphone users track daily steps, log hydration, receive gentle preventive reminders, record daily wellness check-ins, and estimate pulse via smartphone camera photoplethysmography (PPG)—without requiring a smartwatch, external wearable, or mandatory cloud account.

### 1.3 Detailed Product Overview
Many consumer health tools assume users own a dedicated wearable device, are comfortable creating cloud accounts, or are willing to tolerate advertisements and complex athletic dashboards. Wellness Companion takes a different approach: it treats the smartphone a person already carries as a sufficient foundation for everyday preventive habits.

The application focuses on practical, sustainable daily routines: moving regularly, drinking enough water, taking scheduled breaks from screens or sitting, keeping track of medications or vitamins, and reflecting briefly on sleep and energy. All core records are stored locally on the user's device in SQLite, ensuring the product works reliably offline and keeps personal wellness information under the user's control.

Where physiological estimation is offered—specifically camera-based pulse estimation (PPG)—the product commits to scientific responsibility: measurements are clearly labeled as wellness estimates rather than clinical diagnostics, and insufficient-quality signals are rejected rather than fabricated.

### 1.4 Core Value Proposition
**"Your everyday health companion — no smartwatch required."**  
*(Evaluated and refined in Section 06.)*

### 1.5 Product Vision Statement
To become a trusted, accessible, privacy-first everyday wellness companion on every user's smartphone—empowering people of all ages to build sustainable healthy habits without expensive hardware, intrusive tracking, or clinical complexity.

### 1.6 Product Mission Statement
To deliver simple, reliable, offline-first tools for daily movement, hydration, preventive reminders, and personal wellness reflection that respect user privacy, communicate health information honestly, and work effortlessly for users with varying levels of technical experience.

### 1.7 Product Philosophy
1. **Privacy by default:** Personal wellness records remain on-device unless the user explicitly chooses to export or enable an optional future sync capability.
2. **Simplicity for every age group:** Calm, uncluttered interfaces with clear language and generous touch targets.
3. **Reliable real-world functionality:** Features must be engineered and tested on real Android hardware, especially sensors and camera pipelines.
4. **Scientifically responsible measurements:** Estimates are labeled as estimates; low-quality readings are rejected; no diagnostic claims are made.
5. **Accessible and inclusive design:** Designed for screen readers (TalkBack/VoiceOver), font scaling, and non-color status cues from the start.
6. **Sustainable wellness habits:** Gentle encouragement and adjustable goals rather than guilt-driven streaks or extreme fitness pressure.
7. **No misleading medical claims:** Positioned strictly as an everyday wellness companion, never a medical device.

### 1.8 Long-Term Product Direction
Over a 3–5 year horizon, Wellness Companion will evolve from a dependable local-first habit and activity tracker (Release 1) into an intelligent, insight-oriented personal wellness companion with trend correlations, guided breathing, medication/eye-strain routines, and doctor-ready PDF summaries (Release 2), and eventually into an interoperable, multilingual platform supporting optional Health Connect / Apple Health integration and optional end-to-end encrypted backup/sync (Release 3)—while preserving its free, ad-free, privacy-first core.

---

## SECTION 02 — Problem Statement

The following problem areas represent a combination of **established platform/ecosystem realities** and **product hypotheses** to be further tested in [DOC-02 (Market Research)](../02-market-research/README.md) and [DOC-03 (User Personas)](../03-user-personas/README.md). Not every smartphone user experiences all of these problems.

### 2.1 Dependence on Wearable Devices
- **User problem:** Many full-featured health and pulse-tracking experiences assume ownership of a smartwatch or fitness band, creating a financial and technical barrier for users who only own a smartphone.
- **Why it matters:** *(Hypothesis)* Users without wearables are often excluded from continuous or convenient everyday wellness tracking.
- **How Wellness Companion addresses it:** Core step tracking, hydration logging, reminders, check-ins, and camera-based pulse estimation are designed around standard smartphone hardware.
- **Limitations:** A smartphone is not always carried on the body (e.g., resting on a desk at home), so phone-based step counts may undercount indoor movement compared to wrist-worn wearables, and camera PPG provides spot-check estimates rather than continuous 24/7 heart-rate monitoring.

### 2.2 Fragmented Wellness Tracking
- **User problem:** Users who want to track steps, water intake, medication reminders, eye-strain breaks, and sleep/energy notes often must install multiple single-purpose apps with inconsistent interfaces and separate notification systems.
- **Why it matters:** *(Hypothesis)* App switching and notification fatigue reduce long-term adherence to everyday routines.
- **How Wellness Companion addresses it:** Consolidates core everyday wellness habits into a unified, calm daily dashboard and cohesive reminder system.
- **Limitations:** Consolidating features risks interface bloat if scope is not strictly governed; Release 1 limits scope to essential daily workflows.

### 2.3 Complex Fitness Dashboards
- **User problem:** Many fitness apps are built for athletes or data enthusiasts, presenting dense charts, unfamiliar biometrics, and aggressive gamification.
- **Why it matters:** *(Hypothesis)* Older adults, non-technical users, and casual wellness seekers may feel overwhelmed or alienated by athletic-centric interfaces.
- **How Wellness Companion addresses it:** Uses plain language, restrained visual hierarchy, and progressive disclosure (simple daily cards on the Home screen, deeper trends in Insights).
- **Limitations:** Advanced athletes seeking VO2 max, GPS route mapping, or structured marathon training plans will not find those capabilities here.

### 2.4 Inconsistent Hydration Habits
- **User problem:** People frequently forget to drink water during busy work or study periods, or encounter rigid hydration calculators that ignore climate, activity, or individual needs.
- **Why it matters:** *(Established health-communication principle)* Adequate hydration supports everyday comfort and focus, while rigid one-size-fits-all targets can be inappropriate for certain individuals.
- **How Wellness Companion addresses it:** Provides fast one-tap water logging, gentle customizable reminders, and an adjustable daily hydration goal with transparent baseline guidance.
- **Limitations:** The app cannot measure actual physiological hydration status; it tracks user-reported fluid intake only.

### 2.5 Sedentary Behavior & Screen Strain
- **User problem:** Desk-based workers and students often sit for extended periods and stare at screens without noticing time passing.
- **Why it matters:** *(Hypothesis)* Gentle, well-timed movement and eye-rest prompts can support healthier daily work/study rhythms without feeling disruptive.
- **How Wellness Companion addresses it:** Offers configurable sedentary movement reminders (Release 1) and eye-strain break reminders (Release 2) with quiet hours.
- **Limitations:** Notification delivery on Android can be delayed or suppressed by OEM battery optimizations unless users grant appropriate permissions and exemptions.

### 2.6 Lack of Simple Daily Wellness Records & Trend Awareness
- **User problem:** Users often struggle to recall how their energy, sleep, hydration, or resting pulse felt over the past few weeks—especially when preparing for a routine checkup.
- **Why it matters:** *(Hypothesis)* Lightweight daily check-ins paired with readable summaries help users notice personal patterns over time.
- **How Wellness Companion addresses it:** Combines quick daily check-ins (energy, sleep duration, optional notes) in Release 1 with weekly/monthly trends and doctor-ready PDF exports in Release 2.
- **Limitations:** Self-reported sleep and energy logs are subjective and less granular than dedicated sleep-lab or wearable sleep-staging hardware.

### 2.7 Privacy Concerns Around Health Information
- **User problem:** *(Established industry concern)* Many free wellness apps require account registration, collect behavioral analytics, share data with third-party SDKs, or display targeted ads.
- **Why it matters:** Health and routine data are sensitive; users who distrust cloud-monetized apps may avoid digital wellness tools altogether.
- **How Wellness Companion addresses it:** Operates offline-first with local SQLite storage, no mandatory account, no advertisements, and user-controlled export/deletion.
- **Limitations:** Local-only storage means data is tied to the device until optional encrypted backup/restore (Release 2/3) is implemented; if a user loses an unbacked-up device, local records are lost.

### 2.8 Difficulty Maintaining Healthy Routines
- **User problem:** Users often start health apps enthusiastically and abandon them when goals feel punitive or workflows take too many taps.
- **Why it matters:** *(Hypothesis)* Low-friction interactions and forgiving, adjustable goals are critical for sustained retention.
- **How Wellness Companion addresses it:** Prioritizes 1–2 tap logging, customizable schedules, quiet hours, and supportive, non-judgmental copy.
- **Limitations:** Software reminders alone cannot overcome lack of motivation or external life constraints.

---

## SECTION 03 — Product Opportunity

> **Note:** Detailed competitor benchmarking and cited market research belong in [DOC-02 (Market Research & Competitor Analysis)](../02-market-research/README.md). No market-size statistics are claimed or invented here.

### 3.1 Smartphone-Based Wellness Tracking
*(Product Hypothesis)* Modern Android and iOS smartphones already include motion/step sensors, high-resolution cameras with flash/torch, and local notification schedulers. Leveraging built-in hardware lowers the barrier to entry for everyday wellness tracking.

### 3.2 Wearable-Independent User Experience
*(Product Hypothesis)* A large portion of smartphone users do not wear a smartwatch daily due to cost, charging fatigue, comfort, or personal preference. Designing specifically for phone-first usage—rather than treating the phone as a secondary companion to a wearable—creates a clear product identity.

### 3.3 Offline-First Functionality
*(Technical & Product Opportunity)* Offline-first SQLite architecture ensures instant responsiveness, zero dependency on cellular/Wi-Fi connectivity, and predictable behavior for travelers, commuters, and users in low-connectivity regions.

### 3.4 Preventive Habit Reinforcement
*(Product Hypothesis)* Combining movement, hydration, sedentary breaks, eye-strain prompts, and medication reminders addresses everyday preventive habits in one cohesive, calm experience.

### 3.5 Accessible User Experience
*(Design Opportunity)* Designing accessibility (TalkBack/VoiceOver, large touch targets, font scaling, high-contrast calm palette, simple language) as a core requirement rather than an afterthought makes the product usable for older adults, people with visual or motor impairments, and anyone who prefers clarity over clutter.

### 3.6 Privacy-Conscious Product Positioning
*(Market Positioning Hypothesis)* Offering a completely free, ad-free, account-optional, local-first wellness app differentiates Wellness Companion from ad-supported or subscription-locked trackers and builds long-term user trust.

---

## SECTION 04 — Product Vision, Mission & Objectives

### 4.1 3–5 Year Vision
Within 3–5 years, Wellness Companion aims to be a recognized, community-trusted, open-standards-friendly personal wellness companion used by everyday smartphone owners worldwide—known for calm design, uncompromising privacy, accessible ergonomics, and honest, science-grounded wellness insights.

### 4.2 Daily Mission
Every day, Wellness Companion helps users take small, achievable steps toward better daily wellbeing—moving a little more, staying hydrated, resting their eyes and body, remembering medications, and noticing how their habits connect—without demanding their personal data or attention.

### 4.3 Strategic Objectives

*All numerical targets below are **Proposed** baselines subject to validation during [DOC-02](../02-market-research/README.md), [DOC-17 (Testing & QA)](../17-testing-qa/README.md), and post-launch telemetry.*

| Objective ID | Category | Description | Measurement | Proposed Target | Time Horizon | Validation Method |
|---|---|---|---|---|---|---|
| **OBJ-01** | User Adoption | Enable new users to understand the product, grant needed permissions, and reach the Home dashboard smoothly. | Onboarding completion rate (opt-in/local or store funnel) | >= 75% of first-launch users complete onboarding *(Proposed)* | Release 1 + 90 days | Usability testing + opt-in privacy-safe funnel check |
| **OBJ-02** | Daily Engagement | Encourage consistent, low-friction daily check-ins or habit logging. | % of active users logging >= 1 habit or viewing daily summary per day | >= 35% DAU/WAU ratio *(Proposed)* | Release 1 + 90 days | Opt-in privacy-preserving aggregated metrics / beta cohort |
| **OBJ-03** | Tracking Reliability | Deliver accurate, duplicate-free step counts on supported Android devices and honest fallback on unsupported ones. | Step reconciliation error vs. device sensor / physical test walks | <= 5% discrepancy on supported test devices *(Proposed)* | Pre-Release 1 (Feasibility & QA) | Physical-device walk tests across Android matrix |
| **OBJ-04** | Reminder Usefulness | Ensure hydration and sedentary reminders arrive reliably and are helpful rather than annoying. | Reminder interaction rate (logged/snoozed vs. dismissed/disabled) | >= 40% positive interaction; < 15% immediate disable rate *(Proposed)* | Release 1 + 60 days | Beta user feedback + local opt-in diagnostics |
| **OBJ-05** | Accessibility | Ensure all core flows are usable with TalkBack/VoiceOver and large system fonts. | Accessibility audit pass rate & task completion by assistive-tech testers | 0 critical/high WCAG/accessibility blockers *(Proposed)* | Every release gate | Manual TalkBack/VoiceOver audit + [DOC-11](../11-accessibility/README.md) checklist |
| **OBJ-06** | Privacy & Trust | Maintain zero unconsented health data transmission and reliable user data export/deletion. | Network traffic audit + data deletion verification | 0 unconsented external health-data calls; 100% deletion verification *(Proposed)* | Every release gate | Network proxy inspection + automated/manual QA |
| **OBJ-07** | User Retention | Retain users who find ongoing everyday value without manipulative dark patterns. | Day-7 and Day-30 retention (store / opt-in cohort) | D7 >= 30%; D30 >= 15% *(Proposed)* | Release 1 + 90 days | Play Console / opt-in cohort tracking |
| **OBJ-08** | Product Stability | Provide a fast, crash-free, battery-respectful mobile experience. | Crash-free session rate & cold-start time | >= 99.5% crash-free sessions; < 2.0s cold start on mid-range Android *(Proposed)* | Every release gate | Play Vitals / local performance profiling |

---

## SECTION 05 — Target Audience

Wellness Companion serves **general smartphone users across all age groups** who want practical everyday wellness support. Detailed user personas will be developed in [DOC-03 (User Personas)](../03-user-personas/README.md). Segments are grouped by needs and context rather than rigid age stereotypes.

| Segment | Key Needs | Pain Points | Typical Usage Behavior | Expected Benefits | Accessibility Considerations |
|---|---|---|---|---|---|
| **Users without wearable devices** | Step counting, hydration, and occasional pulse checks using only their phone | Excluded by wearable-dependent apps; unwilling to buy/charge another device | Carries phone in pocket/bag; performs occasional seated pulse checks | Full core wellness experience on existing smartphone | Clear onboarding explaining phone-only sensor behavior and limitations |
| **Working professionals & desk workers** | Sedentary break reminders, hydration prompts, eye-strain relief (R2) | Long uninterrupted sitting/screen sessions; reminder fatigue | Brief interactions during workdays; relies on scheduled notifications | Gentler work rhythm, fewer afternoon hydration slumps | Quiet hours, non-intrusive notification copy, quick-action buttons |
| **Students** | Affordable (free) habit support, sleep/energy reflection, hydration & focus breaks | Subscription paywalls, cluttered fitness apps | Irregular schedules; evening check-ins and daytime water logging | Free, distraction-free routine tracking | Flexible day boundaries/reminders; concise, scannable UI |
| **Young adults** | Establishing consistent movement, hydration, and sleep awareness | Overwhelmed by intense athletic apps or social comparison | Quick mobile taps; checks weekly trends (R2) | Calm, non-judgmental habit building | High-contrast readable cards; supportive language |
| **Adults maintaining everyday habits** | Reliable medication/vitamin reminders (R2), daily step goals, doctor-ready summaries (R2) | Fragmented reminder apps; forgetting daily routine details before checkups | Morning/evening check-ins; periodic history review | Consolidated personal log + exportable PDF summary (R2) | Generous touch targets (48dp+); unambiguous labels |
| **Older adults** | Simple navigation, readable text, medication/hydration support, clear health disclaimers | Tiny fonts, low-contrast UI, confusing jargon, complex account setups | Deliberate navigation; values predictable layouts and clear feedback | Comfortable, respectful, easy-to-learn daily companion | System font scaling, high contrast, TalkBack support, no hidden gestures |
| **Privacy-conscious smartphone users** | Complete control over personal health records without accounts, ads, or cloud lock-in | Mandatory sign-ups, ad trackers, opaque data-sharing policies | Inspects permissions carefully; values local export/delete controls | Transparent offline-first storage with zero ad SDKs | Clear permission rationales and accessible privacy settings |

---

## SECTION 06 — Core Product Value Proposition

### 6.1 One-Sentence Value Proposition
Wellness Companion is a free, privacy-first smartphone app that helps you build everyday movement, hydration, and preventive wellness habits—with no smartwatch, account, or ads required.

### 6.2 Positioning Evaluation
- **Proposed Positioning:** *"Your everyday health companion — no smartwatch required."*
- **Evaluation:**
  - **Strengths:** Immediately communicates the core differentiator (wearable independence) and warm, everyday tone ("companion", "everyday"). Avoids medical/diagnostic promises.
  - **Potential Limitation:** Does not explicitly highlight the privacy-first / free / ad-free pillar, which is a major trust differentiator.
  - **Recommended Refinement:** Keep *"Your everyday health companion — no smartwatch required."* as the primary tagline, paired with a supporting sub-line where space permits: *"Private, offline-first, and free—designed for real life."*

### 6.3 Primary Product Promise
A calm, dependable, private space on your phone to track everyday habits, receive helpful reminders, and understand your personal wellness patterns—without selling your data or requiring extra hardware.

### 6.4 Supporting Value Propositions & Differentiators
1. **Zero hardware barrier:** Built for the smartphone you already own.
2. **Offline-first & account-free:** Works immediately on install with local SQLite storage.
3. **Free and ad-free:** No paywalls, no ad networks, no dark-pattern upsells.
4. **Accessible by design:** Comfortable for users of all ages and technical comfort levels.
5. **Honest health communication:** Clear separation between wellness estimates and clinical diagnosis.

---

## SECTION 07 — Product Feature Strategy

> **Important:** All features below are **planned**. None are implemented in the current Phase 0/1 scaffold.

### 7.1 Release 1 — Core Wellness MVP
*Focus: Reliable, offline-first daily habit tracking, local persistence, accessibility, and validated core sensors.*

| Feature | User Value | Product Purpose | Key Dependencies | Priority | Risks | Success Criteria |
|---|---|---|---|---|---|---|
| **Onboarding & Profile** | Fast, account-free setup with optional basic preferences | Educate on permissions, disclaimers, and personalize initial goals | Local SQLite schema, accessibility review | P0 (Must) | Drop-off if too long or permissions feel intrusive | >= 75% onboarding completion; clear disclaimer acknowledgment |
| **Step Tracking** | Automatic daily step count without a wearable | Core daily movement pillar | `modules/step-sensors`, Android `SensorManager` / capability detection | P0 (Must) | OEM background restrictions; missing step hardware on some devices | <= 5% error vs. reference walk on supported devices; graceful fallback |
| **Daily Goals** | Achievable, adjustable daily targets for steps and water | Encourage sustainable habits without guilt | Profile/settings persistence | P0 (Must) | Fixed/unrealistic defaults discouraging users | Users can adjust goals in <= 3 taps |
| **Activity Dashboard** | Calm daily overview of steps, water, latest pulse, and check-in | Primary daily touchpoint | Step, hydration, pulse, check-in repositories | P0 (Must) | Clutter or cognitive overload | Key daily metrics visible without scrolling or confusion |
| **Hydration Tracking & Adjustable Goals** | 1-tap water logging with customizable daily target | Build consistent hydration habits | `water_logs` repository, unit preferences (ml/oz) | P0 (Must) | Rigid targets unsuitable for medical/climate contexts | Log water in <= 2 taps; clear disclaimer that targets are estimates |
| **Hydration Reminders** | Gentle, scheduled prompts during waking hours | Reinforce hydration consistency | `expo-notifications`, `reminder_rules`, quiet-hours logic | P0 (Must) | Notification fatigue or OS delivery suppression | Configurable intervals + quiet hours; reliable local scheduling |
| **Sedentary Reminders** | Prompts to stand/stretch after prolonged inactivity | Reduce prolonged sitting | `expo-notifications`, `reminder_rules`, step/activity signal | P1 (Should) | False triggers if phone is left on desk | Clear snooze/dismiss actions; quiet hours respected |
| **Camera-Based Pulse Estimation (PPG)** | Spot-check pulse estimate using phone camera + torch | Provide wearable-free pulse awareness | `modules/ppg-camera`, native frame processing, **written validation protocol & device validation gate** | P0/Gated | **High risk:** inaccuracy across skin tones, motion, lighting, hardware | **Gate:** Validated against reference device; low-quality signals rejected; labeled as estimate |
| **Wellness Journal & Sleep/Energy Logging** | Quick daily check-in for energy, sleep duration, and notes | Capture subjective wellbeing alongside metrics | `wellness_checkins` repository | P1 (Should) | Friction if form is too long | Check-in completable in < 30 seconds |
| **Local Data Storage & Basic History** | Offline reliability and ability to review past days | Privacy-first persistence & trend recall | `expo-sqlite`, versioned migrations | P0 (Must) | Unencrypted DB exposure if backup/root risk not addressed | Zero data loss across app restarts; migrations tested |
| **Privacy & Accessibility Settings** | Control over permissions, units, font/contrast, export & deletion | Trust, compliance, and inclusivity | Settings UI, JSON/CSV export, delete-all flow | P0 (Must) | Incomplete deletion leaving orphan records | 100% local record deletion verified; TalkBack/VoiceOver pass |

### 7.2 Release 2 — Intelligent Wellness
*Focus: Longitudinal insights, expanded preventive routines, and doctor-ready reporting.*

| Feature | User Value | Product Purpose | Key Dependencies | Priority | Risks | Success Criteria |
|---|---|---|---|---|---|---|
| **Weekly & Monthly Trends** | Visual summaries of steps, hydration, sleep, and energy | Help users see progress over time | Release 1 historical data, accessible charting | P1 | Inaccessible charts for screen-reader users | Text/table alternatives provided for all charts |
| **Resting Pulse Trends** | Track spot-check resting pulse patterns over weeks | Support personal baseline awareness | Validated Release 1 PPG + context tags | P1 | Users misinterpreting normal variation as medical | Clear educational context + non-diagnostic framing |
| **Wellness Correlations** | Plain-language observations (e.g., sleep vs. energy) | Turn raw logs into gentle personal insights | Sufficient multi-week local data; statistical rules | P2 | Spurious correlations misleading users | Only surface descriptive patterns with minimum sample thresholds |
| **Guided Breathing** | Calm, paced breathing exercises with visual/haptic cues | Stress-relief and mindfulness routine | Haptics (`expo-haptics`), accessible timer UI | P2 | Visual-only cues excluding low-vision users | Audio/haptic + screen-reader-friendly pacing |
| **Medication & Vitamin Reminders** | Reliable scheduled reminders with simple taken/skipped log | Support everyday adherence | Notification engine + dedicated reminder schedule | P1 | Missed critical doses if OS kills notifications | Prominent warning that app is a reminder aid, not a medical failsafe |
| **Eye-Strain Reminders** | Periodic screen-break prompts (e.g., 20-20-20 style) | Support comfort during long screen sessions | Notification engine + work-hours schedule | P2 | Overlapping with sedentary reminders | Coordinated quiet hours and reminder spacing |
| **Doctor-Ready PDF Reports** | Clean, printable summary of logged habits and trends | Help users share organized history at checkups | Local PDF generation, date-range selector | P1 | Unclear distinction between user logs and clinical data | Clear header noting self-reported / estimated wellness data |
| **Improved Personalization & Backup/Restore** | Smarter defaults and encrypted local export/restore | Prevent data loss on device switch | Encryption design, OS file picker | P1 | Lost passphrase / broken restore across schema versions | Tested round-trip backup/restore across schema migrations |

### 7.3 Release 3 — Advanced Capabilities
*Focus: Ecosystem interoperability, optional encrypted cloud sync, and global reach.*

| Feature | User Value | Product Purpose | Key Dependencies | Priority | Risks | Success Criteria |
|---|---|---|---|---|---|---|
| **Optional Health Connect (Android)** | Sync steps/wellness data with user-authorized apps | Ecosystem interoperability on Android | Release 1/2 data model, Google Health Connect permissions & policy approval | P1 | Play Store Health Connect policy rejection or duplicate counts | Explicit opt-in; source deduplication verified |
| **Optional Apple Health (iOS)** | Sync with HealthKit when iOS launch occurs | iOS ecosystem parity | iOS native build, HealthKit entitlements | P1 | iOS review requirements for health data | Explicit opt-in; zero unconsented reads/writes |
| **Advanced Wellness Analytics** | Deeper multi-month pattern exploration | Long-term engagement for returning users | Release 2 insights engine | P2 | Complexity creeping into core UI | Kept in Insights tab; Home remains simple |
| **Optional Encrypted Cloud Sync** | Multi-device sync for users who explicitly want it | Continuity without compromising privacy | Zero-knowledge / E2E encryption architecture, backend decision | P2 | Operating cost & security liability of backend | Strictly opt-in; core app remains 100% functional offline |
| **Improved Activity Recognition** | Distinguish walking/running/stationary more accurately | Better activity context without wearables | On-device accelerometer/pedometer research | P2 | Battery drain from continuous sensor polling | Measured battery impact within strict budget |
| **Multilingual Support** | Native experience in priority languages | Global accessibility and inclusion | i18n framework, culturally appropriate copy | P1 | Untranslated health disclaimers or truncated layouts | All UI + safety copy localized and layout-tested |
| **Advanced Accessibility Improvements** | Voice shortcuts, high-contrast themes, motor-friendly modes | Best-in-class inclusivity | User feedback from assistive-tech community | P1 | Regression across new features | Continuous accessibility regression suite |

---

## SECTION 08 — Product Scope

### 8.1 In Scope
- Everyday preventive wellness tracking (steps, hydration, sleep/energy check-ins, routines).
- Camera-based spot-check pulse estimation **strictly gated by signal-quality checks and physical-device validation**.
- Local, configurable preventive reminders (hydration, sedentary breaks; later medication/vitamins and eye-strain).
- Offline-first local SQLite persistence, user-controlled data export, and complete local data deletion.
- Accessible, calm, age-inclusive mobile UI for Android first, with an iOS-ready codebase.

### 8.2 Out of Scope (Explicit Exclusions)
- **Disease diagnosis:** The app will never state or imply that a user has or does not have a medical condition (e.g., arrhythmia, hypertension, sleep apnea).
- **Medical treatment recommendations:** The app will never prescribe, adjust, or recommend medications, dosages, or clinical interventions.
- **Emergency medical monitoring:** Not designed for real-time alerting, fall detection, or life-safety monitoring.
- **Clinical-grade heart monitoring claims:** Camera PPG is an informational wellness estimate, not an ECG or medical pulse oximeter.
- **Hospital or clinic management:** No EHR/EMR, clinician portal, or patient-provider billing workflows.
- **Mandatory wearable integration:** Core features must never require a smartwatch or fitness band.
- **Mandatory cloud accounts:** Users must never be forced to register or sign in to use core features.
- **Social fitness competitions in MVP:** No leaderboards, public profiles, or peer-comparison feeds in Release 1 (prevents privacy exposure and competitive pressure).
- **Unapproved AI medical predictions:** No opaque or unvalidated ML/AI models predicting disease risk or health outcomes.

**Why these exclusions matter:** Attempting to cross into clinical diagnosis, emergency monitoring, or unvalidated AI predictions introduces severe user-safety risks, regulatory medical-device obligations (e.g., FDA SaMD / EU MDR), and architectural complexity that conflict with an accessible, trustworthy everyday wellness product.

---

## SECTION 09 — Core Product Experience

*(Detailed screen-by-screen flows will be specified in [DOC-09 (User Workflows)](../09-user-workflows/README.md).)*

1. **First-Time Onboarding:** Brief, welcoming 3–4 step introduction explaining what Wellness Companion does (and does not do), clear wellness disclaimer, optional profile preferences (units, daily targets), and just-in-time permission education—no account creation wall.
2. **Daily Dashboard (Home):** Calm, single-column overview with large, readable metric cards (Steps, Water, Latest Pulse, Daily Check-in) and clear visual progress without overwhelming charts.
3. **Steps & Activity:** Passive daily step progress with supportive daily goal feedback and transparent status if a device lacks a hardware step sensor.
4. **Water Logging:** Accessible quick-add buttons (e.g., +250 ml / +500 ml or custom) directly from the Hydration tab or quick actions, with immediate visual and screen-reader feedback.
5. **Pulse Measurement:** Guided camera-and-torch placement screen with live signal-quality feedback ("Hold still / Cover camera gently"), explicit rejection of poor-quality readings, and clear "Wellness Estimate" labeling.
6. **Wellness Reminders:** Simple toggleable schedules with preset intervals, quiet hours, and respectful notification language.
7. **Daily Check-in:** Lightweight evening or anytime prompt for energy level, sleep duration, and optional personal note.
8. **Historical Records:** Clean chronological view of past days so users can review their own logs.
9. **Insights & Reports (R2):** Digestible weekly/monthly summaries and one-tap generation of a clean, printable PDF summary.
10. **Privacy & Settings:** Plain-language privacy summary, permission status controls, unit/accessibility preferences, data export, and a confirmed "Delete All My Data" control.

**Maintaining simplicity across technical skill levels:** Avoid hidden swipe-only gestures, use explicit text labels alongside icons, provide forgiving undo/edit actions for accidental taps, and keep primary actions within 1–2 taps of the Home screen.

---

## SECTION 10 — Product Design Principles

1. **Human-centered design:** Design around real daily routines, fatigue, and diverse physical abilities.
2. **Minimal cognitive load:** One primary focus per card/screen; avoid dense tables or jargon.
3. **Consistency:** Predictable navigation, button placement, and terminology across all tabs.
4. **Accessibility:** WCAG-aligned contrast, 48dp+ touch targets, full TalkBack/VoiceOver labels, and system font scaling.
5. **Clear visual hierarchy:** Distinct headings, generous whitespace, and clear primary vs. secondary actions.
6. **Readable typography:** Clean sans-serif typography with comfortable line height and high legibility.
7. **Simple navigation:** Shallow hierarchy (4 main tabs + focused modal/stack flows for onboarding, pulse check, and settings).
8. **Meaningful feedback:** Confirm actions with gentle visual, text, and optional haptic feedback.
9. **Forgiving interactions:** Easy editing/undoing of logged water, check-ins, or goals.
10. **Privacy transparency:** Plain-language explanations before requesting any permission or storing data.

### Proposed Visual Identity
- **Palette:** Forest green (`#173D32`), sage green (`#729783`), soft mint (`#DDE9DF`), warm off-white background (`#F6F4EC`), crisp white surfaces (`#FFFFFF`), and restrained warm accent (`#D99B78`).
- **Tone & Surface:** Calm, botanical, modern, and trustworthy—resembling a serene personal notebook rather than a sterile hospital dashboard or neon-heavy gym app.

---

## SECTION 11 — Privacy & Trust Strategy

| Pillar | Product Commitment (Design Intent) | Engineering & Verification Required Before Release |
|---|---|---|
| **Local-first data storage** | All core wellness records live on-device in SQLite. | Implement versioned migrations, define encryption-at-rest and OS keychain key lifecycle (`SECURITY.md`, `PRIVACY_NOTES.md`). |
| **No mandatory account** | Users never need an email, password, or profile on a server to use the app. | Ensure zero auth gates in onboarding or core flows. |
| **No advertising** | Zero ad SDKs, zero behavioral ad tracking, zero data brokering. | Audit `package.json` and native dependencies before every release. |
| **Permission transparency** | Request Camera, Activity Recognition, and Notifications only when needed, with plain-language rationale. | Implement and test permission denial and revocation paths. |
| **Camera data minimization** | Process PPG frames strictly in-memory on-device; never save, upload, or log raw camera frames or video. | Enforce in native `ppg-camera` module and verify via code/security review. |
| **User-controlled records** | Users can inspect, export, and permanently delete their local records at any time. | Build and QA-verify JSON/CSV/PDF export and full SQLite wipe. |
| **Optional future sync** | Any cloud sync (Release 3) must be strictly opt-in and end-to-end encrypted. | Separate architecture & threat-model approval required before implementation. |
| **Responsible health communication** | Clearly distinguish estimates from clinical measurements; never make diagnostic claims. | Safety copy review and PPG validation gate (`RELEASE_CHECKLIST.md`). |

---

## SECTION 12 — Product Success Metrics

> **Privacy Constraint:** Because Wellness Companion is offline-first and privacy-first, behavioral metrics must **never** rely on invasive third-party analytics SDKs or unconsented health-record telemetry. Metrics are gathered via store-level aggregates (e.g., Google Play Console), local self-diagnostics, opt-in privacy-preserving telemetry (if ever approved), and structured QA/beta studies.

| Category | Metric | Definition | Calculation Method | Measurement Source | Proposed Target | Frequency |
|---|---|---|---|---|---|---|
| **Adoption** | Installs & Onboarding Completion | % of new installs that complete initial setup | `(Completed onboarding / First app opens) * 100` | Opt-in privacy-safe event or beta cohort | >= 75% *(Proposed)* | Weekly (post-launch) |
| **Engagement** | DAU / WAU | Active users engaging daily vs. weekly | `Unique active users (1d) / Unique active users (7d)` | Opt-in cohort / Play stats | >= 35% *(Proposed)* | Weekly |
| **Activity** | Step Tracking Usage | % of active users with step tracking enabled & recording | `(Users with >=1 step day / Active users) * 100` | Beta cohort / local opt-in | >= 70% *(Proposed)* | Monthly |
| **Hydration** | Water Logging Consistency | Average days per week a user logs >= 1 water entry | `Mean(days with water log in 7d)` | Beta cohort / local opt-in | >= 4.0 days/week *(Proposed)* | Weekly |
| **Reminders** | Reminder Interaction Rate | Share of delivered reminders acted upon vs. ignored/disabled | `(Logged + Snoozed) / Total interacted reminders` | Beta / usability study | >= 40% positive *(Proposed)* | Monthly |
| **Retention** | D7 & D30 Retention | % of cohort returning on Day 7 and Day 30 | `Active on Day N / Cohort installs on Day 0` | Google Play Console / beta cohort | D7 >= 30%; D30 >= 15% *(Proposed)* | Monthly |
| **Reliability** | Crash-Free Sessions | % of app sessions without an unhandled crash | `(Total sessions - Crashed sessions) / Total sessions` | Google Play Vitals (OS-level) | >= 99.5% *(Proposed)* | Continuous |
| **Performance** | Cold Start & Battery Impact | Time to interactive Home screen; daily background battery % | Profiler cold-start ms; Android Battery Historian % | Lab & physical-device QA | < 2.0s start; < 2% daily battery *(Proposed)* | Per release |
| **Accessibility** | Accessibility Pass Rate | Open critical/high accessibility defects & task completion | Audit checklist pass %; assistive-tech user test | Manual QA + TalkBack/VoiceOver | 0 critical/high defects *(Proposed)* | Per release |
| **Trust** | Privacy & Deletion Reliability | Verified data-deletion completeness & user privacy complaints | % of delete-all tests leaving 0 records; support tickets | Automated/manual QA + support inbox | 100% deletion; 0 valid privacy breaches *(Proposed)* | Per release |

---

## SECTION 13 — Business & Sustainability Strategy

### 13.1 Approved Business Model
**FREE APPLICATION — NO ADVERTISEMENTS.**  
This model is confirmed for the product and must not be altered without explicit Product Owner approval.

### 13.2 Why This Model Supports the Product Vision
- **Trust:** Users are far more willing to track sensitive daily habits when the app has no financial incentive to monetize their attention or health profile.
- **Accessibility & Inclusion:** Removes financial barriers for students, older adults, and users in emerging markets.
- **Calm Experience:** Eliminates disruptive ad banners, interstitials, and dark-pattern paywalls.

### 13.3 Why Health Data Must Never Become an Advertising Asset
Personal wellness logs (sleep, energy, pulse estimates, medication reminders) can reveal sensitive health conditions and vulnerabilities. Monetizing or sharing such data with ad networks violates user trust, undermines privacy-by-default principles, and creates severe ethical and regulatory exposure.

### 13.4 Long-Term Sustainability Possibilities *(Unapproved Future Options Only)*
To keep the core app free and ad-free over the long term, potential future sustainability paths—requiring explicit future approval—could include:
- Voluntary community donations or open-source sponsorship / grants (e.g., digital public-good or accessibility grants).
- Institutional or non-profit partnerships that fund development without receiving user health data.
- Optional, strictly non-essential supporter tiers (only if ever approved, and never gating core wellness, privacy, or accessibility features).

---

## SECTION 14 — Product Risks & Strategic Constraints

Cross-referenced with [RISK_REGISTER.md](../../RISK_REGISTER.md).

| Risk ID | Description | Likelihood | Impact | Mitigation | Validation Requirements |
|---|---|---|---|---|---|
| **PR-01** (`RSK-001`) | **PPG measurement reliability:** Camera/torch hardware differences, skin tone, motion, and ambient light cause inaccurate BPM | High | High | Strict signal-quality gating, rejection of poor readings, clear estimate labeling | Written validation protocol + reference pulse-oximeter comparison across diverse test cohort |
| **PR-02** (`RSK-002`) | **Android background restrictions:** OEM battery savers (Doze, aggressive task killers) stop step tracking or delay reminders | High | Medium | Capability detection, clear OEM battery-guidance UX, resilient local notification rescheduling | Multi-OEM physical Android device matrix testing |
| **PR-03** (`RSK-001`, `RSK-002`) | **Device hardware limitations:** Budget Android phones may lack hardware step counters or have poorly positioned camera/flash | Medium | Medium | Graceful fallback messaging; never fabricate sensor data | Device capability matrix in [DOC-12](../12-system-architecture/README.md) & [DOC-17](../17-testing-qa/README.md) |
| **PR-04** | **Health misinformation:** Users may treat wellness estimates or hydration targets as medical advice | Medium | High | Prominent, plain-language disclaimers; non-diagnostic copy; safety review | Copy & clinical/safety review before release |
| **PR-05** | **Incorrect hydration recommendations:** Static fluid formulas may be unsafe for users with specific medical conditions (e.g., kidney/heart conditions) | Medium | High | Adjustable user-controlled targets; conservative baseline guidance; explicit medical-consultation note | Safety copy review in [DOC-04](../04-srs/README.md) & [DOC-14](../14-health-algorithms/README.md) |
| **PR-06** | **Battery consumption:** Continuous sensor polling or camera torch usage drains battery | Medium | Medium | Event-batched step reading, short bounded PPG capture sessions, no unnecessary background wake-locks | Battery profiling on physical devices |
| **PR-07** (`RSK-004`) | **Privacy & security:** Unencrypted SQLite or unintended Android auto-backup exposes local health logs | Medium | High | Encryption-at-rest design, OS secure key storage, explicit `allowBackup` policy | Security & backup verification before production |
| **PR-08** | **Accessibility gaps:** Custom charts, small touch targets, or color-only indicators exclude users | Medium | High | Enforce [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md) accessibility rules in PRs and QA | TalkBack/VoiceOver & font-scaling test pass |
| **PR-09** | **App store policies:** Google Play Health & Medical / Sensitive Permissions (Camera, Health Connect, Notifications) rejections | Medium | High | Accurate Data Safety declarations, clear permission rationales, no diagnostic claims | Store policy compliance review in [DOC-18](../18-deployment-aso/README.md) |
| **PR-10** | **User retention & discoverability:** Crowded app stores and natural habit drop-off without ad/social hooks | High | Medium | Focus on genuine utility, low friction, and clean ASO without misleading claims | ASO strategy in [DOC-18](../18-deployment-aso/README.md) & beta retention testing |

---

## SECTION 15 — Product Assumptions & Open Decisions

### 15.1 Confirmed Decisions
- Android-first development; iOS-ready architecture (`ADR-001`).
- React Native + Expo + TypeScript (`ADR-001`).
- Offline-first core with local SQLite database (`ADR-002`).
- No mandatory user account.
- Free application with no advertisements.
- Everyday wellness positioning—not a medical diagnostic device (`ADR-003`).
- Human-centered, accessible, privacy-first design philosophy.

### 15.2 Product Assumptions & Unverified Hypotheses
| ID | Type | Statement | Validation Method | Owner | Status |
|---|---|---|---|---|---|
| **A-001** | Hypothesis | A meaningful segment of smartphone users wants everyday wellness tracking without buying a smartwatch. | Competitor review & user interviews ([DOC-02](../02-market-research/README.md), [DOC-03](../03-user-personas/README.md)) | Product | Open |
| **A-002** | Technical Assumption | Built-in Android `SensorManager` step counters provide acceptable accuracy for everyday step goals on most target devices. | Physical-device validation matrix | Engineering | Open |
| **A-003** | Technical Assumption | Camera PPG with native frame processing can achieve acceptable resting-pulse accuracy under controlled fingertip placement. | Written PPG validation protocol & reference device study | Engineering / QA | Open |
| **A-004** | UX Assumption | Combining steps, hydration, reminders, pulse, and check-ins into one app reduces friction without overwhelming users. | Usability testing with Figma prototypes ([DOC-10](../10-ui-ux-design/README.md)) | Design / Product | Open |
| **A-005** | Privacy Assumption | Users prefer local-only storage over mandatory cloud sync, even with the trade-off of manual backup/export. | User feedback & onboarding testing | Product | Open |

### 15.3 Pending Decisions
| ID | Category | Open Decision | Target Resolution Phase |
|---|---|---|---|
| **PD-001** | Branding | Final commercial product name (currently working name "Wellness Companion") | Before Store / ASO ([DOC-18](../18-deployment-aso/README.md)) |
| **PD-002** | Technical / Store | Final Android `package` and iOS `bundleIdentifier` (currently `com.example.wellnesscompanion`) | Before native dev-build distribution |
| **PD-003** | Technical | Minimum supported Android API level and target device matrix | Architecture ([DOC-12](../12-system-architecture/README.md)) |
| **PD-004** | Security | SQLite encryption-at-rest implementation and key lifecycle | Security & Privacy ([DOC-15](../15-security-privacy/README.md)) |
| **PD-005** | Product / Clinical | PPG release gating criteria (error margin threshold, minimum quality score) | Health Algorithms ([DOC-14](../14-health-algorithms/README.md)) |
| **PD-006** | Product | Priority languages for Release 3 localization | Roadmap / ASO ([DOC-16](../16-development-roadmap/README.md), [DOC-18](../18-deployment-aso/README.md)) |
| **PD-007** | Legal | Open-source or proprietary license selection and privacy policy legal review | Pre-launch ([RELEASE_CHECKLIST.md](../../RELEASE_CHECKLIST.md)) |

---

## SECTION 16 — Product Roadmap

*Stage sequence and dependencies only; calendar dates are intentionally omitted until technical feasibility and scope estimates are completed in [DOC-16](../16-development-roadmap/README.md).*

```text
[1. Documentation (DOC-01..DOC-18)]
        │
        ├──► [2. Technical Feasibility (Step Sensors + PPG Prototype + SQLite Encryption)]
        │           │
        ├──► [3. UI/UX Design & Accessibility Prototyping (DOC-10, DOC-11)]
        │           │
        ▼           ▼
[4. Core Development (Release 1 MVP: Dashboard, Steps, Hydration, Reminders, Check-ins, Settings)]
        │
        ├──► [5. Heart-Rate Engine (PPG Native Module + Signal-Quality Validation Gate)]
        │           │
        ▼           ▼
[6. Quality Assurance (Unit, Integration, Accessibility, Physical-Device Matrix, Privacy Audit)]
        │
        ▼
[7. Production Launch (Release 1 Android Play Store + ASO + Release Checklist)]
        │
        ▼
[8. Intelligent Wellness (Release 2: Trends, Correlations, Meds/Eye-Strain, PDF, Backup) & Release 3]
```

| Stage | Primary Focus | Key Dependencies | Exit Gate |
|---|---|---|---|
| **1. Documentation** | Complete `DOC-01` through `DOC-18` | Phase 0 foundation approved | All core specs reviewed & signed off |
| **2. Technical Feasibility** | Validate Android step sensors, camera PPG pipeline, and SQLite encryption in dev builds | Stage 1 architecture & algorithm specs | Feasibility report & PPG validation protocol |
| **3. UI/UX Design** | Design system, wireframes, Figma prototype, accessibility review | `DOC-08`, `DOC-09`, `DOC-10`, `DOC-11` | Prototype usability & accessibility sign-off |
| **4. Core Development** | Implement Release 1 MVP (local DB, steps, hydration, reminders, check-ins, settings) | Stages 1–3 | Feature-complete MVP on dev builds |
| **5. Heart-Rate Engine** | Integrate validated PPG module or defer if validation gate is not met | Stage 2 PPG validation | Passes reference accuracy & rejection criteria |
| **6. Quality Assurance** | Full test suite, TalkBack/font scaling, battery/background, privacy/network audit | Stages 4–5 | Zero critical bugs; [RELEASE_CHECKLIST.md](../../RELEASE_CHECKLIST.md) green |
| **7. Production Launch** | Play Store listing, privacy declarations, staged rollout (Android first) | Stage 6 + legal/privacy review | Public Release 1 live |
| **8. Intelligent Wellness & Beyond** | Release 2 (trends, meds, eye-strain, PDF, backup) and Release 3 (Health Connect, iOS, sync, i18n) | Stage 7 feedback & stability | Per-release QA & policy gates |

---

## SECTION 17 — Product Definition of Success

Wellness Companion will be considered successful at Release 1 launch only when all of the following are true:

- **User Experience:** A first-time user of any technical background can understand the app's purpose, complete onboarding, and log a daily habit without confusion.
- **Functional Reliability:** Step tracking, hydration logging, check-ins, and local reminders work reliably offline and survive app restarts without data loss.
- **Privacy:** All user health records remain local on-device, zero ad SDKs or unconsented trackers exist, and export/deletion flows are verified end-to-end.
- **Accessibility:** Core flows pass TalkBack/VoiceOver navigation, system font scaling, touch-target sizing, and non-color status cue checks.
- **Sensor Reliability:** Step counts are validated on target Android devices, and camera PPG is either validated against an approved reference protocol with strict quality rejection or held back until it passes.
- **Performance:** Cold startup is responsive and background tracking/reminders stay within acceptable battery limits.
- **Maintainability:** Codebase adheres to [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md) with passing `typecheck`, `lint`, and automated tests.
- **App Store Readiness:** Privacy policy, store data-safety declarations, non-diagnostic positioning, and all items in [RELEASE_CHECKLIST.md](../../RELEASE_CHECKLIST.md) are complete.

---

## SECTION 18 — Glossary & References

### 18.1 Glossary
- **Accessibility:** Designing software so people with diverse visual, motor, auditory, or cognitive abilities—including users of screen readers like TalkBack and VoiceOver—can use it effectively.
- **ASO (App Store Optimization):** Improving an app's visibility and clarity in app stores (Google Play, Apple App Store) through accurate titles, descriptions, screenshots, and metadata.
- **BPM (Beats Per Minute):** The number of heartbeats per minute; in Wellness Companion, an estimated pulse rate derived from camera PPG.
- **Health Data:** Personal records related to physical activity, hydration, pulse estimates, sleep, energy, symptoms, or medication routines.
- **MVP (Minimum Viable Product):** The smallest cohesive release (Release 1) that delivers genuine everyday value safely and reliably.
- **Offline-First:** An architecture where core features operate completely on-device without requiring an internet connection or remote server.
- **PPG (Photoplethysmography):** An optical technique that estimates pulse by detecting subtle blood-volume changes in fingertip capillaries using a smartphone camera and light source.
- **Retention:** The proportion of users who continue returning to the application over time (e.g., Day 7, Day 30).
- **Signal Quality:** A measure of whether a raw camera PPG waveform is clean and stable enough to produce a reliable pulse estimate, or noisy enough that it must be rejected.
- **Step Counter:** A hardware or OS-level sensor/API (such as Android `SensorManager` `TYPE_STEP_COUNTER`) that counts user steps while minimizing battery use.

### 18.2 Authoritative References
- Google Android Developers — *Sensors Overview & Motion Sensors (`TYPE_STEP_COUNTER`)*: https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion
- Google Android Developers — *Android Accessibility Guidelines*: https://developer.android.com/guide/topics/ui/accessibility
- W3C — *Web Content Accessibility Guidelines (WCAG) 2.2*: https://www.w3.org/TR/WCAG22/
- Google Play Policy Center — *Health Content and Services / User Data*: https://support.google.com/googleplay/android-developer/answer/10144311
- Expo Documentation — *Expo SDK, Router, SQLite, Notifications*: https://docs.expo.dev/
- Internal Governance — [DECISIONS.md](../../DECISIONS.md), [SECURITY.md](../../SECURITY.md), [PRIVACY_NOTES.md](../../PRIVACY_NOTES.md), [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md), [RELEASE_CHECKLIST.md](../../RELEASE_CHECKLIST.md)
