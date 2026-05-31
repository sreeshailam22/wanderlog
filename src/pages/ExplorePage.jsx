import React from 'react';
import useCountries from '../hooks/useCountries';
import SearchBar from '../components/Explore/SearchBar';
import CountryGrid from '../components/Explore/CountryGrid';

export function ExplorePage() {
  const {
    filteredCountries,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedContinent,
    setSelectedContinent,
    sortBy,
    setSortBy,
  } = useCountries();

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedContinent('All');
    setSortBy('name');
  };

  return (
    <main className="explore-page main-layout container">
      <div className="explore-header animate-fade-in">
        <h1 className="page-title">Explore the World</h1>
        <p className="page-subtitle">Search, filter, and plan your next big adventures.</p>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedContinent={selectedContinent}
        setSelectedContinent={setSelectedContinent}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <CountryGrid
        countries={filteredCountries}
        loading={loading}
        error={error}
        resetFilters={handleResetFilters}
      />
    </main>
  );
}
export default ExplorePage;
