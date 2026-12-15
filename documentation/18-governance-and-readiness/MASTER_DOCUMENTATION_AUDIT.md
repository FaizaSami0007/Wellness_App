# Master Documentation Consistency Audit

**Document ID:** DOC-18-SUP-01  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Scope:** Cross-document consistency audit across `DOC-01`–`DOC-17` (`193` files across `26` subdirectories in `documentation/`) vs. actual repository code.

---

## 1. Consistency Findings Register

| Finding ID | Affected Docs / Code | Exact Conflicting Statements or Identifiers | Why It Matters | Recommended Correction | Severity | Approval Required? |
|---|---|---|---|---|---|---|
| **AUD-001** | `documentation/14-health-algorithms/`, `15-security-privacy/`, `16-development-roadmap/`, `17-testing-qa/`, `18-deployment-aso/` vs. `DOC-14`–`DOC-17` & `DOC-18` | Phase-0 numbered stub folders (`14`–`18`) coexist alongside the full `DOC-14`–`DOC-17` suites and `18-governance-and-readiness` | Confuses developers/auditors navigating `documentation/` | Archive or remove obsolete Phase-0 stubs in an authorized cleanup PR | Medium | Tech Lead |
| **AUD-002** | `app/(tabs)/_layout.tsx` vs. `DOC-08`, `DOC-10` | Tab 4 is `insights` (`'Insights'`) and `tabBarActiveTintColor` is `'#245B49'` instead of `DOC-08` `History` and `DOC-10` Forest Green `'#173D32'` | Exposes R2 `Insights` terminology in R1 and diverges from design tokens (`IA-OI-004`, `ARCH-OI-007`) | Rename Tab 4 to `History` and align active tint to `#173D32` in Stage 1 | Medium | No (aligns to DOC-08/10) |
| **AUD-003** | `app/_layout.tsx` vs. `DOC-08`, `DOC-14`, `PD-002` | `Stack.Screen name="onboarding"` (file is `onboarding/index.tsx`) and `heart-rate/index` is registered in root Stack despite `PD-002` gate | Route mismatch risk and potential exposure of unvalidated PPG UI | Fix route name and gate `heart-rate/index` behind `ppg_feature_enabled === 1` in Stage 1 | **High** | PO (`PD-002`) |
| **AUD-004** | `src/database/schema.ts` & `index.ts` vs. `DOC-13` | Scaffold `v1` has 5 tables without `local_date` on `water_logs`, `UNIQUE(local_date)` on `daily_activity`, `user_preferences`, `daily_goal_snapshots`, `scheduled_notifications`, `app_runtime_state`, or a migration runner | App cannot store goals, preferences, or OS notification IDs or safely upgrade without `v1 -> v2` migration | Implement `v1 -> v2` migration runner in Stage 1 (`DOC-13`) | **High** | Tech Lead |
| **AUD-005** | `DOC-10` / `DOC-11` (`DES-OI-002`, `A11Y-OI-001`) | Certain `DOC-10` light-sage/coral text combinations failed WCAG AA contrast re-audit in `DOC-11` | Blocks accessibility compliance (`NFR-ACC-001`) | Apply `DOC-11` contrast token fixes before building UI primitives | **High** | Design / PO |
| **AUD-006** | `app.json` vs. `DOC-15`, `DOC-17` | `app.json` uses `com.example.wellnesscompanion`, lacks `dataExtractionRules`, `targetSdkVersion: 36`, and permission declarations | Blocks Play Store build & backup compliance | Update `app.json` once `PD-006`, `OI-003`, and `OI-005` are approved | **High** | PO (`PD-006`, `OI-005`) |

---

## 2. Overall Consistency Assessment

Product vision (`DOC-01`), market positioning (`DOC-02`), personas (`DOC-03`), requirements (`DOC-04`–`07`), UX (`DOC-08`–`11`), architecture (`DOC-12`), database (`DOC-13`), sensors (`DOC-14`), security (`DOC-15`), QA (`DOC-16`), and launch (`DOC-17`) are **strongly aligned** across the 17 active suites. All 6 inconsistencies above are either Phase-0 scaffold drift (`AUD-001`–`004`, `AUD-006`) or already tracked open issues (`AUD-005`).
