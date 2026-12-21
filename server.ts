import express, { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { geoArea } from 'd3-geo';
import { assets } from './src/data';
import { GEO_CORRIDORS, STRATEGIC_NODES } from './src/data/corridors';
import { BRAZIL_STATES_META } from './src/data/brazilStatesMeta';
import { US_STATES_META } from './src/data/usStatesMeta';
import { LEGAL_VALIDATIONS } from './src/data/legalValidation';
import type {
  CountryScope,
  FilterType,
  BootstrapPayload,
  StatesGeoPayload,
  CorridorsPayload,
  AssetsPayload,
  LegalPayload,
  RiversHiResPayload
} from './src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'public', 'data');
const ALLOWED_SCOPES = new Set<CountryScope>(['BOTH', 'BR', 'US']);
const ALLOWED_COUNTRIES = new Set<'br' | 'us'>(['br', 'us']);
const ALLOWED_TYPES = new Set<FilterType>(['ALL', 'Sovereign', 'Mineral', 'Water']);

function resolveSafeDataFile(filename: string): string {
  const safeBase = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeBase);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid data path');
  }
  return resolved;
}

/**
 * Normaliza a orientação esférica (winding order) de anéis GeoJSON usando d3-geo.
 * Garante que nenhum polígono de estado seja desenhado invertido (tela azul global).
 */
function normalizeFeatureCollectionWinding(collection: any): {
  featureCount: number;
  invertedFixedCount: number;
} {
  if (!collection || !Array.isArray(collection.features)) {
    return { featureCount: 0, invertedFixedCount: 0 };
  }

  let fixed = 0;

  const ensureRingWinding = (ring: number[][], isHole: boolean) => {
    const area = geoArea({
      type: 'Polygon',
      coordinates: [ring]
    } as any);
    if (!isHole && area > Math.PI * 2) {
      ring.reverse();
      return true;
    }
    if (isHole && area < Math.PI * 2) {
      ring.reverse();
      return true;
    }
    return false;
  };

  for (const feature of collection.features) {
    const geom = feature?.geometry;
    if (!geom) continue;

    let featureFixed = false;

    if (geom.type === 'Polygon' && Array.isArray(geom.coordinates)) {
      geom.coordinates.forEach((ring: number[][], idx: number) => {
        if (ensureRingWinding(ring, idx > 0)) featureFixed = true;
      });
    } else if (geom.type === 'MultiPolygon' && Array.isArray(geom.coordinates)) {
      geom.coordinates.forEach((polygon: number[][][]) => {
        polygon.forEach((ring: number[][], idx: number) => {
          if (ensureRingWinding(ring, idx > 0)) featureFixed = true;
        });
      });
    }

    if (featureFixed) fixed += 1;
  }

  return {
    featureCount: collection.features.length,
    invertedFixedCount: fixed
  };
}

interface CachedEntry {
  body: string;
  gzipBody: Buffer;
  etag: string;
}

function makeCacheEntry(payload: unknown): CachedEntry {
  const body = JSON.stringify(payload);
  const gzipBody = zlib.gzipSync(Buffer.from(body, 'utf-8'));
  const hash = crypto.createHash('sha1').update(body).digest('hex').slice(0, 16);
  return {
    body,
    gzipBody,
    etag: `W/"${hash}"`
  };
}

function sendCachedJson(req: Request, res: Response, entry: CachedEntry, maxAgeSec: number = 300) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Vary', 'Accept-Encoding');
  res.setHeader('ETag', entry.etag);
  res.setHeader('Cache-Control', `public, max-age=${maxAgeSec}, stale-while-revalidate=600`);
  if (req.headers['if-none-match'] === entry.etag) {
    res.status(304).end();
    return;
  }
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.status(200).send(entry.gzipBody);
    return;
  }
  res.status(200).send(entry.body);
}

function parseScope(raw: unknown): CountryScope | null {
  if (raw === undefined || raw === null || raw === '') return 'BOTH';
  if (typeof raw !== 'string') return null;
  const upper = raw.toUpperCase() as CountryScope;
  return ALLOWED_SCOPES.has(upper) ? upper : null;
}

function parseAssetType(raw: unknown): FilterType | null {
  if (raw === undefined || raw === null || raw === '') return 'ALL';
  if (typeof raw !== 'string') return null;
  return ALLOWED_TYPES.has(raw as FilterType) ? (raw as FilterType) : null;
}

function matchesScope(itemScope: CountryScope, activeScope: CountryScope): boolean {
  if (activeScope === 'BOTH') return true;
  return itemScope === 'BOTH' || itemScope === activeScope;
}

function buildCacheStore() {
  const worldFile = fs.existsSync(resolveSafeDataFile('countries-50m.json'))
    ? 'countries-50m.json'
    : 'countries-110m.json';
  const worldRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile(worldFile), 'utf-8'));
  const brRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('brazil-states.json'), 'utf-8'));
  const usRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('us-states.json'), 'utf-8'));
  const saRiversRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('sa-rivers-hi.json'), 'utf-8'));
  const saLakesRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('sa-lakes-hi.json'), 'utf-8'));
  const naRiversRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('na-rivers-hi.json'), 'utf-8'));
  const naLakesRaw = JSON.parse(fs.readFileSync(resolveSafeDataFile('na-lakes-hi.json'), 'utf-8'));

  const brValidation = normalizeFeatureCollectionWinding(brRaw);
  const usValidation = normalizeFeatureCollectionWinding(usRaw);
  const lakesValidation = normalizeFeatureCollectionWinding(saLakesRaw);
  const naLakesValidation = normalizeFeatureCollectionWinding(naLakesRaw);

  const riversHiResPayload: RiversHiResPayload = {
    source: 'Natural Earth 10m (domínio público — rios e lagos reais)',
    riverCount: Array.isArray(saRiversRaw?.features) ? saRiversRaw.features.length : 0,
    lakeCount: lakesValidation.featureCount,
    riversGeoJson: saRiversRaw,
    lakesGeoJson: saLakesRaw
  };
  const saRiversEntry = makeCacheEntry(riversHiResPayload);

  const naRiversHiResPayload: RiversHiResPayload = {
    source: 'Natural Earth 10m (domínio público — rios e Grandes Lagos reais dos EUA & Canadá)',
    riverCount: Array.isArray(naRiversRaw?.features) ? naRiversRaw.features.length : 0,
    lakeCount: naLakesValidation.featureCount,
    riversGeoJson: naRiversRaw,
    lakesGeoJson: naLakesRaw
  };
  const naRiversEntry = makeCacheEntry(naRiversHiResPayload);

  const cacheVersion = crypto
    .createHash('sha1')
    .update(
      `${worldFile}-${assets.length}-${GEO_CORRIDORS.length}-${STRATEGIC_NODES.length}-${LEGAL_VALIDATIONS.length}-${brValidation.featureCount}-${usValidation.featureCount}-${riversHiResPayload.riverCount}-${naRiversHiResPayload.riverCount}`
    )
    .digest('hex')
    .slice(0, 10);

  const worldEntry = makeCacheEntry(worldRaw);

  const brStatesPayload: StatesGeoPayload = {
    country: 'br',
    countryCode: 'BR',
    featureCount: brValidation.featureCount,
    invertedFixedCount: brValidation.invertedFixedCount,
    geoJson: brRaw,
    statesMeta: BRAZIL_STATES_META
  };
  const usStatesPayload: StatesGeoPayload = {
    country: 'us',
    countryCode: 'US',
    featureCount: usValidation.featureCount,
    invertedFixedCount: usValidation.invertedFixedCount,
    geoJson: usRaw,
    statesMeta: US_STATES_META
  };

  const stateEntries: Record<'br' | 'us', CachedEntry> = {
    br: makeCacheEntry(brStatesPayload),
    us: makeCacheEntry(usStatesPayload)
  };

  const bootstrapEntries = new Map<CountryScope, CachedEntry>();
  const corridorEntries = new Map<CountryScope, CachedEntry>();
  const legalEntries = new Map<CountryScope, CachedEntry>();
  const assetEntries = new Map<string, CachedEntry>();

  for (const scope of ALLOWED_SCOPES) {
    const scopedAssets = scope === 'BOTH' ? assets : assets.filter((a) => a.countryCode === scope);
    const scopedCorridors = GEO_CORRIDORS.filter((c) => matchesScope(c.countryScope, scope));
    const scopedNodes = STRATEGIC_NODES.filter((n) => matchesScope(n.countryScope, scope));
    const scopedLegal =
      scope === 'BOTH' ? LEGAL_VALIDATIONS : LEGAL_VALIDATIONS.filter((l) => l.countryCode === scope);

    const highlightAssets =
      scope === 'BOTH'
        ? [
            ...assets.filter((a) => a.countryCode === 'BR').slice(0, 3),
            ...assets.filter((a) => a.countryCode === 'US').slice(0, 3)
          ]
        : scopedAssets.slice(0, 6);

    const bootstrapPayload: BootstrapPayload = {
      scope,
      generatedAt: new Date().toISOString(),
      cacheVersion,
      counts: {
        assetsTotal: scopedAssets.length,
        assetsMinerals: scopedAssets.filter((a) => a.type === 'Mineral').length,
        assetsWater: scopedAssets.filter((a) => a.type === 'Water').length,
        assetsSovereign: scopedAssets.filter((a) => a.type === 'Sovereign').length,
        statesBR: brValidation.featureCount,
        statesUS: usValidation.featureCount,
        corridorsTotal: scopedCorridors.length,
        corridorsMaritime: scopedCorridors.filter((c) => c.category === 'maritime_overlay').length,
        corridorsRivers: scopedCorridors.filter((c) => c.category === 'river_navigable').length,
        corridorsRail: scopedCorridors.filter((c) =>
          ['rail_current', 'rail_future', 'rail_bioceanic', 'rail_international'].includes(c.category)
        ).length,
        corridorsSciFiIA: scopedCorridors.filter((c) =>
          ['scifi_ia_waterway', 'scifi_ia_rail'].includes(c.category)
        ).length,
        nodesTotal: scopedNodes.length,
        legalTotal: scopedLegal.length,
        academicTotal: scopedLegal.filter((i) => i.category === 'PESQUISA_ACADEMICA').length
      },
      highlightAssets,
      stages: {
        tier1: 'Resumo inicial & indicadores carregados',
        tier2: 'Base cartográfica mundial e divisas estaduais separadas (BR / EUA)',
        tier3: 'Corredores multimodais, rotas marítimas e ativos estratégicos',
        tier4: 'Validação legal, órgãos oficiais e pesquisas acadêmicas'
      }
    };

    bootstrapEntries.set(scope, makeCacheEntry(bootstrapPayload));

    const corridorsPayload: CorridorsPayload = {
      scope,
      count: scopedCorridors.length,
      corridors: scopedCorridors,
      nodes: scopedNodes
    };
    corridorEntries.set(scope, makeCacheEntry(corridorsPayload));

    const legalPayload: LegalPayload = {
      scope,
      count: scopedLegal.length,
      items: scopedLegal
    };
    legalEntries.set(scope, makeCacheEntry(legalPayload));

    for (const type of ALLOWED_TYPES) {
      const filteredAssets =
        type === 'ALL' ? scopedAssets : scopedAssets.filter((a) => a.type === type);
      const assetsPayload: AssetsPayload = {
        scope,
        type,
        count: filteredAssets.length,
        assets: filteredAssets
      };
      assetEntries.set(`${scope}:${type}`, makeCacheEntry(assetsPayload));
    }
  }

  return {
    cacheVersion,
    worldEntry,
    worldFile,
    saRiversEntry,
    naRiversEntry,
    riversCount: riversHiResPayload.riverCount,
    lakesCount: lakesValidation.featureCount,
    naRiversCount: naRiversHiResPayload.riverCount,
    naLakesCount: naLakesValidation.featureCount,
    stateEntries,
    bootstrapEntries,
    corridorEntries,
    legalEntries,
    assetEntries,
    brValidation,
    usValidation
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  const cache = buildCacheStore();

  // Cabeçalhos básicos de segurança
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Healthcheck
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      cacheVersion: cache.cacheVersion,
      worldResolution: cache.worldFile,
      saRivers: cache.riversCount,
      saLakes: cache.lakesCount,
      brStates: cache.brValidation.featureCount,
      brWindingFixed: cache.brValidation.invertedFixedCount,
      usStates: cache.usValidation.featureCount,
      usWindingFixed: cache.usValidation.invertedFixedCount
    });
  });

  // Tier 1: Bootstrap inicial (página inicial rápida)
  app.get('/api/bootstrap', (req, res) => {
    const scope = parseScope(req.query.scope);
    if (!scope) {
      res.status(400).json({ error: 'Parâmetro scope inválido. Use BOTH, BR ou US.' });
      return;
    }
    const entry = cache.bootstrapEntries.get(scope);
    if (!entry) {
      res.status(404).json({ error: 'Resumo não encontrado.' });
      return;
    }
    sendCachedJson(req, res, entry, 120);
  });

  // Tier 2a: Base mundial (50m alta resolução com gzip cacheado)
  app.get('/api/geo/world', (req, res) => {
    sendCachedJson(req, res, cache.worldEntry, 3600);
  });

  // Tier 2c: Rede real de rios e lagos da América do Sul / Brasil (Natural Earth 10m)
  app.get('/api/geo/rivers/sa', (req, res) => {
    sendCachedJson(req, res, cache.saRiversEntry, 3600);
  });

  // Tier 2d: Rede real de rios e lagos dos EUA & Canadá (Natural Earth 10m)
  app.get('/api/geo/rivers/na', (req, res) => {
    sendCachedJson(req, res, cache.naRiversEntry, 3600);
  });

  // Tier 2b: Estados separados por país (BR = 27 UFs / US = 50 + DC)
  app.get('/api/geo/states/:country', (req, res) => {
    const rawCountry = String(req.params.country || '').toLowerCase();
    if (!ALLOWED_COUNTRIES.has(rawCountry as 'br' | 'us')) {
      res.status(400).json({ error: 'Parâmetro country inválido. Use br ou us.' });
      return;
    }
    const entry = cache.stateEntries[rawCountry as 'br' | 'us'];
    sendCachedJson(req, res, entry, 3600);
  });

  // Tier 3a: Corredores multimodais e rotas marítimas
  app.get('/api/corridors', (req, res) => {
    const scope = parseScope(req.query.scope);
    if (!scope) {
      res.status(400).json({ error: 'Parâmetro scope inválido. Use BOTH, BR ou US.' });
      return;
    }
    const entry = cache.corridorEntries.get(scope);
    if (!entry) {
      res.status(404).json({ error: 'Corredores não encontrados.' });
      return;
    }
    sendCachedJson(req, res, entry, 600);
  });

  // Tier 3b: Ativos estratégicos (minerais, recursos hídricos, soberania)
  app.get('/api/assets', (req, res) => {
    const scope = parseScope(req.query.scope);
    const type = parseAssetType(req.query.type);
    if (!scope) {
      res.status(400).json({ error: 'Parâmetro scope inválido. Use BOTH, BR ou US.' });
      return;
    }
    if (!type) {
      res.status(400).json({ error: 'Parâmetro type inválido. Use ALL, Sovereign, Mineral ou Water.' });
      return;
    }
    const entry = cache.assetEntries.get(`${scope}:${type}`);
    if (!entry) {
      res.status(404).json({ error: 'Ativos não encontrados.' });
      return;
    }
    sendCachedJson(req, res, entry, 600);
  });

  // Tier 4: Marco legal, órgãos oficiais e pesquisa acadêmica
  app.get('/api/legal', (req, res) => {
    const scope = parseScope(req.query.scope);
    if (!scope) {
      res.status(400).json({ error: 'Parâmetro scope inválido. Use BOTH, BR ou US.' });
      return;
    }
    const entry = cache.legalEntries.get(scope);
    if (!entry) {
      res.status(404).json({ error: 'Validações legais não encontradas.' });
      return;
    }
    sendCachedJson(req, res, entry, 600);
  });

  // Resposta JSON 404 para rotas /api desconhecidas
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint de API não encontrado.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[GeoTactical API] http://0.0.0.0:${PORT} | cache=${cache.cacheVersion} | BR=${cache.brValidation.featureCount} UFs (fix=${cache.brValidation.invertedFixedCount}) | US=${cache.usValidation.featureCount} (fix=${cache.usValidation.invertedFixedCount})`
    );
  });
}

startServer().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
  process.exit(1);
});
