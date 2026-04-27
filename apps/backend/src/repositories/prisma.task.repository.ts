import { CreateTaskDTO, UpdateTaskDTO } from "../dtos/task.dto";
import prisma from "../lib/prisma";
import Task from "../domain/models/task.model";
import { ITaskRepository } from "./interfaces/task.repository.interface";

const prismaTaskRepository: ITaskRepository = {
  /**
   * Get all tasks from the database
   * @returns An array of all tasks
   */
  findAll: async function (): Promise<Task[]> {
    return prisma.task.findMany();
  },

  /**
   * Find a task by ID
   * @param id - The ID of the task to find
   * @returns The task with the specified ID or null if not found
   */
  findById: async function (id: string): Promise<Task | null> {
    return prisma.task.findUnique({
      where: { id },
    });
  },

  /**
   * Create a new task in the database
   * @param task - The task to create
   * @returns The created task
   */
  create: async function (task: CreateTaskDTO): Promise<Task> {
    return prisma.task.create({
      data: task,
    });
  },

  /**
   * Update an existing task by ID
   * @param id - The ID of the task to update
   * @param data - The updated task data
   * @returns The updated task or null if the task is not found
   * @throws Is null if the task is not found
   */
  update: async function (
    id: string,
    data: UpdateTaskDTO,
  ): Promise<Task | null> {
    try {
      return await prisma.task.update({
        where: { id },
        data,
      });
    } catch {
      return null;
    }
  },

  /**
   * Remove a task by ID
   * @param id - The ID of the task to remove
   * @returns true if the task was removed, false if the task was not found
   * @throws Is null if the task is not found
   */
  delete: async function (id: string): Promise<boolean> {
    try {
      await prisma.task.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  },
};

export default prismaTaskRepository;
