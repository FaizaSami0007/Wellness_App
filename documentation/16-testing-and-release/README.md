# DOC-16 — Engineering Quality, Testing & Release Strategy

| Field | Value |
|---|---|
| **Document ID** | `DOC-16` (`DOC16-01`) |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-16` |
| **Product** | Wellness Companion *(working name; final branding pending `PD-006`)* |
| **Phase** | Phase 5.2 — Engineering Quality, Testing & Release Strategy |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54`, TypeScript `~5.9.2`, `jest ~29.7.0`, `jest-expo ~54.0.0`, `eslint ^9.0.0` |

---

## 1. Purpose, Scope & Testing Philosophy

This specification defines the **Engineering Quality, Testing & Release Strategy (`DOC-16`)** for **Wellness Companion**, turning `DOC-01`–`DOC-15` into an actionable test pyramid, functional/database/sensor/a11y/security test plans, Android compatibility matrix, CI/CD roadmap, and Go/No-Go release gates.

- **Core Rule:** Planned tests are `Not Tested`; CI green (`typecheck`/`lint`/`jest`) does **not** prove physical Android hardware, battery, or TalkBack readiness.
- **Documentation-Only Scope:** Zero application code, CI workflows, Jest/ESLint configs, or Expo SDK `54` dependencies were modified.

---

## 2. Document Index (`18` Deliverables — All `Draft`)

| # | Code | File | Focus |
|---|---|---|---|
| 1 | `DOC16-01` | [`README.md`](./README.md) | Master overview, scope, governance, index |
| 2 | `DOC16-02` | [`QUALITY_ASSURANCE_STRATEGY.md`](./QUALITY_ASSURANCE_STRATEGY.md) | QA principles & `DOC-06` NFR verification matrix |
| 3 | `DOC16-03` | [`TESTING_LEVELS_AND_TEST_PYRAMID.md`](./TESTING_LEVELS_AND_TEST_PYRAMID.md) | 5-tier test pyramid (Unit -> Physical Device) |
| 4 | `DOC16-04` | [`TEST_ENVIRONMENT_AND_TEST_DATA_MANAGEMENT.md`](./TEST_ENVIRONMENT_AND_TEST_DATA_MANAGEMENT.md) | Environments, isolated DBs, clocks, synthetic fixtures |
| 5 | `DOC16-05` | [`FUNCTIONAL_TEST_PLAN_AND_TEST_CASE_CATALOGUE.md`](./FUNCTIONAL_TEST_PLAN_AND_TEST_CASE_CATALOGUE.md) | `FT-*` functional test catalogue (`Not Tested`) |
| 6 | `DOC16-06` | [`DATABASE_AND_MIGRATION_TEST_STRATEGY.md`](./DATABASE_AND_MIGRATION_TEST_STRATEGY.md) | `DB-TC-01`–`05` SQLite & migration tests |
| 7 | `DOC16-07` | [`SENSOR_AND_PPG_VALIDATION_TEST_STRATEGY.md`](./SENSOR_AND_PPG_VALIDATION_TEST_STRATEGY.md) | 5 evidence tiers, step & gated PPG test strategy |
| 8 | `DOC16-08` | [`ACCESSIBILITY_AND_USABILITY_TEST_STRATEGY.md`](./ACCESSIBILITY_AND_USABILITY_TEST_STRATEGY.md) | `A11Y-TC-001`–`015` & `UT-01`–`13` execution plan |
| 9 | `DOC16-09` | [`PERFORMANCE_BATTERY_AND_RELIABILITY_TEST_PLAN.md`](./PERFORMANCE_BATTERY_AND_RELIABILITY_TEST_PLAN.md) | Start time, SQLite perf, memory, battery, offline |
| 10 | `DOC16-10` | [`SECURITY_PRIVACY_AND_COMPLIANCE_TEST_PLAN.md`](./SECURITY_PRIVACY_AND_COMPLIANCE_TEST_PLAN.md) | `SEC-TC-01`–`09` execution & evidence plan |
| 11 | `DOC16-11` | [`ANDROID_DEVICE_COMPATIBILITY_AND_TEST_MATRIX.md`](./ANDROID_DEVICE_COMPATIBILITY_AND_TEST_MATRIX.md) | Representative OEM/API device matrix (`Not Tested`) |
| 12 | `DOC16-12` | [`CI_CD_AND_AUTOMATED_QUALITY_GATES.md`](./CI_CD_AND_AUTOMATED_QUALITY_GATES.md) | Verified `.github/workflows/ci.yml` vs. proposed gates |
| 13 | `DOC16-13` | [`DEFECT_MANAGEMENT_AND_TEST_EVIDENCE.md`](./DEFECT_MANAGEMENT_AND_TEST_EVIDENCE.md) | Defect lifecycle, severity/priority, redacted template |
| 14 | `DOC16-14` | [`RELEASE_STRATEGY_AND_ENVIRONMENTS.md`](./RELEASE_STRATEGY_AND_ENVIRONMENTS.md) | Dev -> Dev Build -> QA -> Closed -> Production AAB |
| 15 | `DOC16-15` | [`RELEASE_ACCEPTANCE_CRITERIA_AND_GO_NO_GO_CHECKLIST.md`](./RELEASE_ACCEPTANCE_CRITERIA_AND_GO_NO_GO_CHECKLIST.md) | Mandatory Go/No-Go checklist & PPG gate (`PD-002`) |
| 16 | `DOC16-16` | [`POST_RELEASE_MONITORING_MAINTENANCE_AND_ROLLBACK.md`](./POST_RELEASE_MONITORING_MAINTENANCE_AND_ROLLBACK.md) | Play Vitals, zero-telemetry maintenance, rollback |
| 17 | `DOC16-17` | [`RELEASE_RISK_REGISTER_AND_QUALITY_METRICS.md`](./RELEASE_RISK_REGISTER_AND_QUALITY_METRICS.md) | `REL-RSK-01`–`06` & proposed quality dashboard |
| 18 | `DOC16-18` | [`TEST_TRACEABILITY_AND_RELEASE_DECISION_REGISTER.md`](./TEST_TRACEABILITY_AND_RELEASE_DECISION_REGISTER.md) | Traceability matrix, coverage gaps, governance |

---

## 3. Governance & Next Phase

- **Preserved Pending Decisions:** `PD-001`, `PD-002`, `PD-006`, plus all open issues (`OI-003`–`010`, `ARCH-OI-*`, `DB-OI-*`, `SEN-OI-*`, `SEC-OI-*`).
- **Next Recommended Phase:** **Phase 6.1 — `DOC-17`: Deployment, App Store Optimization, Maintenance & Growth** *(do not begin until authorized)*.
