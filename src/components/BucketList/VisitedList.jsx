import React from 'react';
import { Link } from 'react-router-dom';
import CountryCard from '../Explore/CountryCard';
import { Compass, CheckSquare } from 'lucide-react';

export function VisitedList({ countries }) {
  if (countries.length === 0) {
    return (
      <div className="bucket-empty-state glass-panel animate-fade-in">
        <CheckSquare size={48} className="empty-check-icon" />
        <h3>No visited countries yet</h3>
        <p>Keep exploring and checking off the places you've been. Your stats will update automatically!</p>
        <Link to="/explore" className="btn btn-primary">
          <span>Explore and Mark Visited</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="visited-grid-container">
      <div className="countries-grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}
export default VisitedList;
