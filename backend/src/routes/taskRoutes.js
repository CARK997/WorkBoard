import express from "express";
import { createTask, getTasks, getTaskById } from "../controllers/taskController.js";

const router = express.Router();

router.get("/", getTasks);

router.get("/:id", getTaskById);

router.post("/", createTask);



export default router;
