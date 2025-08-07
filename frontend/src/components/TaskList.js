import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks found. Add a new task to get started!</div>;
  }

  // Separate completed and incomplete tasks
  const incompleteTasks = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);

  return (
    <div className="task-list">
      {incompleteTasks.length > 0 && (
        <div className="task-section">
          <h3>Incomplete Tasks</h3>
          <ul className="task-items">
            {incompleteTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))}
          </ul>
        </div>
      )}
      
      {completedTasks.length > 0 && (
        <div className="task-section">
          <h3>Completed Tasks</h3>
          <ul className="task-items">
            {completedTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default TaskList;