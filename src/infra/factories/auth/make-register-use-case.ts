import { RegisterUseCase } from '@/domain/use-cases/auth/register'
import { PrismaUsersRepository } from '@/infra/database/prisma/repositories/prisma-user.repository'
import { BcryptHasher } from '@/infra/cryptography/bcrypt-hasher'

export function makeRegisterUseCase() {
  const prismaUsersRepository = new PrismaUsersRepository()
  const bcryptHasher = new BcryptHasher()
  const useCase = new RegisterUseCase(prismaUsersRepository, bcryptHasher)

  return useCase
}