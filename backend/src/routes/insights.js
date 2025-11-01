import express from "express";
import { getInsights } from "../models/Task.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const insights = await getInsights();
    res.json(insights);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch insights" });
  }
});

export default router;
