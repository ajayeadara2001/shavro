/**
 * Shavro — Platform-aware custom options storage.
 *
 * Metro selects:
 * - customOptionsStorageBackend.web.ts for web
 * - customOptionsStorageBackend.native.ts for Android/iOS
 *
 * This fallback allows TypeScript to resolve
 * the extensionless import.
 *
 * Existing web storage behavior is preserved.
 */

export {
  readCustomOptionsValue,
  writeCustomOptionsValue,
} from "./customOptionsStorageBackend.web";
