import { PrismaTasksRepository } from "@/infra/database/prisma/repositories/prisma-task.repository"
import { ListTasksUseCase } from "@/domain/use-cases/projects/list-task"
import { PrismaProjectsRepository } from "@/infra/database/prisma/repositories/prisma-project.repository"

export function makeListTasksUseCase() {
  const projectsRepository = new PrismaProjectsRepository() 
  const tasksRepository = new PrismaTasksRepository()

  const useCase = new ListTasksUseCase(projectsRepository, tasksRepository)

  return useCase;
}