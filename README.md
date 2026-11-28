# Shavro — Your Money, Made Simple

**A simple, accessible, offline-first personal finance tracker built with React Native, Expo, and TypeScript.**

Shavro helps users record income, manage expenses, review transaction history, understand spending patterns, and export financial records through a clean, responsive interface.

The project prioritizes financial accuracy, data safety, accessibility, and a consistent experience across mobile and web platforms.

## Project Status

**Version:** 1.0.0 Beta  
**Framework:** React Native + Expo SDK 58 + TypeScript  
**Development Status:** Active development and beta testing

| Platform | Status |
|---|---|
| Web / PWA | Limited beta tested and deployed |
| Android | Device testing reported complete by the maintainer. Android release filename: `Shavro-Make-Your-Money-Easy.apk`. |
| iPhone | Install the live web app in Safari using Share → Add to Home Screen. Native App Store distribution remains separate. |
| Backend / cloud sync | Not implemented |

### Live Web Beta

[Open Shavro](https://shavro.pages.dev/). Existing users can continue to [open the original Shavro site](https://shavro-v1-test.pages.dev/) to access records saved at that address. Browser storage is separate for each hostname.

The current web version is an installable Progressive Web App with offline application support and local financial storage.

**Backup recovery:** On the updated public web app, choose Backup & Restore, select your JSON backup, review its record counts, then confirm replacement. Export your current records first. The released Android v1.0.0 APK supports backup preview only.

---

## Features

### 1. Income Management

- Add income transactions.
- Edit and delete income records.
- Select categories and payment methods.
- Record transaction dates and optional notes.
- Validate required information and transaction amounts.
- View income records in history, dashboard summaries, and reports.

### 2. Expense Management

- Add, edit, and delete expenses.
- Categorize expenses.
- Choose payment methods.
- Create custom entries using supported "Other" options.
- Record transaction dates and notes.
- Validate positive amounts and required fields.
- Prevent invalid future transaction dates.

### 3. Financial Dashboard

- Total recorded income.
- Total recorded expenses.
- Net balance.
- Recent transactions.
- Green income indicators.
- Red expense indicators.
- Responsive layouts for mobile and desktop.

### 4. Transaction History

- Combined income and expense history.
- Individual transaction details.
- Edit and delete operations.
- Advanced transaction filtering.
- Filtering by supported transaction attributes.
- Updated financial summaries after changes.

### 5. Reports and Analytics

**Monthly analytics**

- Income versus expense comparisons.
- Grouped monthly bar charts.
- Category-wise expense doughnut charts.
- Expense amounts and category percentages.
- Month and year selection.

**Yearly analytics**

- Annual expense category breakdowns.
- Yearly category-wise doughnut charts.
- Category totals and percentages.
- Financial trends across 12 months.

### 6. Excel Export

- Export income and expense transactions.
- Select custom From Date and To Date values.
- Include transactions within the selected inclusive date range.
- Include financial summaries, transaction details, and category breakdowns.

### 7. Custom Categories and Payment Methods

- Create reusable custom categories.
- Create reusable payment methods.
- Support custom labels through selected "Other" options.
- Store custom entries locally.
- Protect custom-option storage operations through validation and safety checks.

### 8. Backup and Restore

Shavro implements a JSON-based backup system.

**Backup export**

- Export income, expenses, custom categories, and custom payment methods.
- Generate structured JSON backup files.
- Preserve existing financial records during export.
- Download or share backup files using supported platform capabilities.

**Backup validation**

- Select previously exported JSON backups.
- Validate file structure and supported content.
- Reject invalid backup files.
- Preview creation date, filename, and record counts.

**Restoration engine**

The codebase includes protected restore and recovery functionality with:

- Storage operation locking.
- Recovery journaling.
- Write verification.
- Rollback and recovery handling.
- Interrupted-operation detection.
- Restore integrity checks.
- Financial-operation safeguards when recovery remains unresolved.

**Current availability**

| Environment | Restore execution |
|---|---|
| Updated public PWA | Enabled on approved HTTPS hosts in browsers with Web Locks |
| Isolated Restore Lab | Enabled for disposable testing |
| Native Android | Disabled |
| Native iOS | Disabled |

The isolated Restore Lab successfully completed browser restoration tests, including persistence after refresh.

Exported JSON backups contain readable financial information. Keep them in a secure location. Restoring replaces the four local collections with the contents of the backup.

### 9. User Interface and Accessibility

- Light, Dark, and System theme preferences.
- Responsive mobile and desktop layouts.
- Desktop sidebar navigation.
- Mobile navigation.
- Readable typography.
- Labeled actions and icons.
- Comfortable touch targets.
- Safe-area support.
- Keyboard-aware forms.
- Confirmation dialogs for sensitive actions.
- Financial-data safety guidance in Backup & Restore.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform user interface |
| Expo SDK 58 | Application framework and tooling |
| TypeScript | Type-safe development |
| React Hooks | State and lifecycle management |
| AsyncStorage | Supported native storage and migration paths |
| Expo SQLite | Native database functionality and migration development |
| Browser localStorage | Current web financial storage |
| Lucide React Native | Interface icons |
| Expo File System | File handling |
| Expo Document Picker | Backup file selection |
| Expo Sharing | Native file-sharing capabilities |
| Jest | Automated testing |
| Expo Metro | Application bundling |
| Workbox | PWA service-worker generation |
| Cloudflare Pages | Web beta hosting |
| Expo EAS Build | Android build generation |
| Git and GitHub | Version control |

---

## Storage Architecture and Privacy

Shavro follows a local-first design.

**Web**

The current PWA stores financial information in browser localStorage.

Application assets are cached through a Workbox service worker to support offline use.

**Android and iOS**

The native project contains AsyncStorage support, SQLite storage functionality, migration safeguards, and native recovery tests.

The Android SQLite activation and migration behavior still requires verification on an actual Android runtime before public distribution.

### Privacy Principles

- No cloud account is required for implemented local features.
- Financial transactions are not automatically synchronized between devices.
- Shavro does not currently provide a financial-data cloud backup.
- Financial records are stored locally.
- Exported JSON backups are unencrypted.
- Browser data removal or storage eviction can cause data loss.
- Users must independently protect exported backups.

The hosting provider may process technical website request information. Local-first financial storage does not mean all website-related technical data remains exclusively on the device.

---

## Progressive Web App

Shavro's web beta supports:

- Installation from supported browsers.
- Standalone application display.
- Offline application reopening after installation and caching.
- Local transaction persistence.
- Service-worker-based application asset caching.
- Versioned application asset updates.

### Production Web Build

From the project directory:

```bash
npx expo export --platform web
npx workbox-cli generateSW workbox-config.js
```

The generated website is located in:

```text
dist/
```

The service worker precaches application assets, not financial records or exported backup files.

The project uses a conservative service-worker update strategy. An updated worker may remain waiting while older app tabs are open.

**Warning:** A service-worker update issue was observed and investigated during beta testing. Future update handling remains an area for continued validation.

### Web Deployment

The beta is hosted on Cloudflare Pages.

Production web assets are generated separately from the native Android APK.

Changing the website hostname creates a different browser storage origin. Financial records are not automatically transferred between different origins.

---

## Android Development

### Android Package

```text
com.ajayeadara.shavro
```

### Android Preview APK

A signed Android preview APK has been generated successfully using Expo EAS Build.

**Build type:** APK  
**Build profile:** preview  
**Distribution:** Internal testing  
**Status:** Build completed successfully

[View the Android preview build](https://expo.dev/accounts/ajay_eadara/projects/shavro/builds/2cab0270-4334-49ef-8549-b6ed7573f21e)

This APK is a testing build and has not yet been approved for public app-store distribution.

### Generate an Android Preview APK

```bash
npx eas-cli build --platform android --profile preview
```

The project uses `eas.json` to configure the APK build profile.

### Android Testing Requirements

Before distributing the native application, verify:

- Installation and startup.
- Dashboard and navigation.
- Income and expense persistence.
- SQLite storage activation and migration behavior.
- Persistence after force-close and restart.
- Offline transaction operations.
- Editing and deletion.
- Financial totals and reports.
- Backup export and sharing.
- Disabled unsupported restore operations.
- Recovery safeguards.
- App upgrades without data loss.

The maintainer reports that device testing is complete. The checklist above also applies to future builds.

### Alternative Android Distribution

The planned direct distribution channel is [GitHub Releases](https://github.com/ajayeadara2001/shavro/releases). Select `Shavro-Make-Your-Money-Easy.apk` from the published release assets. The SHA-256 digest of the prepared APK is `9b6c0cdaa5c04cbadba9fb375fc125200ea3882915f160658ad00fc056db777d`.

The Android preview APK is not currently a publicly validated release.

---

## Getting Started

### Prerequisites

- Node.js and npm.
- Git.
- Expo-compatible development environment.
- Modern web browser or Android/iOS development environment.

### Clone the Repository

```bash
git clone https://github.com/ajayeadara2001/shavro.git
cd shavro
```

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npx expo start
```

### Start the Web Application

```bash
npx expo start --web
```

### Run Expo Doctor

```bash
npx expo-doctor
```

### Run TypeScript Validation

```bash
npx tsc --noEmit --incremental false
```

### Run Automated Tests

```bash
npx jest --runInBand --silent
```

On Windows PowerShell, use `npx.cmd` when required by the local execution policy.

---

## Testing and Quality Assurance

Shavro includes automated tests covering financial storage, migration, backup restoration, rollback handling, and recovery behavior.

### Latest Verified Results

| Verification | Result |
|---|---|
| Expo Doctor | 20/20 checks passed |
| TypeScript | Passed |
| Jest test suites | 30 passed |
| Automated tests | 279 passed |
| Web production export | Passed |
| Workbox generation | Passed |
| iPhone PWA testing | 23/23 manual checks passed |
| Restore Lab | 8/8 restoration checks passed |
| PWA update verification | Passed in tested scenarios |
| Public PWA RC1 verification | 6/6 checks passed |
| Android EAS APK build | Successful |
| Android emulator regression | Pending |

### Automated Test Coverage

- Income and expense storage.
- Web and native storage routing.
- Custom categories and payment methods.
- SQLite migration preflight.
- SQLite data migration.
- Native SQLite upgrade and reconciliation.
- Backup validation and restoration.
- Restore journaling and rollback.
- Interrupted restoration recovery.
- Restore integrity and completion checks.
- Storage operation locks.
- Persistent storage failure behavior.

Automated tests do not replace physical device or emulator validation.

---

## Dependency Security

The latest reviewed npm audit reported:

- Zero findings with `npm audit --omit=dev`.
- 25 findings when development tooling is included (2 low, 22 moderate, 1 high).

The Expo fingerprinting dependency uses a scoped override for minimatch 11.0.1.

Breaking dependency downgrades and forced audit fixes have intentionally been avoided to preserve the tested Expo SDK 58 application.

A successful build or automated test run does not establish that all dependency vulnerabilities have been eliminated.

---

## Project Structure

```text
shavro/
├── assets/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── PWA icons
├── src/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── database/
│   ├── screens/
│   ├── services/
│   ├── types/
│   └── tests within relevant modules
├── App.tsx
├── index.ts
├── app.json
├── eas.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── workbox-config.js
└── README.md
```

Generated dependencies and build output are excluded from version control.

---

## Development Roadmap

### Completed

- [x] Cross-platform Expo project setup
- [x] Income management
- [x] Expense management
- [x] Dashboard
- [x] Transaction history and filtering
- [x] Transaction editing and deletion
- [x] Monthly and yearly reports
- [x] Excel export
- [x] Custom categories and payment methods
- [x] JSON backup export and validation
- [x] Restore recovery engine and automated tests
- [x] Isolated browser restore validation
- [x] PWA installation and offline testing
- [x] Financial-data safety notice
- [x] Public PWA release-candidate testing
- [x] EAS project configuration
- [x] First signed Android preview APK build

### In Progress

- [ ] Android emulator testing
- [ ] Native SQLite verification
- [ ] Android backup export verification
- [ ] Native upgrade and persistence validation
- [ ] Beta privacy policy publication
- [ ] Release security review
- [ ] Initial Android distribution preparation

### Planned

- [x] Public web backup restoration with validation and explicit confirmation
- [ ] Android application store distribution
- [ ] Native iOS release validation
- [ ] Monthly budgets
- [ ] Recurring transactions
- [ ] Savings goals
- [ ] Optional authentication and cloud features
- [ ] Optional cross-device synchronization

---

## Known Limitations

- Native backup restoration is disabled in v1.0.0.
- Financial data is stored locally.
- No automatic cloud backup or synchronization.
- Exported JSON backups are not encrypted.
- Browser storage can be cleared or evicted.
- Native Android data safety remains under testing.
- Native iOS release validation is incomplete.
- Dependency advisories remain under review.
- Long-term application-update compatibility needs continued testing.

---

## Repository and Project Links

**GitHub:** https://github.com/ajayeadara2001/shavro

**Web and iPhone:** https://shavro.pages.dev/

**Android EAS Project:** https://expo.dev/accounts/ajay_eadara/projects/shavro

---

## Project Philosophy

**Simplicity:** Make personal finance tracking accessible to first-time users.

**Financial Accuracy:** Keep recorded values and financial summaries consistent.

**Data Safety:** Protect financial information during normal operations, updates, and recovery procedures.

**Accessibility:** Use clear labels, readable typography, and comfortable interaction areas.

**Incremental Development:** Preserve working functionality while introducing thoroughly tested improvements.

---

**Shavro — Your Money, Made Simple**

Built with React Native, Expo, and TypeScript.

*License: MIT. See [LICENSE](LICENSE) for the full terms and attribution.*
