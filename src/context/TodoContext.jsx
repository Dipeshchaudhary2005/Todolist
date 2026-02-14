import React, { useReducer, useEffect } from 'react';
import { ACTIONS } from './todoActions';
import { TodoContext } from './TodoContextCreate';

// Initial state
const initialState = {
  tasks: [],
  filter: 'all',
  searchQuery: '',
  darkMode: false,
};

// Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.LOAD_TASKS:
      return { ...state, tasks: action.payload };
    
    case ACTIONS.ADD_TASK: {
      const newTask = {
        id: Date.now().toString(),
        title: action.payload.title,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      const tasksAfterAdd = [...state.tasks, newTask];
      localStorage.setItem('todos', JSON.stringify(tasksAfterAdd));
      return { ...state, tasks: tasksAfterAdd };
    }
    
    case ACTIONS.UPDATE_TASK: {
      const tasksAfterUpdate = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, title: action.payload.title, updatedAt: new Date().toISOString() }
          : task
      );
      localStorage.setItem('todos', JSON.stringify(tasksAfterUpdate));
      return { ...state, tasks: tasksAfterUpdate };
    }
    
    case ACTIONS.DELETE_TASK: {
      const tasksAfterDelete = state.tasks.filter(task => task.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(tasksAfterDelete));
      return { ...state, tasks: tasksAfterDelete };
    }
    
    case ACTIONS.TOGGLE_COMPLETE: {
      const tasksAfterToggle = state.tasks.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );
      localStorage.setItem('todos', JSON.stringify(tasksAfterToggle));
      return { ...state, tasks: tasksAfterToggle };
    }
    
    case ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload };
    
    case ACTIONS.SET_SEARCH:
      return { ...state, searchQuery: action.payload };
    
    case ACTIONS.TOGGLE_DARK_MODE: {
      const newDarkMode = !state.darkMode;
      localStorage.setItem('darkMode', newDarkMode);
      return { ...state, darkMode: newDarkMode };
    }
    
    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load tasks on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todos');
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (savedTasks) {
      dispatch({ type: ACTIONS.LOAD_TASKS, payload: JSON.parse(savedTasks) });
    }
    
    if (savedDarkMode) {
      dispatch({ type: ACTIONS.TOGGLE_DARK_MODE });
    }
  }, []);

  // Apply dark mode
  useEffect(() => {
    if (state.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [state.darkMode]);

  // Get filtered tasks
  const getFilteredTasks = () => {
    let filtered = state.tasks;

    if (state.filter === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (state.filter === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    }

    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const value = {
    tasks: state.tasks,
    filter: state.filter,
    searchQuery: state.searchQuery,
    darkMode: state.darkMode,
    filteredTasks: getFilteredTasks(),
    dispatch,
    ACTIONS,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

