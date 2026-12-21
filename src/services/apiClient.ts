import type {
  CountryScope,
  FilterType,
  BootstrapPayload,
  StatesGeoPayload,
  CorridorsPayload,
  AssetsPayload,
  LegalPayload,
  RiversHiResPayload
} from '../types';

const memoryCache = new Map<string, unknown>();
const inflightRequests = new Map<string, Promise<unknown>>();

async function fetchJsonCached<T>(url: string, signal?: AbortSignal): Promise<T> {
  if (memoryCache.has(url)) {
    return memoryCache.get(url) as T;
  }

  const existing = inflightRequests.get(url);
  if (existing && !signal) {
    return existing as Promise<T>;
  }

  const promise = fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal
  })
    .then(async (res) => {
      if (!res.ok) {
        let message = `Falha HTTP ${res.status} ao carregar dados.`;
        try {
          const errBody = await res.json();
          if (errBody && typeof errBody.error === 'string') {
            message = errBody.error;
          }
        } catch {
          // Mantém mensagem padrão
        }
        throw new Error(message);
      }
      const data = (await res.json()) as T;
      memoryCache.set(url, data);
      return data;
    })
    .finally(() => {
      inflightRequests.delete(url);
    });

  if (!signal) {
    inflightRequests.set(url, promise);
  }

  return promise;
}

export function clearSessionCache() {
  memoryCache.clear();
  inflightRequests.clear();
}

export function isCached(url: string): boolean {
  return memoryCache.has(url);
}

export function getCachedValue<T>(url: string): T | null {
  return (memoryCache.get(url) as T) ?? null;
}

export function getBootstrapUrl(scope: CountryScope): string {
  return `/api/bootstrap?scope=${encodeURIComponent(scope)}`;
}

export function getWorldGeoUrl(): string {
  return '/api/geo/world';
}

export function getStatesGeoUrl(country: 'br' | 'us'): string {
  return `/api/geo/states/${encodeURIComponent(country)}`;
}

export function getRiversSaUrl(): string {
  return '/api/geo/rivers/sa';
}

export function getRiversNaUrl(): string {
  return '/api/geo/rivers/na';
}

export function getCorridorsUrl(scope: CountryScope): string {
  return `/api/corridors?scope=${encodeURIComponent(scope)}`;
}

export function getAssetsUrl(scope: CountryScope, type: FilterType = 'ALL'): string {
  return `/api/assets?scope=${encodeURIComponent(scope)}&type=${encodeURIComponent(type)}`;
}

export function getLegalUrl(scope: CountryScope): string {
  return `/api/legal?scope=${encodeURIComponent(scope)}`;
}

export function fetchBootstrap(scope: CountryScope, signal?: AbortSignal): Promise<BootstrapPayload> {
  return fetchJsonCached<BootstrapPayload>(getBootstrapUrl(scope), signal);
}

export function fetchWorldGeo(signal?: AbortSignal): Promise<Record<string, unknown>> {
  return fetchJsonCached<Record<string, unknown>>(getWorldGeoUrl(), signal);
}

export function fetchStatesGeo(country: 'br' | 'us', signal?: AbortSignal): Promise<StatesGeoPayload> {
  return fetchJsonCached<StatesGeoPayload>(getStatesGeoUrl(country), signal);
}

export function fetchSouthAmericaRivers(signal?: AbortSignal): Promise<RiversHiResPayload> {
  return fetchJsonCached<RiversHiResPayload>(getRiversSaUrl(), signal);
}

export function fetchNorthAmericaRivers(signal?: AbortSignal): Promise<RiversHiResPayload> {
  return fetchJsonCached<RiversHiResPayload>(getRiversNaUrl(), signal);
}

export function fetchCorridors(scope: CountryScope, signal?: AbortSignal): Promise<CorridorsPayload> {
  return fetchJsonCached<CorridorsPayload>(getCorridorsUrl(scope), signal);
}

export function fetchAssets(
  scope: CountryScope,
  type: FilterType = 'ALL',
  signal?: AbortSignal
): Promise<AssetsPayload> {
  return fetchJsonCached<AssetsPayload>(getAssetsUrl(scope, type), signal);
}

export function fetchLegal(scope: CountryScope, signal?: AbortSignal): Promise<LegalPayload> {
  return fetchJsonCached<LegalPayload>(getLegalUrl(scope), signal);
}
