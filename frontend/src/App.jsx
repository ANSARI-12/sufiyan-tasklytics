import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import InsightsPanel from "./components/InsightsPanel";
import { api } from "./api";

export default function App() {
  const [tasks,setTasks]=useState([]);
  const [insights,setInsights]=useState({});
  const loadTasks = async()=>{ setTasks((await api.get("/tasks")).data); };
  const loadInsights = async()=>{ setInsights((await api.get("/insights")).data); };
  useEffect(()=>{ loadTasks(); loadInsights(); },[]);
  return (<div style={{margin:"2rem"}}>
    <h1>🧠 Tasklytics</h1>
    <TaskForm onAdded={()=>{loadTasks(); loadInsights();}}/>
    <TaskList tasks={tasks}/>
    <InsightsPanel insights={insights}/>
  </div>);
}
