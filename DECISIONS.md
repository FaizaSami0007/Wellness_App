# Architecture Decision Log

Record decisions using the template below.

## ADR template
- **ID:** ADR-000
- **Date:**
- **Status:** Proposed / Accepted / Superseded
- **Context:**
- **Decision:**
- **Alternatives considered:**
- **Consequences:**
- **Validation required:**

## Initial proposed decisions
### ADR-001 — React Native with Expo
- **Status:** Proposed
- **Context:** Shared Android/iOS application with native sensor and camera requirements.
- **Decision:** Use React Native, Expo, and TypeScript; use development builds and custom native modules where needed.
- **Validation required:** Confirm compatibility of selected Expo SDK, VisionCamera, native sensor bridges, notifications, and SQLite.

### ADR-002 — Offline-first core
- **Status:** Proposed
- **Context:** Privacy and reliability are core product values.
- **Decision:** Core records and features operate locally; cloud sync is optional and out of MVP.
- **Validation required:** Define backup, restore, encryption, and data deletion behavior.

### ADR-003 — Wellness, not diagnosis
- **Status:** Proposed
- **Context:** Consumer wellness measurements can be misunderstood as medical results.
- **Decision:** Label estimates and communicate limitations; do not make diagnostic claims.
- **Validation required:** Product, clinical, privacy, and regulatory review before public release.

### ADR-004 — Align Jest, Babel, and React DOM dependencies with Expo SDK 54
- **Date:** 2026-12-10
- **Status:** Accepted
- **Context:** Initial `package.json` specified `jest@^30.0.0` and `@types/jest@^30.0.0`, omitted `babel-preset-expo` from `devDependencies`, and left `react-dom` unpinned while `expo-router` / `@radix-ui` declared `peerOptional react-dom`. This caused `ERESOLVE` peer dependency conflicts (`react-dom@19.3.1` vs `react@19.1.0`), `npx expo install --check` failures, and `jest` failing with `Cannot find module 'babel-preset-expo'`.
- **Decision:** Pin `jest` to `~29.7.0` and `@types/jest` to `~29.5.14` (matching `jest-expo@~54.0.0`), add `babel-preset-expo` (`~54.0.12`) to `devDependencies`, and pin `react-dom` to `19.1.0` (matching `react@19.1.0`).
- **Alternatives considered:** Using `--legacy-peer-deps` in CI or upgrading `react` / `expo` beyond SDK 54.
- **Consequences:** Clean `npm install` without `ERESOLVE` overrides, passing `npx expo install --check`, and working Jest test execution.
- **Validation required:** Re-run `npx expo install --check`, `npm run typecheck`, `npm run lint`, and `npm test -- --runInBand`.
