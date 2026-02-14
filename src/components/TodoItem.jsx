import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

const TodoItem = ({ task }) => {
  const { dispatch, ACTIONS } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.title);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = () => {
    dispatch({ type: ACTIONS.TOGGLE_COMPLETE, payload: task.id });
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      dispatch({ type: ACTIONS.DELETE_TASK, payload: task.id });
    }, 300);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editText.trim()) {
      dispatch({
        type: ACTIONS.UPDATE_TASK,
        payload: { id: task.id, title: editText.trim() },
      });
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}>
      <div className="priority-line"></div>
      
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          id={`task-${task.id}`}
        />
        <label htmlFor={`task-${task.id}`} className="checkbox-custom"></label>
      </div>

      {isEditing ? (
        <input
          type="text"
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      ) : (
        <div className="todo-content" onClick={handleEdit}>
          <span className={`todo-title ${task.completed ? 'completed-text' : ''}`}>
            {task.title}
          </span>
        </div>
      )}

      <div className="todo-actions">
        <button className="action-btn edit-btn" onClick={handleEdit} title="Edit">
          ✏️
        </button>
        <button className="action-btn delete-btn" onClick={handleDelete} title="Delete">
          
        </button>
      </div>
    </div>
  );
};

export default TodoItem;