import { idb, type StoreName } from './db';

export const BACKUP_STORES: StoreName[] = [
  'meta', 'profile', 'pets', 'collection', 'quests', 'submissions',
  'rewards', 'rewardRequests', 'transactions', 'achievements',
];

/** Read-only export of every IndexedDB object store; no migration or writes. */
export async function makeProgressBackup(
  readAll?: (store: StoreName) => Promise<unknown[]>,
  now: Date = new Date(),
): Promise<string> {
  const stores = readAll ? await readStores(readAll) : await idb.readSnapshot(BACKUP_STORES);
  return JSON.stringify({
    format: 'sonya-world-indexeddb',
    version: 1,
    exportedAt: now.toISOString(),
    stores,
  });
}

async function readStores(readAll: (store: StoreName) => Promise<unknown[]>) {
  const stores = {} as Record<StoreName, unknown[]>;
  for (const name of BACKUP_STORES) stores[name] = await readAll(name);
  return stores;
}

export function createProgressBackup(): Promise<string> {
  return makeProgressBackup();
}
