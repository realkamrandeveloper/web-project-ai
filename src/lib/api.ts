type CacheEntry<T> = {
  expiresAt: number;
  payload: T;
};

const cache = new Map<string, CacheEntry<unknown>>();
const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export async function apiRequest<T>(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  return (await response.json()) as T;
}

export async function cachedApiRequest<T>(path: string, ttlMs = 60_000) {
  const cached = cache.get(path) as CacheEntry<T> | undefined;

  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const payload = await apiRequest<T>(path);
  cache.set(path, { expiresAt: Date.now() + ttlMs, payload });
  return payload;
}