import { GeoCorridor, StrategicNode } from '../types';

/**
 * CORREDORES MULTIMODAIS DO BRASIL & INTEGRAÇÃO ATLÂNTICO ↔ PACÍFICO
 * Coordenadas fluviais alinhadas aos meandros reais do Natural Earth 10m (precisão ~85–90%+).
 * Inclui todas as grandes bacias (Amazônia até Lagoa dos Patos/Rio Grande), propostas de
 * interligação entre bacias, malha ferroviária atual, projetos futuros (FICO/FIOL, Nova Ferroeste,
 * extensão Sul FNS) e os 3 grandes corredores ferroviários/bioceânicos Atlântico ↔ Pacífico,
 * além das rotas marítimas globais e de entrada/saída do Porto de Santos e Amazônia–México–Pacífico.
 */
export const BRAZIL_AND_GLOBAL_CORRIDORS: GeoCorridor[] = [
  /* ======================= HIDROVIAS REAIS DO BRASIL (ALINHADAS A NE 10m) ======================= */
  {
    id: 'br-riv-amazonas',
    name: 'Hidrovia Solimões–Amazonas (Tabatinga → Manaus → Macapá / Vila do Conde)',
    shortCode: 'HID-AMZ',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 3100,
    statesOrCountries: ['Peru', 'Colômbia', 'AM', 'PA', 'AP'],
    cargoProfile: 'Grãos, combustíveis, eletrônicos (ZFM), bauxita, celulose e navios oceânicos',
    legalBasis: 'ANTAQ / DNIT / Marinha (DHN) / PNIH',
    description: 'Principal artéria fluvial da América do Sul, conectando a tríplice fronteira (Tabatinga/Letícia) e Manaus com calado oceânico ao Atlântico Norte (Santarém, Vila do Conde e Macapá/Santana).',
    coordinates: [
      [-69.94, -4.23],
      [-68.92, -3.50],
      [-67.85, -3.12],
      [-66.08, -2.53],
      [-64.72, -3.32],
      [-63.10, -3.92],
      [-61.48, -3.72],
      [-60.02, -3.13],
      [-58.71, -3.34],
      [-57.58, -2.58],
      [-56.73, -2.63],
      [-55.51, -1.91],
      [-54.68, -2.41],
      [-53.20, -1.98],
      [-52.10, -1.10],
      [-51.07, 0.03],
      [-49.55, -0.95],
      [-48.75, -1.55]
    ]
  },
  {
    id: 'br-riv-madeira',
    name: 'Hidrovia do Rio Madeira–Guaporé (Porto Velho → Itacoatiara / AM)',
    shortCode: 'HID-MAD',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 1056,
    statesOrCountries: ['RO', 'MT', 'AM', 'Bolívia'],
    cargoProfile: 'Soja, milho, combustíveis e fertilizantes (Arco Norte)',
    legalBasis: 'ANTAQ / DNIT (AHIMOC) / PNIH',
    description: 'Escoa a produção de Rondônia e do oeste de Mato Grosso por comboios de barcaças seguindo fielmente o curso do Rio Madeira até a foz no Rio Amazonas em Itacoatiara.',
    coordinates: [
      [-65.30, -9.84],
      [-65.33, -9.53],
      [-64.84, -9.54],
      [-64.59, -9.19],
      [-64.26, -9.02],
      [-63.91, -8.64],
      [-63.57, -8.48],
      [-63.21, -8.22],
      [-63.02, -7.46],
      [-62.70, -6.96],
      [-62.36, -6.72],
      [-62.23, -6.23],
      [-61.67, -5.90],
      [-61.24, -5.66],
      [-60.72, -5.33],
      [-60.21, -4.91],
      [-59.82, -4.45],
      [-59.59, -4.37],
      [-59.31, -3.99],
      [-59.09, -3.68],
      [-58.71, -3.34]
    ]
  },
  {
    id: 'br-riv-tapajos',
    name: 'Hidrovia do Tapajós–Teles Pires (Juruena → Miritituba → Santarém)',
    shortCode: 'HID-TAP',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 1040,
    statesOrCountries: ['PA', 'MT'],
    cargoProfile: 'Soja e milho do Norte de Mato Grosso (via BR-163 / ETCs)',
    legalBasis: 'ANTAQ / PNIH / Estações de Transbordo de Cargas (ETCs)',
    description: 'Eixo hidroviário estratégico do Arco Norte seguindo os meandros reais do Rio Tapajós entre Miritituba (Itaituba) e Santarém, com potencial de prolongamento pelo Teles Pires/Juruena.',
    coordinates: [
      [-58.66, -10.98],
      [-58.57, -10.56],
      [-58.35, -10.40],
      [-58.21, -9.90],
      [-58.27, -9.51],
      [-58.59, -9.36],
      [-58.66, -9.12],
      [-58.32, -8.70],
      [-58.37, -7.83],
      [-58.14, -7.34],
      [-58.44, -6.90],
      [-58.22, -6.43],
      [-57.70, -6.19],
      [-57.05, -5.49],
      [-56.71, -4.76],
      [-56.25, -4.37],
      [-55.98, -4.28],
      [-55.65, -4.01],
      [-55.42, -3.72],
      [-55.18, -3.16],
      [-55.04, -2.44],
      [-54.68, -2.41]
    ]
  },
  {
    id: 'br-riv-tocantins-araguaia',
    name: 'Hidrovia Tocantins–Araguaia (Goiás/TO → Tucuruí → Vila do Conde/PA)',
    shortCode: 'HID-TOC-ARA',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Em Construção',
    lengthKm: 2800,
    statesOrCountries: ['MT', 'GO', 'TO', 'MA', 'PA'],
    cargoProfile: 'Grãos do MATOPIBA e Centro-Oeste, minérios, bauxita e fertilizantes',
    legalBasis: 'DNIT / ANTAQ / Derrocamento do Pedral do Lourenço / Eclusa de Tucuruí',
    description: 'Espinha dorsal fluvial centro-norte acompanhando o leito real do Rio Araguaia até o encontro do Bico do Papagaio com o Rio Tocantins, passando pela eclusa de Tucuruí até o Porto de Vila do Conde (PA).',
    coordinates: [
      [-53.12, -17.86],
      [-53.02, -16.87],
      [-52.58, -16.35],
      [-51.87, -15.79],
      [-51.41, -15.00],
      [-50.98, -14.57],
      [-50.85, -14.09],
      [-50.60, -13.31],
      [-50.48, -12.88],
      [-50.61, -12.38],
      [-50.65, -11.62],
      [-50.61, -11.07],
      [-50.05, -9.32],
      [-49.57, -8.81],
      [-49.16, -7.80],
      [-49.22, -6.93],
      [-48.61, -6.44],
      [-48.43, -6.16],
      [-48.30, -5.75],
      [-48.38, -5.39],
      [-48.94, -5.30],
      [-49.40, -4.45],
      [-49.65, -3.77],
      [-49.30, -2.85],
      [-48.95, -2.05],
      [-48.75, -1.55]
    ]
  },
  {
    id: 'br-riv-sao-francisco',
    name: 'Hidrovia do Rio São Francisco (Pirapora/MG → Juazeiro/PE → Foz AL/SE)',
    shortCode: 'HID-SFR',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 1371,
    statesOrCountries: ['MG', 'BA', 'PE', 'AL', 'SE'],
    cargoProfile: 'Grãos do oeste baiano, frutas irrigadas, gipsita, sal e calcário',
    legalBasis: 'DNIT / ANTAQ / CODEVASF / PNIH',
    description: 'Rio da integração nacional unindo o norte de Minas Gerais e o oeste da Bahia ao semiárido nordestino (Ibotirama, Sobradinho, Juazeiro/Petrolina) até o Atlântico em Alagoas/Sergipe.',
    coordinates: [
      [-44.94, -17.35],
      [-44.78, -16.10],
      [-44.36, -15.48],
      [-43.80, -14.32],
      [-43.25, -12.18],
      [-42.75, -11.08],
      [-41.95, -9.85],
      [-40.82, -9.44],
      [-40.34, -9.37],
      [-40.25, -9.07],
      [-39.88, -8.82],
      [-39.36, -8.53],
      [-38.71, -8.84],
      [-38.29, -9.01],
      [-38.19, -9.42],
      [-36.98, -9.97],
      [-36.62, -10.25],
      [-36.41, -10.50]
    ]
  },
  {
    id: 'br-riv-tiete-parana',
    name: 'Hidrovia Tietê–Paraná (Pederneiras/SP → Panorama → Itaipu/PR)',
    shortCode: 'HID-TPR',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2400,
    statesOrCountries: ['SP', 'MG', 'GO', 'MS', 'PR'],
    cargoProfile: 'Grãos, açúcar, celulose, madeira, areia e fertilizantes',
    legalBasis: 'DNIT / ANTAQ / DH-SP / PNIH',
    description: 'Hidrovia interior com sistema de eclusas no Sudeste–Centro-Oeste, integrada aos terminais ferroviários da Malha Paulista em Pederneiras/SP e à fronteira sul em Itaipu.',
    coordinates: [
      [-48.77, -22.35],
      [-49.55, -21.75],
      [-50.30, -21.06],
      [-51.26, -20.65],
      [-51.65, -20.92],
      [-51.92, -21.45],
      [-52.35, -22.12],
      [-52.95, -22.70],
      [-53.65, -23.35],
      [-54.15, -24.05],
      [-54.35, -24.72],
      [-54.64, -25.43]
    ]
  },
  {
    id: 'br-riv-paraguai',
    name: 'Hidrovia Paraguai–Paraná (Cáceres/MT → Corumbá → Assunção → Rio da Prata)',
    shortCode: 'HID-PAR',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 3442,
    statesOrCountries: ['MT', 'MS', 'Bolívia', 'Paraguai', 'Argentina', 'Uruguai'],
    cargoProfile: 'Minério de ferro/manganês (Urucum), soja, celulose e combustíveis',
    legalBasis: 'Acordo de Santa Cruz de la Sierra / ANTAQ / Mercosul',
    description: 'Corredor hidroviário internacional do Cone Sul seguindo o curso real do Rio Paraguai desde Cáceres (MT) e Corumbá (MS) até o estuário do Rio da Prata (Nueva Palmira / Buenos Aires).',
    coordinates: [
      [-55.08, -14.32],
      [-56.50, -15.00],
      [-56.25, -15.49],
      [-55.88, -16.08],
      [-56.37, -16.52],
      [-56.99, -17.66],
      [-57.70, -18.91],
      [-57.31, -19.38],
      [-57.77, -19.92],
      [-57.98, -20.69],
      [-57.86, -20.83],
      [-57.99, -22.06],
      [-57.79, -22.86],
      [-57.45, -23.57],
      [-57.16, -24.12],
      [-57.20, -24.98],
      [-57.56, -25.44],
      [-57.87, -26.01],
      [-58.65, -27.16],
      [-58.61, -27.32],
      [-59.25, -29.40],
      [-60.65, -32.95],
      [-58.42, -33.87]
    ]
  },
  {
    id: 'br-riv-uruguai-sul',
    name: 'Hidrovia do Rio Uruguai (SC/RS → Uruguaiana → Nueva Palmira / Prata)',
    shortCode: 'HID-URU',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 1600,
    statesOrCountries: ['SC', 'RS', 'Argentina', 'Uruguai'],
    cargoProfile: 'Grãos, arroz, madeira, celulose e integração do Cone Sul',
    legalBasis: 'PNIH / Tratado do Rio Uruguai / Mercosul',
    description: 'Segue o leito real do Rio Uruguai pela fronteira oeste de Santa Catarina e Rio Grande do Sul com Argentina e Uruguai até o estuário do Rio da Prata.',
    coordinates: [
      [-49.74, -28.51],
      [-51.08, -27.82],
      [-51.68, -27.48],
      [-52.27, -27.24],
      [-52.87, -27.16],
      [-53.37, -27.07],
      [-54.18, -27.24],
      [-54.81, -27.53],
      [-55.32, -27.92],
      [-55.77, -28.23],
      [-55.90, -28.47],
      [-56.43, -29.07],
      [-57.10, -29.75],
      [-57.33, -29.98],
      [-57.65, -30.33],
      [-57.80, -30.87],
      [-57.98, -31.60],
      [-58.20, -32.45],
      [-58.42, -33.87]
    ]
  },
  {
    id: 'br-riv-lagoa-patos-mirim',
    name: 'Hidrovia do Sul — Jacuí / Lagoa dos Patos / Lagoa Mirim → Porto de Rio Grande',
    shortCode: 'HID-SUL-PAT',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 690,
    statesOrCountries: ['RS', 'Uruguai'],
    cargoProfile: 'Arroz, soja, trigo, celulose, fertilizantes e contêineres',
    legalBasis: 'ANTAQ / DNIT / Hidrovia Brasil–Uruguai (Lagoa Mirim)',
    description: 'Principal hidrovia do extremo sul brasileiro conectando Porto Alegre/Jacuí e o Uruguai (Lagoa Mirim / Canal São Gonçalo) ao porto marítimo de águas profundas de Rio Grande (RS).',
    coordinates: [
      [-53.20, -29.95],
      [-52.42, -29.99],
      [-51.80, -29.96],
      [-51.23, -30.03],
      [-51.18, -30.45],
      [-51.50, -30.92],
      [-51.85, -31.42],
      [-52.10, -32.04],
      [-52.58, -32.25],
      [-52.95, -32.72],
      [-53.25, -33.15],
      [-53.55, -33.48]
    ]
  },
  {
    id: 'br-riv-negro-casiquiare',
    name: 'Integração Fluvial Rio Negro ↔ Canal do Casiquiare ↔ Rio Orinoco (BR ↔ VE)',
    shortCode: 'HID-CASIQ',
    countryScope: 'BR',
    category: 'river_navigable',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 2150,
    statesOrCountries: ['AM', 'RR', 'Venezuela (Orinoco / Ciudad Guayana)'],
    cargoProfile: 'Estudo conceitual de conexão fluvial natural entre Bacia Amazônica e Bacia do Orinoco',
    legalBasis: 'Estudos IPEA / IIRSA–COSIPLAN / Rota 1 e 2 MPO',
    description: 'Bifurcação natural única no planeta (Canal do Casiquiare) que conecta o Alto Rio Negro (Manaus/São Gabriel da Cachoeira) ao Rio Orinoco até o Atlântico Norte na Venezuela.',
    coordinates: [
      [-60.02, -3.13],
      [-61.18, -1.95],
      [-62.90, -0.45],
      [-64.85, -0.42],
      [-66.35, -0.15],
      [-67.08, 0.90],
      [-66.95, 2.02],
      [-65.85, 3.16],
      [-67.62, 4.02],
      [-67.65, 5.65],
      [-66.92, 7.65],
      [-63.54, 8.13],
      [-62.65, 8.35],
      [-60.85, 8.95]
    ]
  },

  /* ======================= INTERLIGAÇÕES DE BACIAS (PROPOSTAS E ESTUDOS OFICIAIS) ======================= */
  {
    id: 'br-int-amz-prata',
    name: 'Interligação Amazônia ↔ Prata (Madeira–Guaporé / Canal Serra de Santa Bárbara → Paraguai)',
    shortCode: 'INT-AMZ-PRATA',
    countryScope: 'BR',
    category: 'intermodal_axis',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 720,
    statesOrCountries: ['RO', 'MT', 'Bolívia'],
    cargoProfile: 'Eixo conceitual Norte–Sul unindo a foz Amazônica ao estuário do Rio da Prata',
    legalBasis: 'Lei 12.379/2011 (SNV) / Estudos DNIT & PNIH (ANTAQ)',
    description: 'Proposta histórica de transposição/integração multimodal entre as bacias do Guaporé/Madeira (Amazônica) e do Alto Paraguai (Platina) atravessando a região da Serra de Santa Bárbara (MT).',
    coordinates: [
      [-64.26, -9.02],
      [-62.95, -11.95],
      [-60.65, -13.65],
      [-59.45, -15.05],
      [-58.42, -15.65],
      [-57.69, -16.07],
      [-56.99, -17.66]
    ]
  },
  {
    id: 'br-int-tapajos-paraguai',
    name: 'Interligação Tapajós / Teles Pires ↔ Bacia do Paraguai (Corredor MT)',
    shortCode: 'INT-TAP-PAR',
    countryScope: 'BR',
    category: 'intermodal_axis',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 590,
    statesOrCountries: ['MT'],
    cargoProfile: 'Conexão ferro-hidroviária entre o Arco Norte (Tapajós) e o eixo Platino',
    legalBasis: 'PNIH (ANTAQ) / PNL 2035 (Infra S.A.)',
    description: 'Articulação multimodal interligando os rios Teles Pires/Juruena (cabeceiras da Bacia do Tapajós) ao Alto Paraguai em Diamantino/Cáceres (MT).',
    coordinates: [
      [-58.66, -10.98],
      [-57.82, -12.35],
      [-56.75, -13.55],
      [-56.44, -14.41],
      [-56.50, -15.00]
    ]
  },
  {
    id: 'br-int-toc-sf',
    name: 'Interligação Tocantins–Araguaia ↔ Bacia do São Francisco (Eixo Centro–Nordeste)',
    shortCode: 'INT-TOC-SFR',
    countryScope: 'BR',
    category: 'intermodal_axis',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 640,
    statesOrCountries: ['TO', 'GO', 'BA'],
    cargoProfile: 'Integração transversal hidro-ferroviária ligando Norte/Centro-Oeste ao Nordeste',
    legalBasis: 'Lei 12.379/2011 (SNV) / PNIH (ANTAQ)',
    description: 'Eixo horizontal interligando a Hidrovia do Tocantins (Peixe/Palmas) à Hidrovia do São Francisco (Barreiras/Ibotirama, BA), criando conexão contínua entre o Arco Norte e o rio da integração nordestina.',
    coordinates: [
      [-48.46, -10.51],
      [-47.15, -11.35],
      [-45.80, -11.82],
      [-44.99, -12.15],
      [-43.22, -12.18]
    ]
  },
  {
    id: 'br-int-toc-parana',
    name: 'Interligação Araguaia–Tocantins ↔ Bacia do Paraná (Eixo GO–MG–SP)',
    shortCode: 'INT-TOC-PRN',
    countryScope: 'BR',
    category: 'intermodal_axis',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 540,
    statesOrCountries: ['GO', 'MG', 'MS'],
    cargoProfile: 'Ponte multimodal Norte–Sul entre o Tocantins–Araguaia e a Hidrovia Tietê–Paraná',
    legalBasis: 'PNIH (ANTAQ) / Ferrovia Norte–Sul (EF-151)',
    description: 'Liga a calha do Rio Araguaia/Tocantins através de Goiás ao reservatório de São Simão/Paranaíba na Bacia do Paraná, conectando a Amazônia ao Sudeste e Sul do Brasil.',
    coordinates: [
      [-51.41, -15.00],
      [-50.45, -16.65],
      [-50.45, -17.79],
      [-50.55, -19.01],
      [-51.26, -20.65]
    ]
  },
  {
    id: 'br-int-prata-patos',
    name: 'Interligação Bacia do Uruguai / Paraná ↔ Lagoa dos Patos (Porto de Rio Grande)',
    shortCode: 'INT-URU-PAT',
    countryScope: 'BR',
    category: 'intermodal_axis',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 410,
    statesOrCountries: ['RS', 'Uruguai'],
    cargoProfile: 'Acesso direto de cargas do Mercosul e do Rio Uruguai ao Porto de Rio Grande',
    legalBasis: 'MPO Rota 5 (Bioceânica do Sul) / PNIH (ANTAQ)',
    description: 'Conexão multimodal leste–oeste através do Rio Ibicuí e do eixo Santa Maria–Cachoeira do Sul ligando a Hidrovia do Uruguai diretamente ao sistema Jacuí–Lagoa dos Patos–Rio Grande.',
    coordinates: [
      [-56.43, -29.07],
      [-55.25, -29.55],
      [-53.81, -29.69],
      [-53.20, -29.95],
      [-52.42, -29.99]
    ]
  },

  /* ======================= FERROVIAS OPERACIONAIS DO BRASIL ======================= */
  {
    id: 'br-rail-efc',
    name: 'Estrada de Ferro Carajás (EFC — Parauapebas → Ponta da Madeira/Itaqui)',
    shortCode: 'EF-315',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 892,
    statesOrCountries: ['PA', 'MA'],
    cargoProfile: 'Minério de ferro de alto teor, cobre, grãos e passageiros',
    legalBasis: 'ANTT / Concessão Vale S.A.',
    description: 'Ferrovia de bitola larga de altíssima eficiência ligando a Província Mineral de Carajás (Parauapebas/Canaã) ao Terminal de Ponta da Madeira / Porto do Itaqui (MA).',
    coordinates: [
      [-50.17, -6.07],
      [-49.12, -5.37],
      [-47.50, -4.95],
      [-45.55, -3.70],
      [-44.36, -2.57]
    ]
  },
  {
    id: 'br-rail-fns',
    name: 'Ferrovia Norte–Sul (EF-151 — Açailândia/MA → Estrela d’Oeste/SP)',
    shortCode: 'EF-151',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 2257,
    statesOrCountries: ['MA', 'TO', 'GO', 'MG', 'SP'],
    cargoProfile: 'Soja, milho, farelo, combustíveis, fertilizantes e contêineres',
    legalBasis: 'ANTT / Infra S.A. (Rumo / VLI)',
    description: 'Espinha dorsal ferroviária vertical do Brasil, conectando a EFC (Porto do Itaqui) à Malha Paulista (Porto de Santos).',
    coordinates: [
      [-47.50, -4.95],
      [-47.95, -7.20],
      [-48.35, -10.30],
      [-48.95, -14.01],
      [-48.95, -16.32],
      [-50.45, -17.79],
      [-50.94, -20.28]
    ]
  },
  {
    id: 'br-rail-efvm',
    name: 'Estrada de Ferro Vitória a Minas (EFVM)',
    shortCode: 'EF-262',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 905,
    statesOrCountries: ['MG', 'ES'],
    cargoProfile: 'Minério de ferro, aço, celulose e passageiros diários',
    legalBasis: 'ANTT / Concessão Vale S.A.',
    description: 'Integra o Quadrilátero Ferrífero (Itabira/Belo Horizonte) ao Complexo Portuário de Tubarão/Vitória (ES) no Atlântico Sul.',
    coordinates: [
      [-43.94, -19.92],
      [-43.22, -19.62],
      [-42.55, -19.47],
      [-41.94, -18.85],
      [-40.25, -20.29]
    ]
  },
  {
    id: 'br-rail-malha-paulista',
    name: 'Malha Paulista & Ferronorte (Rondonópolis/MT → Porto de Santos/SP)',
    shortCode: 'RUMO-SP',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 1989,
    statesOrCountries: ['MT', 'MS', 'SP'],
    cargoProfile: 'Soja, milho, açúcar, celulose e combustíveis',
    legalBasis: 'ANTT / Renovação Antecipada Rumo',
    description: 'Corredor de exportação ferroviária de maior volume agrícola do Brasil, ligando Mato Grosso diretamente ao Porto de Santos.',
    coordinates: [
      [-54.63, -16.47],
      [-53.20, -17.85],
      [-52.20, -18.90],
      [-51.69, -20.78],
      [-49.37, -20.81],
      [-47.06, -22.90],
      [-46.33, -23.96]
    ]
  },
  {
    id: 'br-rail-mrs',
    name: 'Corredor Ferroviário MRS (MG → Itaguaí/RJ → Santos/SP)',
    shortCode: 'MRS-SE',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'COASTAL',
    status: 'Operacional',
    lengthKm: 1643,
    statesOrCountries: ['MG', 'RJ', 'SP'],
    cargoProfile: 'Minério de ferro, siderurgia, contêineres e cimento',
    legalBasis: 'ANTT / Renovação MRS Logística',
    description: 'Conecta o Quadrilátero Ferrífero (MG) aos portos de Itaguaí/Sepetiba (RJ), Rio de Janeiro e Santos (SP).',
    coordinates: [
      [-43.86, -20.50],
      [-43.35, -21.76],
      [-43.78, -22.92],
      [-45.45, -22.90],
      [-46.33, -23.96]
    ]
  },
  {
    id: 'br-rail-fca-centro-leste',
    name: 'Malha Centro-Leste / FCA (Brasília/DF · GO · MG · BA · ES · RJ)',
    shortCode: 'FCA-CL',
    countryScope: 'BR',
    category: 'rail_current',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 7220,
    statesOrCountries: ['DF', 'GO', 'MG', 'BA', 'SE', 'ES', 'RJ', 'SP'],
    cargoProfile: 'Grãos, fertilizantes, cimento, derivados de petróleo, minério e contêineres',
    legalBasis: 'ANTT / Renovação Antecipada FCA / Infra S.A.',
    description: 'Malha estruturante que integra o Distrito Federal, Goiás, Minas Gerais e Bahia aos portos de Vitória (ES), Salvador/Aratu (BA), Rio de Janeiro (RJ) e Santos (SP), conectando-se à FICO/FIOL.',
    coordinates: [
      [-47.88, -15.79],
      [-47.92, -16.95],
      [-48.27, -18.92],
      [-46.94, -19.59],
      [-43.94, -19.92],
      [-42.10, -16.72],
      [-38.50, -12.97]
    ]
  },

  /* ======================= FERROVIAS FUTURAS & EXTENSÃO NORTE → SUL ======================= */
  {
    id: 'br-fut-ferrograo',
    name: 'Ferrogrão (EF-170: Sinop/MT → Miritituba/Itaituba/PA)',
    shortCode: 'EF-170',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Projetado / Concessão',
    lengthKm: 933,
    statesOrCountries: ['MT', 'PA'],
    cargoProfile: 'Soja, milho e farelo do Médio-Norte de MT para o Arco Norte (Tapajós)',
    legalBasis: 'ANTT (EVTEA / TCU) / Infra S.A. / PNL 2035',
    description: 'Corredor ferroviário paralelo à BR-163 projetado para ligar o polo agrícola de Sinop (MT) às estações de transbordo hidroviário de Miritituba (PA), reduzindo custos e emissões no Arco Norte.',
    coordinates: [
      [-55.50, -11.86],
      [-55.56, -10.50],
      [-55.25, -9.20],
      [-55.02, -7.85],
      [-55.35, -6.15],
      [-55.98, -4.28]
    ]
  },
  {
    id: 'br-fut-pantanal-ef267',
    name: 'Ferrovia do Pantanal / EF-267 (Estrela d’Oeste/SP → Dourados → Porto Murtinho/MS)',
    shortCode: 'EF-267',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 730,
    statesOrCountries: ['SP', 'MS'],
    cargoProfile: 'Soja, milho, açúcar, celulose e conexão ferroviária direta à ponte bioceânica',
    legalBasis: 'PNL 2035 / Lei 14.273/2021 (Autorizações) / ANTT',
    description: 'Liga diretamente a Malha Paulista/FNS (Estrela d’Oeste/Panorama) ao sul de Mato Grosso do Sul (Dourados/Maracaju) até a fronteira com o Paraguai em Porto Murtinho.',
    coordinates: [
      [-50.94, -20.28],
      [-51.85, -21.25],
      [-53.30, -21.85],
      [-54.81, -22.22],
      [-56.35, -22.05],
      [-57.88, -21.70]
    ]
  },
  {
    id: 'br-fut-fiol-fico',
    name: 'Eixo FICO–FIOL (Lucas do Rio Verde/MT → Mara Rosa/GO → Ilhéus/BA)',
    shortCode: 'EF-334/354',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'HORIZONTAL',
    status: 'Em Construção',
    lengthKm: 2450,
    statesOrCountries: ['MT', 'GO', 'TO', 'BA'],
    cargoProfile: 'Grãos do Cerrado, minério de ferro (Caetité) e conexão com a Bioceânica Peru',
    legalBasis: 'Novo PAC / ANTT / Infra S.A. / BAMIN',
    description: 'Corredor transversal leste–oeste unindo Lucas do Rio Verde (MT) e Água Boa à Ferrovia Norte–Sul (Mara Rosa, GO) e ao Porto Sul (Ilhéus, BA), formando o braço atlântico da Ferrovia Bioceânica.',
    coordinates: [
      [-55.91, -13.06],
      [-52.16, -14.05],
      [-49.18, -14.01],
      [-45.00, -12.15],
      [-42.48, -14.07],
      [-39.05, -14.79]
    ]
  },
  {
    id: 'br-fut-transnordestina',
    name: 'Ferrovia Transnordestina (Eliseu Martins/PI → Pecém/CE & Suape/PE)',
    shortCode: 'EF-232',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'HORIZONTAL',
    status: 'Em Construção',
    lengthKm: 1206,
    statesOrCountries: ['PI', 'PE', 'CE'],
    cargoProfile: 'Soja do MATOPIBA, gipsita, minério e combustíveis',
    legalBasis: 'ANTT / Novo PAC / TLSA',
    description: 'Liga o Cerrado do Piauí aos portos atlânticos de Pecém (CE) e Suape (PE), com menor distância marítima para EUA e Europa.',
    coordinates: [
      [-43.66, -8.10],
      [-40.50, -7.85],
      [-39.12, -8.07],
      [-38.80, -3.55]
    ]
  },
  {
    id: 'br-fut-nova-ferroeste',
    name: 'Nova Ferroeste (EF-484: Maracaju/MS → Cascavel/PR → Paranaguá/PR & Foz)',
    shortCode: 'EF-484',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'HORIZONTAL',
    status: 'Projetado / Concessão',
    lengthKm: 1567,
    statesOrCountries: ['MS', 'PR', 'SC', 'Paraguai', 'Argentina'],
    cargoProfile: 'Grãos, proteína animal, contêineres e integração fronteiriça (Foz do Iguaçu)',
    legalBasis: 'Lei 14.273/2021 / PNL 2035 / Governo do Paraná',
    description: 'Novo corredor de exportação conectando Maracaju/Dourados (MS) a Cascavel, Guarapuava e ao Porto de Paranaguá (PR), com ramais até Foz do Iguaçu (fronteira PY/AR) e Chapecó (SC).',
    coordinates: [
      [-55.17, -21.61],
      [-54.81, -22.22],
      [-54.28, -23.94],
      [-53.46, -24.96],
      [-51.46, -25.39],
      [-49.27, -25.43],
      [-48.51, -25.50]
    ]
  },
  {
    id: 'br-fut-fns-sul-riogrande',
    name: 'Extensão Sul Ferrovia Norte–Sul / Bioceânica do Sul (SP → SC → Rio Grande/RS → UY)',
    shortCode: 'EF-151-SUL',
    countryScope: 'BR',
    category: 'rail_future',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 1850,
    statesOrCountries: ['SP', 'PR', 'SC', 'RS', 'Uruguai'],
    cargoProfile: 'Integração completa Norte–Sul até os portos mais austrais do Brasil e Uruguai',
    legalBasis: 'MPO Rota 5 (Bioceânica do Sul) / PNL 2035 / Infra S.A.',
    description: 'Conecta o extremo sul da Ferrovia Norte–Sul (Estrela d’Oeste/SP) passando por Maringá, Cascavel, Chapecó (SC), Passo Fundo e Porto Alegre (RS) até o Porto de Rio Grande e Montevidéu (UY).',
    coordinates: [
      [-50.94, -20.28],
      [-51.94, -23.42],
      [-53.46, -24.96],
      [-52.62, -27.10],
      [-52.41, -28.26],
      [-51.23, -30.03],
      [-52.10, -32.04],
      [-55.53, -30.90],
      [-56.16, -34.90]
    ]
  },

  /* ======================= 3 CORREDORES BIOCEÂNICOS & ROTAS SUL-AMERICANAS (MPO) ======================= */
  {
    id: 'br-bio-central-peru-chancay',
    name: 'Ferrovia Bioceânica Brasil–Peru (EF-354: MT → RO → AC → Pucallpa → Porto de Chancay)',
    shortCode: 'BIO-CHANCAY',
    countryScope: 'BR',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Planejamento Oficial',
    lengthKm: 3350,
    statesOrCountries: ['MT', 'RO', 'AC', 'Peru (Pucallpa / Chancay)'],
    cargoProfile: 'Grãos, minérios, carnes e cargas industriais rumo à Ásia e Pacífico Norte',
    legalBasis: 'Memorando BR–China (Infra S.A. / CREPRI) / MPO Rota 3 (Quadrante Rondon)',
    description: 'Prolongamento da FICO–FIOL saindo de Lucas do Rio Verde (MT) por Vilhena, Porto Velho (RO), Rio Branco e Cruzeiro do Sul (AC), cruzando os Andes peruanos até o megaporto de águas profundas de Chancay (Peru).',
    coordinates: [
      [-55.91, -13.06],
      [-60.15, -12.74],
      [-61.95, -10.88],
      [-63.90, -8.76],
      [-67.81, -9.97],
      [-70.35, -8.16],
      [-72.67, -7.63],
      [-74.55, -8.38],
      [-76.24, -9.93],
      [-77.27, -11.57]
    ]
  },
  {
    id: 'br-bio-cfbi-bolivia',
    name: 'Corredor Ferroviário Bioceânico Central — CFBI (Santos → Corumbá → Bolívia → Ilo/Arica)',
    shortCode: 'BIO-CFBI',
    countryScope: 'BR',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Planejamento Oficial',
    lengthKm: 3755,
    statesOrCountries: ['SP', 'MS', 'Bolívia (Santa Cruz / Cochabamba)', 'Peru (Ilo)', 'Chile (Arica)'],
    cargoProfile: 'Minérios, soja, combustíveis e carga geral Atlântico ↔ Pacífico Central',
    legalBasis: 'IIRSA / COSIPLAN / Declaração de Cochabamba (BR–BO–PE–PY)',
    description: 'Proposta de integração ferroviária central ligando o Porto de Santos (SP) e Corumbá (MS) através da Bolívia (Santa Cruz de la Sierra, Cochabamba e La Paz) até os portos de Ilo (Peru) e Arica (Chile).',
    coordinates: [
      [-46.33, -23.96],
      [-49.07, -22.32],
      [-54.62, -20.44],
      [-57.62, -19.01],
      [-60.75, -17.88],
      [-63.18, -17.78],
      [-66.16, -17.39],
      [-68.15, -16.50],
      [-70.31, -18.47],
      [-71.34, -17.64]
    ]
  },
  {
    id: 'br-bio-santos-chile',
    name: 'Rota Bioceânica de Capricórnio (Santos → Porto Murtinho → PY → AR → Passo de Jama → Chile)',
    shortCode: 'BIO-CAPRIC',
    countryScope: 'BR',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Em Construção',
    lengthKm: 2396,
    statesOrCountries: ['SP', 'MS', 'Paraguai', 'Argentina (Salta/Jujuy)', 'Chile (Antofagasta/Iquique)'],
    cargoProfile: 'Integração Atlântico (Santos) ↔ Pacífico (Antofagasta/Mejillones/Iquique)',
    legalBasis: 'Declaração de Assunção / Ponte Porto Murtinho–Carmelo Peralta / MPO Rota 4',
    description: 'Corredor bioceânico em estágio mais avançado de obras físicas, cruzando o Rio Paraguai na ponte estaiada Porto Murtinho–Carmelo Peralta, o Chaco paraguaio, Salta/Jujuy e o Passo de Jama (4.200 m) nos Andes até o norte do Chile.',
    coordinates: [
      [-46.33, -23.96],
      [-50.08, -22.12],
      [-54.62, -20.44],
      [-57.88, -21.70],
      [-60.60, -22.03],
      [-62.35, -22.00],
      [-64.35, -22.52],
      [-65.41, -24.78],
      [-67.01, -23.24],
      [-68.92, -22.46],
      [-70.40, -23.65],
      [-70.14, -20.22]
    ]
  },
  {
    id: 'br-intl-guianas',
    name: 'Rota 1 MPO — Ilha das Guianas (Manaus/AM → Boa Vista/RR → Georgetown/Guiana)',
    shortCode: 'INTL-GUIA',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 1380,
    statesOrCountries: ['AM', 'RR', 'Guiana (Georgetown)', 'Suriname', 'Venezuela'],
    cargoProfile: 'Integração amazônica com o Atlântico Norte / Caribe e escudo mineral',
    legalBasis: 'MPO Rota 1 (Ilha das Guianas) / Novo PAC',
    description: 'Eixo multimodal norte ligando Manaus (AM) por Boa Vista (RR) e Lethem diretamente ao litoral caribenho/atlântico de Georgetown (Guiana).',
    coordinates: [
      [-60.02, -3.13],
      [-60.72, -1.55],
      [-60.67, 2.82],
      [-59.80, 3.38],
      [-58.65, 5.20],
      [-58.16, 6.80]
    ]
  },
  {
    id: 'br-intl-amazonica-manta',
    name: 'Rota 2 MPO — Amazônica (Manaus → Tabatinga/Letícia → Iquitos/PE → Manta/EC)',
    shortCode: 'INTL-AMZ-EC',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 2450,
    statesOrCountries: ['AM', 'Colômbia', 'Peru (Iquitos)', 'Equador (Manta)'],
    cargoProfile: 'Corredor hidro-multimodal ligando a Zona Franca de Manaus ao Oceano Pacífico (Equador)',
    legalBasis: 'MPO Rota 2 (Amazônica) / Eixo Manta–Manaus',
    description: 'Integração da navegação do Alto Solimões e Rio Napo com rodovias/ferrovias andinas até o porto de águas profundas de Manta (Equador) no Pacífico.',
    coordinates: [
      [-60.02, -3.13],
      [-64.72, -3.32],
      [-69.94, -4.23],
      [-73.25, -3.75],
      [-75.20, -2.55],
      [-76.98, -0.46],
      [-78.47, -0.18],
      [-80.71, -0.95]
    ]
  },
  {
    id: 'br-intl-arco-guianas-amapa',
    name: 'Rota 1 MPO — Arco das Guianas (Macapá/Oiapoque → Caiena → Paramaribo → Georgetown)',
    shortCode: 'INTL-GUI-L',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'COASTAL',
    status: 'Planejamento Oficial',
    lengthKm: 1320,
    statesOrCountries: ['AP', 'Guiana Francesa', 'Suriname', 'Guiana'],
    cargoProfile: 'Integração costeira atlântica norte entre Amapá e o Escudo Guianense',
    legalBasis: 'MPO Rota 1 (Ilha das Guianas) / Ponte Binacional do Oiapoque',
    description: 'Conecta o extremo norte atlântico do Brasil (Macapá/Santana e Oiapoque) a Caiena, Paramaribo (Suriname) e Georgetown (Guiana).',
    coordinates: [
      [-51.07, 0.03],
      [-50.85, 2.05],
      [-51.83, 3.84],
      [-52.33, 4.93],
      [-54.15, 5.45],
      [-55.17, 5.85],
      [-57.15, 5.85],
      [-58.16, 6.80]
    ]
  },
  {
    id: 'br-intl-venezuela-orinoco',
    name: 'Conexão Brasil ↔ Venezuela (Boa Vista/Pacaraima → Ciudad Bolívar / Orinoco)',
    shortCode: 'INTL-BR-VE',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'VERTICAL',
    status: 'Planejamento Oficial',
    lengthKm: 1120,
    statesOrCountries: ['RR', 'Venezuela (Bolívar / Orinoco)'],
    cargoProfile: 'Comércio bilateral, energia, minerais e saída para o Mar do Caribe',
    legalBasis: 'MPO Rota 1 (Ilha das Guianas) / Acordo Fronteiriço BR–VE',
    description: 'Liga Boa Vista (RR) pela fronteira de Pacaraima ao corredor industrial de Ciudad Guayana / Ciudad Bolívar no Rio Orinoco (Venezuela).',
    coordinates: [
      [-60.67, 2.82],
      [-61.14, 4.48],
      [-61.55, 6.25],
      [-62.65, 7.65],
      [-63.54, 8.13]
    ]
  },
  {
    id: 'br-intl-colombia-amazonica',
    name: 'Conexão Brasil ↔ Colômbia (Tabatinga/Letícia → Villavicencio → Bogotá)',
    shortCode: 'INTL-BR-CO',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Planejamento Oficial',
    lengthKm: 1460,
    statesOrCountries: ['AM', 'Colômbia (Letícia / Bogotá)'],
    cargoProfile: 'Integração da Amazônia brasileira ao altiplano e portos caribenhos da Colômbia',
    legalBasis: 'MPO Rota 2 (Amazônica) / IIRSA–COSIPLAN',
    description: 'Proposta de ligação multimodal/ferroviária a partir da tríplice fronteira Tabatinga–Letícia rumo à região central da Colômbia (Villavicencio/Bogotá).',
    coordinates: [
      [-69.94, -4.23],
      [-70.25, -1.25],
      [-72.65, 1.25],
      [-73.63, 4.14],
      [-74.08, 4.71]
    ]
  },
  {
    id: 'br-intl-paraguai-este',
    name: 'Conexão Brasil ↔ Paraguai (Cascavel/Foz do Iguaçu → Ciudad del Este → Assunção)',
    shortCode: 'INTL-BR-PY',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'HORIZONTAL',
    status: 'Planejamento Oficial',
    lengthKm: 620,
    statesOrCountries: ['PR', 'Paraguai (Ciudad del Este / Assunção)'],
    cargoProfile: 'Grãos paraguaios, manufaturados, proteína animal e acesso ao Porto de Paranaguá',
    legalBasis: 'Nova Ferroeste (Ramal Foz) / Acordo Ponte da Integração BR–PY',
    description: 'Ramal internacional da Nova Ferroeste ligando Cascavel/Foz do Iguaçu (PR) a Ciudad del Este e Assunção no Paraguai.',
    coordinates: [
      [-53.46, -24.96],
      [-54.59, -25.52],
      [-55.85, -25.45],
      [-57.58, -25.26]
    ]
  },
  {
    id: 'br-intl-uruguai-central',
    name: 'Conexão Brasil ↔ Uruguai (Cacequi → Santana do Livramento/Rivera → Montevidéu)',
    shortCode: 'INTL-BR-UY',
    countryScope: 'BR',
    category: 'rail_international',
    axisOrientation: 'VERTICAL',
    status: 'Projetado / Concessão',
    lengthKm: 690,
    statesOrCountries: ['RS', 'Uruguai (Rivera / Paso de los Toros / Montevidéu)'],
    cargoProfile: 'Celulose, grãos, madeira e acesso direto ao Porto de Montevidéu',
    legalBasis: 'Ferrovia Central do Uruguai (Ferrocarril Central) / IIRSA–Mercosul',
    description: 'Reativação do ramal Cacequi–Santana do Livramento (RS) conectado à nova Ferrovia Central do Uruguai (Rivera → Paso de los Toros → Montevidéu).',
    coordinates: [
      [-54.82, -29.88],
      [-55.53, -30.90],
      [-55.90, -31.95],
      [-56.51, -32.82],
      [-56.21, -34.10],
      [-56.16, -34.90]
    ]
  },
  {
    id: 'br-intl-argentina-uruguaiana',
    name: 'Bioceânico do Sul BR ↔ Argentina ↔ Chile (Uruguaiana → Rosário → Mendoza → Valparaíso)',
    shortCode: 'INTL-BR-AR-CL',
    countryScope: 'BR',
    category: 'rail_bioceanic',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Planejamento Oficial',
    lengthKm: 2150,
    statesOrCountries: ['RS', 'Argentina (Paso de los Libres / Rosário / Mendoza)', 'Chile (Valparaíso)'],
    cargoProfile: 'Integração industrial e agropecuária do Cone Sul Atlântico ↔ Pacífico Sul',
    legalBasis: 'Ponte Rodoferroviária Uruguaiana–Paso de los Libres / MPO Rota 5',
    description: 'Extensão sul transandina conectando o Rio Grande do Sul (Porto Alegre/Uruguaiana) ao eixo argentino Rosário–Mendoza até o Porto de Valparaíso (Chile).',
    coordinates: [
      [-51.23, -30.03],
      [-54.82, -29.88],
      [-57.09, -29.75],
      [-58.45, -31.65],
      [-60.65, -32.95],
      [-64.35, -33.12],
      [-68.84, -32.89],
      [-70.12, -32.83],
      [-71.63, -33.05]
    ]
  },

  /* ======================= PONTES MARÍTIMAS GLOBAIS (EUA & BRASIL NO MAPA MUNDIAL) ======================= */
  {
    id: 'global-mar-us-br-atlantic',
    name: 'Rota Marítima EUA ↔ Brasil (Atlântico Norte–Sul)',
    shortCode: 'MAR-US-BR',
    countryScope: 'BOTH',
    category: 'maritime_overlay',
    axisOrientation: 'VERTICAL',
    status: 'Operacional',
    lengthKm: 8800,
    statesOrCountries: ['EUA (Houston/Miami/NY)', 'Caribe', 'Brasil (Itaqui/Suape/Santos)'],
    cargoProfile: 'Contêineres, energia, minerais críticos, aço, maquinários e agro',
    legalBasis: 'ANTAQ / MARAD / Acordos Bilaterais EUA–BR',
    description: 'Principal ligação oceânica bilateral entre os portos norte-americanos (NY/NJ, Savannah, Miami, Houston) e os portos brasileiros (Vila do Conde, Itaqui, Pecém, Suape, Tubarão, Rio e Santos).',
    coordinates: [
      [-74.00, 40.70],
      [-79.80, 26.00],
      [-65.00, 15.00],
      [-44.36, -2.57],
      [-34.80, -8.39],
      [-39.80, -20.40],
      [-46.33, -23.96]
    ]
  },
  {
    id: 'global-mar-br-europe',
    name: 'Rota Marítima Brasil ↔ Europa (Roterdã / Hamburgo / Sines)',
    shortCode: 'MAR-BR-EU',
    countryScope: 'BR',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 9600,
    statesOrCountries: ['Brasil (Santos/Itaqui/Pecém)', 'Cabo Verde', 'Europa (Sines/Roterdã)'],
    cargoProfile: 'Minério de ferro, soja, celulose, lítio, nióbio e café',
    legalBasis: 'ANTAQ / União Europeia–Mercosul',
    description: 'Conecta o litoral atlântico brasileiro diretamente à Península Ibérica e ao norte da Europa (Roterdã, Antuérpia e Hamburgo).',
    coordinates: [
      [-46.33, -23.96],
      [-34.80, -8.39],
      [-28.00, 12.00],
      [-14.00, 32.00],
      [-8.87, 37.95],
      [4.48, 51.92]
    ]
  },
  {
    id: 'global-mar-br-asia-cape',
    name: 'Rota Marítima Brasil ↔ Ásia (Cabo da Boa Esperança / Índico)',
    shortCode: 'MAR-BR-ASIA',
    countryScope: 'BR',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 19200,
    statesOrCountries: ['Brasil (Santos/Tubarão)', 'África do Sul', 'Singapura', 'China / Japão'],
    cargoProfile: 'Minério de ferro (Carajás/MG), soja, açúcar e petróleo',
    legalBasis: 'ANTAQ / Comércio Marítimo Internacional',
    description: 'Principal artéria de graneis do Atlântico Sul cruzando o Oceano Índico via Cabo da Boa Esperança e Estreito de Malaca até a China e o Japão.',
    coordinates: [
      [-46.33, -23.96],
      [-20.00, -33.00],
      [18.42, -33.92],
      [55.00, -24.00],
      [80.00, -6.00],
      [103.82, 1.35],
      [121.47, 31.23]
    ]
  },
  {
    id: 'global-mar-us-europe-full',
    name: 'Rota Transatlântica EUA ↔ Europa (NY/NJ – Roterdã)',
    shortCode: 'MAR-US-EU',
    countryScope: 'US',
    category: 'maritime_overlay',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 6300,
    statesOrCountries: ['EUA (NY/NJ, Norfolk, Savannah)', 'Reino Unido', 'Holanda / Alemanha'],
    cargoProfile: 'Contêineres de alto valor, manufaturados, energia GNL e semicondutores',
    legalBasis: 'USDOT / MARAD / NMFN',
    description: 'Eixo transatlântico conectando a Costa Leste dos Estados Unidos diretamente aos principais portos europeus.',
    coordinates: [
      [-74.00, 40.70],
      [-55.00, 46.50],
      [-32.00, 49.50],
      [-10.00, 50.20],
      [4.48, 51.92]
    ]
  },
  {
    id: 'global-mar-us-asia-full',
    name: 'Rota Transpacífica EUA ↔ Leste Asiático (LA/Seattle – Tóquio/Xangai)',
    shortCode: 'MAR-US-ASIA',
    countryScope: 'US',
    category: 'maritime_overlay',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 10400,
    statesOrCountries: ['EUA (LA/Long Beach, Seattle, Havaí)', 'Japão', 'Coreia do Sul', 'China'],
    cargoProfile: 'Contêineres asiáticos, eletrônicos, baterias, grãos e minerais críticos',
    legalBasis: 'USDOT / MARAD / BTS',
    description: 'Corredor comercial de maior movimento no Oceano Pacífico, integrando a Costa Oeste norte-americana a Tóquio, Busan e Xangai (em arco pelo Pacífico Norte).',
    coordinates: [
      [-118.26, 33.74],
      [-140.00, 38.50],
      [-165.00, 42.00],
      [-179.50, 41.50]
    ]
  },
  {
    id: 'global-mar-asia-west-branch',
    name: 'Prolongamento Pacífico Oeste (→ Tóquio / Busan / Xangai)',
    shortCode: 'MAR-PAC-W',
    countryScope: 'US',
    category: 'maritime_overlay',
    axisOrientation: 'HORIZONTAL',
    status: 'Operacional',
    lengthKm: 4200,
    statesOrCountries: ['Pacífico Norte', 'Japão (Tóquio)', 'Coreia do Sul (Busan)', 'China (Xangai)'],
    cargoProfile: 'Recepção transpacífica de contêineres e commodities norte-americanas',
    legalBasis: 'USDOT / MARAD',
    description: 'Continuação da rota transpacífica norte-americana a oeste do meridiano 180° conectando o Japão, Coreia do Sul e China.',
    coordinates: [
      [179.50, 41.50],
      [160.00, 38.50],
      [139.77, 35.65],
      [129.04, 35.10],
      [121.47, 31.23]
    ]
  },
  {
    id: 'br-mar-santos-entradas-saidas',
    name: 'Canais de Entrada/Saída — Porto de Santos & Portos de Minério',
    shortCode: 'MAR-STS',
    countryScope: 'BR',
    category: 'maritime_overlay',
    axisOrientation: 'COASTAL',
    status: 'Operacional',
    lengthKm: 5200,
    statesOrCountries: ['BR (Santos/SP)', 'Itaguaí/RJ', 'Tubarão/ES', 'Suape/PE', 'Ponta da Madeira/MA', 'Vila do Conde/PA', 'Rio Grande/RS'],
    cargoProfile: 'Acesso de cargueiros Panamax/Capesize/Valemax — contêineres, minério de ferro, soja, petróleo e fertilizantes',
    legalBasis: 'ANTAQ / Autoridade Portuária de Santos (APS) / Marinha do Brasil (DHN)',
    description: 'Trilhas oceânicas de cabotagem e aproximação ao largo da plataforma continental brasileira ligando os principais complexos portuários de entrada e saída de carga (Rio Grande, Paranaguá, Santos, Itaguaí, Tubarão, Suape, Ponta da Madeira e foz amazônica).',
    coordinates: [
      [-52.10, -32.04],
      [-48.45, -28.60],
      [-47.80, -25.85],
      [-46.33, -23.96],
      [-45.80, -24.55],
      [-44.05, -23.60],
      [-43.78, -22.92],
      [-41.55, -22.65],
      [-40.25, -20.29],
      [-37.80, -16.90],
      [-34.25, -10.80],
      [-34.97, -8.39],
      [-34.35, -5.80],
      [-38.80, -3.55],
      [-44.36, -2.57],
      [-48.75, -1.55]
    ]
  },
  {
    id: 'br-mar-amazonia-mexico-pacifico',
    name: 'Rota Amazônia → Estreito de Yucatán / Golfo do México → Panamá → Pacífico Sul-Americano',
    shortCode: 'MAR-AMZ-PAC',
    countryScope: 'BR',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 13800,
    statesOrCountries: ['Brasil (Manaus/Vila do Conde)', 'Caribe', 'México (Estreito de Yucatán / Veracruz)', 'Canal do Panamá', 'Colômbia', 'Equador', 'Peru', 'Chile'],
    cargoProfile: 'Grãos do Arco Norte, bauxita/alumínio, celulose, eletrônicos, combustíveis e carga geral para o Pacífico',
    legalBasis: 'ANTAQ / Autoridade do Canal do Panamá (ACP) / Convênio de Navegação IMO',
    description: 'Rota marítima de longo curso saindo da foz da Bacia Amazônica rumo ao Caribe, contornando o Estreito de Yucatán e o Golfo do México (Veracruz), descendo ao Canal do Panamá para alcançar os portos sul-americanos do Oceano Pacífico (Buenaventura, Guayaquil, Callao, Arica, Antofagasta e Valparaíso).',
    coordinates: [
      [-60.02, -3.13],
      [-51.07, 0.03],
      [-48.75, -1.55],
      [-48.20, 1.80],
      [-53.80, 6.80],
      [-61.50, 11.40],
      [-68.00, 14.50],
      [-76.80, 17.80],
      [-84.90, 21.60],
      [-92.20, 21.40],
      [-96.13, 19.17],
      [-90.40, 22.80],
      [-85.10, 21.10],
      [-82.40, 15.60],
      [-79.75, 9.15],
      [-79.55, 7.60],
      [-77.08, 3.88],
      [-80.95, -2.20],
      [-77.15, -12.06],
      [-70.31, -18.47],
      [-70.40, -23.65],
      [-71.63, -33.05]
    ]
  },
  {
    id: 'br-mar-cone-sul-magalhaes',
    name: 'Rota Austral Brasil (Sul) → Estreito de Magalhães → Pacífico (Chile/Peru)',
    shortCode: 'MAR-MAG-PAC',
    countryScope: 'BR',
    category: 'maritime_overlay',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Operacional',
    lengthKm: 7900,
    statesOrCountries: ['Brasil (Santos/Paranaguá/Rio Grande)', 'Uruguai', 'Argentina', 'Estreito de Magalhães', 'Chile', 'Peru'],
    cargoProfile: 'Aço, minério, veículos, contêineres pesados e navios acima do porte Neopanamax',
    legalBasis: 'ANTAQ / Tratado de Paz e Amizade (1984) / Marinha do Chile',
    description: 'Alternativa oceânica sul para ligação direta entre o litoral sul do Brasil e a costa pacífica da América do Sul contornando o Cone Sul pelo Estreito de Magalhães.',
    coordinates: [
      [-46.33, -23.96],
      [-48.51, -25.50],
      [-52.10, -32.04],
      [-55.80, -36.50],
      [-60.50, -42.50],
      [-66.50, -48.50],
      [-68.30, -52.50],
      [-70.91, -53.16],
      [-74.60, -52.80],
      [-75.50, -46.00],
      [-73.50, -39.00],
      [-71.63, -33.05],
      [-70.40, -23.65],
      [-77.15, -12.06]
    ]
  },

  /* ======================= SOLUÇÕES IMAGINADAS "SCI-FI IA" — DO BRASIL CRUZANDO OUTROS PAÍSES ======================= */
  {
    id: 'scifi-br-hid-pan-sulamericana',
    name: 'Sci-Fi IA · Hidrovia Continental Trans-Sul-Americana (Orinoco → Casiquiare → Amazonas → Madeira → Prata)',
    shortCode: 'SF-HID-SA-NS',
    countryScope: 'BR',
    category: 'scifi_ia_waterway',
    axisOrientation: 'VERTICAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 7850,
    statesOrCountries: ['BR (RR/AM/RO/MT/MS)', 'Venezuela', 'Colômbia', 'Bolívia', 'Paraguai', 'Argentina', 'Uruguai'],
    cargoProfile: 'Espinha dorsal fluvial contínua norte–sul do Caribe ao Rio da Prata por eclusas automatizadas de transposição',
    legalBasis: 'Legenda Sci-Fi IA · Transposição Serra de Santa Bárbara & Canal Casiquiare',
    description: 'Solução hidroviária continental imaginada que conecta fisicamente três grandes bacias sul-americanas: aprofunda o Canal natural do Casiquiare (Orinoco ↔ Negro/Amazonas), sobe o Madeira–Guaporé e transpõe o divisor da Serra de Santa Bárbara (MT/BO) por eclusas hidráulicas de múltiplos estágios até o Rio Paraguai–Paraná e o estuário do Rio da Prata.',
    coordinates: [
      [-60.85, 8.95],  // Foz do Rio Orinoco (Venezuela / Atlântico Norte)
      [-63.54, 8.13],  // Ciudad Bolívar (Venezuela)
      [-66.35, 2.02],  // Canal do Casiquiare (Venezuela/Colômbia)
      [-67.08, 0.90],  // Alto Rio Negro (AM, Brasil)
      [-60.02, -3.13], // Manaus (AM)
      [-58.71, -3.34], // Foz do Rio Madeira / Itacoatiara (AM)
      [-63.90, -8.76], // Porto Velho (RO)
      [-64.26, -11.90], // Rio Guaporé (RO/Bolívia)
      [-59.45, -15.05], // Canal Serra de Santa Bárbara (MT/Bolívia)
      [-57.69, -16.07], // Cáceres (MT - Alto Paraguai)
      [-57.62, -19.01], // Corumbá (MS/Bolívia)
      [-57.58, -25.26], // Assunção (Paraguai)
      [-60.65, -32.95], // Rosário (Argentina)
      [-58.42, -33.87]  // Estuário do Rio da Prata (Uruguai/Argentina)
    ]
  },
  {
    id: 'scifi-br-hid-transandina-putumayo',
    name: 'Sci-Fi IA · Hidrovia Transcontinental Amazonas–Putumayo–Napo–Depressão de Huancabamba (Pacífico)',
    shortCode: 'SF-HID-AMZ-PAC',
    countryScope: 'BR',
    category: 'scifi_ia_waterway',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 3420,
    statesOrCountries: ['BR (AM)', 'Colômbia', 'Peru', 'Equador'],
    cargoProfile: 'Barcaças elétricas autônomas do Atlântico ao Pacífico via túnel-aqueduto na menor depressão dos Andes',
    legalBasis: 'Legenda Sci-Fi IA · Travessia Aquaviária na Depressão de Huancabamba (~2.145 m)',
    description: 'Solução hidroviária imaginada aproveitando o ponto mais baixo e estreito dos Andes Setentrionais/Centrais (Depressão de Huancabamba entre Peru e Equador): conecta Manaus e o Alto Solimões/Putumayo/Marañón a um sistema de eclusas subandinas pressurizadas até os portos de Bayóvar (Peru) e Manta (Equador) no Pacífico.',
    coordinates: [
      [-60.02, -3.13], // Manaus (AM)
      [-64.72, -3.32], // Tefé / Solimões (AM)
      [-69.94, -4.23], // Tabatinga / Letícia (BR/CO/PE)
      [-73.25, -3.75], // Iquitos (Peru)
      [-76.40, -4.45], // Alto Marañón (Peru)
      [-79.45, -5.38], // Depressão de Huancabamba (Andes Baixos - Peru)
      [-81.05, -5.80], // Porto de Bayóvar / Paita (Pacífico Peru)
      [-80.71, -0.95]  // Porto de Manta (Pacífico Equador)
    ]
  },
  {
    id: 'scifi-br-rail-dorsalandina-panam',
    name: 'Sci-Fi IA · Malha Férrea Dorsal Continental Sul-Americana (Rio Grande → Brasília → Manaus → Bogotá → Panamá)',
    shortCode: 'SF-FER-DORSAL-SA',
    countryScope: 'BR',
    category: 'scifi_ia_rail',
    axisOrientation: 'VERTICAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 7100,
    statesOrCountries: ['BR (RS/SP/DF/TO/PA/AM/RR)', 'Venezuela', 'Colômbia', 'Panamá'],
    cargoProfile: 'Malha férrea continental de bitola padrão eletrificada e viaduto suspenso ecológico no Darién',
    legalBasis: 'Legenda Sci-Fi IA · Integração Ferroviária Terrestre América do Sul ↔ América Central',
    description: 'Nova malha férrea continental imaginada que unifica o Brasil de ponta a ponta (Rio Grande → São Paulo → Brasília → Palmas → Santarém → Manaus → Boa Vista) e cruza fronteiras por Venezuela e Colômbia (Ciudad Bolívar/Bogotá/Medellín), vencendo o Tampão de Darién com um viaduto ferroviário elevado sem abertura de rodovias até o Canal do Panamá.',
    coordinates: [
      [-52.10, -32.04], // Rio Grande (RS)
      [-46.63, -23.55], // São Paulo (SP)
      [-47.88, -15.79], // Brasília (DF)
      [-48.35, -10.30], // Palmas (TO)
      [-54.68, -2.41],  // Santarém (PA)
      [-60.02, -3.13],  // Manaus (AM)
      [-60.67, 2.82],   // Boa Vista (RR)
      [-63.54, 8.13],   // Ciudad Bolívar (Venezuela)
      [-74.08, 4.71],   // Bogotá (Colômbia)
      [-75.56, 6.24],   // Medellín (Colômbia)
      [-77.68, 8.40],   // Viaduto Ecológico Tampão de Darién (CO/PA)
      [-79.55, 8.98]    // Cidade do Panamá / Canal do Panamá
    ]
  },
  {
    id: 'scifi-br-rail-triangulo-litio-andino',
    name: 'Sci-Fi IA · Malha Férrea Transandina de Minerais Críticos (Araxá/SP → MS → Uyuni/BO → Atacama/CL → Chancay/PE)',
    shortCode: 'SF-FER-LITIO-SA',
    countryScope: 'BR',
    category: 'scifi_ia_rail',
    axisOrientation: 'TRANSCONTINENTAL',
    status: 'Conceito Sci-Fi IA',
    lengthKm: 4450,
    statesOrCountries: ['BR (MG/SP/MS)', 'Paraguai', 'Bolívia (Uyuni)', 'Argentina (Jujuy)', 'Chile (Atacama)', 'Peru (Chancay)'],
    cargoProfile: 'Supercorredor ferroviário de túneis andinos interligando nióbio/ETR do Brasil ao Triângulo do Lítio e Pacífico',
    legalBasis: 'Legenda Sci-Fi IA · Túnel Geotérmico do Altiplano & Corredor Minerais Críticos',
    description: 'Nova malha férrea subterrânea e de alta montanha imaginada ligando os polos brasileiros de nióbio, terras raras e lítio (Araxá/Catalão/Santos) ao Salar de Uyuni (Bolívia), Jujuy (Argentina) e Salar de Atacama (Chile), seguindo pela borda pacífica até o megaporto de Chancay (Peru).',
    coordinates: [
      [-46.94, -19.59], // Araxá (MG - Nióbio/ETR)
      [-46.33, -23.96], // Porto de Santos (SP)
      [-54.62, -20.44], // Campo Grande (MS)
      [-57.62, -19.01], // Corumbá (MS)
      [-63.18, -17.78], // Santa Cruz de la Sierra (Bolívia)
      [-66.82, -20.13], // Salar de Uyuni (Bolívia - Lítio)
      [-65.41, -24.18], // Jujuy / Salta (Argentina - Lítio)
      [-68.20, -23.50], // Salar de Atacama (Chile - Lítio/Cobre)
      [-70.40, -23.65], // Antofagasta (Chile)
      [-71.34, -17.64], // Ilo (Peru)
      [-77.27, -11.57]  // Chancay (Peru - Pacífico)
    ]
  }
];

export const BRAZIL_AND_GLOBAL_NODES: StrategicNode[] = [
  /* Portos & Hubs Brasileiros */
  { id: 'br-node-santos', name: 'Porto de Santos', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'SP', ocean: 'ATLÂNTICO', coordinates: [-46.33, -23.96], role: 'Maior porto da América Latina — liga Brasil a EUA, Europa, Ásia e Pacífico Sul.' },
  { id: 'br-node-itaguai', name: 'Porto de Itaguaí / Sepetiba', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'RJ', ocean: 'ATLÂNTICO', coordinates: [-43.78, -22.92], role: 'Terminal mineral de águas profundas (MRS) para navios Valemax/Capesize.' },
  { id: 'br-node-itaqui', name: 'Porto do Itaqui / Ponta da Madeira', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'MA', ocean: 'ATLÂNTICO', coordinates: [-44.36, -2.57], role: 'Terminal da EFC Carajás e Ferrovia Norte–Sul (Fe, grãos).' },
  { id: 'br-node-tubarao', name: 'Complexo de Tubarão / Vitória', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'ES', ocean: 'ATLÂNTICO', coordinates: [-40.25, -20.29], role: 'Terminal da EFVM para exportação de minério de ferro e aço.' },
  { id: 'br-node-ilheus', name: 'Porto Sul / Ilhéus', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'BA', ocean: 'ATLÂNTICO', coordinates: [-39.05, -14.79], role: 'Terminal atlântico da FIOL (EF-334), ponta leste do corredor bioceânico até Chancay.' },
  { id: 'br-node-vilaconde', name: 'Vila do Conde / Barcarena', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'PA', ocean: 'ATLÂNTICO', coordinates: [-48.75, -1.55], role: 'Hub estratégico do Arco Norte na foz do Amazonas/Tocantins rumo ao Caribe/México.' },
  { id: 'br-node-suape', name: 'Porto de Suape', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'PE', ocean: 'ATLÂNTICO', coordinates: [-34.97, -8.39], role: 'Hub atlântico próximo às rotas para EUA e Europa.' },
  { id: 'br-node-pecem', name: 'Porto do Pecém', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'CE', ocean: 'ATLÂNTICO', coordinates: [-38.80, -3.55], role: 'Porto de águas profundas e futuro destino da Transnordestina.' },
  { id: 'br-node-paranagua', name: 'Porto de Paranaguá', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'PR', ocean: 'ATLÂNTICO', coordinates: [-48.51, -25.50], role: 'Principal porto de grãos e contêineres do Sul — destino da Nova Ferroeste.' },
  { id: 'br-node-riogrande', name: 'Porto de Rio Grande', kind: 'PORT', country: 'Brasil', countryScope: 'BR', uf: 'RS', ocean: 'ATLÂNTICO', coordinates: [-52.10, -32.04], role: 'Saída atlântica mais ao sul do Brasil — Lagoa dos Patos, Mirim e Estreito de Magalhães.' },
  { id: 'br-node-manaus', name: 'Porto de Manaus', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'AM', ocean: 'INTERIOR', coordinates: [-60.02, -3.13], role: 'Hub hidroviário oceânico no coração da Amazônia (Rotas 1 e 2 MPO).' },
  { id: 'br-node-portovelho', name: 'Porto Velho (Hidrovia do Madeira)', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'RO', ocean: 'INTERIOR', coordinates: [-63.90, -8.76], role: 'Nó multimodal da Hidrovia do Madeira e da futura Ferrovia Bioceânica (EF-354).' },
  { id: 'br-node-lucasdorioverde', name: 'Lucas do Rio Verde (FICO / EF-354)', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'MT', ocean: 'INTERIOR', coordinates: [-55.91, -13.06], role: 'Ponto de junção entre a FICO–FIOL e o ramal oeste da Bioceânica até Chancay (Peru).' },
  { id: 'br-node-riobranco', name: 'Rio Branco / Cruzeiro do Sul', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'AC', ocean: 'INTERIOR', coordinates: [-67.81, -9.97], role: 'Saída brasileira da Rota 3 (Quadrante Rondon) e EF-354 em direção ao Peru.' },
  { id: 'br-node-boavista', name: 'Boa Vista (Fronteira Guiana/Venezuela)', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'RR', ocean: 'INTERIOR', coordinates: [-60.67, 2.82], role: 'Hub terrestre da Rota 1 MPO (Ilha das Guianas) rumo a Georgetown.' },
  { id: 'br-node-cascavel', name: 'Cascavel / Nó Nova Ferroeste', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'PR', ocean: 'INTERIOR', coordinates: [-53.46, -24.96], role: 'Entroncamento da Nova Ferroeste (MS–PR–Paranaguá) com ramais Foz e Chapecó/RS.' },
  { id: 'br-node-portoalegre', name: 'Porto Alegre / Estuário Jacuí', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'RS', ocean: 'INTERIOR', coordinates: [-51.23, -30.03], role: 'Confluência hidroviária do Jacuí com a Lagoa dos Patos até Rio Grande.' },
  { id: 'br-node-corumba', name: 'Corumbá / Fronteira Bolívia', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'MS', ocean: 'INTERIOR', coordinates: [-57.62, -19.01], role: 'Integração da Hidrovia do Paraguai, Urucum e CFBI (Bolívia).' },
  { id: 'br-node-portomurtinho', name: 'Porto Murtinho (Ponte Bioceânica)', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'MS', ocean: 'INTERIOR', coordinates: [-57.88, -21.70], role: 'Cabeceira brasileira da ponte estaiada rumo ao Paraguai, Argentina e Chile.' },
  { id: 'br-node-sinop', name: 'Sinop (Terminal Sul Ferrogrão)', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'MT', ocean: 'INTERIOR', coordinates: [-55.50, -11.86], role: 'Origem da EF-170 (Ferrogrão) ligando MT aos terminais do Tapajós.' },
  { id: 'br-node-miritituba', name: 'Miritituba / Itaituba (ETCs Tapajós)', kind: 'INTERMODAL_HUB', country: 'Brasil', countryScope: 'BR', uf: 'PA', ocean: 'INTERIOR', coordinates: [-55.98, -4.28], role: 'Hub ferro-hidroviário do Arco Norte na foz operacional do Tapajós.' },
  { id: 'br-node-uruguaiana', name: 'Uruguaiana / Paso de los Libres', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'RS', ocean: 'INTERIOR', coordinates: [-57.09, -29.75], role: 'Ponte rodoferroviária internacional conectando o Sul do Brasil à Argentina.' },
  { id: 'br-node-livramento', name: 'Santana do Livramento / Rivera', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'RS', ocean: 'INTERIOR', coordinates: [-55.53, -30.90], role: 'Entroncamento binacional com a Ferrovia Central do Uruguai até Montevidéu.' },
  { id: 'br-node-tabatinga', name: 'Tabatinga / Letícia (Tríplice Fronteira)', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'AM', ocean: 'INTERIOR', coordinates: [-69.94, -4.23], role: 'Conexão hidro-ferroviária do Alto Solimões com Colômbia e Peru.' },
  { id: 'br-node-oiapoque', name: 'Oiapoque / Ponte Binacional', kind: 'BORDER_HUB', country: 'Brasil', countryScope: 'BR', uf: 'AP', ocean: 'ATLÂNTICO', coordinates: [-51.83, 3.84], role: 'Fronteira atlântica norte conectando o Amapá à Guiana Francesa e Suriname.' },

  /* Portos & Hubs Sul-Americanos (Pacífico, Andes & Atlântico Norte/Sul) */
  { id: 'gl-node-bogota', name: 'Bogotá / Villavicencio (Colômbia)', kind: 'INTERMODAL_HUB', country: 'Colômbia', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-74.08, 4.71], role: 'Destino proposto da integração amazônica Brasil–Colômbia (Rota 2 MPO).' },
  { id: 'gl-node-ciudadbolivar', name: 'Ciudad Bolívar / Orinoco', kind: 'PORT', country: 'Venezuela', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [-63.54, 8.13], role: 'Eixo industrial venezuelano no Orinoco (conexão RR e Canal do Casiquiare).' },
  { id: 'gl-node-paramaribo', name: 'Porto de Paramaribo (Suriname)', kind: 'PORT', country: 'Suriname', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [-55.17, 5.85], role: 'Eixo costeiro da Rota 1 MPO (Ilha das Guianas).' },
  { id: 'gl-node-assuncao', name: 'Assunção / Hidrovia Paraguai', kind: 'INTERMODAL_HUB', country: 'Paraguai', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-57.58, -25.26], role: 'Capital e polo hidroviário-ferroviário central da Bacia do Prata.' },
  { id: 'gl-node-mendoza', name: 'Mendoza (Eixo Transandino Sul)', kind: 'BORDER_HUB', country: 'Argentina', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-68.84, -32.89], role: 'Nó andino argentino ligando Uruguaiana/Rosário ao Porto de Valparaíso.' },
  { id: 'gl-node-chancay', name: 'Porto de Chancay (Megahub Pacífico)', kind: 'PORT', country: 'Peru', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-77.27, -11.57], role: 'Megaporto de águas profundas no Peru — alvo estratégico da Ferrovia Bioceânica EF-354.' },
  { id: 'gl-node-santacruz', name: 'Santa Cruz de la Sierra (CFBI)', kind: 'INTERMODAL_HUB', country: 'Bolívia', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-63.18, -17.78], role: 'Nó central do Corredor Ferroviário Bioceânico Central (BR–BO–PE/CL).' },
  { id: 'gl-node-ilo', name: 'Porto de Ilo (Pacífico)', kind: 'PORT', country: 'Peru', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-71.34, -17.64], role: 'Saída pacífica peruana prevista no corredor CFBI (Bolívia–Peru).' },
  { id: 'gl-node-arica', name: 'Porto de Arica (Pacífico)', kind: 'PORT', country: 'Chile', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-70.31, -18.47], role: 'Terminal pacífico ligado à Bolívia (CFBI) e ao norte do Chile.' },
  { id: 'gl-node-passojama', name: 'Passo de Jama (Andes — 4.200 m)', kind: 'BORDER_HUB', country: 'Argentina / Chile', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-67.01, -23.24], role: 'Travessia andina oficial da Rota Bioceânica de Capricórnio.' },
  { id: 'gl-node-antofagasta', name: 'Porto de Antofagasta (Pacífico)', kind: 'PORT', country: 'Chile', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-70.40, -23.65], role: 'Terminal do Corredor Bioceânico de Capricórnio (Santos–MS–PY–AR–CL).' },
  { id: 'gl-node-valparaiso', name: 'Porto de Valparaíso', kind: 'PORT', country: 'Chile', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-71.63, -33.05], role: 'Conexão pacífica sul-americana ligada à rota do Estreito de Magalhães e Panamá.' },
  { id: 'gl-node-manta', name: 'Porto de Manta (Eixo Amazônico)', kind: 'PORT', country: 'Equador', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-80.71, -0.95], role: 'Terminal pacífico da Rota 2 MPO (Eixo Manta–Manaus).' },
  { id: 'gl-node-georgetown', name: 'Porto de Georgetown (Guiana)', kind: 'PORT', country: 'Guiana', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [-58.16, 6.80], role: 'Saída norte da Rota 1 MPO (Ilha das Guianas) a partir de Roraima.' },
  { id: 'gl-node-montevideu', name: 'Porto de Montevidéu (Prata)', kind: 'PORT', country: 'Uruguai', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [-56.16, -34.90], role: 'Integração meridional da Rota 5 (Bioceânica do Sul) e Hidrovia Paraguai–Paraná.' },
  { id: 'gl-node-yucatan', name: 'Estreito de Yucatán (Caribe ↔ Golfo)', kind: 'INTERMODAL_HUB', country: 'México / Cuba', countryScope: 'BR', ocean: 'GOLFO', coordinates: [-84.90, 21.60], role: 'Passagem marítima ligando o Caribe ao Golfo do México (Veracruz) na rota Amazônia–Pacífico.' },
  { id: 'gl-node-buenaventura', name: 'Porto de Buenaventura (Pacífico)', kind: 'PORT', country: 'Colômbia', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-77.08, 3.88], role: 'Principal porto colombiano no Pacífico atendido via Canal do Panamá.' },
  { id: 'gl-node-guayaquil', name: 'Porto de Guayaquil (Pacífico)', kind: 'PORT', country: 'Equador', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-79.90, -2.20], role: 'Eixo marítimo equatoriano conectado à rota Amazônia–Panamá–Pacífico.' },
  { id: 'gl-node-callao', name: 'Porto de Callao / Lima', kind: 'PORT', country: 'Peru', countryScope: 'BR', ocean: 'PACÍFICO', coordinates: [-77.15, -12.06], role: 'Principal terminal peruano no Oceano Pacífico (cargas do BR via Panamá e Magalhães).' },
  { id: 'gl-node-magalhaes', name: 'Estreito de Magalhães (Punta Arenas)', kind: 'INTERMODAL_HUB', country: 'Chile', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [-70.91, -53.16], role: 'Passagem austral natural entre Atlântico Sul e Pacífico para navios de grande porte.' },

  /* Referências Globais */
  { id: 'gl-node-rotterdam', name: 'Porto de Roterdã (Destino EU)', kind: 'PORT', country: 'Holanda', countryScope: 'BOTH', ocean: 'ATLÂNTICO', coordinates: [4.48, 51.92], role: 'Referência de conexão marítima transatlântica para EUA e Brasil.' },
  { id: 'gl-node-tokyo', name: 'Baía de Tóquio (Destino Ásia)', kind: 'PORT', country: 'Japão', countryScope: 'BOTH', ocean: 'PACÍFICO', coordinates: [139.77, 35.65], role: 'Referência de conexão marítima transpacífica e Índico-Pacífico.' },
  { id: 'gl-node-shanghai', name: 'Porto de Xangai (Destino Ásia)', kind: 'PORT', country: 'China', countryScope: 'BOTH', ocean: 'PACÍFICO', coordinates: [121.47, 31.23], role: 'Referência de destino para graneis BR e contêineres EUA.' },
  { id: 'gl-node-singapore', name: 'Singapura (Estreito de Malaca)', kind: 'PORT', country: 'Singapura', countryScope: 'BOTH', ocean: 'ÍNDIANO', coordinates: [103.82, 1.35], role: 'Passagem estratégica entre o Oceano Índico e o Pacífico Oeste.' },
  { id: 'gl-node-capetown', name: 'Cabo da Boa Esperança', kind: 'PORT', country: 'África do Sul', countryScope: 'BR', ocean: 'ATLÂNTICO', coordinates: [18.42, -33.92], role: 'Rota Atlântico Sul ↔ Oceano Índico usada por navios do Brasil para a Ásia.' },

  /* Nós Continentais Sci-Fi IA (BR cruzando América do Sul) */
  { id: 'gl-node-uyuni', name: 'Salar de Uyuni (Triângulo do Lítio)', kind: 'MINING_HUB', country: 'Bolívia', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-66.82, -20.13], role: 'Pivô mineral Sci-Fi IA conectando Araxá/SP e Corumbá às reservas andinas de lítio e ao Pacífico.' },
  { id: 'gl-node-huancabamba', name: 'Depressão de Huancabamba (Andes Baixos)', kind: 'BORDER_HUB', country: 'Peru / Equador', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-79.45, -5.38], role: 'Menor cota andina (~2.145 m) usada na Hidrovia Transcontinental Sci-Fi IA Amazonas–Pacífico.' },
  { id: 'gl-node-darien', name: 'Viaduto Ecológico do Darién (CO ↔ Panamá)', kind: 'BORDER_HUB', country: 'Colômbia / Panamá', countryScope: 'BR', ocean: 'INTERIOR', coordinates: [-77.68, 8.40], role: 'Ponte ferroviária elevada Sci-Fi IA integrando a América do Sul ao istmo centro-americano sem rodovias.' }
];
