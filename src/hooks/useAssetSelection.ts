import { useState, useMemo, useCallback, useEffect } from 'react';
import { Asset, FilterType, FilterContinent, CountryScope } from '../types';
import { sanitizeText } from '../utils/security';

export function useAssetSelection(sourceAssets: Asset[] = [], initialScope: CountryScope = 'BOTH') {
  const [countryScope, setCountryScopeRaw] = useState<CountryScope>(initialScope);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [searchQuery, setSearchQueryRaw] = useState('');
  const [typeFilter, setTypeFilter] = useState<FilterType>('ALL');
  const [continentFilter, setContinentFilter] = useState<FilterContinent>('ALL');

  const setSearchQuery = useCallback((raw: string) => {
    setSearchQueryRaw(sanitizeText(raw, 100));
  }, []);

  const scopedAssets = useMemo(() => {
    if (countryScope === 'BOTH') return sourceAssets;
    return sourceAssets.filter((asset) => asset.countryCode === countryScope);
  }, [sourceAssets, countryScope]);

  // Mantém seleção sincronizada com o escopo e os dados recém-chegados do back-end
  useEffect(() => {
    setSelectedAsset((prev) => {
      if (scopedAssets.length === 0) return prev;
      if (prev && scopedAssets.some((a) => a.id === prev.id)) return prev;
      return scopedAssets[0] ?? null;
    });
  }, [scopedAssets]);

  const setCountryScope = useCallback((next: CountryScope) => {
    setCountryScopeRaw(next);
  }, []);

  const filteredAssets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return scopedAssets.filter((asset) => {
      if (typeFilter !== 'ALL' && asset.type !== typeFilter) {
        return false;
      }

      if (continentFilter !== 'ALL' && asset.continent !== continentFilter) {
        return false;
      }

      if (query) {
        const matchName = asset.name.toLowerCase().includes(query);
        const matchCountry = asset.country.toLowerCase().includes(query);
        const matchRegion = asset.region.toLowerCase().includes(query);
        const matchDomain = asset.strategicDomain.toLowerCase().includes(query);
        const matchDetails = asset.details.toLowerCase().includes(query);
        const matchCapital = asset.capital ? asset.capital.toLowerCase().includes(query) : false;
        const matchLanguage = asset.officialLanguage ? asset.officialLanguage.toLowerCase().includes(query) : false;
        const matchGov = asset.governmentType ? asset.governmentType.toLowerCase().includes(query) : false;
        const matchElements = asset.elements?.some((el) => el.toLowerCase().includes(query)) ?? false;

        return (
          matchName ||
          matchCountry ||
          matchRegion ||
          matchDomain ||
          matchDetails ||
          matchCapital ||
          matchLanguage ||
          matchGov ||
          matchElements
        );
      }

      return true;
    });
  }, [scopedAssets, searchQuery, typeFilter, continentFilter]);

  return {
    countryScope,
    setCountryScope,
    selectedAsset,
    setSelectedAsset,
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    continentFilter,
    setContinentFilter,
    filteredAssets,
    scopedAssets,
    allAssets: sourceAssets
  };
}
