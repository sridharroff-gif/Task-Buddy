export default function FilterBar({
  filters,
  categories,
  onChange,
  onClear
}) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'ALL' ||
    filters.priority !== 'ALL' ||
    filters.categoryId !== 'ALL' ||
    filters.overdueOnly;

  return (
    <section className="controls-panel" aria-label="Search and filters">
      <div className="controls-row">
        <input
          type="search"
          className="input search-input"
          placeholder="Search tasks by title or description..."
          aria-label="Search tasks"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />

        <select
          className="select"
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) => onChange({ status: e.target.value })}
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <select
          className="select"
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) => onChange({ priority: e.target.value })}
        >
          <option value="ALL">All Priorities</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        <select
          className="select"
          aria-label="Filter by category"
          value={filters.categoryId}
          onChange={(e) => onChange({ categoryId: e.target.value })}
        >
          <option value="ALL">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={String(cat.id)}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          className="select"
          aria-label="Sort tasks"
          value={filters.sortBy}
          onChange={(e) => onChange({ sortBy: e.target.value })}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="updated">Recently Updated</option>
        </select>
      </div>

      <div className="controls-row">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.overdueOnly}
            onChange={(e) => onChange({ overdueOnly: e.target.checked })}
          />
          <span>Overdue only</span>
        </label>

        {hasActiveFilters && (
          <button type="button" className="btn btn-sm" onClick={onClear}>
            Clear Filters
          </button>
        )}
      </div>
    </section>
  );
}
