import { LegalValidationItem } from '../types';
import { BRAZIL_LEGAL_VALIDATIONS } from './brazilLegalValidation';

/**
 * MARCO LEGAL, PLANOS FEDERAIS, SITES OFICIAIS DO GOVERNO E PESQUISA ACADÊMICA (EUA)
 * Fontes oficiais do governo norte-americano e estudos acadêmicos revisados por pares
 * que fundamentam a malha ferroviária, hidroviária, marítima e mineral dos Estados Unidos.
 */
const RAW_US_LEGAL_VALIDATIONS: Omit<LegalValidationItem, 'countryCode'>[] = [
  {
    id: 'us-law-iija',
    code: 'Public Law 117-58 (IIJA / BIL)',
    title: 'Bipartisan Infrastructure Law — Investimento Ferroviário e Portuário Histórico',
    category: 'LEI_FEDERAL',
    authority: 'U.S. Congress / USDOT / Federal Railroad Administration (FRA)',
    year: '2021–2026',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Pacote federal de US$ 1,2 trilhão com US$ 66 bilhões dedicados exclusivamente à modernização ferroviária (maior investimento desde a criação da Amtrak), além de bilhões para dragagem, eclusas do USACE e portos marítimos.',
    keyProvisions: [
      'Financia o programa Corridor ID da FRA, o Gateway Program (túneis sob o Rio Hudson) e modernização de pontes do Northeast Corridor.',
      'Injeta recursos nos programas CRISI (melhoria de ferrovias de carga/segurança) e PIDP (modernização de portos do Pacífico, Atlântico e Golfo).',
      'Atualiza o National Multimodal Freight Network (NMFN) e fortalece eclusas fluviais no Mississippi e Ohio (USACE).'
    ],
    linkedCorridors: ['us-rail-nec', 'us-fut-cahsr', 'us-fut-brightline-west', 'us-fut-texas-central', 'us-fut-southeast-hsr'],
    officialUrl: 'https://www.transportation.gov/bipartisan-infrastructure-law'
  },
  {
    id: 'us-law-staggers',
    code: 'Public Law 96-448 (Staggers Rail Act)',
    title: 'Desregulamentação e Revitalização das Ferrovias de Carga Classe I',
    category: 'LEI_FEDERAL',
    authority: 'U.S. Congress / Surface Transportation Board (STB)',
    year: '1980',
    scope: 'Ferrovias Classe I',
    summary: 'Marco jurídico que permitiu às ferrovias privadas definir tarifas competitivas e contratos confidenciais, salvando o setor da falência e transformando os EUA na maior e mais eficiente rede de carga ferroviária do planeta.',
    keyProvisions: [
      'Possibilitou investimentos privados acumulados superiores a US$ 800 bilhões em via dupla, túneis para double-stack e sinalização PTC.',
      'Deu origem à consolidação das 6 ferrovias Classe I atuais: BNSF, Union Pacific, CSX, Norfolk Southern, CN e CPKC.',
      'Sustenta a competitividade das pontes terrestres interoceânicas (Landbridges) ligando Oceano Pacífico e Oceano Atlântico.'
    ],
    linkedCorridors: ['us-rail-bnsf-north', 'us-rail-bnsf-south', 'us-rail-up-overland', 'us-rail-csx-main', 'us-rail-ns-heartland', 'us-bio-landbridge-central'],
    officialUrl: 'https://www.stb.gov'
  },
  {
    id: 'us-law-jones-act',
    code: 'Merchant Marine Act (Jones Act — 46 U.S.C. § 55102)',
    title: 'Cabotagem Marítima Doméstica & Marine Highways',
    category: 'LEI_FEDERAL',
    authority: 'U.S. Maritime Administration (MARAD) / U.S. Coast Guard',
    year: '1920 (Atualizado)',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Regula o transporte marítimo e fluvial doméstico (cabotagem) entre portos norte-americanos — incluindo rotas continentais para Alasca, Havaí e Porto Rico — determinando embarcações construídas, registradas e tripuladas nos EUA.',
    keyProvisions: [
      'Garante autonomia naval e reserva de estaleiros estratégicos para a segurança nacional norte-americana.',
      'Integra-se ao programa America’s Marine Highways (M-95 Atlântico, M-10 Golfo e M-84 Columbia–Snake) para desafogar rodovias.',
      'Afeta diretamente o fluxo costeiro entre o Golfo, a Costa Atlântica, o Alasca (Anchorage) e o Havaí (Honolulu).'
    ],
    linkedCorridors: ['global-mar-us-asia-full', 'global-mar-us-europe-full', 'us-riv-giww'],
    officialUrl: 'https://www.maritime.dot.gov'
  },
  {
    id: 'us-law-wrda-waterways',
    code: '33 U.S.C. § 1804 & WRDA',
    title: 'Inland Waterways Revenue Act & Water Resources Development Act',
    category: 'LEI_FEDERAL',
    authority: 'U.S. Army Corps of Engineers (USACE)',
    year: '1978 / 2022–2024',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Define estatutariamente o sistema de hidrovias interiores comerciais dos EUA (27 canais principais mantidos pelo USACE) e financia a modernização de eclusas e dragagem dos Grandes Lagos, Mississippi, Ohio e Columbia–Snake.',
    keyProvisions: [
      'Institui o Inland Waterways Trust Fund para cofinanciar novas eclusas nos rios Ohio, Mississippi e Illinois.',
      'Apoia a expansão da nova eclusa pesada de Soo Locks (Michigan), vital para o escoamento de taconita de ferro da Mesabi Range.',
      'Mantém profundidade navegável em canais de acesso a Houston, Nova Orleans, Savannah, Charleston, LA/Long Beach e Seattle.'
    ],
    linkedCorridors: ['us-riv-mississippi', 'us-riv-ohio', 'us-riv-tenn-tom', 'us-riv-great-lakes-seaway', 'us-riv-columbia-snake'],
    officialUrl: 'https://www.usace.army.mil/Missions/Civil-Works/Navigation/'
  },
  {
    id: 'us-plan-nmfn',
    code: 'USDOT NMFN & Corridor ID',
    title: 'National Multimodal Freight Network & FRA Corridor Identification',
    category: 'PLANO_OFICIAL',
    authority: 'U.S. Department of Transportation (USDOT) / Multimodal Freight Office',
    year: '2024–2026',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Mapa federal oficial que integra aproximadamente 175.000 milhas (~281.000 km) de rodovias, ferrovias Classe I, STRACNET (defesa), hidrovias comerciais, portos marítimos e aeroportos estratégicos para priorização de verbas públicas.',
    keyProvisions: [
      'Incorpora toda a rede de carga Classe I, rotas intermodais da FRA e o Strategic Rail Corridor Network (STRACNET).',
      'Integra dados oficiais de tonelagem do USACE Waterborne Commerce Statistics Center (WCSC) e STB Carload Waybill Sample.',
      'Alinha o planejamento de alta velocidade (Corridor ID: Cascadia, Texas Central, Southeast HSR) à malha de carga.'
    ],
    linkedCorridors: ['us-rail-bnsf-south', 'us-bio-landbridge-south', 'us-fut-cascadia', 'us-fut-texas-central', 'us-int-lakes-gulf'],
    officialUrl: 'https://www.transportation.gov/mission/office-policy/multimodal-freight'
  },
  {
    id: 'us-intl-usmca-cpkc',
    code: 'USMCA (T-MEC) & STB CPKC Order',
    title: 'Integração Ferroviária Trinacional Canadá–EUA–México',
    category: 'INTEGRACAO_CONTINENTAL',
    authority: 'USTR / Surface Transportation Board (STB) / Transport Canada / SICT México',
    year: '2020–2025',
    scope: 'Integração Internacional',
    summary: 'O acordo comercial USMCA combinado à aprovação da fusão CPKC (2023) consolidou a primeira rede ferroviária de linha única ligando portos do Canadá, o coração industrial dos EUA e os portos mexicanos do Golfo e do Pacífico.',
    keyProvisions: [
      'Amplia a eficiência aduaneira nos cruzamentos ferroviários de Laredo (TX), El Paso (TX), Eagle Pass (TX), Nogales (AZ), Detroit (MI) e Portal (ND).',
      'Reduz emissões e congestionamentos rodoviários no comércio de automóveis, aço, grãos e cadeia de nearshoring.',
      'Conecta diretamente a rede interna norte-americana ao Porto de Veracruz (Atlântico) e Lázaro Cárdenas (Pacífico).'
    ],
    linkedCorridors: ['us-intl-cpkc-nafta', 'us-intl-canada-east-west', 'us-intl-mexico-west', 'us-rail-cn-north-south', 'us-mar-panama-latam'],
    officialUrl: 'https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement'
  },
  {
    id: 'us-gov-usgs-earthmri',
    code: 'USGS EarthMRI & Energy Act 2020',
    title: 'Portal Oficial: U.S. Geological Survey — Minerais Críticos e Recursos Hídricos',
    category: 'AGENCIA_OFICIAL',
    authority: 'U.S. Geological Survey (USGS) / Department of the Interior',
    year: 'Contínuo (2022–2026)',
    scope: 'Minerais Críticos & Água',
    summary: 'Iniciativa federal em parceria com serviços geológicos estaduais que realiza levantamentos aerogeofísicos, mapeamento geológico e monitoramento hidrogeológico (MODFLOW / Landsat) de minerais críticos e aquíferos.',
    keyProvisions: [
      'Publica anualmente o Mineral Commodity Summaries e a lista oficial de Minerais Críticos (Terras Raras, Lítio, Cobalto, Níquel, PGM, Urânio, Telúrio).',
      'Mapeia sistemas potenciais acima e abaixo do solo em Mountain Pass, Thacker Pass, Smackover, Stillwater e Alasca.',
      'Monitora em tempo real níveis de aquíferos estratégicos (Ogallala, Floridan, Central Valley e Mississippi Embayment).'
    ],
    linkedCorridors: ['us-int-mining-pacific', 'us-rail-powder-coal', 'us-riv-mississippi'],
    officialUrl: 'https://www.usgs.gov/special-topics/earth-mapping-resources-initiative-earthmri'
  },
  {
    id: 'us-gov-bts-ntad',
    code: 'BTS / NTAD & Data.gov',
    title: 'Portal Oficial: National Transportation Atlas Database & WCSC',
    category: 'AGENCIA_OFICIAL',
    authority: 'Bureau of Transportation Statistics (BTS) / USDOT / Data.gov',
    year: 'Atualização Anual',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Repositório geoespacial oficial do governo dos Estados Unidos onde são publicados em formato aberto os shapefiles e GeoJSON da malha ferroviária, canais navegáveis, portos e fluxos de carga (Freight Analysis Framework).',
    keyProvisions: [
      'Disponibiliza camadas vetoriais públicas das redes Classe I, linhas de alta velocidade e conectores intermodais.',
      'Permite cruzamento com o Waterborne Commerce Statistics Center (WCSC) do USACE para volumes portuários.',
      'Base empírica utilizada por universidades, planejadores estaduais (DOTs) e agências federais.'
    ],
    linkedCorridors: ['us-bio-landbridge-central', 'us-int-lakes-gulf', 'us-int-ohio-atlantic'],
    officialUrl: 'https://www.bts.gov/ntad'
  },
  {
    id: 'us-acad-unr-thacker',
    code: 'Pesquisa Acadêmica · UNR & SEG',
    title: 'Gênese Vulcânica de Lítio e Subprodutos de Terras Raras em Thacker Pass (Caldeira McDermitt)',
    category: 'PESQUISA_ACADEMICA',
    authority: 'University of Nevada, Reno (UNR) / GeoScienceWorld (Economic Geology)',
    year: '2023–2025',
    scope: 'Minerais Críticos & Água',
    summary: 'Estudos petrológicos e mineralógicos de testemunhos de sondagem em Thacker Pass revelam como a atividade hidrotermal e a evaporação lacustre em caldeira fechada geraram concentrações excepcionais de lítio em ilita acompanhadas de microgrãos de minerais de terras raras.',
    keyProvisions: [
      'Identifica bastnasita, sinquisita e monazita em meio às argilas ricas em lítio, sugerindo potencial recuperação como co-produto.',
      'Apoia modelos de exploração mineral de baixo impacto para a região da Grande Bacia (NV–OR).',
      'Complementado por monitoramento ambiental remoto via satélite Landsat (USGS).'
    ],
    linkedCorridors: ['us-int-mining-pacific', 'us-rail-up-overland'],
    officialUrl: 'https://www.unr.edu',
    citation: 'Benson, T.R. et al. — University of Nevada, Reno / Economic Geology (GeoScienceWorld)'
  },
  {
    id: 'us-acad-usgs-smackover',
    code: 'Pesquisa Acadêmica · Science Advances',
    title: 'Estimativa de Lítio em Salmouras da Formação Smackover (Arkansas / Golfo)',
    category: 'PESQUISA_ACADEMICA',
    authority: 'USGS / Science Advances (AAAS) / University of Texas',
    year: '2024',
    scope: 'Minerais Críticos & Água',
    summary: 'Pesquisa interdisciplinar combinando amostragem hidrogeoquímica de campo e modelos de aprendizado de máquina estima entre 5,1 e 19 milhões de toneladas de lítio dissolvido em salmouras profundas no sudoeste de Arkansas e bacia do Golfo.',
    keyProvisions: [
      'Demonstra viabilidade potencial de extração direta de lítio (DLE) em infraestrutura industrial já existente.',
      'Posiciona o eixo do Golfo do México (Houston / Nova Orleans / Mississippi) como futuro polo químico de baterias.',
      'Fornece metodologia aberta aplicável a outras bacias sedimentares petrolíferas.'
    ],
    linkedCorridors: ['us-riv-giww', 'us-riv-mississippi', 'us-rail-up-sunset'],
    officialUrl: 'https://www.usgs.gov',
    citation: 'Knierim, K.J. et al. (2024) — USGS & Science Advances'
  },
  {
    id: 'us-acad-ogallala-modflow',
    code: 'Pesquisa Acadêmica · NIH/PMC & USGS',
    title: 'Depleção Subterrânea e Sustentabilidade Agrícola no Aquífero Ogallala (High Plains)',
    category: 'PESQUISA_ACADEMICA',
    authority: 'USGS Water Resources / NIH PubMed Central / Universidades das Planícies',
    year: '2021–2025',
    scope: 'Minerais Críticos & Água',
    summary: 'Séries acadêmicas revisadas por pares e modelagens numéricas MODFLOW quantificam a recarga desigual do Aquífero Ogallala em 8 estados — contrastando declínio acelerado no sul (Texas/Kansas) com resiliência no norte (Nebraska).',
    keyProvisions: [
      'Evidencia a interdependência entre segurança hídrica subterrânea, produção de grãos e logística ferroviária/fluvial (Mississippi e CPKC).',
      'Orienta políticas de irrigação de precisão e monitoramento por sensoriamento remoto (GRACE/Landsat).',
      'Integra dados abertos federais de mais de 3.000 poços de monitoramento.'
    ],
    linkedCorridors: ['us-rail-powder-coal', 'us-riv-missouri-illinois'],
    officialUrl: 'https://www.usgs.gov/mission-areas/water-resources',
    citation: 'McGuire, V.L. (USGS) & NIH/PMC High Plains Aquifer Hydrogeological Reviews'
  },
  {
    id: 'us-acad-trb-multimodal',
    code: 'Pesquisa Acadêmica · TRB / MIT / NMT',
    title: 'Integração Intermodal Ferrovia–Barcaça e Cadeias de Suprimento de Minerais Críticos',
    category: 'PESQUISA_ACADEMICA',
    authority: 'Transportation Research Board (National Academies) / MIT / New Mexico Tech',
    year: '2022–2025',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Literatura acadêmica de engenharia de transportes e geologia econômica analisa a eficiência energética da substituição modal (rodovia → ferrovia double-stack e barcaça USACE) e os gargalos de processamento doméstico de minerais críticos nos EUA.',
    keyProvisions: [
      'Quantifica redução de até 75% em emissões por tonelada-milha no transporte ferroviário e hidroviário frente ao modal rodoviário.',
      'Modela fluxos de minério de ferro (Grandes Lagos), lítio (NV/NC/AR) e terras raras (Mountain Pass/Round Top/Bear Lodge).',
      'Base científica para investimentos federais em corredores intermodais e transbordo portuário.'
    ],
    linkedCorridors: ['us-int-lakes-gulf', 'us-int-ohio-atlantic', 'us-bio-landbridge-central'],
    officialUrl: 'https://www.nationalacademies.org/trb/transportation-research-board',
    citation: 'National Academies TRB Freight Studies & New Mexico Tech Bureau of Geology (NMT)'
  },
  {
    id: 'us-gov-usace-natural-earth-rivers',
    code: 'USACE / USGS NHD & Natural Earth 10m',
    title: 'Hidrografia Real & Novas Hidrovias Comerciais dos EUA (Arkansas, Red, Hudson–Erie, AIWW, Sacramento e Yukon)',
    category: 'AGENCIA_OFICIAL',
    authority: 'USACE Civil Works / MARAD Marine Highways / NYS Canal Corp / USGS',
    year: 'Atualizado 2026',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Ampliação da base vetorial real dos Estados Unidos com 99 rios principais e 31 grandes lagos da camada Natural Earth 10m (Mississippi, Missouri, Ohio, Rio Grande, Colorado, Columbia, Snake, Hudson, Yukon, Mackenzie, Grandes Lagos, Tahoe, Mead, Powell, Grande Salgado e Okeechobee), somada a 6 novas hidrovias comerciais navegáveis oficiais.',
    keyProvisions: [
      'Arkansas (HID-MKARNS) & Red River (HID-RED): Sistemas reais de eclusas do USACE estendendo a navegação de barcaças do Mississippi até Tulsa/Catoosa (OK) e Shreveport (LA).',
      'Hudson–Canal Erie (HID-ERIE) & AIWW (HID-AIWW): Corredor histórico Atlântico ↔ Grandes Lagos em Nova York e rota costeira interior protegida da Virgínia até Miami (M-95).',
      'Sacramento–San Joaquin (HID-SAC) & Rio Yukon (HID-YUKON): Canais profundos do Vale Central da Califórnia (M-580) e artéria fluvial transfronteiriça Canadá–Alasca até o Mar de Bering.'
    ],
    linkedCorridors: ['us-riv-arkansas', 'us-riv-red-river', 'us-riv-hudson-erie', 'us-riv-aiww', 'us-riv-sacramento-sj', 'us-riv-yukon'],
    officialUrl: 'https://www.usace.army.mil/Missions/Civil-Works/Navigation/'
  },
  {
    id: 'us-scifi-ia-hidrovias-canada',
    code: 'SCI-FI IA · Hidrovias EUA → Canadá & Ártico',
    title: 'Análise Geográfica: Por que existem as Hidrovias Mississippi–Hudson Bay e Grandes Lagos–Mackenzie (Sci-Fi IA)',
    category: 'SCIFI_IA_CONCEITO',
    authority: 'Síntese Geográfica Continental (Base: Divisor Laurentiano, Escudo Canadense & WRDA/USACE)',
    year: 'Conceito Prospectivo 2050+',
    scope: 'Sci-Fi IA · Solução Continental',
    summary: 'Fundamentadas na geomorfologia glacial da América do Norte: em Browns Valley (MN/ND), apenas ~300 m de altitude separam a nascente do Rio Minnesota (Bacia do Mississippi/Golfo) do Lago Traverse/Red River of the North (Bacia da Baía de Hudson/Ártico). Mais a oeste, os Grandes Lagos ficam no limiar do sistema lacustre do Escudo Canadense (Winnipeg–Saskatchewan–Athabasca–Grande Escravo–Mackenzie).',
    keyProvisions: [
      'Existência Geográfica (SF-HID-MS-HB): Recria artificialmente o antigo vertedouro glacial do Lago Agassiz (Rio Glacial Warren) para ligar Nova Orleans ao Porto de Churchill (Baía de Hudson) sem sair do continente.',
      'Existência Geográfica (SF-HID-GL-MK): Estende a navegação pesada de Duluth (Lago Superior) através da cadeia de lagos glaciais canadenses até o delta do Rio Mackenzie no Mar de Beaufort (Tuktoyaktuk).',
      'Motivo da Legenda "Sci-Fi IA": Exigiria canais eclusados com aquecimento geotérmico anti-congelamento no inverno boreal, controle rigoroso de espécies invasoras entre bacias do Golfo e do Ártico e novo tratado fluvial EUA–Canadá.'
    ],
    linkedCorridors: ['scifi-us-hid-mississippi-hudson-bay', 'scifi-us-hid-lakes-mackenzie-arctic', 'us-riv-mississippi', 'us-riv-great-lakes-seaway'],
    officialUrl: 'https://www.ijc.org'
  },
  {
    id: 'us-scifi-ia-malhas-ferreas-canada',
    code: 'SCI-FI IA · Malhas Férreas EUA → Canadá & Alasca',
    title: 'Análise Geográfica: Por que existem a Ferrovia EUA–Canadá–Alasca (A2A) e o Anel Maglev Binacional (Sci-Fi IA)',
    category: 'SCIFI_IA_CONCEITO',
    authority: 'Síntese Geográfica Continental (Base: Trincheira das Rochosas, USMCA, STB & Transport Canada)',
    year: 'Conceito Prospectivo 2050+',
    scope: 'Sci-Fi IA · Solução Continental',
    summary: 'Projetadas para corrigir duas lacunas físicas da América do Norte: a desconexão ferroviária total da rede do Alasca (Alaska Railroad) em relação ao restante do continente e a ausência de um eixo de alta velocidade contínuo integrando os centros industriais dos Grandes Lagos/Leste dos EUA ao cinturão urbano e mineral canadense até o Pacífico.',
    keyProvisions: [
      'Existência Geográfica (SF-FER-AK-CAN): Aproveita o corredor natural retilíneo da Trincheira das Montanhas Rochosas (Prince George → Yukon) para fechar o elo faltante entre Chicago/Edmonton, Fairbanks e o Estreito de Bering (Nome).',
      'Existência Geográfica (SF-FER-US-CAN): Desenha um anel ferroviário Maglev de 5.350 km acompanhando o eixo energético e mineral São Lourenço–Grandes Lagos–Pradarias–Cascadia (Boston/NY ↔ Montreal ↔ Toronto ↔ Detroit ↔ Chicago ↔ Winnipeg ↔ Calgary ↔ Vancouver/Seattle).',
      'Motivo da Legenda "Sci-Fi IA": Obras ferroviárias sobre permafrost em degelo (Yukon/Alasca) exigem estacas termossifão e levitação híbrida de custo multibilionário, além de túnel binacional de vácuo parcial ainda em estágio conceitual.'
    ],
    linkedCorridors: ['scifi-us-rail-alaska-canada-transcon', 'scifi-us-rail-maglev-quebec-cascadia', 'us-intl-canada-east-west', 'us-intl-cpkc-nafta'],
    officialUrl: 'https://www.transportation.gov/mission/office-policy/multimodal-freight'
  }
];

export const LEGAL_VALIDATIONS: LegalValidationItem[] = [
  ...RAW_US_LEGAL_VALIDATIONS.map((item) => ({
    ...item,
    countryCode: 'US' as const
  })),
  ...BRAZIL_LEGAL_VALIDATIONS
];
