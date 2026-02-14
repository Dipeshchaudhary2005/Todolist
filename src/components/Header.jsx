import React from 'react';
import { useTodo } from '../context/TodoContext';

const Header = () => {
  const { tasks, darkMode, dispatch, ACTIONS } = useTodo();

  const pendingCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <div className="logo-icon">✓</div>
            <h1 className="logo-text">TaskFlow</h1>
          </div>
          
          <div className="nav-buttons">
            <button className="nav-btn active">
              All Tasks <span className="badge">{tasks.length}</span>
            </button>
            <button className="nav-btn">
              Completed <span className="badge">{completedCount}</span>
            </button>
          </div>
        </div>

        <div className="header-right">
          <div className="stats-card">
            <div className="stat">
              <div className="stat-value">{pendingCount}</div>
              <div className="stat-label">PENDING</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">{completedCount}</div>
              <div className="stat-label">DONE</div>
            </div>
          </div>
          
          <button 
            className="dark-mode-btn"
            onClick={() => dispatch({ type: ACTIONS.TOGGLE_DARK_MODE })}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;