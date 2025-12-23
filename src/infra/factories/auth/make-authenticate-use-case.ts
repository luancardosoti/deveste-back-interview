import { AuthenticateUseCase } from '@/domain/use-cases/auth/authenticate'
import { BcryptHasher } from '@/infra/cryptography/bcrypt-hasher'
import { PrismaUsersRepository } from '@/infra/database/prisma/repositories/prisma-user.repository'

export function makeAuthenticateUseCase() {
  const prismaUsersRepository = new PrismaUsersRepository()
  const bcryptHasher = new BcryptHasher()
  const useCase = new AuthenticateUseCase(prismaUsersRepository, bcryptHasher)

  return useCase
}
