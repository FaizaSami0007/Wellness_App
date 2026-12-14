# Information Architecture Specification (DOC-08)

**Document ID:** DOC-08  
**Version:** 1.0  
**Status:** **Draft** *(Pending Product Owner & UX Review)*  
**Date:** 2026-12-14  
**Purpose:** Define the complete Information Architecture (IA) for Wellness Companion—organizing screens, navigation hierarchy, dashboard content priority, permission/offline/error states, and R2/R3 extensibility.  
**Scope:** Release 1 MVP (`15` screens), Conditional R1-Gated Camera PPG (`4` screens), and Deferred R2/R3 (`9` screens). Documentation only; no application code modified.  
**Supporting Deliverables:** [APPLICATION_SITEMAP.md](./APPLICATION_SITEMAP.md) \| [NAVIGATION_MODEL.md](./NAVIGATION_MODEL.md) \| [SCREEN_INVENTORY.md](./SCREEN_INVENTORY.md) \| [CONTENT_HIERARCHY.md](./CONTENT_HIERARCHY.md) \| [USER_NAVIGATION_FLOWS.md](./USER_NAVIGATION_FLOWS.md) \| [NAVIGATION_AND_ROUTE_MATRIX.md](./NAVIGATION_AND_ROUTE_MATRIX.md) \| [IA_VALIDATION_AND_TRACEABILITY.md](./IA_VALIDATION_AND_TRACEABILITY.md) \| [IA_OPEN_ISSUES_AND_DECISIONS.md](./IA_OPEN_ISSUES_AND_DECISIONS.md)  
**Upstream Baselines:** [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [DOC-04](../04-srs/README.md) \| [DOC-05](../05-functional-requirements/README.md) \| [DOC-06](../06-non-functional-requirements/README.md) \| [DOC-07](../07-user-stories/README.md)

---

## 1. Executive Summary
Wellness Companion's IA organizes everyday smartphone wellness into **4 stable bottom tabs** (`Home`, `Water`, `Routines`, `History`) supported by shallow, predictable stack screens and focused modals (`15` active R1 screens total), an isolated **Conditional R1-Gated** Camera PPG branch (`4` screens), and clean extension points for **R2/R3** (`9` deferred screens) without adding navigation clutter.

## 2. Purpose of Information Architecture
Translates `DOC-01`–`DOC-07` into a coherent structural blueprint before detailed screen workflows (`DOC-09`) and UI/UX visual design (`DOC-10`), ensuring users of all ages and technical comfort levels can find, understand, and act on daily habits in `<= 2` taps.

## 3. IA Design Principles
1. **Shallow & Predictable:** Maximum 2 stack levels beneath any primary tab (`SRC-020`).
2. **Habit-Centered Grouping:** Group by daily user intent (`Home`, `Water`, `Routines`, `History`), not technical modules.
3. **Calm & Non-Clinical:** Plain everyday labels; avoid medicalized terminology (`CONTENT_HIERARCHY.md`).
4. **Honest States:** Empty, offline, denied-permission, and unavailable-sensor states are first-class citizens.
5. **Strict Release Isolation:** Gated PPG and deferred R2/R3 capabilities never clutter R1 navigation.

## 4. Product and Release Context
Follows confirmed direction (Android-first, iOS-ready, offline-first SQLite, no mandatory account, free, ad-free, non-diagnostic) and preserves pending decisions `PD-001`, `PD-002`, and `PD-006`.

## 5. Target Users and Accessibility Considerations
Built around `DOC-03` primary personas (`P-01`, `P-02`, `P-03`, `P-05`, `P-06`) and accessibility/secondary baselines (`P-04`, `P-07`): flat 4-tab navigation, explicit text labels alongside icons, `>= 48dp` touch targets, `200%` font scaling without clipping, TalkBack/VoiceOver reading order, WCAG AA contrast, non-color status cues, and safe destructive confirmations (`SCR-PRV-002`).

## 6. Proposed Application Structure
See [APPLICATION_SITEMAP.md](./APPLICATION_SITEMAP.md) for Mermaid sitemaps covering R1, Conditional PPG, and Deferred R2/R3.

## 7. Primary Navigation Recommendation
**4 Bottom Tabs:** `Home` (`SCR-HOME-001`), `Water` (`SCR-HYD-001`), `Routines` (`SCR-REM-001`), `History` (`SCR-HIS-001`). *(Tab 4 label vs. scaffold `insights` is tracked in `IA-OI-001`.)*

## 8. Secondary Navigation
Stack and modal destinations: Onboarding (`SCR-ONB-001`–`003`), Steps Detail (`SCR-ACT-001`), Daily Check-in combining sleep/energy/notes (`SCR-WEL-001`), History Day Detail (`SCR-HIS-002`), Settings (`SCR-SET-001`), Privacy & Data (`SCR-PRV-001`), Delete All Confirmation (`SCR-PRV-002`), and isolated Conditional PPG (`SCR-PPG-001`–`004`). See [NAVIGATION_MODEL.md](./NAVIGATION_MODEL.md).

## 9. Screen Grouping
Full 28-screen inventory (`SCR-[AREA]-[NUMBER]`) with purposes, entry/exit points, permissions, and empty/error states is in [SCREEN_INVENTORY.md](./SCREEN_INVENTORY.md).

## 10. Dashboard Information Hierarchy
`SCR-HOME-001` prioritizes Greeting/Date + Settings gear -> Hydration Card (with quick-add) -> Steps Card -> Daily Check-in Card -> *(Conditional Pulse Card only if validated)* -> Non-diagnostic disclaimer. See [CONTENT_HIERARCHY.md](./CONTENT_HIERARCHY.md).

## 11. Content Organization & Terminology
Standardizes plain-language labels (*Home, Water, Routines, History, Pulse Estimate, Daily Check-in, Movement Break, No data*) and excludes clinical/technical jargon (`CONTENT_HIERARCHY.md`).

## 12. Permission Entry-Point Strategy
Permissions are never demanded upfront before explanation: `SCR-ONB-003` offers optional, non-blocking rationales for `ACTIVITY_RECOGNITION` and `POST_NOTIFICATIONS`; `CAMERA` is requested **only** inside gated `SCR-PPG-001` when enabled. Denied/revoked permissions surface non-blocking recovery links in `SCR-ACT-001`, `SCR-REM-001`, and `SCR-SET-001`.

## 13. Offline, Empty, Error & Permission-State Strategy
- **Empty states:** Explicit `"—"` / `"No check-in today"` / `"No data"` (never fake zeros).
- **Error states:** Inline validation (`SCR-HYD-002`, `SCR-WEL-001`), safe DB retry cards, and `SCR-PPG-004` poor-signal rejection.
- **Offline states:** 100% R1 parity in airplane mode with zero network error banners.
- **Permission states:** Not requested / Granted / Denied / Permanently denied / Revoked all degrade only the dependent feature while keeping the rest of the app usable.

## 14. Navigation Behavior and Android Back Behavior
Defined in [NAVIGATION_AND_ROUTE_MATRIX.md](./NAVIGATION_AND_ROUTE_MATRIX.md): Back pops modals -> pops stack -> switches non-Home tabs to `Home` -> exits from `Home` (with unsaved-edit guard on `SCR-WEL-001`).

## 15. Release 1, R2, R3, and Conditional PPG Boundaries
- **R1 (`15` screens):** Core wellness MVP.
- **Conditional R1-Gated (`4` screens):** Camera PPG (`SCR-PPG-001`–`004`), isolated behind `PD-002` & `OI-007`.
- **R2 (`6` screens) & R3 (`3` screens):** Extend `Routines`, `History`, `Privacy`, and `Settings` without adding bottom tabs.

## 16. Relationship to DOC-01 through DOC-07
Full end-to-end mapping from `OBJ-*`, `P-*`, `JTBD-*`, `FR-*`, `NFR-*`, `US-*`, `AC-*`, and `AT-*` to `SCR-*` and Flows 01–16 is in [IA_VALIDATION_AND_TRACEABILITY.md](./IA_VALIDATION_AND_TRACEABILITY.md).

## 17. IA Assumptions and Constraints
- `IA-A-001`: 4 bottom tabs provide optimal clarity for both daily users and older adults (`P-04`).
- `IA-A-002`: Combining sleep, energy, and notes into `SCR-WEL-001` keeps check-ins `< 30s`.
- Constraints: Offline-first local storage, no account walls, `48dp+` targets, `200%` font scaling, and non-diagnostic framing.

## 18. Open Decisions
Tracked in [IA_OPEN_ISSUES_AND_DECISIONS.md](./IA_OPEN_ISSUES_AND_DECISIONS.md) (`IA-OI-001`–`004`), alongside pending `PD-001`, `PD-002`, and `PD-006`.

## 19. Validation Approach
Validate via prototype usability testing (`USER_RESEARCH_VALIDATION_PLAN.md`), TalkBack traversal, `200%` font-scale inspection, and `DOC-09` screen-by-screen workflow walkthroughs.

## 20. Acceptance Criteria for DOC-08
- [x] All 9 IA documents created in `Draft` status with consistent `SCR-*` IDs.
- [x] `29/29` R1 `Must` user stories mapped with zero orphan screens.
- [x] PPG isolated as Conditional R1-Gated; R2/R3 cleanly separated.
- [x] No application code or technical configuration modified.
- [ ] Product Owner & UX review and approval of `DOC-08` and `IA-OI-001`–`004`.
