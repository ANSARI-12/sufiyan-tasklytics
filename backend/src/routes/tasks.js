import express from "express";
import { createTask, getTasks, updateTask } from "../models/Task.js";

const router = express.Router();

router.post("/", async (req,res)=> {
  try {
    const {title,description,priority,due_date} = req.body;
    if(!title) return res.status(400).json({error:"Title required"});
    const task = await createTask({title,description,priority,due_date});
    res.status(201).json(task);
  } catch(e) { res.status(500).json({error:e.message}); }
});

router.get("/", async(req,res)=> {
  const {status,priority,sort}=req.query;
  const tasks = await getTasks({status,priority,sort});
  res.json(tasks);
});

router.patch("/:id", async(req,res)=> {
  await updateTask(req.params.id, req.body);
  res.json({message:"Updated successfully"});
});

export default router;
