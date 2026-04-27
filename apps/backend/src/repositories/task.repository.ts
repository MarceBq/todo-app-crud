import tasks from "../data/tasks";
import { CreateTaskDTO, UpdateTaskDTO } from "../dtos/task.dto";
import Task from "../domain/models/task.model";
import { ITaskRepository } from "./interfaces/task.repository.interface";

const taskRepository: ITaskRepository = {
  /**
   * Get all tasks
   * @returns An array of all tasks
   */
  findAll: async function (): Promise<Task[]> {
    return tasks;
  },

  /**
   * Find a task by ID
   * @param id - The ID of the task to find
   * @returns The task with the specified ID or null if not found
   */
  findById: async function (id: string): Promise<Task | null> {
    return tasks.find((t: Task) => t.id === id) || null;
  },

  /**
   * Create a new task
   * @param task - The task to create
   * @returns The created task
   */
  create: async function (data: CreateTaskDTO): Promise<Task> {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...data,
      status: data.status ?? "pending",
    };

    tasks.push(newTask);
    return newTask;
  },

  /**
   * Update an existing task by ID
   * @param id - The ID of the task to update
   * @param data - The updated task data
   * @returns The updated task or null if the task is not found
   * @throws Error if the task is not found
   */
  update: async function (
    id: string,
    data: UpdateTaskDTO,
  ): Promise<Task | null> {
    const index = tasks.findIndex((t: Task) => t.id === id);
    if (index === -1) return null;
    tasks[index] = { ...tasks[index], ...data };
    return tasks[index];
  },

  /**
   * Remove a task by ID
   * @param id - The ID of the task to remove
   * @returns true if the task was removed, false if the task was not found
   */
  delete: async function (id: string): Promise<boolean> {
    const index = tasks.findIndex((t: Task) => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};

export default taskRepository;
