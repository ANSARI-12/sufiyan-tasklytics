import { db } from "../db.js";

export async function createTask({ title, description, priority, due_date }) {
  const result = await db.run(
    "INSERT INTO tasks (title, description, priority, due_date) VALUES (?, ?, ?, ?)",
    [title, description, priority, due_date]
  );
  return { id: result.lastID, title, description, priority, due_date };
}

export async function getTasks({ status, priority, sort }) {
  let query = "SELECT * FROM tasks";
  const params = [];
  const conditions = [];

  if (status) {
    conditions.push("status = ?");
    params.push(status);
  }
  if (priority) {
    conditions.push("priority = ?");
    params.push(priority);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  if (sort) {
    query += " ORDER BY " + sort;
  }

  const rows = await db.all(query, params);
  return rows;
}

export async function updateTask(id, updates) {
  const fields = [];
  const params = [];

  for (const [key, value] of Object.entries(updates)) {
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      params.push(value);
    }
  }

  if (fields.length === 0) return;

  params.push(id);
  await db.run(`UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`, params);
}

export async function getInsights() {
  // Total tasks
  const totalTasksRow = await db.get("SELECT COUNT(*) as totalTasks FROM tasks");
  const totalTasks = totalTasksRow.totalTasks || 0;

  // Tasks by priority
  const byPriorityRows = await db.all(
    "SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority"
  );

  // Tasks due soon (next 3 days) - SQLite uses date functions differently
  const dueSoonRow = await db.get(
    "SELECT COUNT(*) as dueSoon FROM tasks WHERE due_date BETWEEN date('now') AND date('now', '+3 days')"
  );
  const dueSoon = dueSoonRow.dueSoon || 0;

  // Busiest day (most tasks due)
  const busiestDayRow = await db.get(
    "SELECT due_date, COUNT(*) as count FROM tasks WHERE due_date IS NOT NULL GROUP BY due_date ORDER BY count DESC LIMIT 1"
  );

  return {
    totalTasks,
    byPriority: Object.fromEntries(byPriorityRows.map(r => [r.priority, r.count])),
    dueSoon,
    busiestDay: busiestDayRow ? busiestDayRow.due_date : null
  };
}
