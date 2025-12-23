import { PrismaProjectsRepository } from "@/infra/database/prisma/repositories/prisma-project.repository"
import { PrismaTasksRepository } from "@/infra/database/prisma/repositories/prisma-task.repository"
import { UpdateTaskUseCase } from "@/domain/use-cases/tasks/update"

export function makeUpdateTaskUseCase() {
  const projectsRepository = new PrismaProjectsRepository() 
  const tasksRepository = new PrismaTasksRepository()

  const useCase = new UpdateTaskUseCase(projectsRepository, tasksRepository)
  
  return useCase;
}