import axios from 'axios';

const API_BASE_URL = '/api/tasks';

class TaskService {
  // Get all tasks
  async getAllTasks() {
    try {
      const response = await axios.get(API_BASE_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  // Create a new task
  async createTask(title) {
    try {
      const response = await axios.post(API_BASE_URL, { title });
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  // Toggle task completion status
  async toggleTaskCompletion(id) {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}/toggle`);
      return response.data;
    } catch (error) {
      console.error('Error toggling task completion:', error);
      throw error;
    }
  }

  // Delete a task
  async deleteTask(id) {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }
}

export default new TaskService();