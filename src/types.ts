export type CountryCode = 'US' | 'BR';
export type CountryScope = 'BOTH' | CountryCode;

export type AssetType =
  | 'Mineral'
  | 'Water'
  | 'Sovereign';

export type Region =
  | 'North America'
  | 'Central America'
  | 'Caribbean'
  | 'South America';

export type Continent = Region;

export type AssetStatus =
  | 'Ativo'
  | 'Em Avaliação'
  | 'Reserva Estratégica'
  | 'Soberano'
  | 'Operacional'
  | 'Em Construção'
  | 'Protegido';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  continent: Region;
  country: 'Estados Unidos' | 'Brasil';
  countryCode: CountryCode;
  region: string;
  coordinates: [number, number]; // [longitude, latitude] em graus decimais (WGS-84)
  strategicDomain: string;
  relief: string;
  climate: string;
  precipitationRange: [number, number]; // [min, max] mm/ano
  altitudeRange: [number, number]; // [min, max] m
  dimensions: string;
  details: string;
  /** Elementos químicos ou tags geográficas/hídricas */
  elements?: string[];
  /** Status operacional ou de preservação */
  status?: AssetStatus;
  /** Dados institucionais e geopolíticos reais */
  capital?: string;
  officialLanguage?: string;
  governmentType?: string;
  subregionDetail?: string;
  /** Fontes oficiais do governo e referências acadêmicas */
  sourceOrg?: string;
  sourceUrl?: string;
  academicRef?: string;
}

export type FilterType = 'ALL' | 'Sovereign' | 'Mineral' | 'Water';
export type FilterContinent = 'ALL' | Region;

export type ActivePage = 'brief' | 'map' | 'telemetry' | 'targets' | 'details' | 'studio' | 'legal';

/* ============================================================================
   TIPOS DE INFRAESTRUTURA MULTIMODAL, ESTADOS (EUA & BR) E MARCO LEGAL / ACADÊMICO
   ============================================================================ */

export type CorridorCategory =
  | 'river_navigable'      // Hidrovias navegáveis interiores (Mississippi, Grandes Lagos, Amazonas, Paraná-Tietê, etc.)
  | 'maritime_overlay'     // Rotas marítimas globais (Pacífico, Atlântico, Índico, Golfo, Panamá)
  | 'rail_current'         // Malha ferroviária operacional (Classe I EUA / EFC, EFVM, Norte-Sul, Malha Paulista BR)
  | 'rail_future'          // Projetos ferroviários futuros, HSR/Corridor ID (EUA) e FIOL/FICO/Nova Ferroeste (BR)
  | 'rail_bioceanic'       // Pontes terrestres / Corredores bioceânicos Atlântico ↔ Pacífico
  | 'rail_international'   // Conexões ferroviárias internacionais (USMCA/CPKC, Mercosul/Andes)
  | 'intermodal_axis'      // Eixos horizontais e verticais entre rios, lagos e ferrovias
  | 'scifi_ia_waterway'    // Legenda Sci-Fi IA: soluções imaginadas de hidrovias continentais terrestres
  | 'scifi_ia_rail';       // Legenda Sci-Fi IA: soluções imaginadas de novas malhas férreas continentais

export interface GeoCorridor {
  id: string;
  name: string;
  shortCode: string;
  countryScope: CountryScope; // 'US' | 'BR' | 'BOTH' (global/bilateral links)
  category: CorridorCategory;
  axisOrientation?: 'VERTICAL' | 'HORIZONTAL' | 'COASTAL' | 'TRANSCONTINENTAL';
  status: 'Operacional' | 'Em Construção' | 'Projetado / Concessão' | 'Planejamento Oficial' | 'Conceito Sci-Fi IA';
  lengthKm: number;
  statesOrCountries: string[];
  cargoProfile: string;
  legalBasis: string;
  description: string;
  /** Sequência de pontos [longitude, latitude] em WGS-84 */
  coordinates: [number, number][];
}

export interface StrategicNode {
  id: string;
  name: string;
  kind: 'PORT' | 'BORDER_HUB' | 'INTERMODAL_HUB' | 'MINING_HUB';
  country: string;
  countryScope: CountryScope; // 'US' | 'BR' | 'BOTH' (global hub / shared corridor port)
  uf?: string;
  ocean?: 'PACÍFICO' | 'ATLÂNTICO' | 'ÍNDIANO' | 'GOLFO' | 'GRANDES LAGOS' | 'INTERIOR' | 'ÁRTICO';
  coordinates: [number, number];
  role: string;
}

export interface StateMeta {
  sigla: string;
  name: string;
  capital: string;
  countryCode: CountryCode;
  regionName: string;
  centroid: [number, number];
  corridors: string[];
  keyResources: string;
  railHubs: string[];
}

export type USStateMeta = StateMeta;
export type BrazilianStateMeta = StateMeta;

export type LegalDocumentCategory =
  | 'LEI_FEDERAL'
  | 'PLANO_OFICIAL'
  | 'AGENCIA_OFICIAL'
  | 'PESQUISA_ACADEMICA'
  | 'INTEGRACAO_CONTINENTAL'
  | 'SCIFI_IA_CONCEITO';

export interface LegalValidationItem {
  id: string;
  code: string;
  title: string;
  countryCode: CountryCode;
  category: LegalDocumentCategory;
  authority: string;
  year: string;
  scope:
    | 'Ferrovias'
    | 'Ferrovias Classe I'
    | 'Hidrovias & Cabotagem'
    | 'Multimodal (Rios + Ferrovias)'
    | 'Minerais Críticos & Água'
    | 'Integração Internacional'
    | 'Sci-Fi IA · Solução Continental';
  summary: string;
  keyProvisions: string[];
  linkedCorridors: string[];
  officialUrl?: string;
  citation?: string;
}

export type MapInspectionSelection =
  | { kind: 'ASSET'; asset: Asset }
  | { kind: 'STATE'; state: StateMeta }
  | { kind: 'CORRIDOR'; corridor: GeoCorridor }
  | { kind: 'NODE'; node: StrategicNode };

/* ============================================================================
   TIPOS DE RESPOSTA DA API BACK-END (CARREGAMENTO PROGRESSIVO EM 4 CAMADAS)
   ============================================================================ */

export interface BootstrapCounts {
  assetsTotal: number;
  assetsMinerals: number;
  assetsWater: number;
  assetsSovereign: number;
  statesBR: number;
  statesUS: number;
  corridorsTotal: number;
  corridorsMaritime: number;
  corridorsRivers: number;
  corridorsRail: number;
  corridorsSciFiIA: number;
  nodesTotal: number;
  legalTotal: number;
  academicTotal: number;
}

export interface BootstrapPayload {
  scope: CountryScope;
  generatedAt: string;
  cacheVersion: string;
  counts: BootstrapCounts;
  highlightAssets: Asset[];
  stages: {
    tier1: string;
    tier2: string;
    tier3: string;
    tier4: string;
  };
}

export interface StatesGeoPayload {
  country: 'br' | 'us';
  countryCode: CountryCode;
  featureCount: number;
  invertedFixedCount: number;
  geoJson: Record<string, unknown>;
  statesMeta: StateMeta[];
}

export interface CorridorsPayload {
  scope: CountryScope;
  count: number;
  corridors: GeoCorridor[];
  nodes: StrategicNode[];
}

export interface AssetsPayload {
  scope: CountryScope;
  type: FilterType;
  count: number;
  assets: Asset[];
}

export interface LegalPayload {
  scope: CountryScope;
  count: number;
  items: LegalValidationItem[];
}

export interface RiversHiResPayload {
  source: string;
  riverCount: number;
  lakeCount: number;
  riversGeoJson: Record<string, unknown>;
  lakesGeoJson: Record<string, unknown>;
}
