# ASO & Keyword Research

**Document ID:** DOC-02-SUP-2  
**Parent Document:** [DOC-02 Market Research & Competitor Analysis](./README.md)  
**Evidence Snapshot Date:** 2026-12-11  
**Source Register:** [SOURCES.md](../research/SOURCES.md)

> **Methodology Note:** Search volumes are **not** fabricated. Keyword competition and relevance are assessed from observed Google Play / App Store listing patterns (`SRC-017`) and verified competitor metadata. Commercial product name remains **pending** (`PD-001`).

---

## 1. Keyword Research Matrix

### 1.1 Primary Keywords
| Keyword | Search Intent | Relevance | Competition Evidence | Priority |
|---|---|---|---|---|
| `health tracker` | Broad multi-metric personal health tracking | High | Very High — dominated by Samsung Health, Google Health/Fitbit, Welltory (`SRC-002`, `SRC-003`, `SRC-017`) | Medium (supporting) |
| `wellness app` | Everyday wellbeing, routines, mindfulness | High | High — crowded by Fitbit, Finch, Bearable (`SRC-003`, `SRC-013`) | Medium |
| `step counter` | Automatic phone pedometer / daily steps | Very High | Very High — StepsApp, Leap Fitness Step Counter, Samsung Health (`SRC-005`, `SRC-007`, `SRC-017`) | High |
| `daily activity tracker` | Everyday movement & habit overview | High | High — broad fitness apps (`SRC-017`) | Medium |

### 1.2 Feature Keywords
| Keyword | Search Intent | Relevance | Competition Evidence | Priority |
|---|---|---|---|---|
| `water tracker` | Log daily water intake | Very High | High — WaterMinder, Plant Nanny, Leap Drink Water Reminder (`SRC-008`, `SRC-009`, `SRC-017`) | High |
| `hydration reminder` | Scheduled water drinking notifications | Very High | High — Drink Water Reminder, WaterMinder (`SRC-008`, `SRC-009`, `SRC-017`) | High |
| `heart rate monitor` | Check pulse / BPM | High (Gated R1) | Very High — Instant Heart Rate, Welltory, Leap Heart Rate Monitor (`SRC-010`, `SRC-011`) | Medium *(only if PPG gate passes)* |
| `camera heart rate` | Check pulse using phone camera without wearable | High (Gated R1) | Moderate-High — Instant Heart Rate, Heart Rate Monitor (`SRC-010`, `SRC-011`, `SRC-017`) | Medium *(only if PPG gate passes)* |
| `health reminders` | Sedentary, hydration, medication/eye-strain alerts | High | Moderate — fragmented across single-purpose reminder apps (`SRC-012`, `SRC-014`) | High |
| `daily wellness tracker` | Combined habits, sleep, energy, journal | Very High | Moderate — Bearable, Finch focus on symptoms/mental self-care (`SRC-013`) | High |

### 1.3 Long-Tail Keywords (Differentiated Opportunity)
| Keyword | Search Intent | Relevance | Competition Evidence | Priority |
|---|---|---|---|---|
| `step counter without smartwatch` | Phone-only pedometer without wearable | Very High | Low-Moderate — few major apps lead with wearable-free positioning in titles (`SRC-005`, `SRC-007`) | **Very High** |
| `free water reminder app` | Ad-free / no-paywall hydration reminder | Very High | Moderate — many top results are free-with-ads (`SRC-008`, `SRC-009`) | **Very High** |
| `offline health tracker` | Privacy-first, no-account local tracking | Very High | Low — most major hubs require cloud accounts (`SRC-002`, `SRC-003`) | **Very High** |
| `daily wellness companion` | Calm, everyday holistic habit support | Very High | Low-Moderate — aligns with working positioning (`SRC-017`) | High |
| `simple health tracking app` | Low-complexity UI for all ages | Very High | Low-Moderate — major apps trend toward complex/AI dashboards (`SRC-016`) | **Very High** |

---

## 2. Competitor Store Listing Analysis

Observed patterns across Google Play listings (`SRC-005`, `SRC-007`, `SRC-008`, `SRC-009`, `SRC-010`, `SRC-017`):
1. **App Names / Titles:** Successful Android utilities pack 1–2 high-intent keywords alongside the brand within Google Play's 30-character limit (e.g., *StepsApp Pedometer*, *Drink Water Reminder*, *Instant Heart Rate*).
2. **Short Descriptions (80 chars):** Top listings summarize 2–3 core benefits + differentiator (e.g., "no login", "built-in sensor", "offline").
3. **Full Descriptions:** Structured into scannable feature bullets (Steps, Water, Reminders, Insights) with natural 2–3% keyword density (`SRC-017`).
4. **Visuals & Icons:** Single-purpose apps use literal icons (shoe, water drop, heart); multi-feature wellness apps risk generic icons unless they establish a distinct botanical/calm brand motif.
5. **Ratings & Review Themes:** High ratings correlate with simplicity and reliability; 1-star spikes consistently follow unexpected paywalls, ad overload, broken background notifications, or forced UI/account changes (`SRC-015`, `SRC-016`).

---

## 3. Proposed ASO Strategy (Google Play First)

> **Policy Guardrail:** Store metadata must **never** claim medical diagnosis, clinical accuracy, or unverified PPG capabilities, and must **not** promise #1 rankings.

1. **Product Naming Approach (`PD-001` pending):** Choose a concise, memorable brand name (10–14 chars) so the 30-character Google Play title can pair it with high-intent functional keywords (e.g., `<Brand>: Steps, Water & Wellness`).
2. **Short Description (<= 80 chars):** Lead with wearable-free, privacy-first value: e.g., *"Daily steps, water reminder & wellness journal — offline, free, no smartwatch."* (78 chars).
3. **Full Description Structure:**
   - Opening hook: Wearable-independent, offline-first, no ads, no mandatory account.
   - Scannable feature sections: Daily Step Counter, Smart Hydration & Reminders, Daily Check-In & Sleep/Energy Journal, Privacy & Accessibility First, Honest Wellness Disclaimer (only include Camera Pulse Estimation if validated and enabled in Release 1).
4. **Screenshot Sequence (CRO):**
   - Frame 1: Hero value proposition (*"Your everyday health companion — no smartwatch required"*).
   - Frame 2: Calm Daily Dashboard (Steps, Water, Check-in).
   - Frame 3: 1-Tap Hydration & Quiet-Hours Reminders.
   - Frame 4: Offline-First & Private (No Account, No Ads, Local Export/Delete).
   - Frame 5: Accessible Design (Readable text, clear labels, calm palette).
5. **App Icon Direction:** Clean, high-contrast botanical/wellness motif in Forest Green (`#173D32`) and Warm Off-White (`#F6F4EC`)—standing out from neon fitness and generic red-heart icons.
6. **Localization Plan:** Launch in English first (international + urban Pakistan); plan Urdu and priority international languages in Release 3 (`PD-006`).
7. **Genuine Review Acquisition:** Prompt for optional Play Store feedback only after a user completes positive multi-day milestones (never gating features behind ratings).
8. **Ongoing Measurement:** Use Google Play Console Store Listing Experiments (A/B tests on short description, icon, and screenshots) and keyword rank monitoring (`SRC-017`).
