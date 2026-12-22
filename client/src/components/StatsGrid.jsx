export default function StatsGrid({ analytics }) {
  return (
    <section className="stats-grid" aria-label="Task statistics">
      <div className="stat-card">
        <div className="stat-label">Total Tasks</div>
        <div className="stat-value">{analytics.total}</div>
        <div className="stat-sub">All saved tasks</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Completed</div>
        <div className="stat-value" style={{ color: 'var(--success)' }}>
          {analytics.completed}
        </div>
        <div className="stat-sub">{analytics.completionRate}% completion rate</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Pending</div>
        <div className="stat-value" style={{ color: 'var(--gold)' }}>
          {analytics.pending}
        </div>
        <div className="stat-sub">Waiting to start</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">High Priority</div>
        <div className="stat-value" style={{ color: 'var(--danger)' }}>
          {analytics.highPriorityActive}
        </div>
        <div className="stat-sub">Active high-priority tasks</div>
      </div>
    </section>
  );
}
