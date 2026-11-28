export const APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'v2026.11.26-dev';

export const BUILD_TIMESTAMP: string =
  typeof __BUILD_TIMESTAMP__ !== 'undefined' ? __BUILD_TIMESTAMP__ : new Date().toISOString();

const VERSION_STORAGE_KEY = 'ai_hub_app_version';
const RELOAD_GUARD_KEY = 'ai_hub_reloaded_to_version';
const CHUNK_RELOAD_GUARD_KEY = 'ai_hub_chunk_reload_guard';

// Stale legacy cache keys that can be safely pruned without wiping active v4 user state
const STALE_LEGACY_KEYS = ['ai_hub_state_v1', 'ai_hub_state_v2', 'ai_hub_state_v3'];

export function buildCacheBustedUrl(version: string = APP_VERSION): string {
  const url = new URL(window.location.href);
  url.searchParams.set('v', version);
  url.searchParams.set('t', String(Date.now()));
  return url.toString();
}

export async function clearServiceWorkersAndCaches(): Promise<{
  unregisteredCount: number;
  clearedCachesCount: number;
}> {
  let unregisteredCount = 0;
  let clearedCachesCount = 0;

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      const results = await Promise.all(registrations.map((reg) => reg.unregister()));
      unregisteredCount = results.filter(Boolean).length;
    } catch {
      // Ignore restricted webview errors
    }
  }

  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const keys = await window.caches.keys();
      const results = await Promise.all(keys.map((key) => window.caches.delete(key)));
      clearedCachesCount = results.filter(Boolean).length;
    } catch {
      // Ignore restricted CacheStorage errors
    }
  }

  return { unregisteredCount, clearedCachesCount };
}

export function clearStaleLocalCacheKeys(): void {
  try {
    for (const key of STALE_LEGACY_KEYS) {
      window.localStorage.removeItem(key);
    }
    window.localStorage.setItem(VERSION_STORAGE_KEY, APP_VERSION);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export async function fetchNoCache(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  const url = new URL(input, window.location.origin);
  url.searchParams.set('v', APP_VERSION);
  url.searchParams.set('t', String(Date.now()));

  return fetch(url.toString(), {
    ...init,
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      Pragma: 'no-cache',
      ...(init.headers || {}),
    },
  });
}

export async function forceFreshReload(targetVersion: string = APP_VERSION): Promise<void> {
  await clearServiceWorkersAndCaches();
  clearStaleLocalCacheKeys();
  try {
    window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
    window.sessionStorage.removeItem(CHUNK_RELOAD_GUARD_KEY);
  } catch {
    // Ignore sessionStorage errors
  }
  window.location.replace(buildCacheBustedUrl(targetVersion));
}

function cleanCacheBustQueryParams(): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('v') || url.searchParams.has('t')) {
      url.searchParams.delete('v');
      url.searchParams.delete('t');
      window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
    }
  } catch {
    // Ignore history API restrictions in embedded webviews
  }
}

let guardInitialized = false;
let lastCheckTime = 0;
const CHECK_THROTTLE_MS = 30_000;

async function checkRemoteBuildVersion(force = false): Promise<void> {
  const now = Date.now();
  if (!force && now - lastCheckTime < CHECK_THROTTLE_MS) {
    return;
  }
  lastCheckTime = now;

  try {
    const response = await fetchNoCache('/version.json');
    if (!response.ok) return;

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return;

    const data = (await response.json()) as { version?: string };
    const remoteVersion = typeof data.version === 'string' ? data.version.trim() : '';

    if (!remoteVersion || remoteVersion === APP_VERSION) {
      return;
    }

    // Prevent infinite reload loops if a CDN edge node is momentarily inconsistent
    let alreadyReloadedTo: string | null = null;
    try {
      alreadyReloadedTo = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    } catch {
      // Ignore sessionStorage restrictions
    }

    if (alreadyReloadedTo === remoteVersion) {
      return;
    }

    try {
      window.sessionStorage.setItem(RELOAD_GUARD_KEY, remoteVersion);
    } catch {
      // Ignore sessionStorage restrictions
    }

    clearStaleLocalCacheKeys();
    await clearServiceWorkersAndCaches();
    window.location.replace(buildCacheBustedUrl(remoteVersion));
  } catch {
    // Network offline or transient fetch error — skip silently
  }
}

export function initVersionGuard(): void {
  if (guardInitialized || typeof window === 'undefined') return;
  guardInitialized = true;

  // Clean up temporary cache-bust query params after landing on the fresh build
  cleanCacheBustQueryParams();

  // Always prune stale legacy storage keys & ensure no lingering Service Workers remain
  clearStaleLocalCacheKeys();
  void clearServiceWorkersAndCaches();

  // Recover gracefully if an older cached tab tries to load a replaced Vite chunk
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    try {
      if (window.sessionStorage.getItem(CHUNK_RELOAD_GUARD_KEY) === APP_VERSION) {
        return;
      }
      window.sessionStorage.setItem(CHUNK_RELOAD_GUARD_KEY, APP_VERSION);
    } catch {
      // Ignore sessionStorage restrictions
    }
    void forceFreshReload(APP_VERSION);
  });

  // Check for newly deployed builds on initial load, tab return, and window focus
  void checkRemoteBuildVersion(true);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkRemoteBuildVersion(false);
    }
  });

  window.addEventListener('focus', () => {
    void checkRemoteBuildVersion(false);
  });
}
