# Changelog

## 1.0.2 — release, 6 December 2026

- Show one history filter for categories with matching names across income and expenses, ignoring case and extra spaces. Selecting it includes both types; type and date filters still apply. Existing category IDs and financial records are preserved.
- Allow future transaction dates when adding or editing income and expenses on web, Android, and iOS. Future entries are ordinary records included in matching totals and reports, with no reminders or separate planned status.
- Preserve fonts, layout, and the iPhone date-input interaction fix.
- Validation: 297 tests across 32 suites, TypeScript, and 20/20 Expo Doctor checks passed; lint has zero errors and 76 existing warnings. All 15 web files matched the tested bundle at both production addresses.
- Updated build dependencies. Production dependency audit reports no known vulnerabilities; the full development audit still reports 20 moderate findings through older test-only glob dependencies. No forced major-version dependency changes were applied.
- Browser checks confirmed that matching income/expense category names appear once, both records match that filter, type filtering still works, and future-dated edits survive reload. Existing saved records and totals remain intact.

Published web/PWA: [shavro.pages.dev](https://shavro.pages.dev/) and [shavro-v1-test.pages.dev](https://shavro-v1-test.pages.dev/). Keep using the same address and browser profile; open online, close all Shavro tabs and the Home Screen app, and reopen without clearing site data.

Android: [Shavro 1.0.2](https://github.com/ajayeadara2001/shavro/releases/tag/v1.0.2), [Expo build b310461b](https://expo.dev/accounts/ajay_eadara/projects/shavro/builds/b310461b-8a68-4e5d-a58f-829d34b947e9), source `7d6e88bc5ae647acc55a702f931bb060477109e0`. VersionCode 3; same package and signing certificate as 1.0.0 and 1.0.1; non-debuggable signed APK verified. Download and choose **Update** without uninstalling or clearing app storage. No automatic background APK update is configured. Device-level upgrade and data-retention testing remain separate from these automated and artifact checks.

APK SHA-256: `ce808edce61a8ffec05c6d66c896e7168386c0366f0dff8f3325140c9bde896a`.

## Web compatibility fix — 29 November 2026

- Make the transaction date field directly tappable in iPhone Safari and the installed web app. Previously a one-pixel input relied on `showPicker()`, which can silently do nothing on iOS.
- Preserve the existing calendar icon, fonts, layout, local-date handling, and future-date validation. The native Android/iOS picker is unchanged.
- Add DOM regression coverage for missing, no-op, and throwing picker APIs, keyboard focus, leap days, and invalid/future dates.
- Validation: 290 tests across 31 suites, TypeScript, production web export, and lint with zero errors. At a 390-pixel browser viewport, income and expense date edits persisted after reload. A physical iPhone check remains required; desktop mobile sizing is not an iOS Safari test.
- This is a web/PWA update. The signed Android 1.0.1 APK remains the existing verified release.

## 1.0.1 — release, 29 November 2026

- Enable native backup restoration through the active storage provider.
- Journal the previous SQLite state. After interruption, verify the complete committed or rolled-back state before clearing recovery.
- Keep operations blocked when recovery is ambiguous or its marker cannot be safely cleared.
- Add recovery regression tests and update vulnerable transitive dependencies.
- Add the `release-apk` EAS profile for a signed downloadable Android build.
- Refresh documentation for public URLs, local storage, releases, and iPhone installation.
- Preserve existing fonts and visual design.

Published web/PWA: [shavro.pages.dev](https://shavro.pages.dev/).

Android: [Shavro 1.0.1](https://github.com/ajayeadara2001/shavro/releases/tag/v1.0.1), built from source `e66a5cc59714872d8389a54cafcae3fdc4732d7b` in [Expo build 80bcad17](https://expo.dev/accounts/ajay_eadara/projects/shavro/builds/80bcad17-66b0-4536-9d0c-66baba20123b). Build number 2; package and signing certificate match 1.0.0; non-debuggable APK signature verified.

APK SHA-256: `2d58383a5d906f2e8111f781201becec804ec1d584c387970b4c0a8135f54bd5`.

Verification: 284 tests, TypeScript, and 20/20 Expo Doctor checks passed; zero known audit vulnerabilities; zero lint errors with 76 warnings. Physical-device testing of the new signed APK is still separate from these automated and artifact checks. No claim of zero defects or a native iOS App Store release is made.

## 1.0.0 — existing public release

- Publish Android with the friendly filename `Shavro-Make-Your-Money-Easy.apk`.
- Provide the web app at `https://shavro.pages.dev/` and iPhone installation through Safari.
- Enable public web restore in subsequent deployments; the original Android APK supports preview only.

