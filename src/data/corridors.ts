import { GeoCorridor, StrategicNode } from '../types';
import { BRAZIL_AND_GLOBAL_CORRIDORS, BRAZIL_AND_GLOBAL_NODES } from './brazilCorridors';

/**
 * CORREDORES GEOGRÁFICOS MULTIMODAIS DOS ESTADOS UNIDOS DA AMÉRICA
 * Coordenadas reais [longitude, latitude] em WGS-84.
 *
 * Reflete a elevada densidade ferroviária integrada dos EUA (Classe I + Pontes Terrestres)
 * somada às hidrovias interiores, saídas marítimas para o Oceano Pacífico e Oceano Atlântico,
 * Canal do Panamá e conexões internacionais com Canadá, México, Europa, Ásia e América do Sul.
 */
const RAW_US_CORRIDORS: Omit<GeoCorridor, 'countryScope'>[] = [
  /* ==========================================================================
     1. HIDROVIAS NAVEGÁVEIS INTERIORES (USACE / GRANDES LAGOS)
     ========================================================================== */
  {
    id: 'us-riv-mississippi',
    name: 'Hidrovia do Rio Mississippi (Minneapolis → St. Louis → Memphis → Nova Orleans / Golfo)',
    shortCode: 'HID-MS',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 3730,
    statesOrCountries: ['MN', 'WI', 'IA', 'IL', 'MO', 'KY', 'TN', 'AR', 'MS', 'LA'],
    cargoProfile: 'Grãos, soja, fertilizantes, aço, carvão, petróleo e químicos em comboios de até 40 barcaças',
    legalBasis: 'Inland Waterways Revenue Act · USACE National Waterways Network (NWN)',
    description: 'Principal espinha dorsal hidroviária dos EUA, unindo o Meio-Oeste agrícola e industrial diretamente aos portos profundos de Baton Rouge, Nova Orleans e Plaquemines no Golfo do México.',
    coordinates: [
      [-93.26, 44.98], // Minneapolis–St. Paul (MN)
      [-91.24, 43.81], // La Crosse (WI)
      [-90.58, 41.52], // Quad Cities (IA/IL)
      [-90.19, 38.63], // St. Louis (MO/IL)
      [-89.18, 37.00], // Cairo (IL - confluência Ohio)
      [-90.05, 35.15], // Memphis (TN)
      [-91.01, 33.41], // Greenville (MS)
      [-91.19, 30.45], // Baton Rouge (LA)
      [-90.07, 29.95], // Nova Orleans (LA)
      [-89.26, 29.15]  // Southwest Pass / Golfo do México
    ]
  },
  {
    id: 'us-riv-ohio',
    name: 'Hidrovia do Rio Ohio (Pittsburgh PA → Cincinnati OH → Louisville KY → Cairo IL)',
    shortCode: 'HID-OH',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 1579,
    statesOrCountries: ['PA', 'OH', 'WV', 'KY', 'IN', 'IL'],
    cargoProfile: 'Carvão metalúrgico, aço, agregados, cimento, derivados de petróleo e minerais industriais',
    legalBasis: 'USACE Ohio River Navigation System · NMFN',
    description: 'Principal afluente navegável leste–oeste do Mississippi, ligando o coração industrial dos Apalaches (Pittsburgh) até a confluência de Cairo (IL) por meio de 19 sistemas de eclusas e barragens modernas.',
    coordinates: [
      [-80.00, 40.44], // Pittsburgh (PA)
      [-82.45, 38.42], // Huntington (WV)
      [-84.51, 39.10], // Cincinnati (OH/KY)
      [-85.76, 38.26], // Louisville (KY)
      [-87.56, 37.97], // Evansville (IN)
      [-89.18, 37.00]  // Cairo (IL)
    ]
  },
  {
    id: 'us-riv-missouri-illinois',
    name: 'Hidrovia Missouri–Illinois (Kansas City ↔ St. Louis ↔ Chicago / Lago Michigan)',
    shortCode: 'HID-IL/MO',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 1420,
    statesOrCountries: ['NE', 'IA', 'MO', 'IL'],
    cargoProfile: 'Grãos, fertilizantes, contêineres em barcaça, areia industrial e minérios',
    legalBasis: 'USACE Illinois Waterway & Missouri River Bank Stabilization',
    description: 'Conecta fisicamente o sistema dos Grandes Lagos (Chicago/Lago Michigan) e o corredor de Kansas City/Omaha ao tronco navegável do Rio Mississippi em St. Louis.',
    coordinates: [
      [-95.93, 41.26], // Omaha (NE)
      [-94.58, 39.10], // Kansas City (MO)
      [-90.19, 38.63], // St. Louis (MO)
      [-89.59, 40.69], // Peoria (IL)
      [-88.08, 41.52], // Joliet (IL)
      [-87.62, 41.88]  // Chicago / Lago Michigan (IL)
    ]
  },
  {
    id: 'us-riv-tenn-tom',
    name: 'Hidrovia Tennessee–Tombigbee (Knoxville/Paducah → Porto de Mobile AL)',
    shortCode: 'HID-TTW',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 1090,
    statesOrCountries: ['KY', 'TN', 'MS', 'AL'],
    cargoProfile: 'Carvão, madeira/celulose, produtos químicos, minerais e cargas siderúrgicas',
    legalBasis: 'USACE Tenn-Tom Waterway · NMFN',
    description: 'Alternativa hidroviária vertical direta entre o Rio Ohio/Tennessee e o Porto oceânico de Mobile (AL) no Golfo do México, encurtando distâncias em até 1.200 km frente à rota pelo baixo Mississippi.',
    coordinates: [
      [-83.92, 35.96], // Knoxville (TN)
      [-85.31, 35.05], // Chattanooga (TN)
      [-88.24, 34.90], // Pickwick Lake (MS/AL/TN)
      [-88.43, 33.49], // Columbus (MS)
      [-88.04, 30.69]  // Porto de Mobile / Golfo (AL)
    ]
  },
  {
    id: 'us-riv-great-lakes-seaway',
    name: 'Via Marítima Grandes Lagos–São Lourenço (Duluth MN → Detroit → Montreal → Atlântico)',
    shortCode: 'HID-GLSL',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3700,
    statesOrCountries: ['MN', 'WI', 'MI', 'IL', 'IN', 'OH', 'PA', 'NY', 'Canadá'],
    cargoProfile: 'Minério de ferro (taconita de Mesabi), carvão, calcário, grãos e cargas oceânicas',
    legalBasis: 'Tratado EUA–Canadá (Great Lakes St. Lawrence Seaway) · USACE Soo Locks',
    description: 'Corredor hidroviário e oceânico binacional que permite a entrada de navios do Oceano Atlântico por 15 eclusas até o coração industrial norte-americano (Chicago, Detroit, Cleveland e Duluth).',
    coordinates: [
      [-92.10, 46.78], // Duluth–Superior (MN/WI - Taconita)
      [-84.35, 46.50], // Soo Locks / Sault Ste. Marie (MI)
      [-83.05, 42.33], // Detroit (MI)
      [-81.69, 41.50], // Cleveland (OH)
      [-79.25, 43.16], // Welland Canal (ON/NY)
      [-75.50, 44.75], // Ogdensburg / Seaway (NY)
      [-73.57, 45.50], // Montreal (Canadá)
      [-64.50, 49.00]  // Golfo de São Lourenço → Oceano Atlântico
    ]
  },
  {
    id: 'us-riv-columbia-snake',
    name: 'Hidrovia Columbia–Snake (Lewiston ID → Portland OR → Oceano Pacífico)',
    shortCode: 'HID-COL',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 748,
    statesOrCountries: ['ID', 'WA', 'OR'],
    cargoProfile: 'Trigo (maior exportação fluvial da Costa Oeste), contêineres, minerais e madeira',
    legalBasis: 'USACE Northwestern Division · M-84 Marine Highway',
    description: 'Sistema de 8 eclusas ligando o porto interior mais distante do Pacífico nos EUA (Lewiston, Idaho) diretamente ao Porto de Portland (OR) e ao Oceano Pacífico.',
    coordinates: [
      [-117.02, 46.42], // Lewiston (ID)
      [-119.14, 46.23], // Tri-Cities (WA)
      [-121.18, 45.60], // The Dalles (OR)
      [-122.68, 45.52], // Portland (OR)
      [-124.05, 46.24]  // Astoria / Foz Oceano Pacífico
    ]
  },
  {
    id: 'us-riv-giww',
    name: 'Gulf Intracoastal Waterway (Brownsville TX ↔ Houston ↔ Nova Orleans ↔ Flórida)',
    shortCode: 'HID-GIWW',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 1700,
    statesOrCountries: ['TX', 'LA', 'MS', 'AL', 'FL'],
    cargoProfile: 'Petroquímicos, combustíveis, aço, fertilizantes e graneis líquidos/sólidos',
    legalBasis: 'USACE GIWW · M-10 Marine Highway (MARAD)',
    description: 'Canal protegido ao longo do Golfo do México que interliga portos texanos, a fronteira do México, o delta do Mississippi e os terminais industriais de Alabama e Flórida.',
    coordinates: [
      [-97.40, 25.95], // Brownsville (TX - fronteira México)
      [-97.39, 27.80], // Corpus Christi (TX)
      [-95.01, 29.55], // Houston / Galveston (TX)
      [-93.22, 30.22], // Lake Charles (LA)
      [-90.07, 29.95], // Nova Orleans (LA)
      [-88.04, 30.69], // Mobile (AL)
      [-85.66, 30.16]  // Panama City / Flórida
    ]
  },
  {
    id: 'us-riv-arkansas',
    name: 'Hidrovia McClellan–Kerr / Rio Arkansas (Tulsa/Catoosa OK → Little Rock AR → Rio Mississippi)',
    shortCode: 'HID-MKARNS',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 716,
    statesOrCountries: ['OK', 'AR'],
    cargoProfile: 'Trigo, soja, fertilizantes, aço, areia industrial e equipamentos pesados',
    legalBasis: 'USACE McClellan–Kerr Arkansas River Navigation System · M-40 Marine Highway',
    description: 'Sistema real de 18 eclusas e barragens que leva barcaças oceânicas do Rio Mississippi até o porto interior de Tulsa/Catoosa em Oklahoma.',
    coordinates: [
      [-95.74, 36.19], // Porto de Catoosa / Tulsa (OK)
      [-95.32, 35.75], // Muskogee (OK)
      [-94.42, 35.39], // Fort Smith (AR)
      [-92.29, 34.75], // Little Rock (AR)
      [-92.00, 34.23], // Pine Bluff (AR)
      [-91.09, 33.78]  // Foz no Rio Mississippi (AR/MS)
    ]
  },
  {
    id: 'us-riv-red-river',
    name: 'Hidrovia do Rio Red — J. Bennett Johnston (Shreveport LA → Alexandria → Mississippi/Atchafalaya)',
    shortCode: 'HID-RED',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 380,
    statesOrCountries: ['LA', 'TX', 'AR'],
    cargoProfile: 'Bauxita, ferro-aço, agregados, madeira, grãos e cargas petroquímicas',
    legalBasis: 'USACE Red River Waterway · 5 Eclusas e Barragens Federais',
    description: 'Artéria fluvial real canalizada pelo USACE conectando o noroeste da Louisiana (Shreveport–Bossier) ao tronco do Mississippi/Atchafalaya.',
    coordinates: [
      [-93.75, 32.53], // Shreveport / Bossier City (LA)
      [-93.09, 31.76], // Natchitoches / Colfax (LA)
      [-92.44, 31.31], // Alexandria (LA)
      [-91.78, 31.02]  // Simmesport / Conexão Atchafalaya–Mississippi (LA)
    ]
  },
  {
    id: 'us-riv-hudson-erie',
    name: 'Corredor Fluvial Rio Hudson & Canal Erie (Porto NY/NJ → Albany → Buffalo / Lago Erie)',
    shortCode: 'HID-ERIE',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 845,
    statesOrCountries: ['NY', 'NJ'],
    cargoProfile: 'Cargas industriais de grande porte, grãos, agregados e ligação histórica Atlântico ↔ Grandes Lagos',
    legalBasis: 'USACE Hudson River Navigation · NYS Canal Corporation (Erie/Champlain)',
    description: 'Rota hidroviária real ligando o Porto de Nova York ao estuário do Rio Hudson (maré navegável até Albany) e cruzando o estado de Nova York pelo Canal Erie até o Lago Erie e Ontário.',
    coordinates: [
      [-74.02, 40.70], // Porto de Nova York (NY/NJ)
      [-73.92, 41.70], // Poughkeepsie (NY)
      [-73.76, 42.65], // Albany / Troy (NY)
      [-75.23, 43.10], // Utica (NY)
      [-76.15, 43.05], // Syracuse (NY)
      [-77.61, 43.16], // Rochester (NY)
      [-78.88, 42.89]  // Buffalo / Lago Erie (NY)
    ]
  },
  {
    id: 'us-riv-aiww',
    name: 'Atlantic Intracoastal Waterway (Norfolk VA → Charleston → Savannah → Jacksonville → Miami FL)',
    shortCode: 'HID-AIWW',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 1750,
    statesOrCountries: ['VA', 'NC', 'SC', 'GA', 'FL'],
    cargoProfile: 'Barcaças costeiras protegidas, madeira, celulose, químicos e cargas portuárias',
    legalBasis: 'USACE Atlantic Intracoastal Waterway · MARAD M-95 Marine Highway',
    description: 'Via aquaviária costeira interior protegida ao longo de rios, estreitos e canais da Costa Atlântica dos EUA, ligando a Baía de Chesapeake até Miami.',
    coordinates: [
      [-76.29, 36.85], // Norfolk (VA)
      [-76.49, 35.48], // Pamlico Sound (NC)
      [-77.94, 34.23], // Wilmington (NC)
      [-79.93, 32.78], // Charleston (SC)
      [-81.09, 32.08], // Savannah (GA)
      [-81.66, 30.33], // Jacksonville (FL)
      [-80.19, 25.76]  // Miami (FL)
    ]
  },
  {
    id: 'us-riv-sacramento-sj',
    name: 'Hidrovia Sacramento–San Joaquin & Delta da Califórnia (São Francisco → Stockton → Sacramento)',
    shortCode: 'HID-SAC',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 290,
    statesOrCountries: ['CA'],
    cargoProfile: 'Arroz, grãos, cimento, fertilizantes e alívio de carga rodoviária na I-80',
    legalBasis: 'USACE Sacramento/San Joaquin Deep Water Ship Channels · MARAD M-580',
    description: 'Canais fluviais profundos reais conectando a Baía de São Francisco e Oakland diretamente aos portos interiores de Stockton e Sacramento no Vale Central.',
    coordinates: [
      [-122.27, 37.80], // Oakland / Baía de São Francisco (CA)
      [-121.80, 38.05], // Suisun Bay / Rio Sacramento (CA)
      [-121.49, 38.58], // Porto de West Sacramento (CA)
      [-121.80, 38.05], // Delta (CA)
      [-121.29, 37.96]  // Porto de Stockton (CA)
    ]
  },
  {
    id: 'us-riv-yukon',
    name: 'Hidrovia Real do Rio Yukon (Whitehorse YT/Canadá → Dawson → Tanana/AK → Mar de Bering)',
    shortCode: 'HID-YUKON',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3190,
    statesOrCountries: ['Canadá (Yukon)', 'AK'],
    cargoProfile: 'Abastecimento ártico sazonal, mineração subártica, combustíveis e carga ribeirinha',
    legalBasis: 'Yukon River Inter-Tribal Watershed · USACE Alaska District',
    description: 'Grande rio real transfronteiriço EUA–Canadá nascendo na Colúmbia Britânica/Yukon e cruzando todo o interior do Alasca até o Mar de Bering.',
    coordinates: [
      [-135.05, 60.72], // Whitehorse (Yukon, Canadá)
      [-139.43, 64.06], // Dawson City (Yukon, Canadá)
      [-145.22, 66.57], // Fort Yukon (AK)
      [-152.08, 65.17], // Tanana (AK - confluência)
      [-159.75, 62.65], // Anvik (AK)
      [-164.48, 62.60]  // Emmonak / Delta do Yukon (Mar de Bering)
    ]
  },

  /* ==========================================================================
     2. ROTAS MARÍTIMAS: OCEANO PACÍFICO, OCEANO ATLÂNTICO, GOLFO & PANAMÁ
     ========================================================================== */
  {
    id: 'us-mar-pacific-asia',
    name: 'Corredor Marítimo Pacífico (LA/Long Beach, Oakland, Seattle ↔ Alasca, Havaí & Ásia)',
    shortCode: 'MAR-PAC',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 11200,
    statesOrCountries: ['CA', 'OR', 'WA', 'AK', 'HI', 'Canadá', 'Ásia-Pacífico'],
    cargoProfile: 'Contêineres transpacíficos, veículos, semicondutores, GNL e minerais críticos',
    legalBasis: 'Jones Act (46 U.S.C. § 55102) · MARAD Pacific Marine Highways · OMI',
    description: 'Principal fachada oceânica oeste dos EUA conectando Los Angeles/Long Beach (maior complexo portuário das Américas), Oakland, Seattle/Tacoma, Anchorage (Alasca) e Honolulu (Havaí) às rotas transpacíficas.',
    coordinates: [
      [-117.16, 32.72], // San Diego (CA)
      [-118.26, 33.74], // Los Angeles / Long Beach (CA)
      [-122.42, 37.80], // Oakland / San Francisco (CA)
      [-124.20, 45.60], // Aproximação Portland (OR)
      [-124.60, 48.40], // Estreito de Juan de Fuca → Seattle/Tacoma/Vancouver
      [-136.00, 56.50], // Corredor Pacífico Alasca
      [-149.90, 61.22], // Anchorage (AK)
      [-157.86, 21.31], // Honolulu (HI - pivô Pacífico Central)
      [-172.00, 26.00]  // Rota Transpacífica → Japão / Coreia / China / Taiwan
    ]
  },
  {
    id: 'us-mar-atlantic-europe',
    name: 'Corredor Marítimo Atlântico (NY/NJ, Baltimore, Norfolk, Savannah, Miami ↔ Europa)',
    shortCode: 'MAR-ATL',
    category: 'maritime_overlay',
    axisOrientation: 'COASTAL',
    status: 'Operacional',
    lengthKm: 6900,
    statesOrCountries: ['MA', 'NY', 'NJ', 'MD', 'VA', 'SC', 'GA', 'FL', 'Canadá', 'Europa'],
    cargoProfile: 'Contêineres pós-Panamax, veículos, carvão metalúrgico, fármacos, aço e cargas industriais',
    legalBasis: 'MARAD M-95 Atlantic Marine Highway · Jones Act · OMI',
    description: 'Artéria oceânica leste que interliga todos os grandes portos atlânticos dos EUA (Boston, NY/NJ, Baltimore, Norfolk, Charleston, Savannah e Miami) ao Canadá Atlântico (Halifax) e às rotas transatlânticas europeias.',
    coordinates: [
      [-80.13, 25.77], // Porto de Miami (FL)
      [-81.05, 30.40], // Jacksonville (FL)
      [-80.75, 32.02], // Savannah (GA)
      [-79.75, 32.78], // Charleston (SC)
      [-75.85, 36.90], // Norfolk / Hampton Roads (VA)
      [-75.00, 38.40], // Aproximação Baltimore / Filadélfia
      [-73.70, 40.52], // Nova York / Nova Jersey (NJ/NY)
      [-70.35, 42.36], // Boston (MA)
      [-63.57, 44.65], // Halifax (Canadá Atlântico)
      [-45.00, 48.00]  // Rota Transatlântica → Europa (Roterdã / Antuérpia / Hamburgo)
    ]
  },
  {
    id: 'us-mar-panama-latam',
    name: 'Rota Marítima Interoceânica: Costa Atlântica & Golfo → Canal do Panamá → Pacífico / América do Sul',
    shortCode: 'MAR-PAN-SA',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 13400,
    statesOrCountries: ['TX', 'LA', 'FL', 'NY', 'México', 'Panamá', 'Colômbia', 'Peru', 'Chile', 'Brasil'],
    cargoProfile: 'GNL do Golfo, grãos, contêineres "All-Water", cobre/lítio andino e minério/soja brasileira',
    legalBasis: 'Tratado do Canal do Panamá · USDOT/MARAD · Rotas Internacionais OMI',
    description: 'Liga os portos do Golfo (Houston/Nova Orleans) e da Costa Leste (NY/NJ, Savannah, Miami) pelo Caribe e Canal do Panamá ao Oceano Pacífico (LA/Long Beach, Callao, Antofagasta) e pelo Atlântico ao Brasil (Santos/Ponta da Madeira).',
    coordinates: [
      [-118.26, 33.74], // LA / Long Beach (Pacífico EUA)
      [-104.30, 19.05], // Manzanillo / Lázaro Cárdenas (Pacífico México)
      [-79.55, 8.95],   // Balboa (Saída Pacífica Canal do Panamá)
      [-79.92, 9.36],   // Colón (Entrada Atlântica Canal do Panamá)
      [-85.00, 21.80],  // Estreito de Yucatán → Golfo do México
      [-94.80, 29.20],  // Houston / Galveston (TX)
      [-89.50, 28.80],  // Foz do Mississippi / Nova Orleans (LA)
      [-80.13, 25.77],  // Miami (FL)
      [-73.70, 40.52],  // NY / NJ (Atlântico EUA)
      [-80.13, 25.77],  // Retorno Miami / Caribe
      [-65.00, 18.00],  // Porto Rico / Arco do Caribe
      [-48.00, -1.00],  // Barra Norte / Vila do Conde (Brasil)
      [-46.33, -23.96]  // Porto de Santos (Brasil - Atlântico Sul)
    ]
  },
  {
    id: 'us-mar-pacific-chile',
    name: 'Rota Marítima Pacífico Norte–Sul (Califórnia/EUA ↔ México ↔ Peru ↔ Chile)',
    shortCode: 'MAR-PAC-SA',
    category: 'maritime_overlay',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 9800,
    statesOrCountries: ['WA', 'CA', 'México', 'Colômbia', 'Equador', 'Peru', 'Chile'],
    cargoProfile: 'Cobre, lítio, minérios críticos, frutas, energia e contêineres ao longo do Pacífico americano',
    legalBasis: 'Acordos Marítimos Interamericanos · OMI / Portos do Pacífico',
    description: 'Eixo marítimo vertical ao longo de toda a costa pacífica das Américas, ligando Seattle/LA ao México (Lázaro Cárdenas), Panamá, Buenaventura (CO), Guayaquil (EC), Chancay/Callao (PE) e Antofagasta/Valparaíso (CL).',
    coordinates: [
      [-118.26, 33.74], // Los Angeles / Long Beach (CA)
      [-104.30, 19.05], // Manzanillo (México)
      [-79.55, 8.95],   // Canal do Panamá (Balboa)
      [-77.10, 3.88],   // Buenaventura (Colômbia)
      [-80.25, -2.35],  // Guayaquil (Equador)
      [-77.27, -11.59], // Chancay / Callao (Peru)
      [-70.40, -23.65], // Antofagasta (Chile)
      [-71.62, -33.05]  // Valparaíso (Chile)
    ]
  },

  /* ==========================================================================
     3. MALHA FERROVIÁRIA CLASSE I INTEGRADA (DENSIDADE SUPERIOR À BRASILEIRA)
     ========================================================================== */
  {
    id: 'us-rail-bnsf-north',
    name: 'BNSF Northern Transcon (Seattle/Tacoma WA → Fargo → Minneapolis → Chicago IL)',
    shortCode: 'BNSF-N',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3540,
    statesOrCountries: ['WA', 'ID', 'MT', 'ND', 'MN', 'WI', 'IL'],
    cargoProfile: 'Contêineres transpacíficos, grãos, PGM (Stillwater), ferro (Mesabi) e automóveis',
    legalBasis: 'Staggers Rail Act (1980) · NMFN / STRACNET (FRA)',
    description: 'Tronco transcontinental norte de alta capacidade da BNSF ligando os portos de Seattle/Tacoma no Pacífico diretamente ao hub ferroviário de Chicago (IL) e aos Grandes Lagos (Duluth).',
    coordinates: [
      [-122.33, 47.61], // Seattle / Tacoma (WA)
      [-117.42, 47.66], // Spokane (WA)
      [-113.99, 46.87], // Missoula (MT)
      [-108.50, 45.78], // Billings (MT)
      [-100.78, 46.81], // Bismarck (ND)
      [-96.79, 46.88],  // Fargo (ND)
      [-93.26, 44.98],  // Minneapolis–St. Paul (MN)
      [-91.24, 43.81],  // La Crosse (WI)
      [-87.62, 41.88]   // Chicago (IL)
    ]
  },
  {
    id: 'us-rail-bnsf-south',
    name: 'BNSF Southern Transcon (Los Angeles/Long Beach CA → Albuquerque → Kansas City → Chicago IL)',
    shortCode: 'BNSF-S',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3570,
    statesOrCountries: ['CA', 'AZ', 'NM', 'TX', 'OK', 'KS', 'MO', 'IA', 'IL'],
    cargoProfile: 'Principal corredor de contêineres intermodais de pilha dupla (double-stack) dos EUA',
    legalBasis: 'Staggers Rail Act (1980) · USDOT NMFN (FRA)',
    description: 'A artéria ferroviária intermodal mais movimentada da América do Norte: quase totalmente em via dupla, liga os portos de LA/Long Beach (CA) a Mountain Pass, Kansas City e Chicago.',
    coordinates: [
      [-118.26, 33.74], // LA / Long Beach (CA)
      [-117.02, 34.90], // Barstow (CA)
      [-114.05, 35.19], // Kingman (AZ)
      [-111.65, 35.20], // Flagstaff (AZ)
      [-106.65, 35.08], // Albuquerque / Belen (NM)
      [-101.83, 35.22], // Amarillo (TX)
      [-97.33, 37.69],  // Wichita (KS)
      [-94.58, 39.10],  // Kansas City (MO/KS)
      [-90.38, 40.95],  // Galesburg (IL)
      [-87.62, 41.88]   // Chicago (IL)
    ]
  },
  {
    id: 'us-rail-up-overland',
    name: 'Union Pacific Overland Route (Oakland CA → Reno NV → Salt Lake City → Bailey Yard → Chicago)',
    shortCode: 'UP-OVL',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3630,
    statesOrCountries: ['CA', 'NV', 'UT', 'WY', 'NE', 'IA', 'IL'],
    cargoProfile: 'Contêineres do Pacífico, lítio/ouro (NV), cobre (Bingham), soda ash (WY) e carvão',
    legalBasis: 'Pacific Railroad Act (histórico) · Staggers Rail Act · NMFN',
    description: 'A icônica rota transcontinental central da Union Pacific, cruzando a Serra Nevada e passando pelo Bailey Yard em North Platte (NE) — o maior pátio de classificação ferroviária do mundo.',
    coordinates: [
      [-122.27, 37.80], // Porto de Oakland (CA)
      [-121.49, 38.58], // Sacramento (CA)
      [-119.81, 39.53], // Reno / Sparks (NV)
      [-115.76, 40.83], // Elko (NV)
      [-111.89, 40.76], // Salt Lake City (UT)
      [-109.47, 41.53], // Green River (WY)
      [-104.82, 41.14], // Cheyenne (WY)
      [-100.76, 41.12], // North Platte / Bailey Yard (NE)
      [-95.93, 41.26],  // Omaha / Council Bluffs (NE/IA)
      [-93.62, 41.59],  // Des Moines (IA)
      [-87.62, 41.88]   // Chicago (IL)
    ]
  },
  {
    id: 'us-rail-up-sunset',
    name: 'Union Pacific Sunset Route (LA/Long Beach → Tucson → El Paso → San Antonio → Houston → Nova Orleans)',
    shortCode: 'UP-SUN',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3250,
    statesOrCountries: ['CA', 'AZ', 'NM', 'TX', 'LA'],
    cargoProfile: 'Cobre (AZ), ETR (TX), petroquímicos, automóveis do México e contêineres Pacífico–Golfo',
    legalBasis: 'Staggers Rail Act · USDOT NMFN / STRACNET',
    description: 'Espinha sul leste–oeste ligando o Pacífico (LA/Long Beach) ao Salton Sea, fronteira do México (El Paso / Santa Teresa), aos maiores complexos petroquímicos do país (Houston) e ao delta do Mississippi (Nova Orleans).',
    coordinates: [
      [-118.26, 33.74], // LA / Long Beach (CA)
      [-115.63, 33.17], // Niland / Salton Sea (CA)
      [-112.07, 33.45], // Phoenix (AZ)
      [-110.97, 32.22], // Tucson (AZ)
      [-106.48, 31.76], // El Paso (TX) / Santa Teresa (NM)
      [-98.49, 29.42],  // San Antonio (TX)
      [-95.37, 29.76],  // Houston (TX)
      [-94.10, 30.08],  // Beaumont (TX)
      [-90.07, 29.95]   // Nova Orleans (LA)
    ]
  },
  {
    id: 'us-rail-powder-coal',
    name: 'Corredor Mineral Powder River & Mesabi (WY → NE/KS → TX & MN → Lago Superior)',
    shortCode: 'BNSF/UP-PRB',
    category: 'rail_current',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2450,
    statesOrCountries: ['WY', 'CO', 'NE', 'KS', 'OK', 'TX', 'MN'],
    cargoProfile: 'Carvão sub-betuminoso (Powder River), urânio/soda ash, grãos e minério de ferro (taconita)',
    legalBasis: 'Staggers Rail Act · FRA Heavy-Haul Mineral Network',
    description: 'Rede pesada norte–sul de mineração e energia (Joint Line BNSF/UP) descendo de Gillette/Powder River (WY) por Denver, Amarillo e Fort Worth até usinas e terminais de exportação em Houston.',
    coordinates: [
      [-105.50, 44.29], // Gillette / Powder River Basin (WY)
      [-104.82, 41.14], // Cheyenne (WY)
      [-104.99, 39.74], // Denver (CO)
      [-104.61, 38.25], // Pueblo (CO)
      [-101.83, 35.22], // Amarillo (TX)
      [-97.33, 32.76],  // Dallas–Fort Worth (TX)
      [-95.37, 29.76]   // Houston (TX)
    ]
  },
  {
    id: 'us-rail-csx-main',
    name: 'CSX Water Level & Atlantic Coast (Chicago → Cleveland → Albany → NY/NJ & Boston → Savannah → Miami)',
    shortCode: 'CSX-NET',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3920,
    statesOrCountries: ['IL', 'IN', 'OH', 'NY', 'MA', 'NJ', 'PA', 'MD', 'VA', 'NC', 'SC', 'GA', 'FL'],
    cargoProfile: 'Contêineres intermodais, automóveis, químicos, carvão, fosfato (FL) e produtos industriais',
    legalBasis: 'Staggers Rail Act · NMFN East Coast Trunk',
    description: 'Principal rede leste (junto à NS): conecta Chicago a Cleveland, Buffalo, Albany, Boston e NY/NJ (Water Level Route) e desce pela Costa Atlântica até Baltimore, Savannah, Jacksonville e Miami (via FEC).',
    coordinates: [
      [-87.62, 41.88], // Chicago (IL)
      [-83.55, 41.65], // Toledo (OH)
      [-81.69, 41.50], // Cleveland (OH)
      [-78.88, 42.89], // Buffalo (NY)
      [-73.76, 42.65], // Albany (NY)
      [-71.06, 42.36], // Boston (MA)
      [-73.76, 42.65], // Retorno Albany
      [-74.17, 40.73], // Newark / Porto NY/NJ
      [-75.16, 39.95], // Filadélfia (PA)
      [-76.61, 39.29], // Baltimore (MD)
      [-77.44, 37.54], // Richmond (VA)
      [-78.64, 35.78], // Raleigh (NC)
      [-79.93, 32.78], // Charleston (SC)
      [-81.09, 32.08], // Savannah (GA)
      [-81.66, 30.33], // Jacksonville (FL)
      [-80.19, 25.76]  // Miami (FL)
    ]
  },
  {
    id: 'us-rail-ns-heartland',
    name: 'Norfolk Southern Heartland & Crescent (Chicago → Pittsburgh → Norfolk VA & Atlanta → Nova Orleans)',
    shortCode: 'NS-NET',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3480,
    statesOrCountries: ['IL', 'IN', 'OH', 'PA', 'NJ', 'WV', 'VA', 'NC', 'GA', 'AL', 'LA'],
    cargoProfile: 'Aço, carvão dos Apalaches, lítio (Kings Mtn.), contêineres double-stack e automotivo',
    legalBasis: 'Staggers Rail Act · Heartland Corridor Public-Private Partnership (FRA)',
    description: 'Combina o corredor Chicago–Pittsburgh–Filadélfia/NY, o Heartland Corridor para o porto profundo de Norfolk (VA) e o Crescent Corridor de carga/intermodal de Nova Jersey a Atlanta, Birmingham e Nova Orleans.',
    coordinates: [
      [-87.62, 41.88], // Chicago (IL)
      [-86.15, 39.77], // Indianapolis (IN)
      [-82.99, 39.96], // Columbus (OH)
      [-80.00, 40.44], // Pittsburgh (PA)
      [-76.88, 40.27], // Harrisburg (PA)
      [-74.17, 40.73], // Newark / NY/NJ
      [-76.88, 40.27], // Retorno Harrisburg
      [-79.94, 37.27], // Roanoke (VA)
      [-76.29, 36.85], // Porto de Norfolk (VA)
      [-79.94, 37.27], // Retorno Roanoke
      [-80.84, 35.23], // Charlotte / Kings Mtn. (NC)
      [-84.39, 33.75], // Atlanta (GA)
      [-86.80, 33.52], // Birmingham (AL)
      [-90.07, 29.95]  // Nova Orleans (LA)
    ]
  },
  {
    id: 'us-rail-cn-north-south',
    name: 'Canadian National / Illinois Central (Winnipeg → Chicago → Memphis → Nova Orleans / Mobile)',
    shortCode: 'CN-IC',
    category: 'rail_current',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2880,
    statesOrCountries: ['Canadá', 'MN', 'WI', 'IL', 'KY', 'TN', 'MS', 'AL', 'LA'],
    cargoProfile: 'Grãos, potássio canadense, petróleo, madeira, aço e contêineres 3-costas (Pacífico–Atlântico–Golfo)',
    legalBasis: 'Staggers Rail Act · Tratado USMCA (Integração Ferroviária Binacional)',
    description: 'Única ferrovia norte-americana que toca três costas oceânicas (Pacífico no Canadá, Atlântico em Halifax e Golfo em Nova Orleans/Mobile), seguindo o eixo paralelo ao Rio Mississippi.',
    coordinates: [
      [-97.14, 49.90], // Winnipeg (Canadá)
      [-92.10, 46.78], // Duluth–Superior (MN/WI)
      [-87.62, 41.88], // Chicago (IL)
      [-88.24, 40.12], // Champaign (IL)
      [-88.60, 37.08], // Paducah (KY)
      [-90.05, 35.15], // Memphis (TN)
      [-90.18, 32.30], // Jackson (MS)
      [-90.07, 29.95]  // Nova Orleans (LA)
    ]
  },
  {
    id: 'us-rail-nec',
    name: 'Northeast Corridor (Boston → Providence → Nova York → Filadélfia → Baltimore → Washington, D.C.)',
    shortCode: 'NEC-HSR',
    category: 'rail_current',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 735,
    statesOrCountries: ['MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'DC'],
    cargoProfile: 'Passageiros de alta velocidade (Acela), trens metropolitanos e corredor estratégico federal',
    legalBasis: 'Bipartisan Infrastructure Law (IIJA) · FRA NEC Commission',
    description: 'Corredor ferroviário eletrificado mais movimentado das Américas, atendendo a megalópole BosWash e recebendo bilhões de dólares em túneis e pontes (Gateway Program / Hudson River) pela lei IIJA.',
    coordinates: [
      [-71.06, 42.36], // Boston (MA)
      [-71.41, 41.82], // Providence (RI)
      [-72.92, 41.31], // New Haven (CT)
      [-73.99, 40.75], // New York Penn Station (NY)
      [-75.18, 39.96], // Filadélfia (PA)
      [-76.61, 39.29], // Baltimore (MD)
      [-77.01, 38.90]  // Washington Union Station (DC)
    ]
  },
  {
    id: 'us-rail-alaska',
    name: 'Alaska Railroad (Seward → Anchorage → Fairbanks)',
    shortCode: 'ARR',
    category: 'rail_current',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 756,
    statesOrCountries: ['AK'],
    cargoProfile: 'Carvão, combustíveis, cargas militares/árticas, equipamentos minerais e passageiros',
    legalBasis: 'Alaska Railroad Transfer Act · Propriedade Estadual do Alasca',
    description: 'Ferrovia isolada de importância estratégica e de defesa no Ártico norte-americano, conectando os portos livres de gelo no Golfo do Alasca (Seward/Whittier) ao interior subártico (Fairbanks).',
    coordinates: [
      [-149.44, 60.10], // Seward (AK - Pacífico Norte)
      [-149.90, 61.22], // Anchorage (AK)
      [-149.00, 63.73], // Healy (AK)
      [-147.72, 64.84]  // Fairbanks (AK)
    ]
  },

  /* ==========================================================================
     4. PROJETOS FERROVIÁRIOS FUTUROS, ALTA VELOCIDADE & CORRIDOR ID (FRA / IIJA)
     ========================================================================== */
  {
    id: 'us-fut-cahsr',
    name: 'California High-Speed Rail (São Francisco → Fresno → Los Angeles → San Diego)',
    shortCode: 'CA-HSR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Em Construção',
    lengthKm: 1287,
    statesOrCountries: ['CA'],
    cargoProfile: 'Alta velocidade eletrificada (até 350 km/h) integrando Vale Central às metrópoles costeiras',
    legalBasis: 'IIJA / Bipartisan Infrastructure Law · FRA Fed-State Partnership Grants',
    description: 'Primeiro sistema ferroviário dedicado de alta velocidade dos EUA em construção no Vale Central (Merced–Bakersfield), projetado para ligar a Baía de São Francisco à bacia de Los Angeles.',
    coordinates: [
      [-122.42, 37.78], // São Francisco (CA)
      [-121.89, 37.33], // San José (CA)
      [-120.48, 37.30], // Merced (CA)
      [-119.79, 36.74], // Fresno (CA)
      [-119.02, 35.37], // Bakersfield (CA)
      [-118.24, 34.05], // Los Angeles (CA)
      [-117.16, 32.72]  // San Diego (CA)
    ]
  },
  {
    id: 'us-fut-brightline-west',
    name: 'Brightline West HSR (Rancho Cucamonga / Los Angeles CA → Las Vegas NV)',
    shortCode: 'BLW-HSR',
    category: 'rail_future',
    axisOrientation: 'HORIZONTAL',
    status: 'Em Construção',
    lengthKm: 351,
    statesOrCountries: ['CA', 'NV'],
    cargoProfile: 'Trem de alta velocidade elétrico (até 300 km/h) no corredor I-15 / Mojave',
    legalBasis: 'IIJA / USDOT Federal-State Partnership ($3B Grant)',
    description: 'Parceria público-privada apoiada pelo governo federal ligando o sul da Califórnia a Las Vegas (NV) pelo canteiro central da I-15, próximo ao distrito mineral de Mountain Pass.',
    coordinates: [
      [-117.59, 34.11], // Rancho Cucamonga / Leste LA (CA)
      [-117.29, 34.54], // Victor Valley (CA)
      [-115.17, 36.08]  // Las Vegas (NV)
    ]
  },
  {
    id: 'us-fut-texas-central',
    name: 'Texas Central HSR & Triângulo Texano (Dallas–Fort Worth → Houston & Austin/San Antonio)',
    shortCode: 'TX-HSR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 386,
    statesOrCountries: ['TX'],
    cargoProfile: 'Alta velocidade baseada em tecnologia Shinkansen (N700S) entre DFW e Houston',
    legalBasis: 'FRA Corridor Identification and Development Program (IIJA)',
    description: 'Conecta as duas maiores regiões metropolitanas do Texas em menos de 90 minutos, selecionado pelo programa federal Corridor ID da FRA.',
    coordinates: [
      [-96.80, 32.78], // Dallas (TX)
      [-96.15, 30.80], // Brazos Valley (TX)
      [-95.37, 29.76]  // Houston (TX)
    ]
  },
  {
    id: 'us-fut-cascadia',
    name: 'Cascadia Ultra-High-Speed Rail (Eugene OR → Portland → Seattle WA → Vancouver BC)',
    shortCode: 'CASC-HSR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 700,
    statesOrCountries: ['OR', 'WA', 'Canadá'],
    cargoProfile: 'Corredor binacional de alta velocidade (até 400 km/h) no Pacífico Noroeste',
    legalBasis: 'FRA Corridor ID Program · Parceria WA / OR / British Columbia',
    description: 'Integra a megaregião tecnológica e portuária do Pacífico Noroeste (Portland, Seattle e Vancouver no Canadá), aliviando a I-5 e as rotas aéreas curtas.',
    coordinates: [
      [-123.09, 44.05], // Eugene (OR)
      [-122.68, 45.52], // Portland (OR)
      [-122.33, 47.61], // Seattle (WA)
      [-123.12, 49.28]  // Vancouver (BC, Canadá)
    ]
  },
  {
    id: 'us-fut-southeast-hsr',
    name: 'Southeast HSR & Brightline Flórida (Washington D.C. → Richmond → Raleigh → Charlotte → Atlanta → Miami)',
    shortCode: 'SE-HSR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Projetado / Concessão',
    lengthKm: 1920,
    statesOrCountries: ['DC', 'VA', 'NC', 'SC', 'GA', 'FL'],
    cargoProfile: 'Expansão intercity rápida da costa atlântica sul + extensão Brightline Orlando–Tampa',
    legalBasis: 'FRA Corridor ID Program · IIJA / S-Line Acquisition (VA–NC)',
    description: 'Estende o eixo de passageiros eletrificado/rápido de Washington, D.C. até o cinturão industrial e de baterias de Carolina do Norte/Geórgia e se integra à malha privada Brightline na Flórida.',
    coordinates: [
      [-77.01, 38.90], // Washington, D.C.
      [-77.44, 37.54], // Richmond (VA)
      [-78.64, 35.78], // Raleigh (NC)
      [-80.84, 35.23], // Charlotte (NC)
      [-84.39, 33.75], // Atlanta (GA)
      [-81.66, 30.33], // Jacksonville (FL)
      [-81.38, 28.54], // Orlando (FL)
      [-80.19, 25.76]  // Miami (FL)
    ]
  },

  /* ==========================================================================
     5. PONTES TERRESTRES BIOCEÂNICAS (PACÍFICO ↔ ATLÂNTICO / LANDBRIDGES EUA)
     ========================================================================== */
  {
    id: 'us-bio-landbridge-central',
    name: 'Ponte Terrestre Bioceânica Principal (LA/Long Beach Pacífico ↔ Chicago ↔ NY/NJ Atlântico)',
    shortCode: 'LB-PAC-ATL',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 4820,
    statesOrCountries: ['CA', 'AZ', 'NM', 'KS', 'MO', 'IL', 'OH', 'PA', 'NJ', 'NY'],
    cargoProfile: 'Contêineres Ásia → Europa via ferrovia double-stack (reduz até 10 dias frente ao Canal do Panamá)',
    legalBasis: 'USDOT NMFN Intermodal Landbridge · Staggers Rail Act',
    description: 'Corredor bioceânico operacional mais intenso do planeta: conecta os portos do Oceano Pacífico (LA/Long Beach) por trens expressos BNSF/UP até Chicago e, via NS/CSX, ao Porto de Nova York/Nova Jersey no Oceano Atlântico.',
    coordinates: [
      [-118.26, 33.74], // Porto de LA/Long Beach (Oceano Pacífico)
      [-106.65, 35.08], // Albuquerque (NM)
      [-94.58, 39.10],  // Kansas City (MO)
      [-87.62, 41.88],  // Hub Chicago (IL)
      [-82.99, 39.96],  // Columbus (OH)
      [-76.88, 40.27],  // Harrisburg (PA)
      [-74.14, 40.68]   // Porto de NY/NJ (Oceano Atlântico)
    ]
  },
  {
    id: 'us-bio-landbridge-south',
    name: 'Ponte Terrestre Bioceânica Sul (LA/Long Beach Pacífico ↔ Houston Golfo ↔ Savannah Atlântico)',
    shortCode: 'LB-SUL',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 3980,
    statesOrCountries: ['CA', 'AZ', 'TX', 'LA', 'MS', 'AL', 'GA'],
    cargoProfile: 'Cargas industriais, minerais críticos (AZ/TX), energia e contêineres interoceânicos',
    legalBasis: 'USDOT NMFN · UP / CPKC Meridian Speedway / NS',
    description: 'Conecta o Oceano Pacífico (Sul da Califórnia) ao Golfo do México (Houston/Nova Orleans) e à costa do Atlântico (Savannah) atravessando o cinturão energético e industrial do Sunbelt.',
    coordinates: [
      [-118.26, 33.74], // LA / Long Beach (Pacífico)
      [-106.48, 31.76], // El Paso (TX)
      [-95.37, 29.76],  // Porto de Houston (Golfo)
      [-90.07, 29.95],  // Nova Orleans (LA)
      [-86.80, 33.52],  // Birmingham (AL)
      [-84.39, 33.75],  // Atlanta (GA)
      [-81.09, 32.08]   // Porto de Savannah (Atlântico)
    ]
  },

  /* ==========================================================================
     6. CONEXÕES FERROVIÁRIAS INTERNACIONAIS (CANADÁ, MÉXICO & EIXO USMCA)
     ========================================================================== */
  {
    id: 'us-intl-cpkc-nafta',
    name: 'Corredor Trinacional CPKC (Canadá ↔ EUA ↔ México | Única Ferrovia de Linha Única)',
    shortCode: 'CPKC-USMCA',
    category: 'rail_international',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 5600,
    statesOrCountries: ['Canadá', 'ND', 'MN', 'IA', 'MO', 'TX', 'México'],
    cargoProfile: 'Veículos, peças automotivas, grãos, químicos, aço e intermodal Canadá–EUA–México',
    legalBasis: 'Acordo USMCA · Aprovação Surface Transportation Board (STB 2023)',
    description: 'Marco da integração ferroviária continental: formada pela fusão Canadian Pacific + Kansas City Southern, liga Calgary/Winnipeg no Canadá através do meio-oeste dos EUA e Laredo (TX) até Monterrey, Cidade do México, Veracruz (Atlântico) e Lázaro Cárdenas (Pacífico).',
    coordinates: [
      [-114.07, 51.05], // Calgary (Canadá)
      [-102.50, 49.00], // Portal (ND - Fronteira EUA–Canadá)
      [-93.26, 44.98],  // Minneapolis–St. Paul (MN)
      [-94.58, 39.10],  // Kansas City (MO)
      [-93.75, 32.53],  // Shreveport (LA)
      [-95.37, 29.76],  // Houston (TX)
      [-99.51, 27.51],  // Laredo (TX - Maior porto terrestre EUA–México)
      [-100.32, 25.69], // Monterrey (México)
      [-99.13, 19.43],  // Cidade do México (CDMX)
      [-96.13, 19.17],  // Porto de Veracruz (Golfo/Atlântico México)
      [-99.13, 19.43],  // Retorno CDMX
      [-102.20, 17.96]  // Porto de Lázaro Cárdenas (Pacífico México)
    ]
  },
  {
    id: 'us-intl-canada-east-west',
    name: 'Integração Ferroviária EUA–Canadá (Vancouver ↔ Chicago ↔ Detroit ↔ Toronto ↔ Montreal ↔ Halifax)',
    shortCode: 'INTL-CAN',
    category: 'rail_international',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 5200,
    statesOrCountries: ['WA', 'MN', 'MI', 'NY', 'ME', 'Canadá'],
    cargoProfile: 'Energia, alumínio, níquel/cobre, potássio, madeira, automóveis e contêineres binacionais',
    legalBasis: 'USMCA · Tratados Aduaneiros EUA–Canadá (STB / Transport Canada)',
    description: 'Múltiplos cruzamentos ferroviários integrados (Blaine, Sweetgrass, Portal, Detroit/Windsor, Port Huron/Sarnia, Buffalo/Niagara e Montreal/Albany) ligando as malhas BNSF, UP, CSX e NS às gigantes canadenses CN e CPKC.',
    coordinates: [
      [-123.12, 49.28], // Vancouver (BC, Canadá)
      [-122.33, 47.61], // Seattle (WA)
      [-114.07, 51.05], // Calgary (AB, Canadá)
      [-97.14, 49.90],  // Winnipeg (MB, Canadá)
      [-82.40, 42.97],  // Port Huron (MI) / Sarnia (ON)
      [-83.05, 42.33],  // Detroit (MI) / Windsor (ON)
      [-79.38, 43.65],  // Toronto (ON, Canadá)
      [-73.57, 45.50],  // Montreal (QC, Canadá)
      [-63.57, 44.65]   // Halifax (NS, Canadá - Atlântico)
    ]
  },
  {
    id: 'us-intl-mexico-west',
    name: 'Conexões Ferroviárias EUA–México Oeste (Nogales AZ, El Paso TX & Eagle Pass TX → Ferromex)',
    shortCode: 'INTL-MEX-O',
    category: 'rail_international',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2680,
    statesOrCountries: ['AZ', 'NM', 'TX', 'México'],
    cargoProfile: 'Cobre, prata, automóveis, eletrônicos, cerveja, grãos e cadeia nearshoring',
    legalBasis: 'USMCA · Intercâmbio UP / BNSF ↔ Ferromex',
    description: 'Eixos ferroviários de alta integração transfronteiriça unindo o Arizona (Nogales), Novo México/Texas (El Paso/Santa Teresa) e Eagle Pass (TX) à rede mexicana Ferromex rumo a Guadalajara, CDMX e Pacífico.',
    coordinates: [
      [-110.97, 32.22], // Tucson (AZ)
      [-110.94, 31.34], // Nogales (AZ/Sonora)
      [-108.99, 27.92], // Guaymas (Pacífico México)
      [-106.48, 31.76], // El Paso (TX) / Ciudad Juárez
      [-106.09, 28.63], // Chihuahua (México)
      [-103.35, 20.66], // Guadalajara (México)
      [-99.13, 19.43]   // Cidade do México
    ]
  },

  /* ==========================================================================
     7. EIXOS INTERMODAIS VERTICAIS & HORIZONTAIS (RIOS / LAGOS ↔ FERROVIAS)
     ========================================================================== */
  {
    id: 'us-int-lakes-gulf',
    name: 'Eixo Intermodal Vertical Central: Grandes Lagos ↔ Chicago ↔ Rio Mississippi ↔ Golfo',
    shortCode: 'EIXO-V1',
    category: 'intermodal_axis',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2100,
    statesOrCountries: ['MN', 'IL', 'MO', 'TN', 'LA'],
    cargoProfile: 'Transbordo ferro–barcaça–navio oceânico de minério de ferro, grãos e contêineres',
    legalBasis: 'USDOT NMFN · CREATE Program (Chicago Rail Modernization)',
    description: 'Integra verticalmente os minerais dos Grandes Lagos (Mesabi/Duluth) com o maior entroncamento ferroviário das Américas (Chicago), seguindo por trilhos e barcaças do Mississippi até os portos profundos de Nova Orleans.',
    coordinates: [
      [-92.10, 46.78], // Duluth–Superior (MN - Lago Superior)
      [-87.62, 41.88], // Chicago (IL - Hub CREATE / Lago Michigan)
      [-90.19, 38.63], // St. Louis (MO - Mississippi/Missouri)
      [-90.05, 35.15], // Memphis (TN - 5 ferrovias Classe I + rio)
      [-90.07, 29.95]  // Nova Orleans (LA - Golfo)
    ]
  },
  {
    id: 'us-int-ohio-atlantic',
    name: 'Eixo Intermodal Horizontal: Rio Mississippi ↔ Rio Ohio ↔ Apalaches ↔ Portos Atlânticos',
    shortCode: 'EIXO-H1',
    category: 'intermodal_axis',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 1650,
    statesOrCountries: ['IL', 'KY', 'OH', 'WV', 'VA', 'NC', 'SC'],
    cargoProfile: 'Integração entre barcaças do Ohio/Mississippi e ferrovias CSX/NS rumo ao Atlântico',
    legalBasis: 'FRA Heartland Corridor · USACE Ohio River Integration',
    description: 'Conecta transversalmente os rios interiores (Cairo/Louisville/Cincinnati/Huntington) através dos túneis modernizados dos Apalaches até os portos atlânticos profundos de Norfolk (VA) e Charleston (SC).',
    coordinates: [
      [-89.18, 37.00], // Cairo (IL - Mississippi/Ohio)
      [-85.76, 38.26], // Louisville (KY)
      [-84.51, 39.10], // Cincinnati (OH)
      [-82.45, 38.42], // Huntington (WV)
      [-76.29, 36.85], // Norfolk (VA - Oceano Atlântico)
      [-79.93, 32.78]  // Charleston (SC - Oceano Atlântico)
    ]
  },
  {
    id: 'us-int-mining-pacific',
    name: 'Eixo Intermodal Oeste: Minerais Críticos (NV/UT/WY) ↔ Columbia/Pacífico',
    shortCode: 'EIXO-H2',
    category: 'intermodal_axis',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 1780,
    statesOrCountries: ['WY', 'UT', 'NV', 'CA', 'OR'],
    cargoProfile: 'Escoamento de lítio (Thacker Pass/Silver Peak), cobre (Bingham) e terras raras (Mountain Pass/Bear Lodge)',
    legalBasis: 'USGS EarthMRI · IIJA Critical Mineral Supply Chain Strategy',
    description: 'Cinturão estratégico integrando os maiores polos norte-americanos de lítio, cobre e terras raras às ferrovias UP/BNSF e aos portos do Oceano Pacífico (Portland, Oakland e Los Angeles).',
    coordinates: [
      [-104.45, 44.49], // Bear Lodge (WY - ETR)
      [-112.15, 40.52], // Bingham Canyon (UT - Cobre)
      [-118.06, 41.70], // Thacker Pass (NV - Lítio)
      [-122.68, 45.52], // Portland (OR - Pacífico/Columbia)
      [-118.06, 41.70], // Retorno Thacker Pass
      [-117.63, 37.75], // Silver Peak (NV - Lítio)
      [-115.53, 35.48], // Mountain Pass (CA - ETR)
      [-118.26, 33.74]  // Los Angeles / Long Beach (CA - Pacífico)
    ]
  },

  /* ==========================================================================
     8. SOLUÇÕES IMAGINADAS "SCI-FI IA" — EUA CRUZANDO O CANADÁ (HIDROVIAS & MALHA FÉRREA)
     ========================================================================== */
  {
    id: 'scifi-us-hid-mississippi-hudson-bay',
    name: 'Sci-Fi IA · Hidrovia Continental Mississippi–Winnipeg–Baía de Hudson (Golfo → Ártico)',
    shortCode: 'SF-HID-MS-HB',
    category: 'scifi_ia_waterway',
    axisOrientation: 'VERTICAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 3890,
    statesOrCountries: ['LA', 'MO', 'IL', 'MN', 'ND', 'Canadá (Manitoba / Baía de Hudson)'],
    cargoProfile: 'Comboios autônomos elétricos e barcaças quebra-gelo ligando o Golfo do México ao Ártico Canadense',
    legalBasis: 'Legenda Sci-Fi IA · Canal Geotérmico no Divisor Laurentiano (Browns Valley MN/ND)',
    description: 'Solução terrestre continental imaginada pela análise geográfica do Divisor Laurentiano (~300 m de cota entre Browns Valley/MN e Lago Traverse): um canal eclusado aquecido geotermicamente une a bacia do Alto Mississippi ao Red River of the North, Lago Winnipeg e Rio Nelson até o Porto ártico de Churchill na Baía de Hudson.',
    coordinates: [
      [-90.07, 29.95], // Nova Orleans (LA - Golfo)
      [-90.19, 38.63], // St. Louis (MO)
      [-93.26, 44.98], // Minneapolis (MN)
      [-96.83, 45.59], // Browns Valley (MN - Divisor Laurentiano)
      [-96.79, 46.88], // Fargo (ND - Red River of the North)
      [-97.14, 49.90], // Winnipeg (MB, Canadá)
      [-97.80, 52.80], // Lago Winnipeg (MB, Canadá)
      [-96.35, 56.35], // Rio Nelson (MB, Canadá)
      [-94.17, 58.77]  // Porto de Churchill / Baía de Hudson (Canadá)
    ]
  },
  {
    id: 'scifi-us-hid-lakes-mackenzie-arctic',
    name: 'Sci-Fi IA · Hidrovia Boreal Grandes Lagos–Saskatchewan–Mackenzie (Lago Superior → Mar de Beaufort)',
    shortCode: 'SF-HID-GL-MK',
    category: 'scifi_ia_waterway',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 5420,
    statesOrCountries: ['MN', 'WI', 'MI', 'Canadá (ON, MB, SK, AB, NT — Ártico)'],
    cargoProfile: 'Minerais críticos do Escudo Canadense, potássio, grãos e hidrogênio líquido em barcaças modulares',
    legalBasis: 'Legenda Sci-Fi IA · Interligação Fluvial Escudo Canadense–Mackenzie',
    description: 'Eixo hidroviário continental transfronteiriço imaginado conectando Duluth (Lago Superior) via Lago dos Bosques, Lago Winnipeg, Rio Saskatchewan, sistema Athabasca/Peace e Grande Lago do Escravo até o delta do Rio Mackenzie no Oceano Ártico (Tuktoyaktuk).',
    coordinates: [
      [-92.10, 46.78], // Duluth–Superior (MN)
      [-94.48, 49.15], // Lake of the Woods (MN/ON)
      [-97.14, 49.90], // Winnipeg (MB)
      [-105.75, 53.20], // Prince Albert / Rio Saskatchewan (SK)
      [-111.38, 56.73], // Fort McMurray / Rio Athabasca (AB)
      [-115.79, 60.82], // Fort Smith / Rio Slave (NT)
      [-117.63, 61.35], // Grande Lago do Escravo / Foz Mackenzie (NT)
      [-126.83, 65.28], // Norman Wells / Rio Mackenzie (NT)
      [-133.03, 69.44]  // Tuktoyaktuk / Mar de Beaufort (Ártico)
    ]
  },
  {
    id: 'scifi-us-rail-alaska-canada-transcon',
    name: 'Sci-Fi IA · Malha Férrea Transcontinental EUA–Canadá–Alasca (Trincheira das Rochosas → Bering)',
    shortCode: 'SF-FER-AK-CAN',
    category: 'scifi_ia_rail',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 5680,
    statesOrCountries: ['IL', 'MN', 'ND', 'Canadá (AB, BC, Yukon)', 'AK'],
    cargoProfile: 'Trens pesados de levitação híbrida e carga ártica fechando a lacuna ferroviária Canadá ↔ Alasca',
    legalBasis: 'Legenda Sci-Fi IA · Extensão Ferroviária Continental Alaska–Alberta–Yukon (A2A)',
    description: 'Nova malha férrea continental imaginada conectando Chicago e Minneapolis às planícies canadenses (Winnipeg/Edmonton), cruzando a Trincheira das Montanhas Rochosas (Prince George → Whitehorse no Yukon) até integrar a isolada Alaska Railroad em Fairbanks e alcançar o Estreito de Bering (Nome).',
    coordinates: [
      [-87.62, 41.88], // Chicago (IL)
      [-93.26, 44.98], // Minneapolis (MN)
      [-97.14, 49.90], // Winnipeg (MB)
      [-113.49, 53.54], // Edmonton (AB, Canadá)
      [-122.75, 53.92], // Prince George / Trincheira das Rochosas (BC)
      [-135.05, 60.72], // Whitehorse (Yukon, Canadá)
      [-147.72, 64.84], // Fairbanks (Alasca, EUA)
      [-165.40, 64.50]  // Nome / Estreito de Bering (AK)
    ]
  },
  {
    id: 'scifi-us-rail-maglev-quebec-cascadia',
    name: 'Sci-Fi IA · Anel Ferroviário Maglev Binacional Atlântico–Grandes Lagos–Cascadia (NY/Boston ↔ Montreal ↔ Vancouver/Seattle)',
    shortCode: 'SF-FER-US-CAN',
    category: 'scifi_ia_rail',
    axisOrientation: 'HORIZONTAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 5350,
    statesOrCountries: ['MA', 'NY', 'MI', 'IL', 'WA', 'Canadá (QC, ON, MB, AB, BC)'],
    cargoProfile: 'Maglev de carga paletizada e passageiros a 600 km/h em túnel de baixo vácuo parcial',
    legalBasis: 'Legenda Sci-Fi IA · Corredor Eletromagnético Binacional USMCA-Norte',
    description: 'Solução ferroviária de nova geração cruzando toda a fronteira norte dos EUA e o cinturão populacional/mineral do Canadá: Boston/NY → Montreal → Ottawa → Toronto → Detroit → Chicago → Winnipeg → Calgary → Vancouver → Seattle.',
    coordinates: [
      [-71.06, 42.36], // Boston (MA)
      [-73.57, 45.50], // Montreal (QC, Canadá)
      [-75.70, 45.42], // Ottawa (ON, Canadá)
      [-79.38, 43.65], // Toronto (ON, Canadá)
      [-83.05, 42.33], // Detroit (MI)
      [-87.62, 41.88], // Chicago (IL)
      [-97.14, 49.90], // Winnipeg (MB)
      [-114.07, 51.05], // Calgary (AB)
      [-123.12, 49.28], // Vancouver (BC)
      [-122.33, 47.61]  // Seattle (WA)
    ]
  }
];

/**
 * NÓS ESTRATÉGICOS MULTIMODAIS DOS EUA & CONEXÕES INTERNACIONAIS
 * (Portos do Pacífico, Atlântico, Golfo, Grandes Lagos, Fronteiras Canadá/México e Canais)
 */
const RAW_US_NODES: Omit<StrategicNode, 'countryScope'>[] = [
  // OCEANO PACÍFICO (EUA)
  {
    id: 'us-node-la-lb',
    name: 'Portos de Los Angeles / Long Beach',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'CA',
    ocean: 'PACÍFICO',
    coordinates: [-118.26, 33.74],
    role: 'Maior complexo portuário de contêineres das Américas; porta do Pacífico para as Landbridges até NY/NJ e Houston'
  },
  {
    id: 'us-node-oakland',
    name: 'Porto de Oakland / Baía de São Francisco',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'CA',
    ocean: 'PACÍFICO',
    coordinates: [-122.27, 37.80],
    role: 'Âncora pacífica da Union Pacific Overland Route e escoamento agrícola do Central Valley'
  },
  {
    id: 'us-node-portland',
    name: 'Porto de Portland (Columbia–Snake)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'OR',
    ocean: 'PACÍFICO',
    coordinates: [-122.68, 45.52],
    role: 'Conexão entre a hidrovia Columbia–Snake (até Idaho) e o Oceano Pacífico'
  },
  {
    id: 'us-node-seattle-tacoma',
    name: 'Portos de Seattle / Tacoma (NWSA)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'WA',
    ocean: 'PACÍFICO',
    coordinates: [-122.33, 47.61],
    role: 'Principal gateway do Pacífico Noroeste rumo à Ásia e ao Alasca (BNSF Northern Transcon)'
  },
  {
    id: 'us-node-anchorage',
    name: 'Porto de Anchorage (Alasca)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'AK',
    ocean: 'PACÍFICO',
    coordinates: [-149.90, 61.22],
    role: 'Hub ártico-pacífico conectado à Alaska Railroad e às rotas marítimas do Pacífico Norte'
  },
  {
    id: 'us-node-honolulu',
    name: 'Porto de Honolulu (Havaí)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'HI',
    ocean: 'PACÍFICO',
    coordinates: [-157.86, 21.31],
    role: 'Pivô estratégico central dos Estados Unidos no Oceano Pacífico (rotas Ásia–Américas)'
  },

  // OCEANO ATLÂNTICO (EUA)
  {
    id: 'us-node-ny-nj',
    name: 'Porto de Nova York / Nova Jersey',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'NJ',
    ocean: 'ATLÂNTICO',
    coordinates: [-74.14, 40.68],
    role: 'Maior porto de contêineres da Costa Atlântica e terminal leste da ponte terrestre bioceânica LA–Chicago–NY'
  },
  {
    id: 'us-node-boston',
    name: 'Porto de Boston',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'MA',
    ocean: 'ATLÂNTICO',
    coordinates: [-71.05, 42.36],
    role: 'Extremo norte do Northeast Corridor (NEC) e terminal atlântico da Nova Inglaterra'
  },
  {
    id: 'us-node-baltimore',
    name: 'Porto de Baltimore',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'MD',
    ocean: 'ATLÂNTICO',
    coordinates: [-76.61, 39.29],
    role: 'Hub atlântico profundo (Baía de Chesapeake) líder em veículos e carvão ligado à CSX/NS'
  },
  {
    id: 'us-node-norfolk',
    name: 'Porto de Norfolk / Virgínia (Hampton Roads)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'VA',
    ocean: 'ATLÂNTICO',
    coordinates: [-76.29, 36.85],
    role: 'Terminal atlântico do Heartland Corridor (NS) para contêineres pós-Panamax e carvão metalúrgico'
  },
  {
    id: 'us-node-charleston',
    name: 'Porto de Charleston',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'SC',
    ocean: 'ATLÂNTICO',
    coordinates: [-79.93, 32.78],
    role: 'Canal profundo do Sudeste Atlântico integrado à indústria automotiva e ao cinturão de lítio da NC'
  },
  {
    id: 'us-node-savannah',
    name: 'Porto de Savannah',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'GA',
    ocean: 'ATLÂNTICO',
    coordinates: [-81.09, 32.08],
    role: 'Maior terminal único de contêineres dos EUA; âncora atlântica da ponte terrestre sul (LA–Houston–Savannah)'
  },
  {
    id: 'us-node-miami',
    name: 'PortMiami / Port Everglades',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'FL',
    ocean: 'ATLÂNTICO',
    coordinates: [-80.13, 25.77],
    role: 'Principal porta marítima dos EUA para o Caribe, Canal do Panamá e América do Sul'
  },

  // GOLFO DO MÉXICO & GRANDES LAGOS
  {
    id: 'us-node-houston',
    name: 'Porto de Houston',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'TX',
    ocean: 'GOLFO',
    coordinates: [-95.01, 29.55],
    role: 'Maior porto exportador por tonelagem estrangeira dos EUA (energia, petroquímicos, GNL e intermodal)'
  },
  {
    id: 'us-node-nola',
    name: 'Porto de Nova Orleans / South Louisiana',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'LA',
    ocean: 'GOLFO',
    coordinates: [-90.07, 29.95],
    role: 'Porta oceânica da Bacia do Mississippi integrando barcaças e 6 ferrovias Classe I'
  },
  {
    id: 'us-node-mobile',
    name: 'Porto de Mobile',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'AL',
    ocean: 'GOLFO',
    coordinates: [-88.04, 30.69],
    role: 'Saída oceânica da Hidrovia Tennessee–Tombigbee e do corredor CN/NS/CSX no Golfo'
  },
  {
    id: 'us-node-duluth',
    name: 'Porto de Duluth–Superior (Lago Superior)',
    kind: 'PORT',
    country: 'Estados Unidos',
    uf: 'MN',
    ocean: 'GRANDES LAGOS',
    coordinates: [-92.10, 46.78],
    role: 'Maior porto interior dos EUA por tonelagem; exporta taconita (Mesabi Iron Range) e grãos'
  },

  // HUBS INTERMODAIS FERROVIÁRIOS INTERIORES
  {
    id: 'us-node-chicago',
    name: 'Hub Ferroviário Nacional de Chicago',
    kind: 'INTERMODAL_HUB',
    country: 'Estados Unidos',
    uf: 'IL',
    ocean: 'GRANDES LAGOS',
    coordinates: [-87.62, 41.88],
    role: 'Capital ferroviária da América do Norte: concentra todas as 6 ferrovias Classe I (~25% da carga ferroviária dos EUA)'
  },
  {
    id: 'us-node-kc',
    name: 'Hub Ferroviário de Kansas City',
    kind: 'INTERMODAL_HUB',
    country: 'Estados Unidos',
    uf: 'MO',
    ocean: 'INTERIOR',
    coordinates: [-94.58, 39.10],
    role: 'Segundo maior hub ferroviário dos EUA e pivô da rede trinacional CPKC (Canadá–EUA–México)'
  },
  {
    id: 'us-node-bailey-yard',
    name: 'Bailey Yard (North Platte)',
    kind: 'INTERMODAL_HUB',
    country: 'Estados Unidos',
    uf: 'NE',
    ocean: 'INTERIOR',
    coordinates: [-100.76, 41.12],
    role: 'Maior pátio de classificação ferroviária do mundo (Union Pacific Overland Route)'
  },
  {
    id: 'us-node-memphis',
    name: 'Hub Multimodal de Memphis',
    kind: 'INTERMODAL_HUB',
    country: 'Estados Unidos',
    uf: 'TN',
    ocean: 'INTERIOR',
    coordinates: [-90.05, 35.15],
    role: 'Único centro interior com 5 ferrovias Classe I, porto fluvial no Mississippi e maior hub aéreo de carga do mundo'
  },

  // FRONTEIRAS INTERNACIONAIS & PORTAIS OCEÂNICOS
  {
    id: 'us-node-laredo',
    name: 'Laredo / Nuevo Laredo (Fronteira México)',
    kind: 'BORDER_HUB',
    country: 'EUA / México',
    uf: 'TX',
    ocean: 'INTERIOR',
    coordinates: [-99.51, 27.51],
    role: 'Maior porto comercial terrestre da América do Norte (CPKC & UP rumo a Monterrey/CDMX)'
  },
  {
    id: 'us-node-el-paso',
    name: 'El Paso / Santa Teresa (Fronteira México)',
    kind: 'BORDER_HUB',
    country: 'EUA / México',
    uf: 'TX',
    ocean: 'INTERIOR',
    coordinates: [-106.48, 31.76],
    role: 'Cruzamento ferroviário intermodal UP/BNSF ↔ Ferromex próximo a Round Top (ETR)'
  },
  {
    id: 'us-node-detroit-windsor',
    name: 'Detroit–Windsor / Port Huron (Fronteira Canadá)',
    kind: 'BORDER_HUB',
    country: 'EUA / Canadá',
    uf: 'MI',
    ocean: 'GRANDES LAGOS',
    coordinates: [-83.05, 42.33],
    role: 'Principal eixo ferroviário e automotivo binacional entre EUA e Ontário (Canadá)'
  },
  {
    id: 'us-node-vancouver',
    name: 'Porto de Vancouver (Canadá — Pacífico)',
    kind: 'PORT',
    country: 'Canadá',
    ocean: 'PACÍFICO',
    coordinates: [-123.12, 49.28],
    role: 'Maior porto canadense no Pacífico integrado à Cascadia HSR e às malhas CN/CPKC/BNSF'
  },
  {
    id: 'us-node-halifax',
    name: 'Porto de Halifax (Canadá — Atlântico)',
    kind: 'PORT',
    country: 'Canadá',
    ocean: 'ATLÂNTICO',
    coordinates: [-63.57, 44.65],
    role: 'Extremo atlântico canadense da rede integrada CN rumo ao Centro-Oeste dos EUA'
  },
  {
    id: 'us-node-panama',
    name: 'Canal do Panamá (Colón / Balboa)',
    kind: 'INTERMODAL_HUB',
    country: 'Panamá',
    ocean: 'ATLÂNTICO',
    coordinates: [-79.75, 9.15],
    role: 'Passagem oceânica estratégica para comércio EUA Costa Leste/Golfo ↔ Ásia e Pacífico Sul-Americano'
  },
  {
    id: 'us-node-veracruz',
    name: 'Porto de Veracruz (Golfo do México)',
    kind: 'PORT',
    country: 'México',
    ocean: 'GOLFO',
    coordinates: [-96.13, 19.17],
    role: 'Terminal atlântico mexicano conectado por linha única CPKC aos EUA e Canadá'
  },
  {
    id: 'us-node-santos-br',
    name: 'Porto de Santos (Conexão Brasil–EUA)',
    kind: 'PORT',
    country: 'Brasil',
    ocean: 'ATLÂNTICO',
    coordinates: [-46.33, -23.96],
    role: 'Principal parceiro portuário sul-americano ligado aos portos atlânticos e do Golfo dos EUA'
  },
  // NÓS CONTINENTAIS SCI-FI IA (EUA ↔ CANADÁ)
  {
    id: 'us-node-browns-valley',
    name: 'Divisor Laurentiano — Browns Valley (MN/ND)',
    kind: 'INTERMODAL_HUB',
    country: 'Estados Unidos',
    uf: 'MN',
    ocean: 'INTERIOR',
    coordinates: [-96.83, 45.59],
    role: 'Pivô geográfico Sci-Fi IA (~300 m) onde a bacia do Mississippi encontra a bacia do Red River/Hudson Bay'
  },
  {
    id: 'us-node-winnipeg',
    name: 'Hub Continental de Winnipeg (Canadá)',
    kind: 'BORDER_HUB',
    country: 'Canadá',
    ocean: 'INTERIOR',
    coordinates: [-97.14, 49.90],
    role: 'Entroncamento das rotas Sci-Fi IA EUA–Canadá entre Mississippi, Grandes Lagos, Baía de Hudson e Alasca'
  },
  {
    id: 'us-node-churchill',
    name: 'Porto Ártico de Churchill (Baía de Hudson)',
    kind: 'PORT',
    country: 'Canadá',
    ocean: 'ÁRTICO',
    coordinates: [-94.17, 58.77],
    role: 'Saída ártica da Hidrovia Sci-Fi IA Mississippi–Winnipeg–Baía de Hudson'
  },
  {
    id: 'us-node-whitehorse',
    name: 'Whitehorse — Trincheira das Rochosas (Yukon)',
    kind: 'BORDER_HUB',
    country: 'Canadá',
    ocean: 'INTERIOR',
    coordinates: [-135.05, 60.72],
    role: 'Nó terrestre da Malha Férrea Sci-Fi IA EUA–Canadá–Alasca e nascente da Hidrovia do Rio Yukon'
  },
  {
    id: 'us-node-tuktoyaktuk',
    name: 'Tuktoyaktuk — Foz do Rio Mackenzie (Ártico)',
    kind: 'PORT',
    country: 'Canadá',
    ocean: 'ÁRTICO',
    coordinates: [-133.03, 69.44],
    role: 'Terminal ártico da Hidrovia Sci-Fi IA Grandes Lagos–Saskatchewan–Mackenzie no Mar de Beaufort'
  },
  {
    id: 'us-node-toronto',
    name: 'Hub Toronto / Montreal (Corredor São Lourenço)',
    kind: 'INTERMODAL_HUB',
    country: 'Canadá',
    ocean: 'GRANDES LAGOS',
    coordinates: [-79.38, 43.65],
    role: 'Eixo leste da Malha Férrea Sci-Fi IA Maglev Binacional e Hidrovia Grandes Lagos–São Lourenço'
  }
];

export const GEO_CORRIDORS: GeoCorridor[] = [
  ...RAW_US_CORRIDORS
    .filter((c) => c.id !== 'us-mar-pacific-asia' && c.id !== 'us-mar-atlantic-europe')
    .map((c) => ({
      ...c,
      countryScope: (c.id === 'us-mar-panama-latam' ? 'BOTH' : 'US') as GeoCorridor['countryScope']
    })),
  ...BRAZIL_AND_GLOBAL_CORRIDORS
];

export const STRATEGIC_NODES: StrategicNode[] = [
  ...RAW_US_NODES.filter((n) => n.id !== 'us-node-santos-br').map((n) => ({
    ...n,
    countryScope: (n.id === 'us-node-panama' ? 'BOTH' : 'US') as StrategicNode['countryScope']
  })),
  ...BRAZIL_AND_GLOBAL_NODES
];
