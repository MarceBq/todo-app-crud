import { Request, Response } from "express";
import createTaskService from "../services/task.service";
import { parseId } from "../helpers/paseId";
import { CreateTaskDTO, UpdateTaskDTO } from "../dtos/task.dto";
import { asyncHandler } from "../middleware/asyncHandler";
import prismaTaskRepository from "../repositories/prisma.task.repository";

const taskService = createTaskService(prismaTaskRepository);

const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const tasks = await taskService.getAllTasks();
  res.json({ message: "Tasks retrieved successfully!", tasks });
});

const createTask = asyncHandler(async (req: Request, res: Response) => {
  const task = await taskService.createTask(req.body as CreateTaskDTO);
  res.status(201).json(task);
});

const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await taskService.updateTask(id, req.body as UpdateTaskDTO);
  res.json({ message: "Task updated successfully!" });
});

const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await taskService.deleteTask(id);
  res.json({ message: "Task deleted successfully!" });
});

const getTaskById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const task = await taskService.getTaskById(id);
  res.json({ message: "Task details retrieved successfully!", task });
});

export { getTasks, createTask, updateTask, deleteTask, getTaskById };
