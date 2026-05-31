import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { BucketListContext } from '../../context/BucketListContext';
import { formatPopulation } from '../Explore/CountryCard';
import { Grab, Heart, Trash2, Check, MapPin } from 'lucide-react';

export function WishList({ countries }) {
  const { toggleWishlist, toggleVisited, reorderWishlist } = useContext(BucketListContext);
  
  // Track currently dragged item
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Add nice ghost styling when dragging
    setTimeout(() => {
      e.target.classList.add('dragging');
    }, 0);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    // Trigger reorder in context
    reorderWishlist(draggedIndex, index);
    setDraggedIndex(index);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
    setDraggedIndex(null);
  };

  if (countries.length === 0) {
    return (
      <div className="bucket-empty-state glass-panel animate-fade-in">
        <Heart size={48} className="empty-heart-icon" />
        <h3>Your wishlist is empty</h3>
        <p>Explore countries around the world and click the Heart icon to add them to your travel itinerary!</p>
        <Link to="/explore" className="btn btn-primary">
          <span>Go Explore Countries</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-list-container">
      <p className="drag-instruction-text">
        <Grab size={14} />
        <span>Drag and drop countries to prioritize your travel itinerary!</span>
      </p>

      <div className="wishlist-drag-grid">
        {countries.map((country, index) => {
          const { cca3, name, capital, population, flags, region } = country;
          const commonName = name?.common || 'Unknown';
          const flagUrl = flags?.svg || flags?.png;

          return (
            <div
              key={cca3}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className="draggable-wish-card glass-panel"
            >
              {/* Drag Handle Icon on Hover */}
              <div className="drag-handle-box">
                <Grab size={16} />
              </div>

              {/* Card Main Link */}
              <Link to={`/explore/${cca3.toLowerCase()}`} className="wish-card-body">
                <img src={flagUrl} alt={`Flag of ${commonName}`} className="wish-card-flag" />
                <div className="wish-card-info">
                  <h4>{commonName}</h4>
                  <span className="wish-card-sub"><MapPin size={12} /> {capital ? capital[0] : 'N/A'}, {region}</span>
                </div>
              </Link>

              {/* Action Buttons */}
              <div className="wish-card-actions">
                <button
                  onClick={() => toggleVisited(cca3)}
                  className="wish-action-item-btn done-btn"
                  title="Mark as Visited"
                  aria-label="Mark as Visited"
                >
                  <Check size={16} />
                </button>
                
                <button
                  onClick={() => toggleWishlist(cca3)}
                  className="wish-action-item-btn delete-btn"
                  title="Remove from Wishlist"
                  aria-label="Remove from Wishlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default WishList;
