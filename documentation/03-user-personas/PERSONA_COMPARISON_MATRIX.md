# Persona Comparison Matrix

**Document ID:** DOC-03-SUP-1  
**Parent Document:** [DOC-03 Target Audience & User Personas](./README.md)  
**Last updated:** 2026-12-11

> **How to use this matrix:** During UX design (`DOC-09`, `DOC-10`) and requirements engineering (`DOC-04`), check proposed flows against every **Primary** and **UX-Baseline** column. If a design choice helps `P-01` (speed) but breaks `P-04` (readability/touch targets) or `P-03` (privacy), refine the design so both constraints are satisfied.

## 1. Master Persona Comparison Table

| Dimension | `P-01` Hamza | `P-02` Ayesha | `P-03` Tariq | `P-04` Mrs. Siddiqui | `P-05` Bilal | `P-06` Sara | `P-07` Kamran |
|---|---|---|---|---|---|---|---|
| **Segment** | Desk Professional | University Student | Privacy-First User | Older Adult (Accessibility) | Budget Android / Low Connectivity | Everyday Routine Maintainer | Pulse-Curious User |
| **Primary Need** | Movement & water cues during work | Free all-in-one habit log | Local-only private records | Readable, forgiving UI | Lightweight offline reliability | Calm daily reflection | Honest pulse spot-checks |
| **Main Frustration** | Meeting notification fatigue | Paywalls & battery drain | Mandatory accounts & ad SDKs | Tiny text & deep menus | Data-heavy ads & crashes | Guilt streaks & fitness pressure | Erratic PPG & paywalls |
| **Most Relevant Feature** | Hydration + Sedentary reminders | Steps, Hydration, Check-in | Offline SQLite + Export/Delete | Dashboard, Hydration, Meds (R2) | Offline Steps + Water | Dashboard + Check-in + Goals | Gated Camera PPG + Trends (R2) |
| **Least Relevant (MVP)** | Med reminders, Cloud sync | Wearable sync | Cloud sync | Complex correlations | Cloud sync | Complex analytics | Sedentary desk alerts |
| **Connectivity Expectation** | Intermittent (Wi-Fi/Data) | Intermittent | **100% Offline-first** | Mostly home Wi-Fi | **Offline / Low data** | Steady Wi-Fi | Offline scan |
| **Privacy Expectation** | No-account preferred | No-login | **Maximum (Zero telemetry/ads)** | Plain privacy clarity | No ad trackers | Calm trust | In-memory camera only |
| **Accessibility Requirement** | Quick-tap / snooze | Low clutter, clear UI | Plain permission labels | **Critical (48dp+, 200% text, TalkBack)** | Compact-screen clarity | Minimal cognitive load | Clear finger placement |
| **MVP Priority** | **Primary** | **Primary** | **Primary** | **Secondary (UX Baseline)** | **Primary** | **Primary** | **Secondary (Gated)** |
| **Evidence Confidence** | Moderate | Moderate | High | High (`SRC-019`, `SRC-020`) | Moderate-High (`SRC-018`) | Moderate | Moderate (`SRC-016`) |

## 2. Design Decision Guardrails Derived from Matrix
1. **Speed vs. Readability (`P-01` + `P-04`):** Quick-log buttons must be 1–2 taps *and* at least `48dp x 48dp` with explicit text labels (never tiny icon-only chips).
2. **Offline vs. Sync (`P-03` + `P-05`):** Zero network calls required for onboarding, logging, reminders, or history; no loading spinners for local operations.
3. **Honesty vs. Curiosity (`P-07`):** Camera PPG is gated behind validation and signal-quality rejection (`PD-002`).
