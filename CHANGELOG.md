# Changelog

## 1.0.1 — source update, 28 November 2026

- Enable native backup restoration through the active storage provider.
- Journal the previous SQLite state. After interruption, verify the complete committed or rolled-back state before clearing recovery.
- Keep operations blocked when recovery is ambiguous or its marker cannot be safely cleared.
- Add recovery regression tests and update vulnerable transitive dependencies.
- Add the `release-apk` EAS profile for a signed downloadable Android build.
- Refresh documentation for public URLs, local storage, releases, and iPhone installation.
- Preserve existing fonts and visual design.

This entry describes source changes. Check artifact availability on [GitHub Releases](https://github.com/ajayeadara2001/shavro/releases) and build status in [Expo](https://expo.dev/accounts/ajay_eadara/projects/shavro/builds).

## 1.0.0 — existing public release

- Publish Android with the friendly filename `Shavro-Make-Your-Money-Easy.apk`.
- Provide the web app at `https://shavro.pages.dev/` and iPhone installation through Safari.
- Enable public web restore in subsequent deployments; the original Android APK supports preview only.

