/**
 * TypeScript fallback for Shavro storage-mode resolution.
 *
 * Metro resolves:
 * - sqliteStorageMode.web.ts on web
 * - sqliteStorageMode.native.ts on Android/iOS
 */

export type ShavroStorageMode = "async-storage" | "sqlite";

export async function getShavroStorageMode(): Promise<ShavroStorageMode> {
  return "async-storage";
}
