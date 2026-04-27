import { CreateTaskDTO, UpdateTaskDTO } from "../../dtos/task.dto";
import Task from "../../domain/models/task.model";

export interface ITaskRepository {
  findAll(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  create(task: CreateTaskDTO): Promise<Task>;
  update(id: string, data: UpdateTaskDTO): Promise<Task | null>;
  delete(id: string): Promise<boolean>;
}
