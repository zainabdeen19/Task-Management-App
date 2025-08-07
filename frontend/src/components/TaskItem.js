import React from 'react';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete }) {
  const handleToggle = () => {
    onToggle(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <li className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={handleToggle}
          className="task-checkbox"
        />
        <span className="task-title">{task.title}</span>
      </div>
      <div className="task-actions">
        <span className="task-date">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
        <button 
          onClick={handleDelete}
          className="delete-button"
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
    </li>
  );
}

export default TaskItem;