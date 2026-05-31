import React, { useContext } from 'react';
import { BucketListContext } from '../../context/BucketListContext';
import { Heart, Check, Trash2 } from 'lucide-react';

export function ActionButtons({ cca3 }) {
  const { toggleWishlist, toggleVisited, inWishlist, inVisited } = useContext(BucketListContext);

  const isWished = inWishlist(cca3);
  const isVisited = inVisited(cca3);

  return (
    <div className="detail-actions-block glass-panel animate-fade-in">
      {/* Bucket List Wishlist Action */}
      <button
        onClick={() => toggleWishlist(cca3)}
        className={`btn detail-action-btn-wide wish-action-btn ${isWished ? 'active' : ''}`}
      >
        <Heart size={22} fill={isWished ? 'currentColor' : 'none'} />
        <span>{isWished ? 'Remove from Wishlist' : 'Add to Bucket List'}</span>
      </button>

      {/* Visited Action */}
      <button
        onClick={() => toggleVisited(cca3)}
        className={`btn detail-action-btn-wide visit-action-btn ${isVisited ? 'active' : ''}`}
      >
        <Check size={22} strokeWidth={isVisited ? 3 : 2} />
        <span>{isVisited ? 'Marked as Visited!' : 'Mark as Visited'}</span>
      </button>
    </div>
  );
}
export default ActionButtons;
