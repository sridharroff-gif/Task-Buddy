import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import AnalyticsPanel from './components/AnalyticsPanel';
import FilterBar from './components/FilterBar';
import TaskItem from './components/TaskItem';
import TaskFormModal from './components/TaskFormModal';
import ConfirmDialog from './components/ConfirmDialog';
import {
  loadTheme,
  saveTheme,
  loadCategories,
  loadTasks,
  saveTasks,
  createTaskRecord
} from './utils/storage';
import {
  filterAndSortTasks,
  computeAnalytics,
  exportTasksToCsv
} from './utils/taskHelpers';

const DEFAULT_FILTERS = {
  search: '',
  status: 'ALL',
  priority: 'ALL',
  categoryId: 'ALL',
  overdueOnly: false,
  sortBy: 'newest'
};

export default function App() {
  const [theme, setTheme] = useState(() => loadTheme());
  const [categories] = useState(() => loadCategories());
  const [tasks, setTasks] = useState(() => loadTasks());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const analytics = useMemo(
    () => computeAnalytics(tasks, categories),
    [tasks, categories]
  );

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters]
  );

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleOpenAdd() {
    setEditingTask(null);
    setIsFormOpen(true);
  }

  function handleOpenEdit(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function handleSaveTask(formData) {
    const now = new Date().toISOString();

    if (editingTask) {
      setTasks((prev) =>
        prev.map((item) => {
          if (item.id !== editingTask.id) return item;
          const nextStatus = formData.status;
          const completedAt =
            nextStatus === 'COMPLETED'
              ? item.completedAt || now
              : null;
          return {
            ...item,
            title: formData.title,
            description: formData.description.trim(),
            priority: formData.priority,
            status: nextStatus,
            categoryId: formData.categoryId ? Number(formData.categoryId) : null,
            dueDate: formData.dueDate || '',
            completedAt,
            updatedAt: now
          };
        })
      );
      setToast('Task updated.');
    } else {
      const newTask = createTaskRecord(formData);
      setTasks((prev) => [newTask, ...prev]);
      setToast('Task created.');
    }

    setIsFormOpen(false);
    setEditingTask(null);
  }

  function handleToggleComplete(task) {
    const now = new Date().toISOString();
    const isCompleted = task.status === 'COMPLETED';
    const nextStatus = isCompleted ? 'PENDING' : 'COMPLETED';

    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: nextStatus,
              completedAt: nextStatus === 'COMPLETED' ? now : null,
              updatedAt: now
            }
          : item
      )
    );
    setToast(isCompleted ? 'Task reopened.' : 'Task completed.');
  }

  function handleConfirmDelete() {
    if (!deletingTask) return;
    setTasks((prev) => prev.filter((item) => item.id !== deletingTask.id));
    setDeletingTask(null);
    setToast('Task deleted.');
  }

  function handleExportCsv() {
    if (visibleTasks.length === 0) {
      setToast('No matching tasks to export.');
      return;
    }
    exportTasksToCsv(visibleTasks, categories);
    setToast(`Exported ${visibleTasks.length} task(s) to CSV.`);
  }

  function handlePrintPdf() {
    window.print();
  }

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenAdd={handleOpenAdd}
        onExportCsv={handleExportCsv}
        onPrintPdf={handlePrintPdf}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setToast('')}
          >
            Dismiss
          </button>
        </div>
      )}

      <StatsGrid analytics={analytics} />
      <AnalyticsPanel analytics={analytics} />

      <FilterBar
        filters={filters}
        categories={categories}
        onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
        onClear={() => setFilters(DEFAULT_FILTERS)}
      />

      <main aria-label="Task list">
        {visibleTasks.length === 0 ? (
          <div className="empty-state">
            <h3>{tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}</h3>
            <p>
              {tasks.length === 0
                ? 'Click "+ Add Task" to create your first task.'
                : 'Try adjusting your search or filter criteria.'}
            </p>
          </div>
        ) : (
          <div className="task-list">
            {visibleTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                category={categoryMap.get(task.categoryId)}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEdit}
                onDelete={setDeletingTask}
              />
            ))}
          </div>
        )}
      </main>

      <TaskFormModal
        isOpen={isFormOpen}
        editingTask={editingTask}
        categories={categories}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
      />

      <ConfirmDialog
        task={deletingTask}
        onCancel={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
