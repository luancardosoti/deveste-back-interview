import { DetailsProjectUseCase } from '@/domain/use-cases/projects/details'
import { PrismaProjectsRepository } from '@/infra/database/prisma/repositories/prisma-project.repository'

export function makeDetailsProjectUseCase() {
  const projectsRepository = new PrismaProjectsRepository()

  const useCase = new DetailsProjectUseCase(projectsRepository)

  return useCase
}

