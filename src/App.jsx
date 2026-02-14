import React, { useState } from 'react';
import { TodoProvider, useTodo } from './context/TodoContext';
import Header from './components/Header';
import FiltersSection from './components/FiltersSection';
import TodoItem from './components/TodoItem';
import './App.css';

function TodoApp() {
  const { filteredTasks, dispatch, ACTIONS } = useTodo();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      dispatch({
        type: ACTIONS.ADD_TASK,
        payload: { title: newTaskTitle.trim() },
      });
      setNewTaskTitle('');
      setShowAddForm(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    } else if (e.key === 'Escape') {
      setNewTaskTitle('');
      setShowAddForm(false);
    }
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="content-wrapper">
          <div className="page-header">
            <div>
              <h2 className="page-title">My Tasks</h2>
              <p className="page-subtitle">Stay organized and productive with your task list</p>
            </div>
            <button 
              className="add-task-btn"
              onClick={() => setShowAddForm(true)}
            >
              + New Task
            </button>
          </div>

          {showAddForm && (
            <div className="add-task-form">
              <input
                type="text"
                className="add-task-input"
                placeholder="Enter task title..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={handleKeyPress}
                autoFocus
              />
              <div className="form-actions">
                <button className="btn-cancel" onClick={() => {
                  setNewTaskTitle('');
                  setShowAddForm(false);
                }}>
                  Cancel
                </button>
                <button className="btn-add" onClick={handleAddTask}>
                  Add Task
                </button>
              </div>
            </div>
          )}

          <div className="filters-section">
            <FiltersSection />
          </div>

          <div className="tasks-list">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <p className="empty-text">No tasks found</p>
                <p className="empty-subtext">Add a new task to get started!</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <TodoItem key={task.id} task={task} />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}

export default App;