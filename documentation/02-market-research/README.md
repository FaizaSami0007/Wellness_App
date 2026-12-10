# Market Research & Competitor Analysis

**Document ID:** DOC-02  
**Status:** Draft for Product Owner Review  
**Version:** 1.0  
**Owner:** Product & Strategy Lead  
**Evidence Snapshot Date:** 2026-12-11  
**Supporting Documents:** [COMPETITOR_MATRIX.md](./COMPETITOR_MATRIX.md) | [ASO_KEYWORD_RESEARCH.md](./ASO_KEYWORD_RESEARCH.md) | [RESEARCH_LIMITATIONS.md](./RESEARCH_LIMITATIONS.md) | [SOURCES.md](../research/SOURCES.md)

> **Evidence & Honesty Notice:** Findings below distinguish **verified facts** (from official platform/app documentation and public listings), **user-reported experiences** (from public reviews and community discussions), and **product analysis / hypotheses**. No download counts, revenue figures, star ratings, search volumes, or user quotes were fabricated. `DOC-01` remains pending Product Owner sign-off (`PD-001`).

---

## SECTION 01 — Research Executive Summary & Objectives

This research evaluates the competitive landscape for **Wellness Companion** across 14 verified applications (`COMPETITOR_MATRIX.md`), Android/iOS platform transitions (specifically Google Fit's deprecation in favor of Health Connect and Fitbit's migration into Google Health), public user sentiment, Google Play ASO patterns, and both international and Pakistan Android market conditions.

### Key Answers to Core Research Questions
1. **Competitive landscape:** The market splits into **broad ecosystem hubs** (Samsung Health, Fitbit/Google Health, Apple Health) and **single-purpose utilities** (StepsApp, Leap Step Counter, WaterMinder, Plant Nanny, Instant Heart Rate, Welltory, Medisafe).
2. **Direct vs. partial competitors:** No single dominant Android app combines *phone-only steps + hydration + preventive reminders + wellness journal + camera PPG* in a *free, ad-free, offline-first, no-account* package. However, single-purpose apps already execute individual pieces (e.g., step counting, water reminders) very effectively.
3. **Standard & differentiating features:** Automatic phone pedometry and customizable water reminders are commoditized. Differentiators that users value—but rarely find together—are **zero ads, zero mandatory accounts, calm non-AI-cluttered UI, and transparent offline-first control**.
4. **Top user complaints:** Unexpected subscription paywalls, intrusive ads, Android background notification/step failures, phantom steps, battery drain from cloud/wearable sync, forced Google/Samsung account migrations, and erratic camera PPG accuracy.
5. **Commercial viability:** Worth building *only* if Wellness Companion avoids competing head-on with wearable ecosystems on deep biometrics, keeps Release 1 scope tight and reliable, and **strictly gates camera PPG** behind physical-device validation rather than shipping unreliable pulse readings.

---

## SECTION 02 — Competitor Discovery & Landscape

*(Full 14-app discovery table and 10 detailed competitor profiles are in [COMPETITOR_MATRIX.md](./COMPETITOR_MATRIX.md).)*

### Landscape Categories
- **Platform-Native Ecosystems:**
  - **Google Fit / Health Connect (`SRC-001`):** Google stopped accepting new Google Fit API sign-ups in May 2024 and scheduled end-of-life for legacy Google Fit Android/REST APIs at the end of 2026. **Health Connect** is now Android's on-device permissioned health hub.
  - **Apple Health (`SRC-004`):** iOS-only benchmark for on-device encryption, offline storage, and strict no-ad HealthKit policies. Not available on Android.
- **Broad Wellness Hubs (Indirect / Ecosystem):**
  - **Samsung Health (`SRC-002`):** Strongest free Android all-in-one hub, but requires a Samsung Account for sync/backup/challenges and leans toward Galaxy wearables for deep sleep/HR.
  - **Fitbit / Google Health (`SRC-003`):** Requires a Google Account, centers on Fitbit/Pixel Watch hardware, and gates AI coaching and deep trends behind $9.99/mo ($99/yr) Premium.
- **Feature-Level Competitors (Phone-First):**
  - **Steps:** StepsApp (`SRC-005`), Step Counter - Pedometer by Leap Fitness (`SRC-007`), Pedometer++ (`SRC-006`, verified **iOS-only**).
  - **Hydration:** WaterMinder (`SRC-008`), Plant Nanny (`SRC-008`), Drink Water Reminder by Leap Fitness (`SRC-009`).
  - **Camera PPG / HRV:** Instant Heart Rate by Azumio (`SRC-010`), Welltory (`SRC-010`), Heart Rate Monitor by Leap Fitness (`SRC-011`).
  - **Medications / Eye-Strain / Journals:** Medisafe (`SRC-012`), Bearable & Finch (`SRC-013`), Eye Care 20 20 20 / Eye Care Plus (`SRC-014`).

---

## SECTION 03 — Competitor Feature Comparison Summary

*(See full 14-feature matrix in [COMPETITOR_MATRIX.md](./COMPETITOR_MATRIX.md).)*

- **Where competitors perform well:**
  - *Phone pedometers* (StepsApp, Leap Step Counter) reliably count steps offline without login (`SRC-005`, `SRC-007`).
  - *Hydration apps* (WaterMinder, Drink Water Reminder) offer polished quick-logging and custom cup sizes (`SRC-008`, `SRC-009`).
  - *Medisafe* provides mature medication scheduling and doctor-ready PDF adherence reports (`SRC-012`).
- **Where competitors fall short:**
  - Broad hubs (Samsung Health, Fitbit/Google Health) require cloud accounts and increasingly push wearables or AI/Premium subscriptions (`SRC-002`, `SRC-003`, `SRC-016`).
  - Free single-purpose Android utilities (Leap Fitness apps, StepsApp, WaterMinder Android, Instant Heart Rate) almost universally monetize via **banner/interstitial ads** and **subscription paywalls** (`SRC-005`, `SRC-007`, `SRC-008`, `SRC-010`).
  - **Eye-strain reminders** are absent from major wellness hubs (`COMPETITOR_MATRIX.md`).

---

## SECTION 04 — User Review & Sentiment Analysis

The table below synthesizes **34 distinct user feedback observations** gathered from public Google Play, App Store, Trustpilot, and community review summaries (`SRC-005`, `SRC-010`, `SRC-012`, `SRC-015`, `SRC-016`).

| # | Dimension | Sentiment | Representative Observation (Paraphrased from Public Reviews) | Competitors Affected | Product Implication |
|---|---|---|---|---|---|
| 1 | **Ease of use** | Positive | Quick camera pulse checks without needing a chest strap or watch (`SRC-016`) | Instant Heart Rate | Validates demand for wearable-free spot checks |
| 2 | **Ease of use** | Positive | Simple weight-based water goals and clear daily charts (`SRC-016`) | Drink Water Reminder | Keep water setup simple and adjustable |
| 3 | **Ease of use** | Positive | Zero-login step counting works immediately out of the box (`SRC-007`) | Step Counter (Leap), StepsApp | Confirm no-account onboarding |
| 4 | **UI / Engagement** | Positive | Cute virtual plants motivate users who find water tracking boring (`SRC-016`) | Plant Nanny | Visual warmth helps, without guilt mechanics |
| 5 | **Customizability** | Positive | Custom cup sizes and sleep quiet hours prevent night-time alerts (`SRC-016`) | Drink Water Reminder, WaterMinder | Quiet hours are essential in Release 1 |
| 6 | **Ecosystem** | Positive | Unified tracking when wearables and Google services sync smoothly (`SRC-016`) | Fitbit / Google Health | Optional Health Connect in Release 3 adds value |
| 7 | **Battery drain** | Negative | Sudden background battery drain after Android OS/app updates (`SRC-015`) | Samsung Health | Batch sensor reads; profile battery on Android |
| 8 | **Battery drain** | Negative | Multi-platform background syncing drains phone battery (`SRC-015`) | Welltory | Avoid continuous background cloud sync |
| 9 | **Step accuracy** | Negative | Phantom steps logged while sitting still or driving on bumpy roads (`SRC-015`) | StepsApp | Document hardware sensor limits; filter/tune carefully |
| 10 | **Step accuracy** | Negative | Missed walks or erratic step/calorie counts after updates (`SRC-015`) | Samsung Health, StepsApp | Test across Android OEMs before release |
| 11 | **Notifications** | Negative | Android battery-savers kill scheduled water reminders (`SRC-016`) | Drink Water Reminder | Add clear OEM battery-optimization guidance |
| 12 | **Notifications** | Negative | Guilt-tripping or overly persistent alerts when virtual plants wilt (`SRC-016`) | Plant Nanny | Use calm, non-punitive reminder copy |
| 13 | **Notifications** | Negative | Reminders nagging too aggressively or failing inconsistently (`SRC-015`) | WaterMinder | Respect user-defined intervals and quiet hours |
| 14 | **Ads** | Negative | Disruptive banner and full-screen pop-up ads in free tiers (`SRC-015`, `SRC-016`) | Instant Heart Rate, Drink Water Reminder, StepsApp | Ad-free model is a genuine UX differentiator |
| 15 | **Ads** | Negative | Android free tier shows ads while paywalling basic reminders/charts (`SRC-015`) | WaterMinder | Keep core reminders free and ad-free |
| 16 | **Subscriptions** | Negative | Aggressive weekly/yearly subscription prompts right after a 30s scan (`SRC-011`) | Camera Pulse Apps | Never gate results behind paywalls |
| 17 | **Subscriptions** | Negative | Accidental trial rollovers into expensive annual charges / hard cancellation (`SRC-015`) | Welltory | Free model eliminates billing distrust |
| 18 | **Subscriptions** | Negative | Core utility features or unlimited items locked behind recurring fees (`SRC-012`, `SRC-015`) | Medisafe, StepsApp, Plant Nanny | Keep core habit tools permanently free |
| 19 | **UI / Complexity** | Negative | Backlash against forced UI overhaul and AI "slop"/prompts crowding dashboard (`SRC-016`) | Fitbit / Google Health | Keep Home dashboard clean and human-focused |
| 20 | **UI / Complexity** | Negative | Removal of beloved simple legacy views/dashboards (`SRC-016`) | Fitbit / Google Health | Maintain predictable, stable navigation |
| 21 | **Account / Sync** | Negative | Forced migration to Google Account / loss of standalone login (`SRC-003`, `SRC-016`) | Fitbit | Never force cloud account creation |
| 22 | **Sync bugs** | Negative | Broken Bluetooth syncing and missing data continuity after updates (`SRC-016`) | Fitbit, Samsung Health | Local-first SQLite avoids cloud/BT sync fragility |
| 23 | **PPG accuracy** | Negative | Erratic/fluctuating camera BPM readings vs. pulse oximeter under varied lighting (`SRC-016`) | Instant Heart Rate | **Critical:** Enforce signal-quality rejection & validation gate |
| 24 | **Stress/HRV trust** | Negative | Disputed "low battery" / high-stress warnings misreading chronic fatigue or rest (`SRC-015`) | Welltory | Avoid opaque algorithmic health scores |
| 25 | **Privacy fears** | Negative | User alarm over camera/flash permissions for biometric apps (`SRC-016`) | Instant Heart Rate | Explain on-device-only frame processing clearly |
| 26–34 | **Cross-app themes** | Mixed | Additional recurring observations across Medisafe (US-only drug checker limits, `SRC-012`), Bearable/Finch (cloud/account dependency for backup, `SRC-013`), Eye Care apps (ad-supported timers vs. open-source minimalism, `SRC-014`), and Leap Fitness apps (high utility praised alongside ad fatigue, `SRC-007`, `SRC-009`). | Multiple | Reinforces local-first, ad-free, focused MVP |

**Sampling limitations:** Public reviews over-represent dissatisfied users (billing/bugs) and early enthusiasts; they cannot be treated as statistically representative of all users (`RESEARCH_LIMITATIONS.md`).

---

## SECTION 05 — Market Gap Analysis

| Gap ID | Description | Supporting Evidence | Competitors Affected | User Impact | Opportunity for Wellness Companion | Feasibility | Importance | Classification |
|---|---|---|---|---|---|---|---|---|
| **GAP-01** | **Ad-free, subscription-free phone-first wellness** | Free Android utilities rely heavily on ads/paywalls (`SRC-005`–`SRC-012`, `SRC-015`, `SRC-016`) | StepsApp, Leap apps, WaterMinder, Instant Heart Rate, Welltory | High friction, distrust, interrupted workflows | Deliver core tracking & reminders completely free and ad-free | High | High | **Strongly supported** |
| **GAP-02** | **Unified everyday habits without wearable/account lock-in** | Broad hubs require accounts (`SRC-002`, `SRC-003`); utilities are single-purpose | Samsung Health, Fitbit, single-purpose apps | App fragmentation or forced cloud sign-in | Combine steps, water, reminders, check-ins locally with zero login | High | High | **Strongly supported** |
| **GAP-03** | **Calm, non-AI-cluttered interface for all ages** | Backlash to AI prompts/overhauls (`SRC-016`); complex HRV dashboards (`SRC-015`) | Fitbit/Google Health, Welltory | Cognitive overload for casual & older users | Clean typography, generous touch targets, simple cards | High | High | **Moderately supported** |
| **GAP-04** | **Transparent Android background-restriction guidance** | Users blame apps when OEM battery savers kill reminders (`SRC-016`) | Drink Water Reminder, step apps | Missed reminders & lost trust | Built-in permission/battery-optimization explainer | High | Medium | **Moderately supported** |
| **GAP-05** | **Accessible, TalkBack-ready everyday wellness UI** | Public listings rarely verify accessibility; visual-only fills/charts common | WaterMinder, Plant Nanny, Welltory | Excludes low-vision & older users | Accessibility-first engineering (`ENGINEERING_STANDARDS.md`) | High | High | **Hypothesis requiring further research** |
| **GAP-06** | **Honest, quality-gated camera PPG** | Users complain of erratic readings & paywalls (`SRC-016`) | Instant Heart Rate, generic pulse apps | False reassurance or distrust | Strict signal-quality rejection + non-diagnostic framing | Low-Med (High R&D) | High | **Moderately supported** |
| **GAP-07** | **Integrated eye-strain + sedentary desk wellness** | Eye-strain reminders absent from major wellness hubs (`COMPETITOR_MATRIX.md`) | Samsung Health, Fitbit, Apple Health | Desk workers use separate timer apps | Unified quiet-hours schedule in R2 | High | Medium | **Hypothesis requiring further research** |

---

## SECTION 06 — SWOT Analysis

| Strengths *(Proposed / Architectural)* | Weaknesses *(Real Constraints)* |
|---|---|
| • Free & ad-free business model (`DOC-01`)<br>• Offline-first SQLite with no mandatory account<br>• Phone-first (no smartwatch required)<br>• Integrated daily habits (steps, water, reminders, journal)<br>• Accessibility-first design standards | • No dedicated wearable sensors (lower step/sleep fidelity when phone is on desk)<br>• Android hardware/camera fragmentation<br>• Camera PPG accuracy & validation risk<br>• Small initial engineering team / zero marketing budget<br>• Android OEM background execution limits |
| **Opportunities *(Evidence-Informed)* ** | **Threats *(Market & Platform)* ** |
| • User fatigue with subscription paywalls & ad-heavy utilities (`SRC-015`, `SRC-016`)<br>• Backlash against forced accounts & AI UI clutter (`SRC-003`, `SRC-016`)<br>• Growing Android broadband & local-device base in Pakistan (`SRC-018`)<br>• Underserved older adults & accessibility-focused users | • Pre-installed platform apps (Samsung Health, Apple Health)<br>• Health Connect ecosystem shift (`SRC-001`)<br>• Google Play Health/Medical & permission policy rejections<br>• User retention drop-off without social/gamification hooks<br>• Low-quality copycat apps eroding trust in camera PPG |

---

## SECTION 07 — Competitive Positioning

### 7.1 Positioning Statement
For **everyday smartphone users across all age groups—including those without a smartwatch and those in privacy-conscious or bandwidth-constrained environments**—who want **a simple, trustworthy way to stay active, hydrated, and mindful of daily habits**, **Wellness Companion** is an **offline-first, ad-free personal wellness app** that **combines daily steps, hydration, preventive reminders, and wellness check-ins on your phone** without **requiring wearable hardware, a cloud account, or subscriptions**.

### 7.2 Evaluation of Proposed Differentiators
1. **Wearable-independent daily wellness:** *Common but well executed* (pedometers/water apps already do this individually; combining them calmly is the edge).
2. **Privacy-first local storage:** *Uncommon* (most multi-feature Android hubs sync to cloud accounts).
3. **No mandatory account:** *Uncommon* among multi-feature hubs (Samsung Health & Fitbit require accounts).
4. **Completely free and ad-free:** *Uncommon* among independent Android utilities (almost all use ads or subscriptions).
5. **Combined steps, hydration, reminders, and wellness journal:** *Uncommon* in a lightweight, non-wearable package.
6. **Simple interface for different age groups:** *Not yet proven* (must be validated via usability & accessibility testing).
7. **Transparent measurement limitations:** *Uncommon* (few consumer PPG/step apps prominently reject bad readings or explain limits).

*(Per guidelines, terms like "first", "only", "best", or "most accurate" are avoided.)*

---

## SECTION 08 — Feature Prioritization (RICE & Safety Gate)

*RICE formula: `(Reach * Impact * Confidence) / Effort` (Reach 1–10 scale, Impact 0.25–3, Confidence 0.5–1.0, Effort person-sprints). Safety/technical gates override RICE.*

| Feature | User Value | Market Evidence | R | I | C | E | RICE Score | Technical Risk | Recommendation |
|---|---|---|---|---|---|---|---|---|---|
| **Hydration Tracking & Quiet-Hours Reminders** | Very High | High demand; competitors paywall/ad-gate (`SRC-008`, `SRC-009`, `SRC-015`) | 9 | 2 | 0.9 | 2 | **8.1** | Low-Med (OEM notifications) | **Prioritize in Release 1 MVP** |
| **Offline-First Local SQLite + Export/Delete** | High | Strong privacy/no-login preference (`SRC-007`, `SRC-016`) | 10 | 2 | 0.9 | 3 | **6.0** | Medium (Encryption design) | **Prioritize in Release 1 MVP** |
| **Daily Dashboard & Onboarding** | High | Backlash to cluttered/AI UIs (`SRC-016`) | 10 | 2 | 0.8 | 3 | **5.3** | Low | **Prioritize in Release 1 MVP** |
| **Phone Step Tracking (`SensorManager`)** | Very High | Core expectation; offline pedometers popular (`SRC-005`, `SRC-007`) | 9 | 2 | 0.8 | 4 | **3.6** | Medium (OEM fragmentation) | **Prioritize in Release 1 MVP** |
| **Wellness Journal & Sleep/Energy Check-in** | Medium-High | Completes daily reflection without complexity | 7 | 1.5 | 0.7 | 2 | **3.7** | Low | **Prioritize in Release 1 MVP** |
| **Sedentary Reminders** | Medium | Desk-worker need; complements steps | 7 | 1.5 | 0.7 | 3 | **2.5** | Medium (False triggers) | **Include in Release 1 (P1)** |
| **Medication & Vitamin Reminders + PDF Export** | High | Medisafe paywalls unlimited meds (`SRC-012`) | 6 | 2 | 0.8 | 4 | **2.4** | Medium (Reliability expectations) | **Postpone to Release 2** |
| **Eye-Strain Reminders (20-20-20)** | Medium | Underserved in broad hubs | 5 | 1 | 0.7 | 2 | **1.8** | Low | **Postpone to Release 2** |
| **Camera PPG Pulse Estimation** | High | High curiosity, **but severe accuracy complaints** (`SRC-016`) | 7 | 2 | 0.5 | 6 | **1.2** | **High (Safety & Hardware)** | **Gate behind validation; do NOT block MVP launch if unvalidated** |

### Explicit Evaluation of Camera PPG in Release 1 MVP
**Recommendation:** **Keep Camera PPG gated behind a strict feasibility and reference-device validation gate.** Do **not** ship unvalidated PPG in the first public MVP merely to check a feature box. If PPG does not pass predefined error thresholds and signal-quality rejection tests across diverse skin tones and devices before Release 1 launch, launch Release 1 with Steps, Hydration, Reminders, and Wellness Check-ins first, and release PPG in a subsequent validated update.

---

## SECTION 09 — App Store Optimization (ASO) Summary

*(Full keyword matrix, store listing blueprint, and CRO strategy are in [ASO_KEYWORD_RESEARCH.md](./ASO_KEYWORD_RESEARCH.md).)*

- **High-priority differentiated long-tail keywords:** `step counter without smartwatch`, `free water reminder app`, `offline health tracker`, `simple health tracking app`, `daily wellness companion`.
- **High-priority core/feature keywords:** `step counter`, `water tracker`, `hydration reminder`, `daily wellness tracker`, `health reminders`.
- **Store listing strategy:** Pair a concise brand name (`PD-001` pending) with functional keywords in the 30-char Google Play title, lead the 80-char short description with *"offline, free, no smartwatch"*, and use clean botanical screenshots (Forest Green / Warm Off-White) that contrast with ad-heavy or neon competitors.

---

## SECTION 10 — Pakistan & International Market Opportunity

### Verified Pakistan Context (`SRC-018`)
- **Android Dominance & Local Assembly:** Local manufacturing plants assemble ~84–85% of Pakistan's commercial handset demand, led by budget and mid-range Android devices (e.g., VGO Tel, Infinix, Tecno, Xiaomi).
- **Connectivity:** PTA data indicates 210–212M+ total telecom subscriptions and 161–164M+ mobile broadband subscriptions (~65% broadband penetration, ~90% 3G/4G population coverage), alongside rising digital health adoption.
- **Implication for Wellness Companion:** Budget/mid-range Android dominance makes **offline-first performance, low battery/RAM footprint, and hardware capability detection** critical—not optional.

### General International Context
- Global Android users face widespread **subscription fatigue**, **ad overload** in free utilities, and **privacy/account friction** in major ecosystems (`SRC-003`, `SRC-015`, `SRC-016`).

### Assumptions Requiring Local User Research
- Willingness of Pakistani users across age groups to use an English-first vs. Urdu-localized wellness app.
- Trust in camera-based pulse estimation vs. traditional clinic/pharmacy checks.

### Launch Market Recommendation
**Recommended Strategy: Dual-track English launch (Pakistan + International Android via Google Play), optimizing for low-end/mid-range Android reliability first.**  
Launching globally in English on Google Play captures international privacy-conscious and subscription-fatigued users while simultaneously serving urban Pakistan's Android base—followed by **Urdu and priority international localization in Release 3** (`PD-006`).

---

## SECTION 11 — Pricing & Business Model Comparison

| Model | Examples | Impact on User Experience | Wellness Companion Fit |
|---|---|---|---|
| **Ad-supported Free** | Leap Fitness apps, StepsApp free, WaterMinder Android free, Instant Heart Rate | Banner/interstitial interruptions; ad SDKs raise privacy concerns | **Rejected** (violates privacy & calm UX) |
| **Freemium / Subscription** | Fitbit/Google Health Premium ($99/yr), Welltory, Medisafe, StepsApp Pro | Paywalled charts/reminders; billing & cancellation complaints | **Rejected** for core product |
| **One-time Purchase / IAP** | WaterMinder legacy, StepsApp lifetime option | Upfront barrier for cost-sensitive users | Not used in approved model |
| **Hardware Ecosystem** | Samsung Health, Apple Health, Fitbit | Locks best features behind $200+ watches | **Rejected** (wearable-independent) |
| **Free, No Ads (Approved)** | **Wellness Companion** | Zero paywalls, zero ad SDKs, high trust | **Approved baseline (`DOC-01`)** |

*Long-term sustainability (donations, grants, optional non-gating supporter models) remains unapproved future exploration only.*

---

## SECTION 12 — Final Market Opportunity Assessment

- **Is this application worth building?** **Yes, with disciplined scope.** There is clear user frustration with ad-heavy utilities and subscription/account-locked hubs, and a genuine gap for a calm, offline-first, ad-free everyday companion.
- **What creates the strongest value?** Combining **hydration + reminders + offline step tracking + simple check-ins** with **zero ads and zero login**.
- **What is already commoditized?** Basic step counting and basic water timers—meaning execution quality, calm UX, and reliability must be high.
- **What should we prioritize?** Release 1 core habits (Hydration, Steps, Quiet-Hours Reminders, Daily Check-ins, Local Export/Delete, Accessibility).
- **What should we postpone / gate?** **Gate Camera PPG** until validated on physical devices; postpone PDF reports, medication reminders, eye-strain reminders, and Health Connect to Releases 2–3.
- **What would make this product fail?** Shipping inaccurate/unvalidated PPG, failing on OEM Android background restrictions, bloated UI, or Play Store policy rejection.
- **What gives it a realistic chance of success?** Rock-solid Android reliability on mid-range hardware, authentic accessibility, transparent privacy, and focused ASO around wearable-free, offline, ad-free keywords.

---

## SECTION 13 — Research Limitations

*(Full details in [RESEARCH_LIMITATIONS.md](./RESEARCH_LIMITATIONS.md).)*  
Key limits: no proprietary download/revenue/search-volume data; qualitative (non-random) public review sampling; no hands-on accessibility audit of competitor apps; regional feature variations require local verification.

---

## SECTION 14–17 — Deliverables, Governance & References Index

- **Deliverables created:** [README.md](./README.md) (`DOC-02`), [COMPETITOR_MATRIX.md](./COMPETITOR_MATRIX.md), [ASO_KEYWORD_RESEARCH.md](./ASO_KEYWORD_RESEARCH.md), [RESEARCH_LIMITATIONS.md](./RESEARCH_LIMITATIONS.md).
- **Source Register:** [SOURCES.md](../research/SOURCES.md) (`SRC-001`–`SRC-018`).
- **Governance:** [PROJECT_TRACKER.md](../../PROJECT_TRACKER.md), [CHANGELOG.md](../../CHANGELOG.md), [Product Decisions](../decisions/DECISIONS.md) (`PD-001` remains pending Product Owner approval; `PD-002` added as a research-backed recommendation for PPG gating).
