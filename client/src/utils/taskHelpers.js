const PRIORITY_RANK = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1
};

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isTaskOverdue(task) {
  if (!task.dueDate || task.status === 'COMPLETED') {
    return false;
  }
  return task.dueDate < getTodayDateString();
}

export function filterAndSortTasks(tasks, filters) {
  const search = (filters.search || '').trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (search) {
      const titleMatch = task.title.toLowerCase().includes(search);
      const descMatch = (task.description || '').toLowerCase().includes(search);
      if (!titleMatch && !descMatch) return false;
    }

    if (filters.status && filters.status !== 'ALL') {
      if (task.status !== filters.status) return false;
    }

    if (filters.priority && filters.priority !== 'ALL') {
      if (task.priority !== filters.priority) return false;
    }

    if (filters.categoryId && filters.categoryId !== 'ALL') {
      if (String(task.categoryId || '') !== String(filters.categoryId)) return false;
    }

    if (filters.overdueOnly && !isTaskOverdue(task)) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (filters.sortBy) {
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'dueDate': {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      case 'priority':
        return (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      case 'updated':
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      case 'newest':
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  return sorted;
}

export function computeAnalytics(tasks, categories) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length;
  const pending = tasks.filter((t) => t.status === 'PENDING').length;
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const highPriorityActive = tasks.filter(
    (t) => t.priority === 'HIGH' && t.status !== 'COMPLETED'
  ).length;
  const overdue = tasks.filter((t) => isTaskOverdue(t)).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const byPriority = {
    HIGH: tasks.filter((t) => t.priority === 'HIGH').length,
    MEDIUM: tasks.filter((t) => t.priority === 'MEDIUM').length,
    LOW: tasks.filter((t) => t.priority === 'LOW').length
  };

  const byCategory = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    color: cat.color,
    count: tasks.filter((t) => t.categoryId === cat.id).length
  }));

  return {
    total,
    completed,
    pending,
    inProgress,
    highPriorityActive,
    overdue,
    completionRate,
    byPriority,
    byCategory
  };
}

function sanitizeCsvCell(value) {
  const text = String(value ?? '');
  // Prevent spreadsheet formula injection
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportTasksToCsv(tasks, categories, filename = 'taskbuddy-tasks.csv') {
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const headers = [
    'ID',
    'Title',
    'Description',
    'Priority',
    'Status',
    'Category',
    'Due Date',
    'Created At',
    'Completed At'
  ];

  const rows = tasks.map((task) => [
    task.id,
    task.title,
    task.description || '',
    task.priority,
    task.status,
    categoryMap.get(task.categoryId) || 'Uncategorized',
    task.dueDate || '',
    task.createdAt ? task.createdAt.slice(0, 10) : '',
    task.completedAt ? task.completedAt.slice(0, 10) : ''
  ]);

  const csvContent = [
    headers.map(sanitizeCsvCell).join(','),
    ...rows.map((row) => row.map(sanitizeCsvCell).join(','))
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
