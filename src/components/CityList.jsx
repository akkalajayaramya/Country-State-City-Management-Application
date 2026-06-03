import React from 'react';

function CityList({ countryId, stateId, cities = [], onAddCity, onDeleteCity }) {
  
  const handleAdd = () => {
    const cityName = prompt('Enter city name:');
    if (!cityName) return;
    
    const trimmedName = cityName.trim();
    if (trimmedName === '') {
      alert('City name cannot be empty.');
      return;
    }
    
    // Check if city name already exists in this state (case-insensitive)
    const exists = cities.some(
      c => c.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      alert('A city with this name already exists in this state.');
      return;
    }

    onAddCity(countryId, stateId, trimmedName);
  };

  const handleDelete = (cityId, cityName) => {
    const isConfirmed = confirm(`Are you sure you want to delete the city "${cityName}"?`);
    if (isConfirmed) {
      onDeleteCity(countryId, stateId, cityId);
    }
  };

  return (
    <div className="cities-section">
      <div className="cities-header">
        <span className="cities-title">Cities</span>
        <button
          id={`add-city-btn-state-${stateId}`}
          className="btn btn-secondary btn-small"
          onClick={handleAdd}
        >
          + Add City
        </button>
      </div>
      
      {cities.length === 0 ? (
        <p className="empty-state">No cities added yet.</p>
      ) : (
        <div className="cities-grid">
          {cities.map((city) => (
            <div 
              key={city.id} 
              className="city-badge"
              title={`City: ${city.name}`}
            >
              <span>{city.name}</span>
              <button
                id={`delete-city-btn-${city.id}`}
                className="delete-city-btn"
                onClick={() => handleDelete(city.id, city.name)}
                title={`Delete ${city.name}`}
                aria-label={`Delete ${city.name}`}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CityList;
