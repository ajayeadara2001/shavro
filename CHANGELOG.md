# Changelog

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

