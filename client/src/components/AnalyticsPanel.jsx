export default function AnalyticsPanel({ analytics }) {
  return (
    <section className="analytics-panel" aria-label="Progress and category summary">
      <div>
        <div className="progress-header">
          <span>Overall Progress</span>
          <span>{analytics.completionRate}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={analytics.completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${analytics.completionRate}%` }}
          />
        </div>
        <div className="mini-metrics">
          <span className="mini-pill">In Progress: {analytics.inProgress}</span>
          <span className="mini-pill">Overdue: {analytics.overdue}</span>
          <span className="mini-pill">
            Priority (H/M/L): {analytics.byPriority.HIGH}/{analytics.byPriority.MEDIUM}/
            {analytics.byPriority.LOW}
          </span>
        </div>
      </div>

      <div>
        <div className="progress-header">
          <span>Categories</span>
        </div>
        <div className="category-summary">
          {analytics.byCategory.map((cat) => (
            <span key={cat.id} className="category-chip">
              <span
                className="category-dot"
                style={{ backgroundColor: cat.color }}
                aria-hidden="true"
              />
              <span>{cat.name}:</span>
              <strong>{cat.count}</strong>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
