import { DeleteTaskUseCase } from "@/domain/use-cases/tasks/delete"
import { PrismaProjectsRepository } from "@/infra/database/prisma/repositories/prisma-project.repository"
import { PrismaTasksRepository } from "@/infra/database/prisma/repositories/prisma-task.repository"

export function makeDeleteTaskUseCase() {
  const projectsRepository = new PrismaProjectsRepository()
  const tasksRepository = new PrismaTasksRepository()

  const useCase = new DeleteTaskUseCase(projectsRepository, tasksRepository)

  return useCase;
}