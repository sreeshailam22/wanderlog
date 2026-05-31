import React from 'react';
import { Link } from 'react-router-dom';
import { formatPopulation } from '../Explore/CountryCard';
import { Landmark, Users, MessageSquare, BadgeDollarSign, Clock, MapPin } from 'lucide-react';

export function CountryInfo({ country, borderNames = {} }) {
  const {
    name,
    capital,
    population,
    region,
    flags,
    languages,
    currencies,
    timezones,
    borders,
  } = country;

  const commonName = name?.common || 'Unknown Country';
  const officialName = name?.official || '';
  const flagUrl = flags?.svg || flags?.png || 'https://via.placeholder.com/150';
  const capitalName = capital && capital.length > 0 ? capital[0] : 'N/A';

  // Format languages list
  const languagesList = languages ? Object.values(languages).join(', ') : 'N/A';

  // Format currencies list
  const currenciesList = currencies
    ? Object.values(currencies)
        .map(curr => `${curr.name} (${curr.symbol || ''})`)
        .join(', ')
    : 'N/A';

  // Format timezones
  const timezonesList = timezones ? timezones.slice(0, 3).join(', ') : 'N/A';

  return (
    <div className="country-info-card glass-panel animate-fade-in">
      {/* Banner Flag */}
      <div className="detail-flag-banner">
        <img src={flagUrl} alt={`Flag of ${commonName}`} className="detail-flag-img" />
        <div className="detail-flag-overlay"></div>
      </div>

      {/* Main Title Header */}
      <div className="detail-header-block">
        <h1 className="detail-country-title">{commonName}</h1>
        {officialName && <p className="detail-official-name">{officialName}</p>}
        <div className="detail-region-badge">
          <MapPin size={14} />
          <span>{capitalName}, {region}</span>
        </div>
      </div>

      {/* Core Stats Grid */}
      <div className="stats-info-grid">
        {/* Capital */}
        <div className="stat-card">
          <div className="stat-header">
            <Landmark size={20} className="stat-icon" />
            <span>Capital</span>
          </div>
          <div className="stat-value">{capitalName}</div>
        </div>

        {/* Population */}
        <div className="stat-card">
          <div className="stat-header">
            <Users size={20} className="stat-icon" />
            <span>Population</span>
          </div>
          <div className="stat-value">{formatPopulation(population)}</div>
        </div>

        {/* Languages */}
        <div className="stat-card">
          <div className="stat-header">
            <MessageSquare size={20} className="stat-icon" />
            <span>Languages</span>
          </div>
          <div className="stat-value" title={languagesList}>{languagesList}</div>
        </div>

        {/* Currencies */}
        <div className="stat-card">
          <div className="stat-header">
            <BadgeDollarSign size={20} className="stat-icon" />
            <span>Currencies</span>
          </div>
          <div className="stat-value" title={currenciesList}>{currenciesList}</div>
        </div>

        {/* Timezones */}
        <div className="stat-card timezone-card">
          <div className="stat-header">
            <Clock size={20} className="stat-icon" />
            <span>Timezones</span>
          </div>
          <div className="stat-value" title={timezonesList}>{timezonesList}</div>
        </div>
      </div>

      {/* Neighbors Section */}
      <div className="neighbors-block">
        <h3 className="neighbors-title">Neighboring Countries</h3>
        {borders && borders.length > 0 ? (
          <div className="neighbors-badges-list">
            {borders.map(code => {
              const neighborName = borderNames[code] || code;
              return (
                <Link
                  key={code}
                  to={`/explore/${code.toLowerCase()}`}
                  className="neighbor-badge-pill"
                >
                  <span>{neighborName}</span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="no-neighbors-text">Island country with no bordering land masses.</p>
        )}
      </div>
    </div>
  );
}
export default CountryInfo;
