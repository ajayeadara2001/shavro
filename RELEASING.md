# Releasing Shavro

## Source and validation

Start from master, run `npm ci`, and review the diff. Preserve fonts and design. Run TypeScript, Jest, Expo lint, Expo Doctor, and `npm audit`. Resolve or document findings; an audit is not a guarantee against all defects.

Release builds pin Node 26.13.1 and npm 11.20.0 to match local dependency validation. The EAS pre-install hook selects npm before the clean install. Expo's default npm 10.9.10 rejected the npm 11 lockfile's dependency overrides; do not remove the toolchain pins without verifying a clean cloud install.

On the exact signed artifact, verify export/restore, restart persistence, editing/deleting, reports, and Excel export. Use disposable data for interruption tests. Test normal startup and unresolved recovery. Never erase a recovery journal to make a test pass.

## Android APK

```sh
npx eas-cli@latest whoami
npx eas-cli@latest build --platform android --profile release-apk
```

Use the existing project `@ajay_eadara/shavro`, app ID `com.ajayeadara.shavro`, name `Shavro`, and existing signing credentials so users can update without uninstalling. The APK profile uses the version and Android versionCode committed in app.json; increment them before each release. The separate production store profile auto-increments build numbers. Check the final resolved EAS version.

Wait for success. Download the signed APK and rename it to `Shavro-Make-Your-Money-Easy.apk` without repacking. Verify version, signing continuity, upgrade installation, and SHA-256. Publish a GitHub release tagged to the build's source. Never relabel an old APK as a new version. Expo's generated artifact name is replaced by the friendly GitHub download name.

Expo activity records EAS operations. A GitHub commit or Cloudflare deployment alone does not create an Expo build. Native dependency changes require a new binary.

## Web and iPhone

```sh
npx expo export --platform web
npx workbox-cli generateSW workbox-config.js
```

Deploy `dist` to Cloudflare Pages project `shavro`. Verify `https://shavro.pages.dev/`, manifest, icons, JavaScript, and service worker against the built files. Check install, offline reopening, restore, and persistence. Keep the old `shavro-v1-test.pages.dev` origin available for existing records.

Advertise the short public address, not a generated deployment hostname. Adding a custom domain requires reviewing the manifest, restore origin policy, and browser storage migration.

On iPhone use Safari → Share → Add to Home Screen. An internal iOS development build is not a worldwide App Store release. Native store distribution requires its own account, signing, review, and applicable fees.

## Release notes

Distinguish source, web, and APK versions. Include the source commit, Expo build ID, SHA-256, validation, and unresolved limitations. Do not call an unbuilt or untested artifact released.

