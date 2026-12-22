import { isTaskOverdue } from '../utils/taskHelpers';

const PRIORITY_CLASS = {
  HIGH: 'badge-high',
  MEDIUM: 'badge-medium',
  LOW: 'badge-low'
};

const STATUS_LABEL = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed'
};

export default function TaskItem({
  task,
  category,
  onToggleComplete,
  onEdit,
  onDelete
}) {
  const isCompleted = task.status === 'COMPLETED';
  const overdue = isTaskOverdue(task);

  return (
    <article className={`task-card ${isCompleted ? 'is-completed' : ''}`}>
      <div className="task-main">
        <div className="task-title-row">
          <h3 className="task-title">{task.title}</h3>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`badge ${PRIORITY_CLASS[task.priority] || 'badge-medium'}`}>
            Priority: {task.priority}
          </span>

          <span
            className={`badge ${isCompleted ? 'badge-completed' : 'badge-status'}`}
          >
            Status: {STATUS_LABEL[task.status] || task.status}
          </span>

          {category && (
            <span className="category-chip">
              <span
                className="category-dot"
                style={{ backgroundColor: category.color }}
                aria-hidden="true"
              />
              {category.name}
            </span>
          )}

          {task.dueDate && (
            <span className="badge badge-status">Due: {task.dueDate}</span>
          )}

          {overdue && <span className="badge badge-overdue">Overdue</span>}
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => onToggleComplete(task)}
        >
          {isCompleted ? 'Reopen' : 'Complete'}
        </button>

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
