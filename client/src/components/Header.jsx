export default function Header({
  theme,
  onToggleTheme,
  onOpenAdd,
  onExportCsv,
  onPrintPdf
}) {
  return (
    <header className="app-header">
      <div className="brand-block">
        <div className="brand-mark" aria-hidden="true">
          TB
        </div>
        <div>
          <h1 className="brand-title">TaskBuddy</h1>
          <p className="brand-tagline">
            Your workspace. Your priorities. Your progress.
          </p>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
        >
          {theme === 'dark' ? 'Emerald Light' : 'Emerald Dark'}
        </button>

        <button type="button" className="btn" onClick={onExportCsv}>
          Export CSV
        </button>

        <button type="button" className="btn" onClick={onPrintPdf}>
          Print / PDF
        </button>

        <button type="button" className="btn btn-primary" onClick={onOpenAdd}>
          + Add Task
        </button>
      </div>
    </header>
  );
}
