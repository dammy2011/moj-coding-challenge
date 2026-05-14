import TaskItem from './TaskItem';

// TaskList component - displays all tasks
function TaskList({ tasks, onDelete, onToggleStatus, onEdit }) {
  // If no tasks, show empty message
  if (tasks.length === 0) {
    return (
      <div className="task-list empty">
        <p>No tasks yet. Create your first task above!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>Tasks List</h2>
      <div className="task-grid">  
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;