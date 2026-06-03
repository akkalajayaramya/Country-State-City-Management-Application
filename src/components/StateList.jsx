import React from 'react';
import CityList from './CityList';

function StateList({
  countryId,
  states = [],
  onAddState,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity
}) {
  
  const handleAdd = () => {
    const stateName = prompt('Enter state name:');
    if (!stateName) return;
    
    const trimmedName = stateName.trim();
    if (trimmedName === '') {
      alert('State name cannot be empty.');
      return;
    }

    // Check if state name already exists in this country (case-insensitive)
    const exists = states.some(
      s => s.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      alert('A state with this name already exists in this country.');
      return;
    }

    onAddState(countryId, trimmedName);
  };

  const handleEdit = (stateId, currentStateName) => {
    const newStateName = prompt('Enter new state name:', currentStateName);
    if (!newStateName) return;
    
    const trimmedName = newStateName.trim();
    if (trimmedName === '') {
      alert('State name cannot be empty.');
      return;
    }
    
    if (trimmedName === currentStateName) {
      return; // No change
    }

    // Check if state name already exists in other states of this country (case-insensitive)
    const exists = states.some(
      s => s.id !== stateId && s.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      alert('Another state with this name already exists in this country.');
      return;
    }

    const isConfirmed = confirm(`Are you sure you want to rename "${currentStateName}" to "${trimmedName}"?`);
    if (isConfirmed) {
      onEditState(countryId, stateId, trimmedName);
    }
  };

  const handleDelete = (stateId, stateName) => {
    const isConfirmed = confirm(
      `Are you sure you want to delete the state "${stateName}"? All its cities will be deleted permanently.`
    );
    if (isConfirmed) {
      onDeleteState(countryId, stateId);
    }
  };

  return (
    <div className="states-section">
      <div className="states-header">
        <h3 className="states-title">States / Provinces</h3>
        <button
          id={`add-state-btn-country-${countryId}`}
          className="btn btn-secondary btn-small"
          onClick={handleAdd}
        >
          + Add State
        </button>
      </div>

      {states.length === 0 ? (
        <p className="empty-state">No states added yet.</p>
      ) : (
        <div className="states-list">
          {states.map((state) => (
            <div key={state.id} className="state-card">
              <div className="state-header">
                <span className="state-name">{state.name}</span>
                <div className="state-actions">
                  <button
                    id={`edit-state-btn-${state.id}`}
                    className="btn btn-edit-outline"
                    onClick={() => handleEdit(state.id, state.name)}
                  >
                    Edit
                  </button>
                  <button
                    id={`delete-state-btn-${state.id}`}
                    className="btn btn-danger-outline"
                    onClick={() => handleDelete(state.id, state.name)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <CityList
                countryId={countryId}
                stateId={state.id}
                cities={state.cities}
                onAddCity={onAddCity}
                onDeleteCity={onDeleteCity}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StateList;
