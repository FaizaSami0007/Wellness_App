# Custom Development Build Setup

**Document ID:** DOC-20-SUP-02  
**Status:** Blocked (Missing Local Android SDK / Android Studio)  
**Date:** 2026-12-19

---

## 1. Audited Windows Environment (`2026-12-19`)

| Tool / Requirement | Status | Observed Details |
|---|---|---|
| Node.js / npm | **Available** | `v22.14.0` / `10.9.2` |
| Java | **Available** | `C:\ProgramData\Oracle\Java\javapath\java.exe` |
| `expo-modules-core` | **Available** | `3.0.30` in `node_modules/` |
| Android Studio | **Missing** | Not installed at standard paths |
| Android SDK / `ANDROID_HOME` / `adb` | **Missing** | `ANDROID_HOME` unset, `%LOCALAPPDATA%\Android\Sdk` absent, `adb` not found |
| Package Identifier (`app.json`) | **Placeholder Retained** | `com.example.wellnesscompanion` (subject to `PD-006`) |

## 2. Exact Steps Required to Unblock Local Dev Build (`ARCH-OI-002`)
1. Install **Android Studio** + **Android SDK** (API 36 compile/target, API 29+ platform/build-tools) + `platform-tools` (`adb`) and set `ANDROID_HOME`.
2. Connect a physical Android device (API 29+) with USB Debugging enabled (`adb devices`).
3. Run `npx expo prebuild --platform android` and `npx expo run:android` inside `Wellness-Companion/` (preserving Expo SDK `54`). *(Alternative: configure EAS Development Build profile if cloud build is preferred.)*
