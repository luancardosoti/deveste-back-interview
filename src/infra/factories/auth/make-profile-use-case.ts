import { ProfileUseCase } from '@/domain/use-cases/auth/profile'
import { PrismaUsersRepository } from '@/infra/database/prisma/repositories/prisma-user.repository'

export function makeProfileUseCase() {
  const prismaUsersRepository = new PrismaUsersRepository()
  const useCase = new ProfileUseCase(prismaUsersRepository)

  return useCase
}
