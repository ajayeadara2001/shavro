/**
 * TypeScript fallback for platform-specific startup recovery.
 *
 * Metro selects:
 * - startupRecovery.web.ts for web
 * - startupRecovery.native.ts for Android/iOS
 *
 * This fallback intentionally preserves the
 * web recovery safety checks.
 */

import { recoverInterruptedRestore } from "./backupRestoreWrite";
import { assertNoPendingRestoreRecovery } from "./restoreRecoveryState";

export async function verifyStartupRecovery(): Promise<void> {
  await recoverInterruptedRestore();
  await assertNoPendingRestoreRecovery();
}
