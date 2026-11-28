import { Platform } from "react-native";
import { isBrowserFinancialLockSupported } from "./browserFinancialLock";

/**
 * Shavro V1 — Backup Restore Execution Policy
 *
 * PUBLIC PWA:
 *   Restore execution requires a recognized HTTPS origin and Web Locks.
 *
 * RESTORE LAB:
 *   Restore execution is enabled for
 *   isolated, disposable-data testing.
 *
 * NATIVE:
 *   Restore dispatches to the active storage provider.
 *
 * This hostname restriction is a release
 * configuration safeguard, not an
 * authentication or security boundary.
 */

const RESTORE_LAB_HOSTNAME = "shavro-restore-lab.pages.dev";

const PUBLIC_HOSTNAMES = new Set(["shavro.pages.dev", "shavro-v1-test.pages.dev"]);

export type RestoreExecutionEnvironment =
  | "restore-lab"
  | "public-web"
  | "native"
  | "unknown";

export function getRestoreExecutionEnvironment(): RestoreExecutionEnvironment {
  if (Platform.OS !== "web") {
    return "native";
  }

  if (typeof window === "undefined") {
    return "unknown";
  }

  const { protocol, hostname } = window.location;

  if (protocol !== "https:") {
    return "unknown";
  }

  if (hostname === RESTORE_LAB_HOSTNAME) {
    return "restore-lab";
  }

  if (PUBLIC_HOSTNAMES.has(hostname)) {
    return "public-web";
  }

  // Unknown domains fail closed.
  return "unknown";
}

export function isRestoreExecutionEnabled(): boolean {
  const environment = getRestoreExecutionEnvironment();
  return (environment === "native" || environment === "restore-lab" || environment === "public-web") &&
    isBrowserFinancialLockSupported();
}
