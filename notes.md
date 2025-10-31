# Design Decisions

## Database Schema
The application uses SQLite with a single `tasks` table:
- `id`: Primary key, auto-incrementing integer.
- `title`: Text, required.
- `description`: Text, optional.
- `priority`: Text, enum ('low', 'medium', 'high'), default 'medium'.
- `status`: Text, enum ('todo', 'doing', 'done'), default 'todo'.
- `due_date`: Text (ISO date format), optional.
- `created_at`: Timestamp, default CURRENT_TIMESTAMP.
- `updated_at`: Timestamp, default CURRENT_TIMESTAMP.

This schema supports basic task management with prioritization, status tracking, and deadlines.

## Logic
- **Backend**: Express.js with modular routes (`/tasks` for CRUD, `/insights` for analytics). Models handle DB interactions. DB initialized on startup.
- **Frontend**: React app with components for form input, task listing, and insights display. Uses Axios for API calls to backend. State managed via React hooks.
- **Insights**: Calculated server-side: total tasks, count by priority, tasks due soon (next 3 days), busiest due day.

## Improvements
- Add user authentication and multi-user support.
- Implement error handling and validation on both frontend and backend.
- Add pagination for large task lists.
- Enhance UI with better styling (e.g., using a CSS framework like Tailwind).
- Add task editing and deletion from the UI.
- Implement real-time updates (e.g., WebSockets).
- Add search and filtering options.
- Migrate to a more robust DB like PostgreSQL for production.
- Add unit and integration tests.
