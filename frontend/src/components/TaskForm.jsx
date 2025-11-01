import React,{useState} from "react";
import {api} from "../api";
export default function TaskForm({onAdded}){
  const [form,setForm]=useState({title:"",description:"",priority:"medium",due_date:""});
  const submit=async(e)=>{ e.preventDefault(); await api.post("/tasks",form); setForm({title:"",description:"",priority:"medium",due_date:""}); onAdded(); };
  return (<form onSubmit={submit} style={{marginBottom:"1rem"}}>
    <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
    <input placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
    <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
    <input type="date" value={form.due_date} onChange={e=>setForm({...form,due_date:e.target.value})}/>
    <button type="submit">Add</button>
  </form>);
}
