import React, { useState, useContext, useMemo } from 'react';
import { useCountries } from '../hooks/useCountries';
import { BucketListContext } from '../context/BucketListContext';
import WishList from '../components/BucketList/WishList';
import VisitedList from '../components/BucketList/VisitedList';
import { formatPopulation } from '../components/Explore/CountryCard';
import { Globe, Heart, Award, CheckSquare, Loader2 } from 'lucide-react';

export function BucketListPage() {
  const { countries: allCountries, loading } = useCountries();
  const { wishlist, visited } = useContext(BucketListContext);
  
  const [activeTab, setActiveTab] = useState('wishlist'); // 'wishlist' or 'visited'

  // Map cca3 codes to full country details in the exact stored order
  const wishlistCountries = useMemo(() => {
    return wishlist
      .map(code => allCountries.find(c => c.cca3 === code.toUpperCase()))
      .filter(Boolean);
  }, [wishlist, allCountries]);

  const visitedCountries = useMemo(() => {
    return visited
      .map(code => allCountries.find(c => c.cca3 === code.toUpperCase()))
      .filter(Boolean);
  }, [visited, allCountries]);

  // Compute World Population Coverage Stat
  const stats = useMemo(() => {
    if (!allCountries.length) return { totalPop: 0, visitedPop: 0, percent: 0 };

    const totalWorldPop = allCountries.reduce((sum, c) => sum + (c.population || 0), 0);
    const visitedPop = visitedCountries.reduce((sum, c) => sum + (c.population || 0), 0);
    const percentage = totalWorldPop > 0 ? (visitedPop / totalWorldPop) * 100 : 0;

    // Calculate count by region
    const regionStats = {};
    visitedCountries.forEach(c => {
      const reg = c.region || 'Other';
      regionStats[reg] = (regionStats[reg] || 0) + 1;
    });

    return {
      totalPop: totalWorldPop,
      visitedPop,
      percent: percentage.toFixed(3), // 3 decimals for precision
      regions: regionStats,
    };
  }, [allCountries, visitedCountries]);

  return (
    <main className="bucket-list-page main-layout container">
      {/* Page Header */}
      <div className="bucket-header-block animate-fade-in">
        <h1 className="page-title">Your Travel Log</h1>
        <p className="page-subtitle">Track your travels and plan your bucket list destinations.</p>
      </div>

      {loading ? (
        <div className="detail-loading-state flex-center">
          <Loader2 className="animate-spin loader-spinner" size={48} />
          <p>Loading your travel metrics...</p>
        </div>
      ) : (
        <>
          {/* Stats Dashboard Grid */}
          <div className="stats-dashboard-grid animate-fade-in">
            {/* World Coverage Pill */}
            <div className="dashboard-stat-card glass-panel highlight-gradient">
              <div className="dash-card-header">
                <Globe size={20} className="dash-icon" />
                <span>World Coverage</span>
              </div>
              <div className="dash-card-body">
                <h2 className="dash-value">{stats.percent}%</h2>
                <p className="dash-desc">
                  You have covered <strong>{formatPopulation(stats.visitedPop)}</strong> of the world's{' '}
                  {formatPopulation(stats.totalPop)} population.
                </p>
              </div>
            </div>

            {/* Total Visited */}
            <div className="dashboard-stat-card glass-panel">
              <div className="dash-card-header">
                <Award size={20} className="dash-icon" />
                <span>Visited List</span>
              </div>
              <div className="dash-card-body">
                <h2 className="dash-value">{visitedCountries.length}</h2>
                <p className="dash-desc">Countries checked off your bucket list.</p>
              </div>
            </div>

            {/* Total Wishlist */}
            <div className="dashboard-stat-card glass-panel">
              <div className="dash-card-header">
                <Heart size={20} className="dash-icon" />
                <span>Wishlist</span>
              </div>
              <div className="dash-card-body">
                <h2 className="dash-value">{wishlistCountries.length}</h2>
                <p className="dash-desc">Destinations waiting for your discovery.</p>
              </div>
            </div>
          </div>

          {/* Continent breakdown micro-panel */}
          {visitedCountries.length > 0 && (
            <div className="continent-stats-bar glass-panel animate-fade-in">
              <span className="continent-bar-title">Continent Visited:</span>
              <div className="continent-badges-row">
                {Object.entries(stats.regions).map(([region, count]) => (
                  <span key={region} className="continent-count-badge">
                    {region}: <strong>{count}</strong>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="bucket-tabs-container animate-fade-in">
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`bucket-tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
            >
              <Heart size={16} />
              <span>Wishlist ({wishlistCountries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('visited')}
              className={`bucket-tab-btn ${activeTab === 'visited' ? 'active' : ''}`}
            >
              <CheckSquare size={16} />
              <span>Visited ({visitedCountries.length})</span>
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="bucket-tab-content">
            {activeTab === 'wishlist' ? (
              <WishList countries={wishlistCountries} />
            ) : (
              <VisitedList countries={visitedCountries} />
            )}
          </div>
        </>
      )}
    </main>
  );
}
export default BucketListPage;
