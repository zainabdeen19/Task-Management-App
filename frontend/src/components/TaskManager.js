import React, { useState, useEffect } from 'react';
import TaskService from '../services/TaskService';
import AddTaskForm from './AddTaskForm';
import TaskList from './TaskList';
import './TaskManager.css';

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await TaskService.getAllTasks();
      setTasks(tasksData);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks. Please try again later.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title) => {
    try {
      const newTask = await TaskService.createTask(title);
      setTasks([...tasks, newTask]);
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  const toggleTaskCompletion = async (id) => {
    try {
      const updatedTask = await TaskService.toggleTaskCompletion(id);
      setTasks(tasks.map(task => 
        task.id === id ? updatedTask : task
      ));
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error toggling task completion:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await TaskService.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="task-manager">
      <h2>My Tasks</h2>
      {error && <div className="error-message">{error}</div>}
      <AddTaskForm onAddTask={addTask} />
      <TaskList 
        tasks={tasks} 
        onToggleTask={toggleTaskCompletion}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}

export default TaskManager;