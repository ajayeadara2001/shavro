/**
 * Shavro V1 — Browser Storage Persistence
 *
 * Requests additional browser storage protection.
 *
 * This module:
 * - Does not read financial records
 * - Does not migrate localStorage data
 * - Does not change SQLite storage
 * - Does not delete or overwrite data
 * - Never assumes persistence was granted
 */

export type WebStoragePersistenceStatus =
  | "granted"
  | "denied"
  | "unsupported"
  | "error";

export interface WebStoragePersistenceResult {
  status: WebStoragePersistenceStatus;
  persistent: boolean;
}

/**
 * Request persistent storage, where supported.
 *
 * A rejected request does not mean existing
 * data was deleted. It means the browser has
 * not granted additional eviction protection.
 */
export async function requestWebStoragePersistence(): Promise<WebStoragePersistenceResult> {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.storage === "undefined"
  ) {
    return {
      status: "unsupported",
      persistent: false,
    };
  }

  const storage = navigator.storage;

  if (
    typeof storage.persisted !== "function" ||
    typeof storage.persist !== "function"
  ) {
    return {
      status: "unsupported",
      persistent: false,
    };
  }

  try {
    const alreadyPersistent = await storage.persisted();

    if (alreadyPersistent) {
      return {
        status: "granted",
        persistent: true,
      };
    }

    const granted = await storage.persist();

    return {
      status: granted ? "granted" : "denied",
      persistent: granted,
    };
  } catch (error) {
    console.warn("[Shavro Storage] Persistence request failed:", error);

    return {
      status: "error",
      persistent: false,
    };
  }
}

/**
 * Read-only status check.
 *
 * Useful for future Settings diagnostics.
 */
export async function getWebStoragePersistenceStatus(): Promise<WebStoragePersistenceResult> {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.storage?.persisted !== "function"
  ) {
    return {
      status: "unsupported",
      persistent: false,
    };
  }

  try {
    const persistent = await navigator.storage.persisted();

    return {
      status: persistent ? "granted" : "denied",
      persistent,
    };
  } catch {
    return {
      status: "error",
      persistent: false,
    };
  }
}
