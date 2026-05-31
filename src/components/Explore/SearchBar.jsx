import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export function SearchBar({ 
  searchQuery, 
  setSearchQuery, 
  selectedContinent, 
  setSelectedContinent, 
  sortBy, 
  setSortBy 
}) {
  const continents = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  return (
    <div className="search-filter-section glass-panel animate-fade-in">
      {/* Search Input and Sort Row */}
      <div className="search-sort-row">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search countries by name or capital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-field"
            aria-label="Search countries"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              className="clear-search-btn"
              type="button"
            >
              ✕
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="sort-wrapper">
          <div className="sort-icon-box">
            <ArrowUpDown size={18} className="sort-icon" />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-dropdown"
            aria-label="Sort options"
          >
            <option value="name">Sort by: Name (A-Z)</option>
            <option value="population">Sort by: Population</option>
            <option value="area">Sort by: Area (Size)</option>
          </select>
        </div>
      </div>

      {/* Continent Filter Row */}
      <div className="continents-row">
        <span className="continents-label">
          <SlidersHorizontal size={14} />
          <span>Continents:</span>
        </span>
        <div className="continents-pills-list">
          {continents.map((continent) => {
            const isActive = selectedContinent === continent;
            return (
              <button
                key={continent}
                onClick={() => setSelectedContinent(continent)}
                className={`continent-pill ${isActive ? 'active' : ''}`}
                type="button"
              >
                {continent}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default SearchBar;
