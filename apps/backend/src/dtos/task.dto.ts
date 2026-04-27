import Task from "../domain/models/task.model";

export type UpdateTaskDTO = Partial<Omit<Task, "id">>;
export type CreateTaskDTO = {
  title: string;
  description: string;
  status?: "pending" | "progress" | "completed" | "canceled";
}