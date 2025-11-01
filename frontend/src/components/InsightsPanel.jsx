import React from "react";

export default function InsightsPanel({ insights }) {
  if (!insights || !insights.totalTasks) return null;

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>📊 Insights</h2>
      <p><b>Total Tasks:</b> {insights.totalTasks}</p>
      <p><b>Due Soon:</b> {insights.dueSoon}</p>
      <p><b>Busiest Day:</b> {insights.busiestDay || "N/A"}</p>
      <p><b>By Priority:</b></p>
      <ul>
        {Object.entries(insights.byPriority || {}).map(([p, c]) => (
          <li key={p}>{p}: {c}</li>
        ))}
      </ul>
    </div>
  );
}
