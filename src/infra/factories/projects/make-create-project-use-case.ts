import { CreateProjectUseCase } from '@/domain/use-cases/projects/create'
import { PrismaProjectsRepository } from '@/infra/database/prisma/repositories/prisma-project.repository'
import { PrismaUsersRepository } from '@/infra/database/prisma/repositories/prisma-user.repository'

export function makeCreateProjectUseCase() {
  const projectsRepository = new PrismaProjectsRepository()
  const usersRepository = new PrismaUsersRepository()

  const useCase = new CreateProjectUseCase(projectsRepository, usersRepository)

  return useCase
}

