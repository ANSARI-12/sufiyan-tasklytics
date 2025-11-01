import React from "react";
export default function TaskList({tasks}){
  return (<div>
    <h2>📝 Tasks</h2>
    {tasks.length===0?<p>No tasks yet.</p>:<ul>{tasks.map(t=><li key={t.id}><strong>{t.title}</strong> — {t.priority} — {t.status} — Due: {t.due_date||"N/A"}</li>)}</ul>}
  </div>);
}
