import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCountryByCode, fetchAllCountries } from '../api/countriesApi';
import CountryInfo from '../components/CountryDetail/CountryInfo';
import ActionButtons from '../components/CountryDetail/ActionButtons';
import { ChevronLeft, Loader2, Compass } from 'lucide-react';

export function CountryDetailPage() {
  const { cca3 } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [borderNames, setBorderNames] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadCountryData() {
      if (!cca3) return;
      setLoading(true);
      setError(null);
      try {
        // Fetch specific country
        const data = await fetchCountryByCode(cca3.toUpperCase());
        
        // Fetch all countries to build neighbor name lookup map
        const all = await fetchAllCountries();
        const lookup = {};
        all.forEach(c => {
          if (c.cca3) {
            lookup[c.cca3] = c.name?.common || c.cca3;
          }
        });

        if (active) {
          setCountry(data);
          setBorderNames(lookup);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load country details.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCountryData();

    return () => {
      active = false;
    };
  }, [cca3]);

  const handleBack = () => {
    // Navigate back or default to explore
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/explore');
    }
  };

  return (
    <main className="detail-page main-layout container">
      {/* Top navigation row */}
      <div className="detail-navigation animate-fade-in">
        <button onClick={handleBack} className="btn btn-outline back-btn">
          <ChevronLeft size={18} />
          <span>Back to Explore</span>
        </button>
      </div>

      {loading && (
        <div className="detail-loading-state flex-center">
          <Loader2 className="animate-spin loader-spinner" size={48} />
          <p>Loading country profile...</p>
        </div>
      )}

      {error && (
        <div className="detail-error-state glass-panel flex-center animate-fade-in">
          <Compass size={48} className="error-icon" />
          <h2>Unable to find country</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/explore')} className="btn btn-primary">
            <span>Return to Explore</span>
          </button>
        </div>
      )}

      {!loading && !error && country && (
        <div className="detail-content-grid">
          {/* Main info card */}
          <div className="detail-main-column">
            <CountryInfo country={country} borderNames={borderNames} />
          </div>

          {/* Action CTAs panel (sticky on desktop) */}
          <div className="detail-side-column">
            <div className="sticky-action-container">
              <ActionButtons cca3={country.cca3} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
export default CountryDetailPage;
