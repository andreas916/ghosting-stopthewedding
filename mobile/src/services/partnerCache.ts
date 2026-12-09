import AsyncStorage from '@react-native-async-storage/async-storage';

type Feed<T> = {items: T[]; cachedAt?: number};
const maxAge = 24 * 60 * 60 * 1000;
const pendingReads = new Map<string, Promise<Feed<unknown>>>();

function hasItems(value: unknown): value is Feed<unknown> {
  if (!value || typeof value !== 'object' || !('items' in value) || !Array.isArray(value.items)) return false;
  return value.items.every(item => item && typeof item === 'object' && typeof item.id === 'string');
}

function unavailable(error: unknown) {
  const status = (error as {status?: number} | null)?.status;
  return status === undefined || status === 408 || status === 429 || status >= 500;
}

async function fetchWithCache<T>(key: string, load: () => Promise<unknown>): Promise<Feed<T>> {
  let response: unknown;
  try {
    response = await load();
    if (!hasItems(response)) throw new Error('Format data mitra belum dapat dibaca.');
  } catch (error) {
    if (!unavailable(error)) {
      await AsyncStorage.removeItem(key).catch(() => {});
      throw error;
    }

    const cached = await AsyncStorage.getItem(key).then(raw => raw ? JSON.parse(raw) : null).catch(() => null);
    if (hasItems(cached) && typeof cached.cachedAt === 'number') {
      const age = Date.now() - cached.cachedAt;
      if (age >= 0 && age < maxAge) return {items: cached.items as T[], cachedAt: cached.cachedAt};
    }
    throw error;
  }

  const items = response.items as T[];
  await AsyncStorage.setItem(key, JSON.stringify({items, cachedAt: Date.now()})).catch(() => {});
  return {items};
}

// Used only by public partner GETs. The URL keeps each service and query isolated.
export function readPartnerFeed<T>(url: string, load: () => Promise<unknown>): Promise<Feed<T>> {
  const key = 'ghosting:partners:v1:' + url;
  const pending = pendingReads.get(key);
  if (pending) return pending as Promise<Feed<T>>;

  const request = fetchWithCache<T>(key, load).finally(() => pendingReads.delete(key));
  pendingReads.set(key, request);
  return request;
}
