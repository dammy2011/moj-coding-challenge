// Display a single task item with options to edit, delete, and toggle status.

import './TaskItem.css';

function Icon({ name }) {
  const icons = {
    calendar: (
      <>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <path d="M3 10h18" />
        <path d="M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      </>
    ),
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    reopen: (
      <>
        <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        <path d="M3 21v-5h5" />
      </>
    ),
    delete: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6 18 20H6L5 6" />
        <path d="M10 11v5" />
        <path d="M14 11v5" />
      </>
    )
  };

  return (
    <svg
      className="btn-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  );
}

function TaskItem({ task, onDelete, onToggleStatus, onEdit }) {
  const formatDueDate = (dateString) => {
    if (!dateString) return 'No due date';

    const date = new Date(dateString);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })}`;
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'in_progress':
        return 'status-in-progress';
      case 'incomplete':
        return 'status-incomplete';
      default:
        return 'status-default';
    }
  };

  const isCompleted = task.status === 'completed';

  return (
    <div className={`task-item ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-status ${getStatusClass(task.status)}`}>
          {task.status.replace('_', ' ')}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className="task-due-date">
          <Icon name="calendar" />
          {formatDueDate(task.due_date)}
        </span>
      </div>

      <div className="task-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(task)}
        >
          <Icon name="edit" />
          Edit
        </button>

        <button
          className="btn btn-toggle"
          onClick={() => onToggleStatus(task)}
        >
          <Icon name={isCompleted ? 'reopen' : 'check'} />
          {isCompleted ? 'Reopen' : 'Complete'}
        </button>

        <button
          className="btn btn-delete"
          onClick={() => onDelete(task.id)}
        >
          <Icon name="delete" />
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
