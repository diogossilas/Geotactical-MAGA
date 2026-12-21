import { Region, AssetType } from '../types';

/**
 * Utilitários de formatação para telemetria e dados geográficos dos Estados Unidos
 */

/** Formata um número com separador de milhar em português */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pt-BR').format(num);
}

/** Formata uma faixa de valores (min a max) com unidade */
export function formatRange(range: [number, number], unit: string): string {
  const [min, max] = range;
  if (min === max) {
    return `${formatNumber(min)} ${unit}`;
  }
  return `${formatNumber(min)} a ${formatNumber(max)} ${unit}`;
}

/** Formata coordenadas [longitude, latitude] para exibição geográfica */
export function formatCoordinates(coords: [number, number]): string {
  const [lng, lat] = coords;
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'L' : 'O';

  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lng).toFixed(2)}°${lngDir}`;
}

/** Retorna nome curto amigável sem conflito para eixos de gráficos */
export function getChartLabel(name: string): string {
  if (name.includes('Mountain Pass')) return 'Mtn. Pass';
  if (name.includes('Thacker Pass')) return 'Thacker P.';
  if (name.includes('Salton Sea')) return 'Salton Sea';
  if (name.includes('Smackover')) return 'Smackover';
  if (name.includes('Round Top')) return 'Round Top';
  if (name.includes('Bear Lodge')) return 'Bear Lodge';
  if (name.includes('Mesabi')) return 'Mesabi Fe';
  if (name.includes('Bingham')) return 'Bingham';
  if (name.includes('Morenci')) return 'Morenci Cu';
  if (name.includes('Kings Mountain')) return 'Kings Mtn.';
  if (name.includes('Silver Peak')) return 'Silver Pk.';
  if (name.includes('Climax')) return 'Climax Mo';
  if (name.includes('Stillwater')) return 'Stillwater';
  if (name.includes('Eagle Mine')) return 'Eagle Ni';
  if (name.includes('Red Dog')) return 'Red Dog AK';
  if (name.includes('Wyoming')) return 'WY Basin';
  if (name.includes('Ogallala')) return 'Ogallala';
  if (name.includes('Grandes Lagos')) return 'Gr. Lagos';
  if (name.includes('Mississippi')) return 'Mississippi';
  if (name.includes('Columbia')) return 'Columbia';
  if (name.includes('Colorado')) return 'Colorado';
  if (name.includes('Floridan')) return 'Floridan';
  if (name.includes('Memphis')) return 'MS Embaym.';
  if (name.includes('Central Valley')) return 'Ctrl. Valley';
  if (name.includes('Estados Unidos')) return 'EUA (DC)';
  if (name.includes('República Federativa')) return 'Brasil (DF)';
  if (name.includes('Carajás')) return 'Carajás Fe';
  if (name.includes('Quadrilátero')) return 'Quad. Fe';
  if (name.includes('Araxá')) return 'Araxá Nb';
  if (name.includes('Catalão')) return 'Catalão Nb';
  if (name.includes('Pitinga')) return 'Pitinga Sn';
  if (name.includes('Serra Verde')) return 'S. Verde';
  if (name.includes('Jequitinhonha')) return 'Jequit. Li';
  if (name.includes('Caetité')) return 'Caetité U';
  if (name.includes('Corumbá')) return 'Urucum Fe';
  if (name.includes('Alter do Chão')) return 'Alt. Chão';
  if (name.includes('Guarani')) return 'Guarani';
  if (name.includes('Amazônica')) return 'Amazônica';
  if (name.includes('São Francisco')) return 'S. Franc.';
  if (name.includes('Tietê')) return 'Paraná-Ti.';
  if (name.includes('Pantanal')) return 'Pantanal';

  const clean = name.split('(')[0].split('/')[0].trim();
  if (clean.length <= 11) return clean;
  return clean.slice(0, 10) + '.';
}

/** Rótulo em português para regiões das Américas */
export function getRegionLabel(region: Region | 'ALL'): string {
  switch (region) {
    case 'North America':
      return 'América do Norte';
    case 'Central America':
      return 'América Central';
    case 'Caribbean':
      return 'Caribe';
    case 'South America':
      return 'América do Sul';
    case 'ALL':
    default:
      return 'Américas';
  }
}

/** Rótulo abreviado para regiões */
export function getShortRegionLabel(region: Region | 'ALL'): string {
  switch (region) {
    case 'North America':
      return 'Am. Norte';
    case 'Central America':
      return 'Am. Central';
    case 'Caribbean':
      return 'Caribe';
    case 'South America':
      return 'Am. Sul';
    case 'ALL':
    default:
      return 'EUA / Am. Norte';
  }
}

/** Rótulo amigável para categorias */
export function getTypeLabel(type: AssetType | 'ALL'): string {
  switch (type) {
    case 'Sovereign':
      return 'Território Nacional';
    case 'Mineral':
      return 'Minerais Críticos (ETR / Li / Cu / Fe)';
    case 'Water':
      return 'Recursos Hídricos (H₂O)';
    case 'ALL':
    default:
      return 'Todos os Ativos dos EUA';
  }
}
