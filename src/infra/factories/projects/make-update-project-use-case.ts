import { UpdateProjectUseCase } from '@/domain/use-cases/projects/update'
import { PrismaProjectsRepository } from '@/infra/database/prisma/repositories/prisma-project.repository'

export function makeUpdateProjectUseCase() {
  const projectsRepository = new PrismaProjectsRepository()

  const useCase = new UpdateProjectUseCase(projectsRepository)

  return useCase
}

