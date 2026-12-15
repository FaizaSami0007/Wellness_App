# Project Structure and Code Organization

**Document ID:** DOC-12-SUP-6  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Document the actual current repository layout alongside the proposed future structure and naming conventions (without renaming or creating files now).  
**References:** `PROJECT_STRUCTURE.md`, `ENGINEERING_STANDARDS.md`, `app/`, `src/`, `modules/`.

---

## A. Current Project Structure *(Observed Read-Only)*
- **Implemented / Initialized:** `package.json` (Expo SDK 54), `app.json`, `tsconfig.json` (`@/* -> src/*`), `eslint.config.js`, `jest.config.js`, `.github/workflows/ci.yml`, `app/_layout.tsx`, `app/index.tsx`, `app/(tabs)/` (`_layout.tsx`, `index.tsx`, `hydration.tsx`, `routines.tsx`, `insights.tsx`), `app/onboarding/index.tsx`, `app/heart-rate/index.tsx`, `app/settings/index.tsx`, `src/database/` (`index.ts`, `schema.ts`), `src/theme/` (`colors.ts`, `spacing.ts`, `index.ts`), `src/types/wellness.ts`, `tests/unit/sample.test.ts`.
- **Placeholders / `.gitkeep` / READMEs Only:** `src/components/`, `src/features/`, `src/services/`, `src/hooks/`, `src/utils/`, `src/accessibility/`, `src/database/migrations/`, `modules/step-sensors/`, `modules/ppg-camera/`, `assets/`, `design/`, `scripts/`, `tests/integration/`, `tests/e2e/`.
- **Missing Infrastructure (Future):** No `eas.json`, no `android/`/`ios/` prebuild folders, no repositories/use-case services yet.

## B. Recommended Future Structure *(Proposed — Do Not Create Now)*
```text
Wellness-Companion/
├── app/                         # Thin Expo Router screens (Presentation only)
│   ├── (tabs)/                  # Home, Water, Routines, History (insights->history per IA-OI-001)
│   ├── onboarding/
│   ├── activity/                # SCR-ACT-001 Steps detail (or modal/stack)
│   ├── checkin/                 # SCR-WEL-001 Daily Check-in
│   ├── history/[date].tsx       # SCR-HIS-002 Day detail
│   ├── heart-rate/              # Conditional R1-Gated PPG screens
│   └── settings/                # Settings & Privacy stack
├── src/
│   ├── components/              # Shared accessible primitives (CMP-*)
│   ├── features/                # Feature services, hooks & domain rules (hydration, activity, reminders, checkin, history, privacy, ppg)
│   ├── database/                # SQLite client, versioned migrations, repositories
│   ├── services/                # Platform adapters (notifications, permissions, export)
│   ├── theme/                   # Design tokens (DOC-10)
│   ├── types/                   # Shared TypeScript domain interfaces
│   ├── accessibility/           # Shared A11y helpers & test utilities
│   └── utils/                   # Pure date/unit/validation helpers
├── modules/                     # Custom Expo/native modules (step-sensors, ppg-camera)
└── tests/                       # unit/, integration/, e2e/
```

## C. Naming Conventions
- **Components & Types:** `PascalCase` (`MetricCard.tsx`, `WaterLog`).
- **Hooks & Services/Repos:** `use*.ts` (`useHydration.ts`), `camelCase` (`hydrationRepository.ts`, `reminderScheduler.ts`).
- **Routes & Modules:** `kebab-case` (`heart-rate/`, `step-sensors/`).
- **Tests:** `*.test.ts(x)` mirrored under `tests/unit/` and `tests/integration/`.
