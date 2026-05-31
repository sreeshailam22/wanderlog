import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BucketListContext } from '../../context/BucketListContext';
import { MapPin, Users, Globe, Heart, Check } from 'lucide-react';

/**
 * Format population helper (e.g. 67.75M, 1.43B)
 */
export function formatPopulation(num) {
  if (!num && num !== 0) return 'N/A';
  if (num >= 1e9) {
    return `${(num / 1e9).toFixed(2)}B`;
  }
  if (num >= 1e6) {
    return `${(num / 1e6).toFixed(2)}M`;
  }
  if (num >= 1e3) {
    return `${(num / 1e3).toFixed(1)}K`;
  }
  return num.toString();
}

export function CountryCard({ country }) {
  const navigate = useNavigate();
  const { toggleWishlist, toggleVisited, inWishlist, inVisited } = useContext(BucketListContext);

  const { cca3, name, capital, population, region, flags } = country;
  
  const commonName = name?.common || 'Unknown Country';
  const capitalName = capital && capital.length > 0 ? capital[0] : 'N/A';
  const flagUrl = flags?.svg || flags?.png || 'https://via.placeholder.com/150';

  const isWished = inWishlist(cca3);
  const isVisited = inVisited(cca3);

  const handleCardClick = () => {
    navigate(`/explore/${cca3.toLowerCase()}`);
  };

  const handleWishToggle = (e) => {
    e.stopPropagation(); // prevent card click navigation
    toggleWishlist(cca3);
  };

  const handleVisitedToggle = (e) => {
    e.stopPropagation(); // prevent card click navigation
    toggleVisited(cca3);
  };

  return (
    <div className="country-card glass-panel animate-fade-in" onClick={handleCardClick}>
      {/* Flag Container */}
      <div className="card-flag-wrapper">
        <img src={flagUrl} alt={`Flag of ${commonName}`} className="card-flag-img" loading="lazy" />
        <div className="card-flag-overlay"></div>
      </div>

      {/* Info Container */}
      <div className="card-info">
        <h3 className="card-title" title={commonName}>{commonName}</h3>
        
        <div className="card-details-grid">
          <div className="card-detail-item">
            <MapPin size={14} className="detail-icon" />
            <span className="detail-text" title={capitalName}>{capitalName}</span>
          </div>

          <div className="card-detail-item">
            <Users size={14} className="detail-icon" />
            <span className="detail-text">{formatPopulation(population)}</span>
          </div>

          <div className="card-detail-item">
            <Globe size={14} className="detail-icon" />
            <span className="detail-text">{region}</span>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="card-actions-wrapper">
        <button 
          onClick={handleWishToggle} 
          className={`card-action-btn wish-btn ${isWished ? 'active' : ''}`}
          aria-label={isWished ? "Remove from Wishlist" : "Add to Wishlist"}
          title={isWished ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={16} fill={isWished ? "currentColor" : "none"} />
        </button>

        <button 
          onClick={handleVisitedToggle} 
          className={`card-action-btn visit-btn ${isVisited ? 'active' : ''}`}
          aria-label={isVisited ? "Remove from Visited" : "Mark as Visited"}
          title={isVisited ? "Remove from Visited" : "Mark as Visited"}
        >
          <Check size={16} strokeWidth={isVisited ? 3 : 2} />
        </button>
      </div>
    </div>
  );
}
export default CountryCard;
