import { Prisma, Task } from "generated/prisma/client"
import { IListManyRequest, IListManyResponse } from "./interfaces/list-many-interface"

export interface TasksRepository {
  addTask(data: Prisma.TaskCreateInput): Promise<Task>
  listManyByProjectId(projectId: string, data?: IListManyRequest): Promise<IListManyResponse<Task[]>>
  findById(id: string): Promise<Task | null>
  update(id: string, data: Prisma.TaskUpdateInput): Promise<Task>
  delete(id: string): Promise<void>
}