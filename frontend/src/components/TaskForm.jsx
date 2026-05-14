import { useState } from 'react';
import './TaskForm.css';

const getInitialFormData = (editingTask) => ({
  title: editingTask?.title || '',
  description: editingTask?.description || '',
  status: editingTask?.status || 'incomplete',
  due_date: editingTask?.due_date
    ? new Date(editingTask.due_date).toISOString().slice(0, 16)
    : ''
});

// TaskForm component - creates new tasks
function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [formData, setFormData] = useState(() => getInitialFormData(editingTask));

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.title.trim()) {
      alert('Title is required');// this checks if the title is empty or only contains whitespace. If it is, it shows an alert and prevents the form from being submitted
      return;
    }

    // Prepare data for API
    const taskData = {
      ...formData,
      due_date: formData.due_date || null//this ensures that if the due date is an empty string, it will be sent as null to the backend, 
      // which can handle it appropriately as no due date.
    };

    const isSuccessful = await onSubmit(taskData);

    // Reset form if creating new task
    if (isSuccessful && !editingTask) {
      setFormData({
        title: '',
        description: '',
        status: 'incomplete',
        due_date: ''
      });
    }
  };

  return (
    <div className="task-form-container">
      <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description (optional)"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="incomplete">Incomplete</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="due_date">Due Date & Time</label>
          <input
            type="datetime-local"
            id="due_date"
            name="due_date"
            value={formData.due_date}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingTask ? 'Update Task' : 'Create Task'}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
