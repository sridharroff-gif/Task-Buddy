# TaskBuddy

**Your workspace. Your priorities. Your progress.**

TaskBuddy is a single-user, local personal task manager built with React (JSX), HTML, CSS, and JavaScript, using browser `localStorage` for persistence.

## Features
- **Direct Dashboard:** Opens directly without login or accounts.
- **Task CRUD:** Create, view, edit, complete, reopen, and delete tasks with confirmation.
- **Task Fields:** Title (required), description, priority (`LOW`, `MEDIUM`, `HIGH`), status (`PENDING`, `IN_PROGRESS`, `COMPLETED`), category (`Work`, `Personal`, `Study`, `Other`), and optional due date.
- **Search, Filters & Sorting:** Search title/description, filter by status, priority, category, or overdue-only, and sort by newest, oldest, due date, priority, or recently updated.
- **Real-Time Analytics:** Total, completed, pending, high-priority active, in-progress, overdue counts, completion percentage progress bar, and category breakdown.
- **Themes:** Obsidian Gold (dark) and Pearl Gold (light) themes persisted in `localStorage`.
- **Exports:** Export filtered/all tasks to CSV (with formula-injection protection) and print/save as PDF.

## Running Locally
1. Install Node.js LTS.
2. Install dependencies:
   ```bash
   cd client
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://127.0.0.1:5173` in your browser.

## Build for Production
```bash
cd client
npm run build
```
