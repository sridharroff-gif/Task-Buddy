export default function ConfirmDialog({ task, onCancel, onConfirm }) {
  if (!task) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="confirm-title">Delete Task</h2>
        </div>
        <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>
          Are you sure you want to delete <strong>{task.title}</strong>? This
          action cannot be undone.
        </p>
        <div className="modal-footer">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
