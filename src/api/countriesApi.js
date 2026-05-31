const BASE_URL = 'https://restcountries.com/v3.1';

// Keep a simple in-memory cache to prevent redundant hits
let countriesCache = null;

/**
 * Fetch all countries with minimal fields to optimize load times
 * @returns {Promise<Array<object>>}
 */
export async function fetchAllCountries() {
  if (countriesCache) {
    return countriesCache;
  }

  const fields = 'name,cca3,capital,population,region,flags,languages,currencies,timezones,borders,area';
  const url = `${BASE_URL}/all?fields=${fields}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch countries: ${response.statusText}`);
    }
    const data = await response.json();
    
    // Sort initially by common name
    data.sort((a, b) => {
      const nameA = a.name?.common || '';
      const nameB = b.name?.common || '';
      return nameA.localeCompare(nameB);
    });

    countriesCache = data;
    return data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
}

/**
 * Fetch a single country by its 3-letter CCA3 code
 * @param {string} code 
 * @returns {Promise<object>}
 */
export async function fetchCountryByCode(code) {
  if (!code) return null;
  const upperCode = code.toUpperCase();
  
  // Try to find in cache first
  if (countriesCache) {
    const cached = countriesCache.find(c => c.cca3 === upperCode);
    if (cached) return cached;
  }

  // Fallback to direct API request
  const url = `${BASE_URL}/alpha/${upperCode}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch country details for code "${upperCode}": ${response.statusText}`);
    }
    const data = await response.json();
    // Some endpoints return an array, check and extract first item
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error(`Error fetching country by code "${upperCode}":`, error);
    throw error;
  }
}
export default {
  fetchAllCountries,
  fetchCountryByCode
};
