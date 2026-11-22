import { verifyNativeStartupRecovery } from "./nativeStartupRecovery.native";

/**
 * Native startup recovery.
 *
 * Preserve the existing native recovery
 * and SQLite safety verification.
 */
export async function verifyStartupRecovery(): Promise<void> {
  await verifyNativeStartupRecovery();
}
