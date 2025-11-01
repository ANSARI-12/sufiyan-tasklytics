import express from "express";
import cors from "cors";
import { initDB } from "./db.js";
import tasksRouter from "./routes/tasks.js";
import insightsRouter from "./routes/insights.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRouter);
app.use("/insights", insightsRouter);

const PORT = process.env.PORT || 4000;

initDB().then(()=> {
  app.listen(PORT,()=>console.log(`✅ Backend running at http://localhost:${PORT}`));
});
