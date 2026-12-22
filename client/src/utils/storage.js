const TASKS_KEY = 'taskbuddy_tasks_v1';
const CATEGORIES_KEY = 'taskbuddy_categories_v1';
const THEME_KEY = 'taskbuddy_theme_v1';

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Work', color: '#10B981' },
  { id: 2, name: 'Personal', color: '#34D399' },
  { id: 3, name: 'Study', color: '#34D399' },
  { id: 4, name: 'Other', color: '#94A3B8' }
];

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage quota errors for theme preference
  }
}

export function loadCategories() {
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY);
    if (!raw) {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function createTaskRecord(input) {
  const now = new Date().toISOString();
  const status = input.status || 'PENDING';
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    title: input.title.trim(),
    description: (input.description || '').trim(),
    priority: input.priority || 'MEDIUM',
    status,
    categoryId: input.categoryId ? Number(input.categoryId) : null,
    dueDate: input.dueDate || '',
    completedAt: status === 'COMPLETED' ? now : null,
    createdAt: now,
    updatedAt: now
  };
}
