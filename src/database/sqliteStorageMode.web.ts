/**
 * Shavro V1 — Web storage mode
 *
 * The PWA uses its existing browser-based
 * financial storage implementation.
 *
 * Native SQLite is not active on web.
 */

export type ShavroStorageMode = "async-storage" | "sqlite";

export async function getShavroStorageMode(): Promise<ShavroStorageMode> {
  return "async-storage";
}
