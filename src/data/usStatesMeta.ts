import { USStateMeta } from '../types';

/**
 * METADADOS DOS 50 ESTADOS DOS ESTADOS UNIDOS + DISTRITO DE COLÚMBIA (51 JURISDIÇÕES)
 * Fontes: U.S. Census Bureau, USDOT / FRA, USACE e USGS.
 */
const RAW_US_STATES_META: Omit<USStateMeta, 'countryCode'>[] = [
  {
    sigla: 'AL',
    name: 'Alabama',
    capital: 'Montgomery',
    regionName: 'Sul',
    centroid: [-86.83, 32.78],
    corridors: ['Hidrovia Tennessee–Tombigbee', 'Norfolk Southern Crescent', 'CSX Gulf Coast', 'Porto de Mobile'],
    keyResources: 'Porto oceânico de Mobile (Golfo), siderurgia (Birmingham), carvão metalúrgico e acesso hidroviário interior',
    railHubs: ['Birmingham', 'Mobile']
  },
  {
    sigla: 'AK',
    name: 'Alasca',
    capital: 'Juneau',
    regionName: 'Oeste',
    centroid: [-152.27, 64.2],
    corridors: ['Alaska Railroad (Seward–Anchorage–Fairbanks)', 'Rota Marítima Pacífico Norte–Ásia', 'Corredor Ártico'],
    keyResources: 'Zinco/chumbo (Red Dog), ouro, petróleo/gás (North Slope), terras raras pesadas (Bokan Mtn.) e posição ártico-pacífica',
    railHubs: ['Anchorage', 'Fairbanks']
  },
  {
    sigla: 'AZ',
    name: 'Arizona',
    capital: 'Phoenix',
    regionName: 'Oeste',
    centroid: [-111.66, 34.27],
    corridors: ['BNSF Southern Transcon', 'UP Sunset Route', 'Conexão Ferroviária México (Nogales)'],
    keyResources: 'Maior produtor de cobre dos EUA (Morenci, Safford, Bagdad), molibdênio e fronteira comercial USMCA',
    railHubs: ['Phoenix', 'Tucson', 'Nogales']
  },
  {
    sigla: 'AR',
    name: 'Arkansas',
    capital: 'Little Rock',
    regionName: 'Sul',
    centroid: [-92.44, 34.9],
    corridors: ['Hidrovia do Mississippi', 'UP Central Corridor', 'BNSF Transcon Sul', 'Sistema Arkansas River (MKARNS)'],
    keyResources: 'Salmouras de lítio (Formação Smackover), bromo, alumínio/bauxita histórica e hidrovia McClellan-Kerr',
    railHubs: ['Little Rock', 'Pine Bluff']
  },
  {
    sigla: 'CA',
    name: 'Califórnia',
    capital: 'Sacramento',
    regionName: 'Oeste',
    centroid: [-119.42, 36.78],
    corridors: ['BNSF Southern Transcon', 'UP Overland & Sunset', 'California HSR (Futuro)', 'Portos LA / Long Beach / Oakland'],
    keyResources: 'Terras raras (Mountain Pass — NdPr), lítio geotérmico (Salton Sea), Aquífero Central Valley e maior porta do Pacífico',
    railHubs: ['Los Angeles / Long Beach', 'Oakland', 'Barstow', 'Fresno']
  },
  {
    sigla: 'CO',
    name: 'Colorado',
    capital: 'Denver',
    regionName: 'Oeste',
    centroid: [-105.55, 38.99],
    corridors: ['UP Central Overland', 'BNSF Front Range', 'Divisor Continental Transmontano'],
    keyResources: 'Molibdênio (Climax / Henderson), ouro, lítio/urânio, nascentes do Rio Colorado e Aquífero Ogallala (leste)',
    railHubs: ['Denver', 'Pueblo']
  },
  {
    sigla: 'CT',
    name: 'Connecticut',
    capital: 'Hartford',
    regionName: 'Nordeste',
    centroid: [-72.73, 41.6],
    corridors: ['Northeast Corridor (NEC)', 'CSX New England', 'Cabotagem Atlântico Norte'],
    keyResources: 'Indústria aeroespacial/defesa, estaleiros navais e ligação ferroviária eletrificada Boston–NY',
    railHubs: ['New Haven', 'Hartford']
  },
  {
    sigla: 'DE',
    name: 'Delaware',
    capital: 'Dover',
    regionName: 'Sul',
    centroid: [-75.51, 38.99],
    corridors: ['Northeast Corridor (NEC)', 'Norfolk Southern Delmarva', 'Porto de Wilmington'],
    keyResources: 'Corredor atlântico portuário (Rio Delaware), química industrial e entroncamento ferroviário rápido',
    railHubs: ['Wilmington']
  },
  {
    sigla: 'DC',
    name: 'Distrito de Colúmbia',
    capital: 'Washington, D.C.',
    regionName: 'Sul',
    centroid: [-77.04, 38.9],
    corridors: ['Northeast Corridor (NEC)', 'CSX Capital Subdivision', 'Eixo Regulatório USDOT / FRA / USACE'],
    keyResources: 'Capital Federal dos EUA, sede do USDOT, FRA, STB, USACE e do planejamento multimodal nacional (NMFN / IIJA)',
    railHubs: ['Washington Union Station']
  },
  {
    sigla: 'FL',
    name: 'Flórida',
    capital: 'Tallahassee',
    regionName: 'Sul',
    centroid: [-81.52, 27.66],
    corridors: ['CSX Atlantic Coast', 'FEC Railway (Miami–Jacksonville)', 'Brightline (Alta Velocidade)', 'Rotas Caribe & Panamá'],
    keyResources: 'Aquífero Floridan, maior produção norte-americana de fosfato (Bone Valley) e portos atlânticos/Golfo (Miami, Jacksonville, Tampa)',
    railHubs: ['Jacksonville', 'Miami', 'Tampa']
  },
  {
    sigla: 'GA',
    name: 'Geórgia',
    capital: 'Atlanta',
    regionName: 'Sul',
    centroid: [-83.44, 32.65],
    corridors: ['NS Crescent Corridor', 'CSX Southeast', 'Porto de Savannah (Atlântico)', 'Southeast HSR (Corridor ID)'],
    keyResources: 'Maior hub intermodal do Sudeste (Atlanta), caulim/argilas críticas e porto atlântico de Savannah',
    railHubs: ['Atlanta', 'Savannah']
  },
  {
    sigla: 'HI',
    name: 'Havaí',
    capital: 'Honolulu',
    regionName: 'Oeste',
    centroid: [-156.33, 20.8],
    corridors: ['Rota Oceânica Transpacífica EUA–Ásia–Oceania', 'Porto de Honolulu (Jones Act)'],
    keyResources: 'Pivô marítimo e estratégico central no Oceano Pacífico, energias renováveis insulares e abastecimento transpacífico',
    railHubs: ['Honolulu (Skyline / Porto)']
  },
  {
    sigla: 'ID',
    name: 'Idaho',
    capital: 'Boise',
    regionName: 'Oeste',
    centroid: [-114.61, 44.35],
    corridors: ['UP Pacific Northwest', 'BNSF Northern Line', 'Hidrovia Snake–Columbia (Lewiston)'],
    keyResources: 'Cobalto (Idaho Cobalt Belt), fosfato, prata, urânio e porto fluvial de Lewiston conectado ao Oceano Pacífico',
    railHubs: ['Pocatello', 'Boise']
  },
  {
    sigla: 'IL',
    name: 'Illinois',
    capital: 'Springfield',
    regionName: 'Centro-Oeste',
    centroid: [-89.19, 40.06],
    corridors: ['Hub Nacional Chicago (Todas 6 Ferrovias Classe I)', 'Hidrovia Illinois–Mississippi', 'Grandes Lagos (Lago Michigan)'],
    keyResources: 'Maior entroncamento ferroviário da América do Norte (~25% do tráfego de carga dos EUA), grãos, fluorita e conexão lagos–rios',
    railHubs: ['Chicago', 'East St. Louis', 'Joliet']
  },
  {
    sigla: 'IN',
    name: 'Indiana',
    capital: 'Indianapolis',
    regionName: 'Centro-Oeste',
    centroid: [-86.28, 39.89],
    corridors: ['CSX Midwest', 'NS Chicago–East Coast', 'Hidrovia do Rio Ohio', 'Porto de Burns Harbor (Lago Michigan)'],
    keyResources: 'Cinturão siderúrgico norte-americano, carvão, calcário e ligação direta Chicago–Costa Atlântica',
    railHubs: ['Indianapolis', 'Gary / Burns Harbor']
  },
  {
    sigla: 'IA',
    name: 'Iowa',
    capital: 'Des Moines',
    regionName: 'Centro-Oeste',
    centroid: [-93.5, 42.08],
    corridors: ['UP Overland Route', 'BNSF Transcon Central', 'CPKC North–South', 'Hidrovia do Alto Mississippi'],
    keyResources: 'Produção agrícola e biocombustíveis, eclusas do Rio Mississippi e cruzamento transcontinental Leste–Oeste',
    railHubs: ['Council Bluffs', 'Des Moines', 'Davenport']
  },
  {
    sigla: 'KS',
    name: 'Kansas',
    capital: 'Topeka',
    regionName: 'Centro-Oeste',
    centroid: [-98.38, 38.49],
    corridors: ['BNSF Southern Transcon', 'UP Central Corridor', 'CPKC Kansas City–México'],
    keyResources: 'Entroncamento logístico de Kansas City, Aquífero Ogallala, grãos, gás natural e hélio estratégico',
    railHubs: ['Kansas City', 'Wichita', 'Topeka']
  },
  {
    sigla: 'KY',
    name: 'Kentucky',
    capital: 'Frankfort',
    regionName: 'Sul',
    centroid: [-85.29, 37.53],
    corridors: ['Hidrovia do Rio Ohio', 'CSX & NS Apalaches', 'CN Illinois Central'],
    keyResources: 'Carvão metalúrgico/energético, fluorita, entroncamento fluvial do Rio Ohio e baterias/manufatura automotiva',
    railHubs: ['Louisville', 'Lexington']
  },
  {
    sigla: 'LA',
    name: 'Louisiana',
    capital: 'Baton Rouge',
    regionName: 'Sul',
    centroid: [-91.96, 31.1],
    corridors: ['Foz da Hidrovia do Mississippi (Nova Orleans)', 'Gulf Intracoastal Waterway', 'UP & CPKC', 'Rotas Golfo–Panamá'],
    keyResources: 'Maior complexo portuário graneleiro/energético dos EUA (Nova Orleans, South Louisiana, Plaquemines), GNL e salmouras Smackover',
    railHubs: ['New Orleans', 'Baton Rouge', 'Shreveport']
  },
  {
    sigla: 'ME',
    name: 'Maine',
    capital: 'Augusta',
    regionName: 'Nordeste',
    centroid: [-69.24, 45.37],
    corridors: ['CSX / Pan Am Railways', 'Conexão Ferroviária Canadá (NB/QC)', 'Cabotagem Atlântico Norte'],
    keyResources: 'Lítio em pegmatito (Newry/Plumbago), florestas/celulose e porta nordeste de ligação terrestre com o Canadá Atlântico',
    railHubs: ['Portland', 'Bangor']
  },
  {
    sigla: 'MD',
    name: 'Maryland',
    capital: 'Annapolis',
    regionName: 'Sul',
    centroid: [-76.64, 39.05],
    corridors: ['Northeast Corridor (NEC)', 'CSX Howard Street Tunnel', 'Porto de Baltimore (Baía de Chesapeake)'],
    keyResources: 'Porto atlântico profundo de Baltimore (veículos, carvão, contêineres) e conexão direta com o Centro-Oeste',
    railHubs: ['Baltimore', 'Cumberland']
  },
  {
    sigla: 'MA',
    name: 'Massachusetts',
    capital: 'Boston',
    regionName: 'Nordeste',
    centroid: [-71.81, 42.26],
    corridors: ['Northeast Corridor (NEC)', 'CSX Boston Line', 'Porto de Boston (Atlântico)'],
    keyResources: 'Polos acadêmicos de pesquisa (MIT, Harvard), energia eólica offshore e extremo norte do corredor ferroviário eletrificado',
    railHubs: ['Boston', 'Worcester']
  },
  {
    sigla: 'MI',
    name: 'Michigan',
    capital: 'Lansing',
    regionName: 'Centro-Oeste',
    centroid: [-85.41, 44.35],
    corridors: ['Grandes Lagos (Superior / Michigan / Huron / Erie)', 'CN & CPKC Conexão Canadá (Detroit/Port Huron)'],
    keyResources: 'Níquel/cobre (Eagle Mine), ferro/taconita (Marquette), sal e túneis ferroviários internacionais com Ontário (Canadá)',
    railHubs: ['Detroit', 'Port Huron']
  },
  {
    sigla: 'MN',
    name: 'Minnesota',
    capital: 'Saint Paul',
    regionName: 'Centro-Oeste',
    centroid: [-94.31, 46.28],
    corridors: ['BNSF Northern Transcon', 'CPKC & CN (Canadá)', 'Porto de Duluth–Superior (Grandes Lagos)', 'Alto Mississippi'],
    keyResources: 'Mesabi Iron Range (~75% do minério de ferro dos EUA), cobre-níquel (Duluth Complex) e porto interior mais distante do Atlântico',
    railHubs: ['Minneapolis–St. Paul', 'Duluth']
  },
  {
    sigla: 'MS',
    name: 'Mississippi',
    capital: 'Jackson',
    regionName: 'Sul',
    centroid: [-89.67, 32.74],
    corridors: ['Hidrovia do Mississippi', 'Hidrovia Tennessee–Tombigbee', 'CN Illinois Central', 'CPKC Meridian Speedway'],
    keyResources: 'Eixo fluvial vertical rumo ao Golfo do México, aquífero Mississippi Embayment e porto de Gulfport',
    railHubs: ['Jackson', 'Meridian', 'Gulfport']
  },
  {
    sigla: 'MO',
    name: 'Missouri',
    capital: 'Jefferson City',
    regionName: 'Centro-Oeste',
    centroid: [-92.46, 38.36],
    corridors: ['Hub Kansas City & St. Louis', 'Hidrovia Mississippi–Missouri', 'BNSF, UP, NS, CPKC'],
    keyResources: 'Chumbo, zinco, terras raras/cobalto (Southeast Missouri / Pea Ridge) e confluência dos rios Mississippi e Missouri',
    railHubs: ['Kansas City', 'St. Louis']
  },
  {
    sigla: 'MT',
    name: 'Montana',
    capital: 'Helena',
    regionName: 'Oeste',
    centroid: [-109.63, 46.9],
    corridors: ['BNSF Northern Transcon', 'Conexão Canadá (Alberta/Saskatchewan)', 'Divisor Continental'],
    keyResources: 'Platina e paládio (Complexo de Stillwater — único produtor primário dos EUA), cobre (Butte), carvão e energia hidrelétrica',
    railHubs: ['Billings', 'Havre', 'Missoula']
  },
  {
    sigla: 'NE',
    name: 'Nebraska',
    capital: 'Lincoln',
    regionName: 'Centro-Oeste',
    centroid: [-99.8, 41.53],
    corridors: ['UP Overland Route (Bailey Yard — maior pátio de triagem do mundo)', 'BNSF Powder River Coal Line'],
    keyResources: 'Núcleo do Aquífero Ogallala (High Plains), pátio ferroviário de North Platte e maior fluxo de carvão/grãos do país',
    railHubs: ['North Platte (Bailey Yard)', 'Omaha', 'Lincoln']
  },
  {
    sigla: 'NV',
    name: 'Nevada',
    capital: 'Carson City',
    regionName: 'Oeste',
    centroid: [-116.63, 39.33],
    corridors: ['UP Overland Route', 'Brightline West (LA–Las Vegas HSR)', 'BNSF / I-80 Intermodal'],
    keyResources: 'Maior reserva de lítio em argila dos EUA (Thacker Pass / McDermitt), única salmoura de lítio ativa (Silver Peak) e ouro/cobre',
    railHubs: ['Reno / Sparks', 'Las Vegas', 'Elko']
  },
  {
    sigla: 'NH',
    name: 'New Hampshire',
    capital: 'Concord',
    regionName: 'Nordeste',
    centroid: [-71.58, 43.68],
    corridors: ['CSX / Pan Am', 'Eixo Canadá (Quebec)–Atlântico Norte'],
    keyResources: 'Acesso portuário em Portsmouth, corredores florestais e interconexão ferroviária da Nova Inglaterra',
    railHubs: ['Nashua', 'Portsmouth']
  },
  {
    sigla: 'NJ',
    name: 'New Jersey',
    capital: 'Trenton',
    regionName: 'Nordeste',
    centroid: [-74.66, 40.19],
    corridors: ['Northeast Corridor (NEC)', 'CSX & NS Landbridge Terminus', 'Porto de NY/NJ (Atlântico)'],
    keyResources: 'Maior porto de contêineres da Costa Atlântica (Newark/Elizabeth), terminais intermodais de pontes terrestres e refino',
    railHubs: ['Newark', 'Kearny', 'Elizabeth']
  },
  {
    sigla: 'NM',
    name: 'Novo México',
    capital: 'Santa Fe',
    regionName: 'Oeste',
    centroid: [-106.11, 34.41],
    corridors: ['BNSF Southern Transcon', 'UP Sunset Route', 'Fronteira México (Santa Teresa / El Paso)'],
    keyResources: 'Petróleo/gás (Permian Basin), potássio (Carlsbad), cobre, urânio e Aquífero Ogallala (leste)',
    railHubs: ['Albuquerque', 'Santa Teresa', 'Belen']
  },
  {
    sigla: 'NY',
    name: 'Nova York',
    capital: 'Albany',
    regionName: 'Nordeste',
    centroid: [-75.52, 42.95],
    corridors: ['Northeast Corridor (NEC)', 'CSX Water Level Route', 'Via Marítima São Lourenço (St. Lawrence Seaway)', 'Porto NY/NJ'],
    keyResources: 'Eixo histórico Hudson–Erie–Grandes Lagos, energia hidrelétrica (Niagara), conexão ferroviária direta com Montreal/Toronto',
    railHubs: ['New York', 'Buffalo', 'Albany', 'Syracuse']
  },
  {
    sigla: 'NC',
    name: 'Carolina do Norte',
    capital: 'Raleigh',
    regionName: 'Sul',
    centroid: [-79.39, 35.56],
    corridors: ['NS Piedmont Main Line', 'CSX Atlantic Coast', 'Southeast HSR (Corridor ID)', 'Porto de Wilmington'],
    keyResources: 'Cinturão de lítio em rocha dura/espodumênio (Kings Mountain / Piedmont), fosfato e pesquisa acadêmica (Research Triangle)',
    railHubs: ['Charlotte', 'Raleigh', 'Wilmington']
  },
  {
    sigla: 'ND',
    name: 'Dakota do Norte',
    capital: 'Bismarck',
    regionName: 'Centro-Oeste',
    centroid: [-100.47, 47.45],
    corridors: ['BNSF Northern Transcon', 'CPKC Conexão Canadá (Portal/Saskatchewan)'],
    keyResources: 'Bacia petrolífera de Bakken, linhito rico em terras raras (pesquisa DOE/USGS), grãos e fronteira canadense',
    railHubs: ['Fargo', 'Minot', 'Bismarck']
  },
  {
    sigla: 'OH',
    name: 'Ohio',
    capital: 'Columbus',
    regionName: 'Centro-Oeste',
    centroid: [-82.79, 40.29],
    corridors: ['NS & CSX Trunk Lines (Chicago–NY)', 'Hidrovia do Rio Ohio', 'Portos do Lago Erie (Cleveland/Toledo)'],
    keyResources: 'Corredor industrial e ferroviário mais denso entre Grandes Lagos e Rio Ohio, gás de xisto (Utica) e semicondutores/baterias',
    railHubs: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo']
  },
  {
    sigla: 'OK',
    name: 'Oklahoma',
    capital: 'Oklahoma City',
    regionName: 'Sul',
    centroid: [-97.5, 35.59],
    corridors: ['BNSF Red River / Transcon', 'UP Mid-America', 'Hidrovia McClellan-Kerr (Porto de Catoosa)'],
    keyResources: 'Porto interior de Catoosa (ligado ao Mississippi/Golfo), energia, Aquífero Ogallala e conexão norte–sul',
    railHubs: ['Tulsa', 'Oklahoma City']
  },
  {
    sigla: 'OR',
    name: 'Oregon',
    capital: 'Salem',
    regionName: 'Oeste',
    centroid: [-120.56, 43.94],
    corridors: ['Hidrovia Columbia–Snake', 'UP I-5 Corridor', 'BNSF Columbia Gorge', 'Cascadia HSR (Futuro)', 'Porto de Portland'],
    keyResources: 'Escoamento de grãos do Noroeste até o Pacífico, energia hidrelétrica, bacias vulcânicas de lítio (fronteira NV–OR)',
    railHubs: ['Portland', 'Eugene']
  },
  {
    sigla: 'PA',
    name: 'Pensilvânia',
    capital: 'Harrisburg',
    regionName: 'Nordeste',
    centroid: [-77.8, 40.88],
    corridors: ['NS Harrisburg/Pittsburgh Main Line', 'CSX', 'NEC (Filadélfia)', 'Porto de Filadélfia & Rio Ohio'],
    keyResources: 'Única ligação de grandes portos nos Grandes Lagos (Erie), Rio Ohio (Pittsburgh) e Atlântico (Filadélfia); gás Marcellus e aço',
    railHubs: ['Philadelphia', 'Pittsburgh', 'Harrisburg']
  },
  {
    sigla: 'RI',
    name: 'Rhode Island',
    capital: 'Providence',
    regionName: 'Nordeste',
    centroid: [-71.56, 41.68],
    corridors: ['Northeast Corridor (NEC)', 'Cabotagem Atlântico Norte'],
    keyResources: 'Acesso marítimo na Baía de Narragansett (Providence/Quonset Point) e ligação férrea direta NY–Boston',
    railHubs: ['Providence']
  },
  {
    sigla: 'SC',
    name: 'Carolina do Sul',
    capital: 'Columbia',
    regionName: 'Sul',
    centroid: [-80.89, 33.92],
    corridors: ['NS Piedmont', 'CSX Atlantic', 'Porto de Charleston (Atlântico)'],
    keyResources: 'Porto de águas profundas de Charleston, manufatura aeroespacial/automotiva e refino de minerais críticos',
    railHubs: ['Charleston', 'Columbia', 'Greer']
  },
  {
    sigla: 'SD',
    name: 'Dakota do Sul',
    capital: 'Pierre',
    regionName: 'Centro-Oeste',
    centroid: [-100.23, 44.44],
    corridors: ['BNSF & CPKC (DM&E)', 'Bacia do Rio Missouri'],
    keyResources: 'Ouro (Black Hills), pegmatitos históricos de lítio/berílio, grãos e reservatórios hidrelétricos do Missouri',
    railHubs: ['Sioux Falls', 'Rapid City']
  },
  {
    sigla: 'TN',
    name: 'Tennessee',
    capital: 'Nashville',
    regionName: 'Sul',
    centroid: [-86.35, 35.86],
    corridors: ['Hidrovia do Mississippi (Memphis)', 'Hidrovia do Rio Tennessee', 'CSX, NS, CN, BNSF, UP'],
    keyResources: 'Memphis reúne 5 ferrovias Classe I e um dos maiores portos fluviais interiores dos EUA; zinco, manufatura de baterias e EVs',
    railHubs: ['Memphis', 'Nashville', 'Chattanooga']
  },
  {
    sigla: 'TX',
    name: 'Texas',
    capital: 'Austin',
    regionName: 'Sul',
    centroid: [-99.33, 31.48],
    corridors: ['UP Sunset & Eagle Pass', 'BNSF Transcon', 'CPKC (Laredo–México)', 'Texas Central HSR (Futuro)', 'Porto de Houston (Golfo)'],
    keyResources: 'Terras raras pesadas (Round Top), lítio (Smackover), petróleo/GNL (Permian), maior porto exportador dos EUA (Houston) e porta USMCA',
    railHubs: ['Houston', 'Dallas–Fort Worth', 'Laredo', 'El Paso', 'San Antonio']
  },
  {
    sigla: 'UT',
    name: 'Utah',
    capital: 'Salt Lake City',
    regionName: 'Oeste',
    centroid: [-111.67, 39.3],
    corridors: ['UP Overland Route', 'BNSF Central Corridor', 'Eixo Intermodal Montanhas Rochosas'],
    keyResources: 'Cobre, ouro e telúrio (Bingham Canyon), berílio (Spor Mountain — maior mina do mundo), lítio/potássio (Great Salt Lake)',
    railHubs: ['Salt Lake City', 'Ogden']
  },
  {
    sigla: 'VT',
    name: 'Vermont',
    capital: 'Montpelier',
    regionName: 'Nordeste',
    centroid: [-72.66, 44.07],
    corridors: ['CN / Vermont Rail System', 'Conexão Canadá (Montreal)'],
    keyResources: 'Eixo ferroviário transfronteiriço entre Nova Inglaterra e Quebec, minerais industriais e recursos hídricos',
    railHubs: ['Burlington', 'White River Junction']
  },
  {
    sigla: 'VA',
    name: 'Virgínia',
    capital: 'Richmond',
    regionName: 'Sul',
    centroid: [-78.85, 37.52],
    corridors: ['NS Heartland Corridor', 'CSX Coal & Intermodal', 'Porto de Virgínia / Norfolk (Atlântico)', 'Southeast HSR'],
    keyResources: 'Maior base naval e principal porto atlântico de carvão/contêineres de águas profundas (Hampton Roads / Norfolk)',
    railHubs: ['Norfolk', 'Richmond', 'Roanoke']
  },
  {
    sigla: 'WA',
    name: 'Washington',
    capital: 'Olympia',
    regionName: 'Oeste',
    centroid: [-120.45, 47.38],
    corridors: ['BNSF Northern Transcon', 'UP Pacific Northwest', 'Hidrovia Columbia–Snake', 'Cascadia HSR (Futuro)', 'Portos Seattle / Tacoma'],
    keyResources: 'Principal porta do Pacífico Noroeste rumo à Ásia e Alasca, maior geração hidrelétrica dos EUA e indústria aeroespacial',
    railHubs: ['Seattle / Tacoma', 'Spokane']
  },
  {
    sigla: 'WV',
    name: 'Virgínia Ocidental',
    capital: 'Charleston',
    regionName: 'Sul',
    centroid: [-80.62, 38.64],
    corridors: ['NS Heartland Corridor', 'CSX Appalachian Main Line', 'Hidrovia do Rio Ohio & Kanawha'],
    keyResources: 'Carvão metalúrgico, pesquisa acadêmica em extração de terras raras a partir de drenagem ácida (WVU/DOE) e gás natural',
    railHubs: ['Huntington', 'Charleston']
  },
  {
    sigla: 'WI',
    name: 'Wisconsin',
    capital: 'Madison',
    regionName: 'Centro-Oeste',
    centroid: [-89.99, 44.62],
    corridors: ['Grandes Lagos (Lago Michigan & Superior)', 'CN, CPKC & UP', 'Alto Rio Mississippi'],
    keyResources: 'Areia siliciosa industrial, portos lacustres (Milwaukee/Green Bay/Superior) e conexão norte–sul Canadá–Chicago',
    railHubs: ['Milwaukee', 'Superior', 'Green Bay']
  },
  {
    sigla: 'WY',
    name: 'Wyoming',
    capital: 'Cheyenne',
    regionName: 'Oeste',
    centroid: [-107.55, 43.0],
    corridors: ['UP Overland Route', 'BNSF/UP Powder River Coal Basin', 'Eixo Ferroviário Transcontinental Central'],
    keyResources: 'Terras raras (Bear Lodge), trona/soda ash (maior reserva mundial), urânio ISR, carvão (Powder River) e lítio emergente',
    railHubs: ['Cheyenne', 'Gillette', 'Green River']
  }
];

export const US_STATES_META: USStateMeta[] = RAW_US_STATES_META.map((s) => ({
  ...s,
  countryCode: 'US'
}));
