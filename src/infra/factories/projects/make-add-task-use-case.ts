import { AddTaskUseCase } from "@/domain/use-cases/projects/add-task"
import { PrismaProjectsRepository } from "@/infra/database/prisma/repositories/prisma-project.repository"
import { PrismaTasksRepository } from "@/infra/database/prisma/repositories/prisma-task.repository"

export function makeAddTaskUseCase() {
  const projectsRepository = new PrismaProjectsRepository()
  const tasksRepository = new PrismaTasksRepository() 

  const useCase = new AddTaskUseCase(projectsRepository, tasksRepository)

  return useCase;
}