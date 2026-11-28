import type { ShavroBackup } from "../types/backup";

// Metro resolves sqliteBackupRestore.native.ts on Android/iOS.
// Keep the native SQLite runtime out of web bundles and fail closed if
// a browser ever incorrectly selects the SQLite storage provider.
export async function restoreSQLiteBackupData(
  _backup: ShavroBackup,
): Promise<void> {
  throw new Error("SQLite backup restoration is available only on native devices.");
}
