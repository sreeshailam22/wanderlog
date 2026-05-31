import React, { useState, useEffect } from 'react';
import CountryCard from './CountryCard';
import { Compass, RefreshCw } from 'lucide-react';

export function CountryGrid({ countries, loading, error, resetFilters }) {
  const [visibleCount, setVisibleCount] = useState(12);

  // Reset page pagination whenever filtered list changes
  useEffect(() => {
    setVisibleCount(12);
  }, [countries]);

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, countries.length));
  };

  // Skeleton Loaders
  if (loading) {
    return (
      <div className="skeleton-grid-container">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="skeleton-card glass-panel">
            <div className="skeleton-image animate-pulse"></div>
            <div className="skeleton-info">
              <div className="skeleton-title animate-pulse"></div>
              <div className="skeleton-text animate-pulse"></div>
              <div className="skeleton-text animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid-error-container glass-panel">
        <h3>Something went wrong</h3>
        <p>{error}</p>
        <button onClick={resetFilters} className="btn btn-primary">
          <RefreshCw size={16} />
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  if (countries.length === 0) {
    return (
      <div className="grid-empty-container glass-panel animate-fade-in">
        <Compass size={48} className="empty-icon" />
        <h3>No countries match your search</h3>
        <p>Try clearing your search query or choosing another continent.</p>
        <button onClick={resetFilters} className="btn btn-outline">
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  const visibleCountries = countries.slice(0, visibleCount);
  const hasMore = visibleCount < countries.length;

  return (
    <div className="grid-section">
      <div className="countries-grid">
        {visibleCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>

      {hasMore && (
        <div className="load-more-container flex-center">
          <button onClick={loadMore} className="btn btn-outline load-more-btn">
            <span>Show More Countries</span>
            <span className="load-more-counter">
              ({visibleCount} of {countries.length})
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
export default CountryGrid;
