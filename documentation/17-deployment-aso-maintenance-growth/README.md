# DOC-17 — Deployment, App Store Optimization, Maintenance & Growth

| Field | Value |
|---|---|
| **Document ID** | `DOC-17` (`DOC17-01`) |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-16` |
| **Product** | Wellness Companion *(working name; final branding pending `PD-006`)* |
| **Phase** | Phase 6.1 — Launch Planning & Product Operations |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54`, TypeScript `~5.9.2`, SQLite (`expo-sqlite ~16.0.0`) |

---

## 1. Purpose, Scope & Governance

This specification defines the **Deployment, App Store Optimization (ASO), Maintenance & Growth (`DOC-17`)** blueprint for **Wellness Companion**, completing the pre-implementation documentation foundation (`DOC-01` through `DOC-17`).

- **Not Production-Ready:** Documentation completion does **not** mean the app is built, tested, or ready for Google Play. All launch items currently sit at `Documented` status.
- **Preserved Decisions:** `PD-001`, `PD-002`, `PD-006`, `OI-003`–`010`, `ARCH-OI-*`, `DB-OI-*`, `SEN-OI-*`, `SEC-OI-*`, and `GAP-01`–`04` remain unresolved. Expo SDK `54` is preserved untouched.

---

## 2. Document Index (`18` Deliverables — All `Draft`)

| # | Code | File | Focus |
|---|---|---|---|
| 1 | `DOC17-01` | [`README.md`](./README.md) | Master overview, governance, index |
| 2 | `DOC17-02` | [`DEPLOYMENT_ARCHITECTURE_AND_ENVIRONMENTS.md`](./DEPLOYMENT_ARCHITECTURE_AND_ENVIRONMENTS.md) | Environments, build profiles, signing, iOS readiness |
| 3 | `DOC17-03` | [`ANDROID_BUILD_AND_RELEASE_PROCEDURE.md`](./ANDROID_BUILD_AND_RELEASE_PROCEDURE.md) | SDK 54 `.aab` build, Play App Signing, rollback |
| 4 | `DOC17-04` | [`GOOGLE_PLAY_CONSOLE_AND_STORE_COMPLIANCE.md`](./GOOGLE_PLAY_CONSOLE_AND_STORE_COMPLIANCE.md) | API 36, 12-tester/14-day closed test, declarations |
| 5 | `DOC17-05` | [`APP_STORE_LISTING_AND_METADATA_STRATEGY.md`](./APP_STORE_LISTING_AND_METADATA_STRATEGY.md) | Provisional name/copy, R1-only claims, localization |
| 6 | `DOC17-06` | [`ASO_KEYWORD_AND_SEARCH_VISIBILITY_STRATEGY.md`](./ASO_KEYWORD_AND_SEARCH_VISIBILITY_STRATEGY.md) | Keyword clusters & dual-track PK/international ASO |
| 7 | `DOC17-07` | [`APP_SCREENSHOTS_AND_CREATIVE_ASSET_PLAN.md`](./APP_SCREENSHOTS_AND_CREATIVE_ASSET_PLAN.md) | `512x512`, `1024x500`, and 6-screen `1080x1920` plan |
| 8 | `DOC17-08` | [`LAUNCH_MARKETING_AND_GO_TO_MARKET_STRATEGY.md`](./LAUNCH_MARKETING_AND_GO_TO_MARKET_STRATEGY.md) | Organic free/ad-free GTM & cost categories |
| 9 | `DOC17-09` | [`PRIVACY_FIRST_ANALYTICS_AND_MEASUREMENT.md`](./PRIVACY_FIRST_ANALYTICS_AND_MEASUREMENT.md) | Zero-SDK Play Console metrics vs. unmeasurable items |
| 10 | `DOC17-10` | [`ONBOARDING_ACTIVATION_AND_USER_RETENTION.md`](./ONBOARDING_ACTIVATION_AND_USER_RETENTION.md) | Ethical activation & anti-dark-pattern retention |
| 11 | `DOC17-11` | [`CUSTOMER_SUPPORT_AND_FEEDBACK_OPERATIONS.md`](./CUSTOMER_SUPPORT_AND_FEEDBACK_OPERATIONS.md) | Support channels, triage, PII redaction rules |
| 12 | `DOC17-12` | [`MAINTENANCE_AND_VERSIONING_POLICY.md`](./MAINTENANCE_AND_VERSIONING_POLICY.md) | SemVer, `versionCode`, SDK 54 upgrade policy |
| 13 | `DOC17-13` | [`POST_RELEASE_MONITORING_AND_INCIDENT_RESPONSE.md`](./POST_RELEASE_MONITORING_AND_INCIDENT_RESPONSE.md) | Android Vitals, `SEV-1`–`3` escalation & review |
| 14 | `DOC17-14` | [`SECURITY_UPDATES_AND_VULNERABILITY_MANAGEMENT.md`](./SECURITY_UPDATES_AND_VULNERABILITY_MANAGEMENT.md) | `npm audit` triage, security patching, key safety |
| 15 | `DOC17-15` | [`PRODUCT_ROADMAP_AND_POST_LAUNCH_EVOLUTION.md`](./PRODUCT_ROADMAP_AND_POST_LAUNCH_EVOLUTION.md) | R1, R1-Gated PPG (`PD-002`), R2, R3 roadmap |
| 16 | `DOC17-16` | [`GROWTH_EXPERIMENTS_AND_PRODUCT_OPTIMIZATION.md`](./GROWTH_EXPERIMENTS_AND_PRODUCT_OPTIMIZATION.md) | Ethical experiment framework (`Not Executed`) |
| 17 | `DOC17-17` | [`LAUNCH_RISK_REGISTER_AND_OPERATIONAL_READINESS.md`](./LAUNCH_RISK_REGISTER_AND_OPERATIONAL_READINESS.md) | `LCH-RSK-01`–`07` launch risk register |
| 18 | `DOC17-18` | [`LAUNCH_TRACEABILITY_AND_FINAL_READINESS_REGISTER.md`](./LAUNCH_TRACEABILITY_AND_FINAL_READINESS_REGISTER.md) | Consolidated readiness register & official sources |

---

## 3. Next Activity
- **Recommended Next Phase:** Product Owner & Engineering review/sign-off of pending governance decisions (`PD-001`, `PD-002`, `PD-006`, `OI-003`–`010`) followed by **Feasibility Prototyping & Phase 5 Implementation Planning**.
