import { useState, useEffect, useMemo } from 'react';
import { fetchAllCountries } from '../api/countriesApi';

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Search & Sort states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'population', 'area'

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAllCountries();
        if (active) {
          setCountries(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to fetch country database.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, []);

  // Compute filtered and sorted countries
  const filteredCountries = useMemo(() => {
    if (!countries.length) return [];

    let result = [...countries];

    // 1. Filter by search query (name or capital)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(c => {
        const nameCommon = c.name?.common?.toLowerCase() || '';
        const nameOfficial = c.name?.official?.toLowerCase() || '';
        const capital = c.capital ? c.capital.join(' ').toLowerCase() : '';
        return nameCommon.includes(q) || nameOfficial.includes(q) || capital.includes(q);
      });
    }

    // 2. Filter by continent
    if (selectedContinent !== 'All') {
      result = result.filter(c => {
        // Map API region to filter category
        // Continent names in UI: All, Africa, Americas, Asia, Europe, Oceania
        const region = c.region || '';
        return region.toLowerCase() === selectedContinent.toLowerCase();
      });
    }

    // 3. Sort
    result.sort((a, b) => {
      if (sortBy === 'population') {
        // Descending
        return (b.population || 0) - (a.population || 0);
      } else if (sortBy === 'area') {
        // Descending
        return (b.area || 0) - (a.area || 0);
      } else {
        // Name Ascending
        const nameA = a.name?.common || '';
        const nameB = b.name?.common || '';
        return nameA.localeCompare(nameB);
      }
    });

    return result;
  }, [countries, searchQuery, selectedContinent, sortBy]);

  return {
    countries,
    filteredCountries,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedContinent,
    setSelectedContinent,
    sortBy,
    setSortBy,
  };
}
export default useCountries;
