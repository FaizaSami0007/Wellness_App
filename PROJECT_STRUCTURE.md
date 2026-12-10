# Project Structure

```text
Wellness-Companion/
├── app/                         # Expo Router routes and screens
│   ├── (tabs)/                  # Main tab navigation
│   ├── onboarding/
│   ├── heart-rate/
│   ├── reminders/
│   ├── insights/
│   └── settings/
├── src/
│   ├── components/              # Reusable UI components
│   ├── features/                # Feature modules
│   ├── services/                # Platform and application services
│   ├── database/                # SQLite schema, migrations, repositories
│   ├── hooks/
│   ├── theme/
│   ├── types/
│   ├── utils/
│   └── accessibility/
├── modules/                     # Custom native modules (future)
│   ├── step-sensors/
│   └── ppg-camera/
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── illustrations/
├── documentation/               # Product and engineering documentation
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── scripts/
├── .github/workflows/
└── ...
```

The structure separates user interface, business rules, platform integrations, and persistence. Feature code should not access SQLite or native APIs directly from screen components; use services and repositories.
