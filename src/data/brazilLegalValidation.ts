import { LegalValidationItem } from '../types';

/**
 * MARCO LEGAL, TRATADOS, PROPOSTAS OFICIAIS, PORTAIS DO GOVERNO E PESQUISA ACADÊMICA DO BRASIL
 * Foco especial na integração Atlântico ↔ Pacífico, 5 Rotas de Integração Sul-Americana (MPO),
 * Nova Lei das Ferrovias, Sistema Nacional de Viação (interligação de bacias) e PNIH (ANTAQ).
 */
export const BRAZIL_LEGAL_VALIDATIONS: LegalValidationItem[] = [
  {
    id: 'br-law-cf88-art4',
    code: 'CF/1988 · Art. 4º, Parágrafo Único',
    title: 'Mandamento Constitucional de Integração Latino-Americana',
    countryCode: 'BR',
    category: 'LEI_FEDERAL',
    authority: 'Constituição da República Federativa do Brasil',
    year: '1988',
    scope: 'Integração Internacional',
    summary: 'Base jurídica suprema que obriga o Estado brasileiro a buscar a integração econômica, política, social e cultural com os povos da América Latina, sustentando tratados rodoviários, ferroviários e hidroviários bioceânicos.',
    keyProvisions: [
      'Fundamenta legalmente o Programa Rotas de Integração Sul-Americana do Ministério do Planejamento (MPO).',
      'Ampara acordos bilaterais e multilaterais com Peru, Bolívia, Paraguai, Argentina, Chile, Uruguai e Guianas.',
      'Orienta o compartilhamento aduaneiro e logístico em pontes e corredores transfronteiriços.'
    ],
    linkedCorridors: ['br-bio-santos-chile', 'br-bio-central-peru-chancay', 'br-bio-cfbi-bolivia'],
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
  },
  {
    id: 'br-law-ferrovias',
    code: 'Lei nº 14.273 / 2021',
    title: 'Marco Legal das Ferrovias (Autorizações Ferroviárias)',
    countryCode: 'BR',
    category: 'LEI_FEDERAL',
    authority: 'Congresso Nacional / Ministério dos Transportes / ANTT',
    year: '2021',
    scope: 'Ferrovias',
    summary: 'Instituiu o regime de autorização privada para construção e operação de novas ferrovias no Brasil, viabilizando ramais transversais, bioceânicos e de acesso a portos sem depender exclusivamente de concessão pública.',
    keyProvisions: [
      'Permite novos ramais ferroviários privados mediante autorização da ANTT (open access e direito de passagem).',
      'Destrava projetos estruturantes como a Nova Ferroeste (EF-484), ligações da FICO/FIOL e eixos ao Sul.',
      'Acelera investimentos para conectar áreas de mineração e grãos aos oceanos Atlântico e Pacífico.'
    ],
    linkedCorridors: ['br-rail-fns', 'br-rail-malha-paulista', 'br-fut-fiol-fico', 'br-fut-nova-ferroeste'],
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14273.htm'
  },
  {
    id: 'br-law-snv-12379',
    code: 'Lei nº 10.233/2001 & Lei nº 12.379/2011 (SNV)',
    title: 'Sistema Nacional de Viação — Subsistema Aquaviário e Interligação de Bacias',
    countryCode: 'BR',
    category: 'LEI_FEDERAL',
    authority: 'Congresso Nacional / ANTAQ / ANTT / DNIT',
    year: '2001 / 2011',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Organiza o Sistema Federal de Viação (rodovias, ferrovias e aquavias) e instituiu a ANTAQ, ANTT e DNIT. Inclui expressamente as vias navegáveis interiores, eclusas e interligações aquaviárias entre bacias hidrográficas.',
    keyProvisions: [
      'Reconhece legalmente as interligações entre bacias (Amazonas, Tocantins–Araguaia, São Francisco, Paraná e Paraguai) como infraestrutura federal.',
      'Padroniza a nomenclatura e a gestão técnica das hidrovias federais (DNIT / códigos HN).',
      'Autoriza a integração física com sistemas de transporte dos países limítrofes da América do Sul.'
    ],
    linkedCorridors: ['br-riv-amazonas', 'br-riv-tocantins-araguaia', 'br-riv-paraguai', 'br-int-amz-prata', 'br-int-toc-sf'],
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12379.htm'
  },
  {
    id: 'br-law-brdomar',
    code: 'Lei nº 14.301 / 2022',
    title: 'Programa BR do Mar — Incentivo à Cabotagem',
    countryCode: 'BR',
    category: 'LEI_FEDERAL',
    authority: 'ANTAQ / Ministério de Portos e Aeroportos',
    year: '2022',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Moderniza o transporte marítimo de cabotagem pela costa atlântica brasileira, conectando os portos do Sul (Rio Grande/Paranaguá), Sudeste (Santos/Tubarão), Nordeste (Suape/Pecém) e Arco Norte (Vila do Conde/Itaqui).',
    keyProvisions: [
      'Facilita o afretamento de embarcações para ampliar oferta de cabotagem de contêineres e granéis.',
      'Reduz custos logísticos entre a foz amazônica e o litoral sul e fortalece as saídas para o Caribe e Pacífico.',
      'Complementa a integração ferro-hidroviária nacional.'
    ],
    linkedCorridors: ['br-mar-santos-entradas-saidas', 'global-mar-us-br-atlantic', 'br-mar-amazonia-mexico-pacifico'],
    officialUrl: 'https://www.gov.br/antaq'
  },
  {
    id: 'br-law-aguas',
    code: 'Lei nº 9.433 / 1997 (PNRH)',
    title: 'Política Nacional de Recursos Hídricos (Lei das Águas)',
    countryCode: 'BR',
    category: 'LEI_FEDERAL',
    authority: 'Agência Nacional de Águas e Saneamento Básico (ANA)',
    year: '1997',
    scope: 'Minerais Críticos & Água',
    summary: 'Define a água como recurso natural limitado de uso múltiplo (abastecimento, geração elétrica, irrigação e navegação) gerido de forma integrada por comitês de bacia hidrográfica.',
    keyProvisions: [
      'Sustenta a governança das bacias Amazônica, Tocantins–Araguaia, São Francisco, Paraná, Paraguai e Uruguai.',
      'Exige compatibilização entre eclusas de navegação, barragens hidrelétricas e conservação ambiental.',
      'Protege aquíferos estratégicos como o Guarani e Alter do Chão.'
    ],
    linkedCorridors: ['br-riv-amazonas', 'br-riv-sao-francisco', 'br-riv-tiete-parana', 'br-riv-paraguai'],
    officialUrl: 'https://www.gov.br/ana'
  },
  {
    id: 'br-plan-rotas-mpo',
    code: 'Portaria MPO · 5 Rotas Sul-Americanas',
    title: 'Programa Rotas de Integração Sul-Americana (190 Projetos)',
    countryCode: 'BR',
    category: 'PLANO_OFICIAL',
    authority: 'Ministério do Planejamento e Orçamento (MPO / SEAI) / Itamaraty',
    year: '2024–2026',
    scope: 'Integração Internacional',
    summary: 'Programa federal que mapeia 190 projetos de infraestrutura (rodovias, ferrovias, hidrovias, portos e pontes) financiados por BNDES (US$ 3 bi), BID, CAF e Fonplata (US$ 7 bi) para integrar as 27 UFs do Brasil aos países vizinhos e ao Pacífico.',
    keyProvisions: [
      'Rota 1 (Ilha das Guianas): RR, AM, PA e AP ↔ Guiana, Suriname, Guiana Francesa e Venezuela.',
      'Rota 2 (Amazônica): AM ↔ Colômbia, Peru e Equador (eixo hidro-multimodal até Manta/Iquitos).',
      'Rota 3 (Quadrante Rondon): AC, RO e MT ↔ Bolívia, Peru e Norte do Chile (Nodo Bioceânico Central).',
      'Rota 4 (Bioceânica de Capricórnio): MS, PR e SC ↔ Paraguai e Argentina → Antofagasta/Iquique (CL).',
      'Rota 5 (Bioceânica do Sul): SC e RS ↔ Uruguai, Argentina e Sul do Chile.'
    ],
    linkedCorridors: [
      'br-bio-santos-chile',
      'br-bio-central-peru-chancay',
      'br-bio-cfbi-bolivia',
      'br-intl-guianas',
      'br-intl-amazonica-manta',
      'br-fut-fns-sul-riogrande'
    ],
    officialUrl: 'https://www.gov.br/planejamento'
  },
  {
    id: 'br-plan-bio-chancay',
    code: 'Memorando BR–China / EF-354 (Chancay)',
    title: 'Ferrovia Bioceânica Brasil–Peru (Atlântico ↔ Porto de Chancay)',
    countryCode: 'BR',
    category: 'INTEGRACAO_CONTINENTAL',
    authority: 'Ministério dos Transportes / Infra S.A. / CREPRI (China) / Peru',
    year: '2024–2026',
    scope: 'Integração Internacional',
    summary: 'Proposta oficial e memorando de estudos de viabilidade técnica unindo FIOL (Ilhéus/BA) + FICO (Mara Rosa/GO → Lucas do Rio Verde/MT) ao prolongamento da EF-354 por RO e AC até o megaporto de águas profundas de Chancay (Peru).',
    keyProvisions: [
      'Prevê saída direta de grãos, carnes e minérios brasileiros para a Ásia reduzindo em ~10–12 dias a viagem marítima.',
      'Integra-se ao eixo FICO–FIOL, permitindo escoamento bidirecional entre Oceano Atlântico (BA/SP) e Pacífico (PE).',
      'Avalia traçados e túneis transandinos sob cooperação técnica Brasil–Peru–China (em fase de estudos de engenharia e viabilidade socioambiental).'
    ],
    linkedCorridors: ['br-fut-fiol-fico', 'br-bio-central-peru-chancay'],
    officialUrl: 'https://www.infrasa.gov.br'
  },
  {
    id: 'br-plan-cfbi-bolivia',
    code: 'CFBI / Declaração de Cochabamba',
    title: 'Corredor Ferroviário Bioceânico Central (BR ↔ Bolívia ↔ PE/CL)',
    countryCode: 'BR',
    category: 'INTEGRACAO_CONTINENTAL',
    authority: 'Governos do Brasil, Bolívia, Peru e Paraguai (IIRSA / COSIPLAN)',
    year: 'Proposta Contínua',
    scope: 'Integração Internacional',
    summary: 'Proposta multilateral de ferrovia central interligando o Porto de Santos (SP) e Corumbá (MS) através de Santa Cruz de la Sierra e Cochabamba (Bolívia) até os portos de Ilo/Matarani (Peru) ou Arica (Chile).',
    keyProvisions: [
      'Aproveita parte da malha ferroviária existente em São Paulo, Mato Grosso do Sul e leste boliviano.',
      'Enfrenta o desafio técnico da travessia andina e da unificação de bitolas ferroviárias entre Brasil e Bolívia.',
      'Complementa o Corredor Bioceânico de Capricórnio com opção ferroviária para cargas pesadas e minérios.'
    ],
    linkedCorridors: ['br-bio-cfbi-bolivia', 'br-rail-malha-paulista'],
    officialUrl: 'https://www.gov.br/mre'
  },
  {
    id: 'br-plan-capricornio',
    code: 'Declaração de Assunção / Ponte Bioceânica',
    title: 'Rota Bioceânica de Capricórnio (Porto Murtinho–Carmelo Peralta)',
    countryCode: 'BR',
    category: 'INTEGRACAO_CONTINENTAL',
    authority: 'Brasil, Paraguai, Argentina e Chile / DNIT / Itaipu',
    year: '2021–2026',
    scope: 'Integração Internacional',
    summary: 'Rota bioceânica mais avançada em obras físicas: une Mato Grosso do Sul (e conexões ferroviárias a Santos/PR) aos portos chilenos de Antofagasta, Mejillones e Iquique via Chaco paraguaio, Salta/Jujuy e Passo de Jama nos Andes.',
    keyProvisions: [
      'Construção da ponte internacional estaiada sobre o Rio Paraguai entre Porto Murtinho (MS) e Carmelo Peralta (PY).',
      'Encurta em cerca de 8.000 km a rota marítima do Centro-Oeste brasileiro até os mercados asiáticos.',
      'Inclui harmonização aduaneira integrada e controles fronteiriços unificados nos quatro países.'
    ],
    linkedCorridors: ['br-bio-santos-chile', 'br-riv-paraguai'],
    officialUrl: 'https://www.gov.br/dnit'
  },
  {
    id: 'br-plan-pnih',
    code: 'PNIH & PGO Hidroviário (ANTAQ)',
    title: 'Plano Nacional de Integração Hidroviária & Outorgas Federais',
    countryCode: 'BR',
    category: 'PLANO_OFICIAL',
    authority: 'ANTAQ / DNIT / Ministério de Portos e Aeroportos / UFSC',
    year: '2013–2030',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Diagnóstico macroestratégico oficial que analisa todas as grandes bacias brasileiras e projeta canais de transposição, eclusas, derrocamentos (como o Pedral do Lourenço no Tocantins) e concessões hidroviárias.',
    keyProvisions: [
      'Prioriza a integração da Bacia do Amazonas (Madeira, Tapajós, Solimões) com o Arco Norte e o Tocantins–Araguaia.',
      'Mapeia a dragagem e sinalização da Lagoa dos Patos e Lagoa Mirim até o Porto de Rio Grande (RS) e Uruguai.',
      'Estuda corredores interbacias (Madeira–Guaporé ↔ Paraguai e Tocantins–Araguaia ↔ São Francisco / Paraná).'
    ],
    linkedCorridors: [
      'br-riv-amazonas',
      'br-riv-madeira',
      'br-riv-tapajos',
      'br-riv-tocantins-araguaia',
      'br-riv-sao-francisco',
      'br-riv-lagoa-patos-mirim',
      'br-int-amz-prata',
      'br-int-toc-sf',
      'br-int-toc-parana'
    ],
    officialUrl: 'https://www.gov.br/antaq'
  },
  {
    id: 'br-plan-pnl',
    code: 'PNL 2035 & Novo PAC',
    title: 'Plano Nacional de Logística 2035 & Nova Ferroeste (EF-484)',
    countryCode: 'BR',
    category: 'PLANO_OFICIAL',
    authority: 'Ministério dos Transportes / Infra S.A. / Governo do Paraná',
    year: '2023–2035',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Planejamento oficial de longo prazo para elevar a matriz ferroviária e hidroviária do Brasil, priorizando FIOL, FICO, Transnordestina, Nova Ferroeste (Maracaju MS → Paranaguá PR, ramais Foz e Chapecó) e extensão ao Rio Grande do Sul.',
    keyProvisions: [
      'Nova Ferroeste (EF-484): 1.567 km ligando MS, PR e SC, com proposta gaúcha de extensão Chapecó → Passo Fundo → Rio Grande.',
      'Conecta-se à Hidrovia Paraguai–Paraná e ao futuro ramal para o Paraguai e Argentina via Foz do Iguaçu.',
      'Consolida o derrocamento do Pedral do Lourenço e as eclusas de Tucuruí e do Tietê–Paraná.'
    ],
    linkedCorridors: ['br-fut-fiol-fico', 'br-fut-transnordestina', 'br-fut-nova-ferroeste', 'br-fut-fns-sul-riogrande'],
    officialUrl: 'https://www.infrasa.gov.br'
  },
  {
    id: 'br-gov-sgb-anm',
    code: 'SGB/CPRM & ANM',
    title: 'Serviço Geológico do Brasil & Agência Nacional de Mineração',
    countryCode: 'BR',
    category: 'AGENCIA_OFICIAL',
    authority: 'Ministério de Minas e Energia (MME)',
    year: 'Contínuo',
    scope: 'Minerais Críticos & Água',
    summary: 'Portais oficiais com mapas geológicos, inventário de depósitos de terras raras, lítio, nióbio, cobre e ferro, além de base hidrogeológica nacional (SIAGAS).',
    keyProvisions: [
      'Mapeamento oficial de minerais críticos para transição energética (GeoSGB).',
      'Anuário Mineral Brasileiro e outorgas georreferenciadas (SIGMINE / ANM).',
      'Monitoramento de aquíferos estratégicos em todo o território nacional.'
    ],
    linkedCorridors: ['br-rail-efc', 'br-rail-efvm'],
    officialUrl: 'https://www.gov.br/sgb'
  },
  {
    id: 'br-acad-carajas-etr',
    code: 'USP / UFMG / UFPA / UnB',
    title: 'Pesquisa Acadêmica Brasileira: Minerais Críticos & Terras Raras',
    countryCode: 'BR',
    category: 'PESQUISA_ACADEMICA',
    authority: 'USP/IGc, UFMG, UFPA e Universidade de Brasília (UnB)',
    year: '2020–2025',
    scope: 'Minerais Críticos & Água',
    summary: 'Estudos geológicos revisados por pares sobre metalogênese de Carajás, carbonatitos de Araxá/Catalão, argilas iônicas de Serra Verde (GO) e lítio do Jequitinhonha (MG).',
    keyProvisions: [
      'Identifica o potencial brasileiro como 2ª maior reserva mundial de terras raras e líder absoluto em nióbio.',
      'Documenta rotas de beneficiamento de espodumênio no Orógeno Araçuaí (MG).',
      'Integra dados isotópicos e geofísicos em cooperação com o Serviço Geológico do Brasil.'
    ],
    linkedCorridors: ['br-rail-efc', 'br-rail-efvm', 'br-rail-fns'],
    officialUrl: 'https://www.gov.br/mme',
    citation: 'USP/IGc & UnB — Séries de Metalogênese e Minerais Críticos do Brasil (2020–2025)'
  },
  {
    id: 'br-acad-esalq-coppe',
    code: 'USP/ESALQ-LOG, COPPE/UFRJ & UFMS',
    title: 'Pesquisa Logística: Intermodalidade, Bioceânico & Interligação de Bacias',
    countryCode: 'BR',
    category: 'PESQUISA_ACADEMICA',
    authority: 'ESALQ/USP, COPPE/UFRJ, UFSC & UFMS (Observatório Bioceânico)',
    year: '2021–2025',
    scope: 'Multimodal (Rios + Ferrovias)',
    summary: 'Modelagem econômica, hidrológica e ambiental comparando frete e emissões de CO₂ entre modais rodoviário, ferroviário e hidroviário no Brasil, incluindo os corredores bioceânicos para o Pacífico e a transposição conceitual Amazonas–Prata.',
    keyProvisions: [
      'Demonstra redução de 40–60% nas emissões por tonelada-quilômetro na migração rodovia → ferrovia/hidrovia.',
      'Avalia a viabilidade socioambiental e os desníveis topográficos para interligar Madeira–Guaporé ao Paraguai (Canal da Serra de Santa Bárbara).',
      'Mapeia a competitividade do Corredor Bioceânico de Capricórnio e do megaporto de Chancay.'
    ],
    linkedCorridors: [
      'br-riv-tiete-parana',
      'br-riv-tapajos',
      'br-bio-santos-chile',
      'br-bio-central-peru-chancay',
      'br-int-amz-prata'
    ],
    officialUrl: 'https://www.gov.br/antaq',
    citation: 'ESALQ-LOG/USP, COPPE/UFRJ, UFSC/LabTrans & UFMS — Estudos de Integração Intermodal e Bioceânica (2021–2025)'
  },
  {
    id: 'br-plan-snhn-brrios',
    code: 'SNHN / Programa "BR dos Rios"',
    title: 'Secretaria Nacional de Hidrovias e Navegação & Plano Hidroviário 2050',
    countryCode: 'BR',
    category: 'PLANO_OFICIAL',
    authority: 'Ministério de Portos e Aeroportos (MPor / SNHN)',
    year: '2024–2050',
    scope: 'Hidrovias & Cabotagem',
    summary: 'Órgão federal criado para estruturar concessões, dragagens contínuas e o Plano Setorial Hidroviário 2050, integrando rios da Amazônia, Tocantins–Araguaia, Madeira, Tapajós, São Francisco, Paraná–Paraguai e Lagoa dos Patos/Mirim.',
    keyProvisions: [
      'Coordena o Plano Geral de Outorgas Hidroviário (PGO) e o programa BR dos Rios para ampliar a carga fluvial.',
      'Prevê mitigação de secas severas na Amazônia e operação regular de eclusas (Tucuruí e Lagoa Mirim/São Gonçalo).',
      'Articula a cooperação fluvial binacional com o Uruguai (Lagoa Mirim) e estudos de longo prazo com o Orinoco.'
    ],
    linkedCorridors: ['br-riv-amazonas', 'br-riv-madeira', 'br-riv-tocantins-araguaia', 'br-riv-lagoa-patos-mirim', 'br-riv-negro-casiquiare'],
    officialUrl: 'https://www.gov.br/portos-e-aeroportos'
  },
  {
    id: 'br-plan-ferrograo-fca',
    code: 'EF-170 (Ferrogrão) & Renovação FCA',
    title: 'Ferrogrão (Sinop–Miritituba) & Malha Centro-Leste (FCA)',
    countryCode: 'BR',
    category: 'PLANO_OFICIAL',
    authority: 'ANTT / Infra S.A. / TCU',
    year: '2023–2030',
    scope: 'Ferrovias',
    summary: 'Reúne os dois maiores vetores internos de carga ferroviária: a implantação da Ferrogrão (933 km ligando MT ao Arco Norte no Pará) e a renovação antecipada da FCA (Malha Centro-Leste conectando DF/GO/MG/BA/ES/RJ).',
    keyProvisions: [
      'Ferrogrão (EF-170): reduz a dependência da BR-163 conectando diretamente Sinop (MT) às barcaças do Tapajós.',
      'FCA (7.220 km): conecta-se ao eixo FICO–FIOL ampliando o escoamento entre o Cerrado e os portos atlânticos.',
      'Readequações de traçado da EF-170 buscam conciliar viabilidade econômica, jurídica (STF) e socioambiental.'
    ],
    linkedCorridors: ['br-fut-ferrograo', 'br-rail-fca-centro-leste', 'br-riv-tapajos'],
    officialUrl: 'https://www.gov.br/antt'
  },
  {
    id: 'br-intl-conections-all-sa',
    code: 'Mercosul / Ferrovia Central UY / Casiquiare',
    title: 'Integração Ferro-Hidroviária com Todos os Países da América do Sul',
    countryCode: 'BR',
    category: 'INTEGRACAO_CONTINENTAL',
    authority: 'Itamaraty / CAF / IPEA / ANTT / Mercosul',
    year: 'Contínuo',
    scope: 'Integração Internacional',
    summary: 'Conjunto de tratados e propostas de interconexão física cobrindo Uruguai (Ferrovia Central / Rivera), Argentina (Uruguaiana–Mendoza–Chile), Paraguai (Foz–Assunção), Colômbia (Letícia–Bogotá), Venezuela (Pacaraima e Canal do Casiquiare), Guiana e Suriname.',
    keyProvisions: [
      'Uruguai: conexão Santana do Livramento/Cacequi à modernizada Ferrovia Central (bitola 1.435 mm até Montevidéu).',
      'Argentina & Chile: eixo sul Uruguaiana–Paso de los Libres–Rosário–Mendoza–Valparaíso complementando Capricórnio.',
      'Norte (IPEA/MPO): Canal natural do Casiquiare (Rio Negro ↔ Orinoco) e Arco das Guianas (Amapá/RR ↔ Georgetown/Paramaribo).'
    ],
    linkedCorridors: [
      'br-intl-uruguai-central',
      'br-intl-argentina-uruguaiana',
      'br-intl-paraguai-este',
      'br-intl-colombia-amazonica',
      'br-intl-venezuela-orinoco',
      'br-intl-arco-guianas-amapa',
      'br-riv-negro-casiquiare'
    ],
    officialUrl: 'https://www.ipea.gov.br'
  },
  {
    id: 'br-scifi-ia-hidrovias-sulamericanas',
    code: 'SCI-FI IA · Hidrovias BR → América do Sul',
    title: 'Análise Geográfica: Por que existem as Hidrovias Trans-Sul-Americana e Huancabamba (Sci-Fi IA)',
    countryCode: 'BR',
    category: 'SCIFI_IA_CONCEITO',
    authority: 'Síntese Geográfica Continental (Base: SNV 12.379, PNIH/ANTAQ & Bacias Neotropicais)',
    year: 'Conceito Prospectivo 2050+',
    scope: 'Sci-Fi IA · Solução Continental',
    summary: 'Criadas pela análise orográfica e hidrológica da América do Sul: apenas dois pontos físicos permitem unir bacias sem cruzar os altos Andes. No eixo Norte–Sul, o Canal natural do Casiquiare já liga Orinoco ao Amazonas e a Serra de Santa Bárbara (MT/Bolívia) separa Guaporé e Paraguai por menos de 20 km e desnível moderado. No eixo Leste–Oeste, a Depressão de Huancabamba (2.145 m no norte do Peru) é a garganta mais baixa dos Andes entre o Alto Marañón e o Pacífico.',
    keyProvisions: [
      'Existência Geográfica (SF-HID-SA-NS): Unifica Caribe/Orinoco, Amazonas, Madeira–Guaporé e Paraná–Prata em 7.850 km contínuos, expandindo estudos reais do SNV (Lei 12.379) e do PNIH com eclusas automatizadas de múltiplos estágios.',
      'Existência Geográfica (SF-HID-AMZ-PAC): Aproveita o afundamento tectônico de Huancabamba para conceber um túnel-aqueduto subandino pressurizado ligando Manaus/Iquitos aos portos pacíficos de Bayóvar (PE) e Manta (EC).',
      'Motivo da Legenda "Sci-Fi IA": Exige engenharia hidráulica de elevação extrema (acima de 2.000 m nos Andes), proteção ambiental integral de zonas inundáveis do Pantanal/Amazônia e tratados supranacionais de gestão hídrica ainda inexistentes.'
    ],
    linkedCorridors: ['scifi-br-hid-pan-sulamericana', 'scifi-br-hid-transandina-putumayo', 'br-int-amz-prata', 'br-riv-negro-casiquiare'],
    officialUrl: 'https://www.gov.br/antaq'
  },
  {
    id: 'br-scifi-ia-malhas-ferreas-sulamericanas',
    code: 'SCI-FI IA · Malhas Férreas BR → América do Sul/Panamá',
    title: 'Análise Geográfica: Por que existem a Dorsal Continental e o Supercorredor Lítio–Andes (Sci-Fi IA)',
    countryCode: 'BR',
    category: 'SCIFI_IA_CONCEITO',
    authority: 'Síntese Geográfica Continental (Base: Lei 14.273, MPO 5 Rotas, CFBI & IIRSA/COSIPLAN)',
    year: 'Conceito Prospectivo 2050+',
    scope: 'Sci-Fi IA · Solução Continental',
    summary: 'Projetadas para superar duas fraturas continentais reais: o isolamento terrestre da América do Sul em relação à América Central no Tampão de Darién (floresta pantanosa sem estradas entre Colômbia e Panamá) e a fragmentação de bitolas/altitude entre o Planalto Central brasileiro, o Triângulo do Lítio (Bolívia–Argentina–Chile) e o megaporto de Chancay no Pacífico.',
    keyProvisions: [
      'Existência Geográfica (SF-FER-DORSAL-SA): Traça uma espinha férrea contínua de Rio Grande (RS) a Boa Vista (RR) cruzando Venezuela e Colômbia até o Canal do Panamá via viaduto ferroviário elevado ecológico sobre o Darién, evitando desmatamento rodoviário.',
      'Existência Geográfica (SF-FER-LITIO-SA): Conecta os polos brasileiros de nióbio e terras raras (Araxá/MG e Catalão) diretamente aos salares de Uyuni (BO), Jujuy (AR) e Atacama (CL) rumo a Chancay (PE), formando uma cadeia continental de transição energética.',
      'Motivo da Legenda "Sci-Fi IA": Demandaria túneis geotérmicos profundos sob a Cordilheira dos Andes acima de 3.800 m, unificação continental de bitola e energia ferroviária entre 8 países e neutralidade ecológica absoluta na reserva de Darién.'
    ],
    linkedCorridors: ['scifi-br-rail-dorsalandina-panam', 'scifi-br-rail-triangulo-litio-andino', 'br-bio-cfbi-bolivia', 'br-bio-central-peru-chancay'],
    officialUrl: 'https://www.gov.br/planejamento'
  }
];
