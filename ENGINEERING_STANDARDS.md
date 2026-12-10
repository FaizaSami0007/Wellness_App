# Engineering Standards

**Project:** Wellness Companion  
**Applies to:** All source code, native modules, tests, scripts, and documentation.

---

## 1. Code Organization
- **Separation of concerns:** Keep UI components (`app/`, `src/components/`) separate from business logic (`src/features/`, `src/services/`).
- **Native isolation:** Keep native integrations (`modules/`, `src/services/`) separate from UI screens and components.
- **Data access boundary:** Keep SQLite access inside repositories/services (`src/database/`). Screens and UI components must not execute raw SQL directly.
- **Explicit typing:** Use TypeScript interfaces and explicit types (`src/types/`). Avoid `any`.
- **Simplicity:** Avoid unnecessary abstractions; keep modules focused and readable.
- **Consistent naming:** Use PascalCase for React components and types/interfaces, camelCase for functions/variables/hooks (`use*`), and kebab-case for route directories and module folders.

## 2. Code Quality
- **Strict TypeScript:** Maintain `"strict": true` in `tsconfig.json`. All code must pass `npm run typecheck` with zero errors.
- **Reusable components:** Extract shared UI primitives into `src/components/` rather than duplicating layout or styling logic.
- **Clear error handling:** Handle async failures explicitly with user-safe fallbacks and privacy-safe logging. Never swallow errors silently without justification.
- **Minimal dependencies:** Do not add third-party packages without documented need and Expo/React Native compatibility verification.
- **No hardcoded secrets:** Never commit API keys, signing keys, tokens, or credentials. Keep `.env.example` free of secrets.
- **No magic numbers:** Extract domain thresholds, timeouts, and constants into named constants with units/rationale.
- **No fake completion:** Never present placeholder UI or stubbed behavior as completed functionality.

## 3. Privacy
- **No health data in logs:** Never log personal health records, wellness notes, raw camera frames, or identifiable metrics.
- **No committed secrets or user data:** Keep `.env`, keystores, and database files out of version control.
- **Data minimization:** Collect and store only what is strictly required for the active feature.
- **No unconsented transmission:** Never transmit health data to external services without explicit, informed user consent.
- **Local-first by default:** All core features must operate offline using local SQLite storage without a mandatory account.

## 4. Accessibility
- **Readable text:** Support system font scaling; avoid fixed heights that clip scaled text.
- **Accessible labels:** Provide `accessibilityLabel`, `accessibilityRole`, and `accessibilityHint` where appropriate for interactive controls and status indicators.
- **Touch targets:** Ensure interactive elements meet a minimum 48x48 dp (Android) / 44x44 pt (iOS) touch target.
- **Non-color cues:** Never communicate critical status, alerts, or health states through color alone; pair color with text, icons, or patterns.
- **Screen-reader support:** Verify navigation order, focus management, and announcements with TalkBack (Android) and VoiceOver (iOS).

## 5. Health & Safety
- **No diagnostic claims:** Wellness Companion is a general wellness and habit-support tool, not a diagnostic medical device. Never claim to diagnose, treat, cure, or prevent disease.
- **Estimate vs. verified:** Clearly distinguish estimated measurements (e.g., camera PPG pulse, step estimates) from clinically verified measurements.
- **No fabricated data:** Never generate synthetic or fake sensor/camera readings in production or user-facing flows.
- **Signal-quality gating:** Reject and clearly communicate insufficient-quality PPG measurements rather than displaying unreliable BPM numbers.

## 6. Execution & Git Discipline
- Work only on the currently authorized phase; do not skip phases or implement unapproved features.
- Do not claim tests or checks pass without running them after the final edit.
- Record significant architectural decisions in `DECISIONS.md` (and product decisions in `documentation/decisions/DECISIONS.md`).
- Update `PROJECT_TRACKER.md` and `CHANGELOG.md` at each milestone.
- Do not commit, push, or switch branches without explicit authorization.
