import { TasksRepository } from "@/domain/repositories/task.repository";
import { Prisma, Task } from "generated/prisma/client";
import { prisma } from "../../prisma";
import { IListManyRequest, IListManyResponse } from "@/domain/repositories/interfaces/list-many-interface";

export class PrismaTasksRepository implements TasksRepository {
  async addTask(data: Prisma.TaskCreateInput): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        ...data,
      },
    })

    return task;
  }

  async listManyByProjectId(projectId: string, data?: IListManyRequest): Promise<IListManyResponse<Task[]>> {
    const where: Prisma.TaskWhereInput = {
      projectId,
    }
    
    const pageSize = data?.pageSize || 10
    const pageIndex = data?.pageIndex || 0

    const count = await prisma.task.count({
      where,
    })

    const tasks = await prisma.task.findMany({
      skip: pageSize * pageIndex,
      take: pageSize,
      where,
      orderBy: {
        createdAt: 'desc',
      },
    })

    return {
      data: tasks,
      count,
    }
  }

  async findById(id: string): Promise<Task | null> {
    const task = await prisma.task.findUnique({
      where: { id },
    })

    return task;
  }

  async update(id: string, data: Prisma.TaskUpdateInput): Promise<Task> {
    const task = await prisma.task.update({
      where: { id },
      data,
    })

    return task;
  }

  async delete(id: string): Promise<void> {
    await prisma.task.delete({
      where: { id },
    })
  }
} 