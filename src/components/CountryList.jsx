import React from 'react';
import StateList from './StateList';

function CountryList({
  countries = [],
  onEditCountry,
  onDeleteCountry,
  onAddState,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity
}) {
  
  const handleEdit = (countryId, currentCountryName) => {
    const newCountryName = prompt('Enter new country name:', currentCountryName);
    if (!newCountryName) return;
    
    const trimmedName = newCountryName.trim();
    if (trimmedName === '') {
      alert('Country name cannot be empty.');
      return;
    }

    if (trimmedName === currentCountryName) {
      return; // No change
    }

    // Check if country name already exists elsewhere (case-insensitive)
    const exists = countries.some(
      c => c.id !== countryId && c.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      alert('Another country with this name already exists.');
      return;
    }

    const isConfirmed = confirm(`Are you sure you want to rename "${currentCountryName}" to "${trimmedName}"?`);
    if (isConfirmed) {
      onEditCountry(countryId, trimmedName);
    }
  };

  const handleDelete = (countryId, countryName) => {
    const isConfirmed = confirm(
      `Are you sure you want to delete the country "${countryName}"? This will permanently delete all its states and cities.`
    );
    if (isConfirmed) {
      onDeleteCountry(countryId);
    }
  };

  if (countries.length === 0) {
    return (
      <div className="no-countries">
        <h3>No Countries Registered</h3>
        <p>Use the "Add Country" button above to register your first country.</p>
      </div>
    );
  }

  return (
    <div className="countries-grid">
      {countries.map((country) => (
        <div key={country.id} className="country-card">
          <div className="country-header">
            <div className="country-title-group">
              <span className="country-icon">🌐</span>
              <span className="country-name">{country.name}</span>
            </div>
            
            <div className="country-actions">
              <button
                id={`edit-country-btn-${country.id}`}
                className="btn btn-edit-outline"
                onClick={() => handleEdit(country.id, country.name)}
              >
                Edit
              </button>
              <button
                id={`delete-country-btn-${country.id}`}
                className="btn btn-danger-outline"
                onClick={() => handleDelete(country.id, country.name)}
              >
                Delete
              </button>
            </div>
          </div>

          <StateList
            countryId={country.id}
            states={country.states}
            onAddState={onAddState}
            onEditState={onEditState}
            onDeleteState={onDeleteState}
            onAddCity={onAddCity}
            onDeleteCity={onDeleteCity}
          />
        </div>
      ))}
    </div>
  );
}

export default CountryList;
