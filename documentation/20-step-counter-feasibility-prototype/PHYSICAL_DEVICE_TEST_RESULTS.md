# Physical Device Test Results

**Document ID:** DOC-20-SUP-04  
**Status:** Not Tested (Blocked by Missing Android SDK / `adb` / Connected Physical Device)  
**Date:** 2026-12-19

---

## 1. Automated Verification Executed (`2026-12-19`)
- `npm run typecheck` (`tsc --noEmit`): **PASS** (`exit 0`)
- `npm run lint` (`eslint .`): **PASS** (`exit 0`)
- `npm test -- --runInBand`: **PASS** (`2` suites, `8` tests passed: `sample.test.ts` + `stepProbe.test.ts`)
- `npx expo config --type public`: **PASS** (`exit 0`)
- `npx expo install --check`: **PASS** (`Dependencies are up to date`)

## 2. Physical Device Test Matrix (`STEP-P01` – `STEP-P14`)

*Device Details:* **None connected** (`adb` and Android SDK unavailable on host). **All 14 physical tests remain `Not Tested`.**

| ID | Test | Expected Result | Status | Notes / Blocker |
|---|---|---|---|---|
| `STEP-P01` | Open prototype | No permission request on launch | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P02` | Start without permission | Permission explanation and request | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P03` | Grant permission | Sensor status becomes available if supported | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P04` | Deny permission | Clear denied state | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P05` | Start listening | Sensor readings received | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P06` | Walk a measured route | Cumulative count increases | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P07` | Remain stationary | No fabricated readings | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P08` | Stop listening | Listener is removed | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P09` | Reopen screen | No duplicate listeners | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P10` | Background and resume | No crash or duplicate subscription | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P11` | Device without step sensor | Honest unavailable state | **Not Tested** | Requires sensorless Android phone |
| `STEP-P12` | Reboot/reset condition | Reset detected and handled safely | **Not Tested** | Unit-tested in `stepProbe.test.ts`; device `Not Tested` |
| `STEP-P13` | Permission revoked in Settings | Clear permission state after resume | **Not Tested** | Requires Dev Build + Android phone |
| `STEP-P14` | Repeated start/stop | No resource leaks or duplicated events | **Not Tested** | Unit-tested in `stepProbe.test.ts`; device `Not Tested` |
