import { CreateTaskDTO, UpdateTaskDTO } from "../dtos/task.dto";
import { ITaskRepository } from "../repositories/interfaces/task.repository.interface";

const createTaskService = (repository: ITaskRepository) => {
  /**
   * Get all tasks
   * @returns An array of all tasks or an error message if no tasks are found
   * @throws Error if no tasks are found
   */
  const getAllTasks = async () => {
    return repository.findAll();
  };

  /**
   * Create a new task
   * @param taskData - An object containing the task data (title, description, status)
   * @returns  The created task or an error message if validation fails
   * @throws Error if required fields are missing or if data types or status value are invalid
   */
  const createTask = async (taskData: CreateTaskDTO) => {
    if (taskData.title === undefined || taskData.description === undefined) {
      throw new Error(
        "Missing required fields: title and description are required",
      );
    }

    if (
      typeof taskData.title !== "string" ||
      typeof taskData.description !== "string"
    ) {
      throw new Error("Invalid data types");
    }

    return await repository.create(taskData);
  };

  /**
   * Update an existing task by ID
   * @param id - The ID of the task to update
   * @param taskData - An object containing the updated task data (title, description, status)
   * @returns A success message if the task is updated or an error message if validation fails or the task is not found
   * @throws Error if the task is not found, if the task ID is attempted to be changed, or if required fields are missing
   */
  const updateTask = async (id: string, taskData: UpdateTaskDTO) => {
    if (
      taskData.title === undefined &&
      taskData.description === undefined &&
      taskData.status === undefined
    ) {
      throw new Error("No data provided to update");
    }

    const updatedTask = await repository.update(id, taskData);

    if (!updatedTask) {
      throw new Error("Task not found!");
    }

    return updatedTask;
  };

  /**
   * Delete a task by ID
   * @param id - The ID of the task to delete
   * @returns A success message if the task is deleted or an error message if the task is not found
   * @throws Error if the task is not found
   *
   */
  const deleteTask = async (id: string) => {
    const deleted = await repository.delete(id);

    if (!deleted) {
      throw new Error("Task not found!");
    }

    return deleted;
  };

  /**
   * Get a task by ID
   * @param id - The ID of the task to retrieve
   * @returns The task with the specified ID or an error if the task is not found
   * @throws Error if the task is not found
   */
  const getTaskById = async (id: string) => {
    const task = await repository.findById(id);

    if (!task) {
      throw new Error("Task not found!");
    }

    return task;
  };

  return {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    getTaskById,
  };
};

export default createTaskService;
