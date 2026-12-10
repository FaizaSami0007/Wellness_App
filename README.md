# Wellness Companion

A privacy-first, phone-based personal wellness companion. Android-first, iOS-ready architecture.

## Product principles
- Offline-first: core wellness features work without a mandatory account or cloud service.
- Privacy by default: personal wellness records stay on-device unless the user explicitly enables an optional future sync feature.
- Honest health communication: estimates are clearly labeled; the app is not a diagnostic medical device.
- Accessible by design: readable layouts, clear labels, large touch targets, screen-reader support, and simple language.
- Real-device validation: sensor and camera functionality must be tested on physical devices.

## Current project status
This repository is a structured development foundation. It includes the application shell, documentation templates, architecture placeholders, tests structure, and engineering workflows. It does **not** claim that sensor tracking, camera PPG, reminders, or medical-grade measurement are already implemented.

## Initial product decisions
| Decision | Baseline |
|---|---|
| First platform | Android |
| Architecture | iOS-ready, shared React Native codebase |
| Framework | React Native + Expo + TypeScript |
| Audience | General smartphone users, all age groups |
| Business model | Free, no advertisements |
| Storage | Local SQLite |
| Cloud account | Not required for core functionality |

## Prerequisites
- Node.js LTS compatible with the selected Expo SDK
- npm
- Android Studio and Android SDK
- JDK version required by the selected React Native/Expo toolchain
- Git
- Physical Android phone recommended for sensor and camera testing

## Getting started
1. Install prerequisites.
2. Copy `.env.example` to `.env` if/when environment variables are introduced. Do not put secrets in client-side variables.
3. Run `npm install`.
4. Run `npx expo start`.
5. Use an Android emulator for UI development and a physical device for sensor validation.

> Native sensor integrations and advanced camera frame processing may require an Expo development build and native configuration. Expo Go is not assumed to support every planned capability.

## Project structure
See `PROJECT_STRUCTURE.md`.

## Documentation
Start with `documentation/README.md`, then complete the documents in numerical order. The documentation is a set of templates and planning records; unresolved decisions are explicitly marked.

## Safety notice
This product is intended for general wellness and habit support. It must not diagnose, treat, or prevent disease, and must not replace professional medical advice. Pulse readings are estimates and must be validated against an appropriate reference before release. Hydration targets are estimates and must be adjustable.

## Development workflow
- Keep changes small and reviewable.
- Create feature branches.
- Add tests with each feature.
- Do not merge code with failing checks.
- Record important technical decisions in `documentation/decisions/DECISIONS.md`.
- Update `PROJECT_TRACKER.md` after each milestone.

## License
Not yet selected. Choose and document a license before public distribution.
