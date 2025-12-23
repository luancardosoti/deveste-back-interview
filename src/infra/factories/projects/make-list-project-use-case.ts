import { ListProjectsUseCase } from '@/domain/use-cases/projects/list'
import { PrismaProjectsRepository } from '@/infra/database/prisma/repositories/prisma-project.repository'

export function makeListProjectsUseCase() {
  const projectsRepository = new PrismaProjectsRepository()

  const useCase = new ListProjectsUseCase(projectsRepository)

  return useCase
}

