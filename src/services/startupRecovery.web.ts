import { recoverInterruptedRestore } from "./backupRestoreWrite";

import { assertNoPendingRestoreRecovery } from "./restoreRecoveryState";

import { requestWebStoragePersistence } from "./webStoragePersistence";

/**
 * Shavro V1 — Web Startup Recovery
 *
 * Financial screens remain blocked until
 * interrupted restore recovery and integrity
 * verification have succeeded.
 *
 * Browser persistence protection is
 * best-effort and runs separately.
 *
 * Never bypass financial recovery checks.
 */

export async function verifyStartupRecovery(): Promise<void> {
  // =====================================
  // STEP 1 — RECOVER INTERRUPTED RESTORE
  // =====================================

  await recoverInterruptedRestore();

  // =====================================
  // STEP 2 — VERIFY RECOVERY INTEGRITY
  // =====================================

  await assertNoPendingRestoreRecovery();

  // =====================================
  // STEP 3 — REQUEST STORAGE PROTECTION
  // =====================================

  // Do not block access to already verified
  // records while the browser evaluates its
  // persistence policy.
  //
  // Unsupported or denied persistence must
  // not delete records or bypass backups.

  void requestWebStoragePersistence()
    .then((result) => {
      console.info("[Shavro Storage] Persistence:", result.status);
    })
    .catch((error) => {
      console.warn("[Shavro Storage] Persistence check failed:", error);
    });
}
