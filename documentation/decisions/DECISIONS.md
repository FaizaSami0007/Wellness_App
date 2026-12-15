# Product and Technical Decisions

Use this file to record product decisions that are not purely architectural. Include date, alternatives, rationale, consequences, and approver.

## PD-001 — Core Product Positioning & Release Scope (DOC-01)
- **Date:** 2026-12-11 (Approved: 2026-12-16)
- **Status:** Approved (Option B: Balanced R1 Core)
- **Context:** Establishing the product vision, positioning, business model, and 3-release feature roadmap in `DOC-01` and `DOC-19`.
- **Decision:**
  - Position Wellness Companion as an everyday, wearable-independent wellness companion (*"Your everyday health companion — no smartwatch required."*), never a diagnostic medical device.
  - Maintain a completely free, ad-free, account-optional, offline-first model.
  - Approve Option B (Balanced R1 Core): Onboarding, Dashboard, phone-based step tracking (`TYPE_STEP_COUNTER` + honest unavailable fallback), hydration (`ml`/`oz`), hydration/sedentary reminders with quiet hours, sleep/energy check-ins, local history, export/wipe, settings, and accessibility.
  - Gate camera-based PPG pulse estimation in Release 1 behind a written validation protocol and physical-device accuracy/signal-quality gates.
- **Alternatives considered:** Gating advanced features behind subscriptions or ads; shipping unvalidated PPG readings as a default feature.
- **Rationale:** Maximizes user trust, accessibility across age groups, and health-safety compliance.
- **Consequences:** All Release 1–3 targets and PPG release readiness remain subject to validation gates; alternative sustainability models require separate future approval.
- **Approver:** Product Owner (2026-12-16).

## Pending Product Decisions (Tracked from DOC-01)
- Final commercial product name (working name: `Wellness Companion`).
- Final Android `package` and iOS `bundleIdentifier` (currently `com.example.wellnesscompanion`).
- Priority languages for Release 3 localization.
- Legal/licensing model for public distribution.

## PD-002 — Camera PPG Release 1 Gating & Dual-Track English Launch (DOC-02 Recommendation)
- **Date:** 2026-12-11 (Approved: 2026-12-16)
- **Status:** Approved (Option B: Disabled Flag + Separate Validation Track)
- **Context:** Market research (`DOC-02`) confirmed widespread user complaints regarding erratic camera PPG readings on consumer phones (`SRC-016`) and strong demand for ad-free, offline-first steps, hydration, and reminders across both Pakistan's budget/mid-range Android base and international users (`SRC-018`).
- **Decision:**
  1. Keep PPG strictly isolated and disabled (`ppg_feature_enabled = 0`) in Release 1 and excluded from R1 store claims while feasibility/validation proceeds on a separate conditional track (`OI-007`).
  2. Target a **dual-track English Google Play launch** (Pakistan + International) optimized for budget/mid-range Android devices first, deferring Urdu and additional languages to Release 3.
- **Alternatives considered:** Shipping unvalidated PPG in Release 1; launching Pakistan-only or international-only.
- **Consequences:** Protects product trust and Play Store ratings while validating local/international demand before localization investment.
- **Approver:** Product Owner (2026-12-16).

## Group 1 Technical & Design Baseline Approvals (`DOC-19`, 2026-12-16)
- **`OI-003` (Minimum Android API Level):** **Approved** — **API 29 (Android 10.0)** baseline (or API 28 if `OI-008` budget Pakistan device matrix requires Android 9 reach).
- **`OI-005` (SQLite Encryption & Backup Policy):** **Approved** — **Option B:** SQLCipher AES-256 + 256-bit key in `expo-secure-store` (Android Keystore) + full `dataExtractionRules` backup exclusion (`<cloud-backup>` and `<device-transfer>`).
- **`ARCH-OI-002` (Custom Development Build Strategy):** **Approved** — **Hybrid Approach:** Local Android Studio on Windows for fast Kotlin/SQLCipher debugging + EAS Build for reproducible QA/Release `.aab`s, preserving Expo SDK `54`.
- **`DES-OI-002` (Design Contrast Remediation):** **Approved** — Replace text/UI tokens with `#526059` (`textSecondary`, `6.00:1`), `#276B50` (`success`, `6.35:1`), and `#4A6E5B` (`sage` text/UI, `5.19:1`), keeping `#729783` and `#D99B78` decorative only.
