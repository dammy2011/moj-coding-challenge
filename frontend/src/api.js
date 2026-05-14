// this is to centarlize API calls to the backend, so that we can  easilly change the API endpoint if needed
// this also improve readability and enables us maintain the codebase more easily by keeping all API calls in one place.

import axios from 'axios';

// Base URL for your Django backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';


// Create axios instance with base URL
const api = axios.create({
  baseURL: API_BASE_URL,
});

// API CRUD functions for tasks
export const taskApi = {
  // Get all tasks
  getTasks: () => api.get('/tasks/'),

  // Get a single task by ID
  getTaskById: (id) => api.get(`/tasks/${id}/`),

  // Create a new task
  createTask: (task) => api.post('/tasks/', task),

  // Update a task
  updateTask: (id, task) => api.put(`/tasks/${id}/`, task),

  // Delete a task
  deleteTask: (id) => api.delete(`/tasks/${id}/`),
};

export default api;
