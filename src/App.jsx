import React, { useState } from 'react';
import CountryList from './components/CountryList';

const initialCountries = [
  {
    id: 1,
    name: "India",
    states: [
      {
        id: 101,
        name: "Karnataka",
        cities: [
          { id: 1001, name: "Bangalore" },
          { id: 1002, name: "Mysore" }
        ]
      },
      {
        id: 102,
        name: "Maharashtra",
        cities: [
          { id: 1003, name: "Mumbai" },
          { id: 1004, name: "Pune" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "United States",
    states: [
      {
        id: 201,
        name: "California",
        cities: [
          { id: 2001, name: "Los Angeles" },
          { id: 2002, name: "San Francisco" }
        ]
      }
    ]
  }
];

function App() {
  const [countries, setCountries] = useState(initialCountries);

  // Country Handlers
  const handleAddCountry = () => {
    const name = prompt("Enter country name:");
    if (!name) return;

    const trimmedName = name.trim();
    if (trimmedName === '') {
      alert("Country name cannot be empty.");
      return;
    }

    // Check if country already exists (case-insensitive)
    const exists = countries.some(c => c.name.toLowerCase() === trimmedName.toLowerCase());
    if (exists) {
      alert("A country with this name already exists.");
      return;
    }

    const newCountry = {
      id: Date.now(),
      name: trimmedName,
      states: []
    };
    setCountries([...countries, newCountry]);
  };

  const handleEditCountry = (countryId, newName) => {
    setCountries(countries.map(c => 
      c.id === countryId ? { ...c, name: newName } : c
    ));
  };

  const handleDeleteCountry = (countryId) => {
    setCountries(countries.filter(c => c.id !== countryId));
  };

  // State Handlers
  const handleAddState = (countryId, stateName) => {
    setCountries(countries.map(c => {
      if (c.id === countryId) {
        return {
          ...c,
          states: [...c.states, { id: Date.now(), name: stateName, cities: [] }]
        };
      }
      return c;
    }));
  };

  const handleEditState = (countryId, stateId, newStateName) => {
    setCountries(countries.map(c => {
      if (c.id === countryId) {
        return {
          ...c,
          states: c.states.map(s => 
            s.id === stateId ? { ...s, name: newStateName } : s
          )
        };
      }
      return c;
    }));
  };

  const handleDeleteState = (countryId, stateId) => {
    setCountries(countries.map(c => {
      if (c.id === countryId) {
        return {
          ...c,
          states: c.states.filter(s => s.id !== stateId)
        };
      }
      return c;
    }));
  };

  // City Handlers
  const handleAddCity = (countryId, stateId, cityName) => {
    setCountries(countries.map(c => {
      if (c.id === countryId) {
        return {
          ...c,
          states: c.states.map(s => {
            if (s.id === stateId) {
              return {
                ...s,
                cities: [...s.cities, { id: Date.now(), name: cityName }]
              };
            }
            return s;
          })
        };
      }
      return c;
    }));
  };

  const handleDeleteCity = (countryId, stateId, cityId) => {
    setCountries(countries.map(c => {
      if (c.id === countryId) {
        return {
          ...c,
          states: c.states.map(s => {
            if (s.id === stateId) {
              return {
                ...s,
                cities: s.cities.filter(ci => ci.id !== cityId)
              };
            }
            return s;
          })
        };
      }
      return c;
    }));
  };

  // Compute Statistics for Action Bar
  const totalCountries = countries.length;
  const totalStates = countries.reduce((acc, c) => acc + c.states.length, 0);
  const totalCities = countries.reduce((acc, c) => 
    acc + c.states.reduce((acc2, s) => acc2 + s.cities.length, 0), 0
  );

  return (
    <div className="app-container">
      <header>
        <h1 id="app-title">Global Location Manager</h1>
        <p id="app-subtitle">Hierarchical Country, State, and City Dashboard</p>
      </header>

      <main>
        <div className="action-bar">
          <div className="stats-group">
            <span className="stats-badge" id="stats-countries">
              Countries: <strong>{totalCountries}</strong>
            </span>
            <span className="stats-badge" id="stats-states" style={{ marginLeft: '8px' }}>
              States: <strong>{totalStates}</strong>
            </span>
            <span className="stats-badge" id="stats-cities" style={{ marginLeft: '8px' }}>
              Cities: <strong>{totalCities}</strong>
            </span>
          </div>
          <button
            id="add-country-global-btn"
            className="btn btn-primary"
            onClick={handleAddCountry}
          >
            ➕ Add Country
          </button>
        </div>

        <div style={{ marginTop: '24px' }}>
          <CountryList
            countries={countries}
            onEditCountry={handleEditCountry}
            onDeleteCountry={handleDeleteCountry}
            onAddState={handleAddState}
            onEditState={handleEditState}
            onDeleteState={handleDeleteState}
            onAddCity={handleAddCity}
            onDeleteCity={handleDeleteCity}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
