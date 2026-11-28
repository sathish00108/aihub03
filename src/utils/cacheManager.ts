const VERSION_STORAGE_KEY = 'ai_hub_app_version';
const RELOAD_GUARD_VERSION_KEY = 'ai_hub_reloaded_for_version';
const RELOAD_GUARD_TIME_KEY = 'ai_hub_last_reload_ts';
const RELOAD_COOLDOWN_MS = 15_000;
const VISIBILITY_CHECK_THROTTLE_MS = 15_000;

// Deprecated localStorage keys from older app schemas that are safe to prune on build updates
// while keeping the active user state (ai_hub_state_v4) and auth tokens intact.
const STALE_LOCAL_CACHE_KEYS = ['ai_hub_state_v1', 'ai_hub_state_v2', 'ai_hub_state_v3'];

interface VersionManifest {
  version?: string;
  builtAt?: string;
}

let lastCheckTs = 0;
let checkInFlight = false;

export const CURRENT_APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev-local';

export async function unregisterLegacyServiceWorkers(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return false;
  }
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    if (!registrations.length) return false;
    const results = await Promise.all(
      registrations.map((reg) => reg.unregister().catch(() => false))
    );
    return results.some(Boolean);
  } catch {
    return false;
  }
}

export async function clearBrowserCaches(): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window) || !window.caches) {
    return false;
  }
  try {
    const cacheKeys = await window.caches.keys();
    if (!cacheKeys.length) return false;
    const results = await Promise.all(
      cacheKeys.map((key) => window.caches.delete(key).catch(() => false))
    );
    return results.some(Boolean);
  } catch {
    return false;
  }
}

function pruneStaleLocalCacheKeys(): void {
  try {
    // Only remove deprecated schema keys once the active v4 state has been persisted
    if (!window.localStorage.getItem('ai_hub_state_v4')) {
      return;
    }
    for (const staleKey of STALE_LOCAL_CACHE_KEYS) {
      window.localStorage.removeItem(staleKey);
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

function canTriggerReload(targetVersion: string): boolean {
  try {
    const lastVersion = window.sessionStorage.getItem(RELOAD_GUARD_VERSION_KEY);
    const lastReloadRaw = window.sessionStorage.getItem(RELOAD_GUARD_TIME_KEY);
    const lastReloadTs = lastReloadRaw ? Number(lastReloadRaw) : 0;

    if (lastVersion === targetVersion) {
      return false;
    }
    if (lastReloadTs && Date.now() - lastReloadTs < RELOAD_COOLDOWN_MS) {
      return false;
    }

    window.sessionStorage.setItem(RELOAD_GUARD_VERSION_KEY, targetVersion);
    window.sessionStorage.setItem(RELOAD_GUARD_TIME_KEY, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}

async function fetchDeployedVersion(): Promise<string | null> {
  try {
    const baseUrl = import.meta.env.BASE_URL || '/';
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const url = `${normalizedBase}version.json?t=${Date.now()}`;

    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
    });

    if (!response.ok) return null;

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }

    const manifest = (await response.json()) as VersionManifest;
    return typeof manifest.version === 'string' && manifest.version.trim()
      ? manifest.version.trim()
      : null;
  } catch {
    return null;
  }
}

export async function checkForNewDeployment(force = false): Promise<void> {
  if (typeof window === 'undefined' || checkInFlight) return;

  const now = Date.now();
  if (!force && now - lastCheckTs < VISIBILITY_CHECK_THROTTLE_MS) {
    return;
  }
  lastCheckTs = now;
  checkInFlight = true;

  try {
    const remoteVersion = await fetchDeployedVersion();
    if (!remoteVersion || remoteVersion === CURRENT_APP_VERSION) {
      return;
    }

    // A newer production build is live on the host: purge stale SWs, Cache API, and legacy keys
    await Promise.all([unregisterLegacyServiceWorkers(), clearBrowserCaches()]);
    pruneStaleLocalCacheKeys();

    try {
      window.localStorage.setItem(VERSION_STORAGE_KEY, remoteVersion);
    } catch {
      // Ignore storage quota errors
    }

    if (canTriggerReload(remoteVersion)) {
      window.location.reload();
    }
  } finally {
    checkInFlight = false;
  }
}

export function initCacheAndVersionGuard(): void {
  if (typeof window === 'undefined') return;

  // 1. Compare current build version with previously stored version on boot
  let previousVersion: string | null = null;
  try {
    previousVersion = window.localStorage.getItem(VERSION_STORAGE_KEY);
    if (previousVersion !== CURRENT_APP_VERSION) {
      window.localStorage.setItem(VERSION_STORAGE_KEY, CURRENT_APP_VERSION);
    }
  } catch {
    // Ignore storage access errors
  }

  // 2. Always ensure any legacy Service Workers are unregistered; if version changed, purge old caches
  const versionChanged = Boolean(previousVersion && previousVersion !== CURRENT_APP_VERSION);
  void unregisterLegacyServiceWorkers();
  if (versionChanged) {
    pruneStaleLocalCacheKeys();
    void clearBrowserCaches();
  }

  // 3. Recover gracefully if a dynamic chunk fails to preload after a fresh deployment
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    void Promise.all([unregisterLegacyServiceWorkers(), clearBrowserCaches()]).finally(() => {
      if (canTriggerReload(`preload-${CURRENT_APP_VERSION}`)) {
        window.location.reload();
      }
    });
  });

  // 4. Verify live deployed version on startup and whenever the user returns to the tab
  void checkForNewDeployment(true);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkForNewDeployment(false);
    }
  });

  window.addEventListener('focus', () => {
    void checkForNewDeployment(false);
  });
}
