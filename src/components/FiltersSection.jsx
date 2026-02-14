import React from 'react';
import { useTodo } from '../context/TodoContext';

const FiltersSection = () => {
  const { filter, searchQuery, tasks, dispatch, ACTIONS } = useTodo();

  const allCount = tasks.length;
  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="filters-container">
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => dispatch({ type: ACTIONS.SET_SEARCH, payload: e.target.value })}
        />
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: 'all' })}
        >
          All <span className="tab-badge">{allCount}</span>
        </button>
        <button
          className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: 'pending' })}
        >
          Pending <span className="tab-badge">{pendingCount}</span>
        </button>
        <button
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: 'completed' })}
        >
          Completed <span className="tab-badge">{completedCount}</span>
        </button>
      </div>
    </div>
  );
};

export default FiltersSection;