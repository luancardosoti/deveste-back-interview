import { DeleteProjectUseCase } from '@/domain/use-cases/projects/delete'
import { PrismaProjectsRepository } from '@/infra/database/prisma/repositories/prisma-project.repository'

export function makeDeleteProjectUseCase() {
  const projectsRepository = new PrismaProjectsRepository()

  const useCase = new DeleteProjectUseCase(projectsRepository)

  return useCase
}

