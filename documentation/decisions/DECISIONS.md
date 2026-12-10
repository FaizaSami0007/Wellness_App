# Product and Technical Decisions

Use this file to record product decisions that are not purely architectural. Include date, alternatives, rationale, consequences, and approver.

## PD-001 — Core Product Positioning & Release Scope (DOC-01)
- **Date:** 2026-12-11
- **Status:** Proposed (Pending Product Owner Approval)
- **Context:** Establishing the product vision, positioning, business model, and 3-release feature roadmap in `DOC-01`.
- **Decision:**
  - Position Wellness Companion as an everyday, wearable-independent wellness companion (*"Your everyday health companion — no smartwatch required."*), never a diagnostic medical device.
  - Maintain a completely free, ad-free, account-optional, offline-first model.
  - Gate camera-based PPG pulse estimation in Release 1 behind a written validation protocol and physical-device accuracy/signal-quality gates.
- **Alternatives considered:** Gating advanced features behind subscriptions or ads; shipping unvalidated PPG readings as a default feature.
- **Rationale:** Maximizes user trust, accessibility across age groups, and health-safety compliance.
- **Consequences:** All Release 1–3 targets and PPG release readiness remain subject to validation gates; alternative sustainability models require separate future approval.
- **Approver:** Pending Product Owner sign-off.

## Pending Product Decisions (Tracked from DOC-01)
- Final commercial product name (working name: `Wellness Companion`).
- Final Android `package` and iOS `bundleIdentifier` (currently `com.example.wellnesscompanion`).
- Priority languages for Release 3 localization.
- Legal/licensing model for public distribution.

## PD-002 — Camera PPG Release 1 Gating & Dual-Track English Launch (DOC-02 Recommendation)
- **Date:** 2026-12-11
- **Status:** Proposed (Pending Product Owner Approval)
- **Context:** Market research (`DOC-02`) confirmed widespread user complaints regarding erratic camera PPG readings on consumer phones (`SRC-016`) and strong demand for ad-free, offline-first steps, hydration, and reminders across both Pakistan's budget/mid-range Android base and international users (`SRC-018`).
- **Decision (Recommended):**
  1. Do **not** block Release 1 MVP launch if Camera PPG fails physical-device validation; keep PPG strictly gated behind a written validation protocol and signal-quality rejection tests.
  2. Target a **dual-track English Google Play launch** (Pakistan + International) optimized for budget/mid-range Android devices first, deferring Urdu and additional languages to Release 3.
- **Alternatives considered:** Shipping unvalidated PPG in Release 1; launching Pakistan-only or international-only.
- **Consequences:** Protects product trust and Play Store ratings while validating local/international demand before localization investment.
- **Approver:** Pending Product Owner sign-off.
