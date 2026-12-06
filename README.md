# Shavro — Your Money, Made Simple

Shavro is an offline-first personal finance app for income, expenses, reports, Excel exports, and JSON backups. Built with Expo SDK 58, React Native, and TypeScript. No account or backend is required.

## Get Shavro

- **Web and iPhone:** [shavro.pages.dev](https://shavro.pages.dev/). On iPhone, use Safari → Share → Add to Home Screen. The installed name is **Shavro**.
- **Android:** [Latest published release](https://github.com/ajayeadara2001/shavro/releases/latest). Download `Shavro-Make-Your-Money-Easy.apk`.
- **Source:** [master](https://github.com/ajayeadara2001/shavro/tree/master).

Share the short public address. Cloudflare URLs with generated prefixes identify individual deployments.

## Release status

The source is **1.0.2** (release candidate). It combines matching category names into one history filter and permits future dates for income and expenses. Future entries count as ordinary transactions in matching totals and reports; they do not create reminders or a separate planned balance. See [CHANGELOG.md](CHANGELOG.md) and [RELEASING.md](RELEASING.md). GitHub commits, Cloudflare deployments, and Expo builds are separate operations: a commit does not update an installed APK or create an Expo build.

The 29 November web compatibility fix makes the date field directly tappable on iPhone Safari without changing the design. Its checks pass 290 tests; income and expense edits also persist after reload in mobile-width browser testing. Physical iPhone confirmation remains separate. To receive a web update, open Shavro online, close all Shavro tabs and the Home Screen app, then reopen it. Do not clear site data to update: records are stored locally.

Android **1.0.1** is available from [the release page](https://github.com/ajayeadara2001/shavro/releases/tag/v1.0.1), with native restore and verified recovery after interrupted SQLite restores. The signed APK keeps the same application ID and signing certificate as 1.0.0, with versionCode 2. The current web app is deployed at the short address above.

Validation: 284 tests passed, TypeScript passed, Expo Doctor passed 20/20 checks, and dependency auditing reported zero known vulnerabilities. Lint has zero errors and 76 nonblocking warnings. All 15 deployed web files were verified against the built bundle. The new APK's signature, package identity, build number, and non-debuggable configuration were verified; physical-device testing of this exact APK remains a separate check from the earlier device testing.

The free distribution route is the web/PWA plus a downloadable Android APK, subject to hosting free-tier limits. This repository does not claim an App Store or Google Play listing. Native store distribution is separate from the iPhone PWA.

## Features

- Add, edit, delete, and filter income and expenses.
- Dashboard totals, history, monthly and yearly reports.
- Custom categories and payment methods.
- Excel exports for a selected date range.
- JSON backup export, validation, preview, and confirmed replacement restore.
- Light, dark, and system themes with the existing responsive layout and typography.

## Records and backups

### Updating without removing your records

- Web/PWA: keep using the same address and browser profile. Open Shavro online to download the update, then close all Shavro tabs and the Home Screen app and reopen. Do not uninstall the PWA or clear site data. An update replaces app files, not the local financial records.
- Android: download the newer signed APK and open it, then choose **Update** for the existing Shavro app. Do not uninstall first or clear app storage. The package name and signing certificate must match the previous release; the build number must increase. Existing APKs have no automatic background code-update service.
- The original `shavro-v1-test.pages.dev` and current `shavro.pages.dev` have separate browser storage. Keep the same address to retain direct access to your records. Backups are still recommended before any app update.

Records stay on the device or in the browser. There is **no cloud sync, bank connection, or server-side backup**. Clearing site data or uninstalling can remove records. Export JSON backups regularly and store them securely; they contain readable financial information.

Restore replaces expenses, income, custom categories, and custom payment methods. Export current data first. Validation, operation locks, recovery journals, and post-write verification guard replacement. SQLite recovery accepts only a verified complete new or previous state; an unresolved state remains blocked.

Web restore requires Web Locks and a recognized HTTPS origin: `shavro.pages.dev`, `shavro-v1-test.pages.dev`, or the isolated restore lab. Unknown preview hostnames do not enable restore. The allowlist is a release configuration safeguard, not authentication.

Existing users of [the original site](https://shavro-v1-test.pages.dev/) should export there before moving to the short address. Each hostname has separate browser storage; records do not move automatically. The restore lab is for disposable test data.

## Development

Use a Node.js version supported by Expo SDK 58 and npm.

```sh
npm ci
npm start
npm run android
npm run ios
npm run web
```

Entry points are `index.ts` and `App.tsx`. Navigation is managed in `App.tsx`, with supporting types in `src/navigator`; screens are in `src/screens`, and storage/recovery in `src/database` and `src/services`. Generated native folders are not committed.

```sh
npx tsc --noEmit
npx jest --runInBand
npx expo lint
npm audit
npx expo-doctor
```

Tests cover validation, interrupted operations, rollback, persistence failures, and startup recovery. Automated tests complement testing the exact signed release on a device.

## License and contributions

[MIT License](LICENSE), with existing Expo attribution preserved. Preserve the design and typography; add focused checks for financial-data changes. Follow [AGENTS.md](AGENTS.md). Never commit signing keys, tokens, financial backups, databases, or build artifacts.

