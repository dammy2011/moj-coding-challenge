// this Manages application state and coordinates between components, 
// handling task data and user interactions. 
// It uses React hooks to manage state and side effects, 
// and communicates with the backend API to perform CRUD operations on tasks.
// The App component also renders the TaskForm for creating/editing tasks 
// and the TaskList for displaying existing tasks, while providing feedback on loading states and errors.

import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { taskApi } from './api';
import './App.css';

// useState is a React hook that allows you to add and update the state in a functional component. 
function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  

  // Load all tasks from API
  const loadTasks = async () => {
    try {
      // the try catch err block is used to handle any errors that may occur during the API call which prevents the app from failing/crashing
      const response = await taskApi.getTasks();//
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks');
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };
  



// useEffect is a React hook that allows you to perform side effects in functional components, 
// such as fetching data from an API when the component mounts.
// Load tasks when component mounts(initial render) which builds the DOM and updates it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTasks();
  }, []);//
  // we pass an empty dependency array as the second argument to useEffect, 
  // which means this effect will only run once when the component mounts, preventing it from running on every re-render.

  

  // creating event handlers for creating, updating, deleting, and toggling task status.
  // Create a new task
  const handleCreateTask = async (taskData) => {
    try {
      await taskApi.createTask(taskData);
      await loadTasks(); // Reload tasks
      return true;
    } catch (err) {
      alert('Failed to create task');
      console.error('Error creating task:', err);
      return false;
    }
  };

  // Load a single task by ID
  const loadSingleTask = async (taskId) => {
    const response = await taskApi.getTaskById(taskId);
    return response.data;
  };



  // Update an existing task
  const handleUpdateTask = async (taskData) => {
    try {
      await taskApi.updateTask(editingTask.id, taskData);
      await loadTasks(); // Reload tasks
      setEditingTask(null); // Exit edit mode
      return true;
    } catch (err) {
      alert('Failed to update task');
      console.error('Error updating task:', err);
      return false;
    }
  };

  // Delete a task
  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskApi.deleteTask(taskId);
        await loadTasks(); // Reload tasks
      } catch (err) {
        alert('Failed to delete task');
        console.error('Error deleting task:', err);
      }
    }
  };

  // Toggle task status (complete/incomplete)
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'incomplete' : 'completed';
    try {
      await taskApi.updateTask(task.id, { ...task, status: newStatus });
      await loadTasks(); // Reload tasks
    } catch (err) {
      alert('Failed to update task status');
      console.error('Error updating task status:', err);
    }
  };

  // Start editing a task
  const handleEditTask = async (task) => {
    try {
      // Load the latest task data from server
      const latestTask = await loadSingleTask(task.id);
      setEditingTask(latestTask); // Set the fresh data
    } catch (err) {
      alert('Failed to load task details');
      console.error('Error loading task:', err);
    }
  };
  

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Handle form submission (create or update)
  const handleFormSubmit = async (taskData) => {
    if (editingTask) {
      return handleUpdateTask(taskData);
    } else {
      return handleCreateTask(taskData);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Manage your tasks efficiently</p>
      </header>

      <main className="app-main">
        <TaskForm
          key={editingTask?.id || 'new-task'}
          onSubmit={handleFormSubmit}
          editingTask={editingTask}
          onCancel={handleCancelEdit}
        />

        {loading && <div className="loading">Loading tasks...</div>}

        {error && <div className="error">{error}</div>}

        {!loading && !error && (
          <TaskList
            tasks={tasks}
            onDelete={handleDeleteTask}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEditTask}
          />
        )}
      </main>
    </div>
  );
}

export default App;
