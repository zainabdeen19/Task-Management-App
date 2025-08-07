import React, { useState } from 'react';
import './AddTaskForm.css';

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate input
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }
    
    if (title.trim().length > 100) {
      setError('Task title must be less than 100 characters');
      return;
    }
    
    // Add task and reset form
    onAddTask(title.trim());
    setTitle('');
    setError('');
  };

  const handleChange = (e) => {
    setTitle(e.target.value);
    
    // Clear error when user starts typing
    if (error && e.target.value.trim()) {
      setError('');
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          value={title}
          onChange={handleChange}
          placeholder="Enter a new task..."
          className="task-input"
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>
      {error && <div className="form-error">{error}</div>}
    </form>
  );
}

export default AddTaskForm;