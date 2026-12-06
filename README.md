# Shavro — Your Money, Made Simple

Shavro is an offline-first personal finance app for income, expenses, reports, Excel exports, and JSON backups. Built with Expo SDK 58, React Native, and TypeScript. No account or backend is required.

## Get Shavro

- **Web and iPhone:** [shavro.pages.dev](https://shavro.pages.dev/). On iPhone, use Safari → Share → Add to Home Screen. The installed name is **Shavro**.
- **Android:** [Latest published release](https://github.com/ajayeadara2001/shavro/releases/latest). Download `Shavro-Make-Your-Money-Easy.apk`.
- **Source:** [master](https://github.com/ajayeadara2001/shavro/tree/master).

Share the short public address. Cloudflare URLs with generated prefixes identify individual deployments.

## Release status

**Shavro 1.0.2 was published on 6 December 2026.** Matching category names now appear once in history filters, including both income and expense records. Income and expenses can use future dates when added or edited. Future entries count as ordinary transactions in matching totals and reports; they do not create reminders or a separate planned balance. Fonts and design are unchanged.

- **Web/PWA:** 1.0.2 is deployed at both [shavro.pages.dev](https://shavro.pages.dev/) and [the original address](https://shavro-v1-test.pages.dev/). Continue using your existing address and browser profile to retain access to local records.
- **Android:** [Download Shavro 1.0.2](https://github.com/ajayeadara2001/shavro/releases/tag/v1.0.2). Its app ID and signing certificate match 1.0.0 and 1.0.1, with versionCode 3. Open the APK and choose **Update**, without uninstalling.
- **Source:** release tag [v1.0.2](https://github.com/ajayeadara2001/shavro/tree/v1.0.2), commit `7d6e88bc5ae647acc55a702f931bb060477109e0`. [Expo build](https://expo.dev/accounts/ajay_eadara/projects/shavro/builds/b310461b-8a68-4e5d-a58f-829d34b947e9).

Validation: 297 tests across 32 suites, TypeScript, and 20/20 Expo Doctor checks passed. Lint has zero errors and 76 existing warnings. All 15 deployed files matched the tested bundle on both web addresses. The APK signature, package, increased build number, and non-debuggable configuration were verified. Device-level upgrade/data-retention testing and physical iPhone confirmation remain separate from these automated, browser, and artifact checks. The production dependency audit reports zero known vulnerabilities; the development audit has 20 moderate findings through older test-only glob dependencies.

See [CHANGELOG.md](CHANGELOG.md) for artifact details and [RELEASING.md](RELEASING.md) for the release process. GitHub commits, Cloudflare deployments, and Expo builds are separate operations. Existing Android APKs do not update themselves automatically.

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

