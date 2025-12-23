import { Prisma, User } from '../../../../../generated/prisma/client'
import { UsersRepository } from '@/domain/repositories/users.repository'
import { prisma } from '../../prisma'

export class PrismaUsersRepository implements UsersRepository {
  async register(data: Prisma.UserCreateInput): Promise<User> {
    const user = await prisma.user.create({
      data,
    })

    return user
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    })

    return user
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    })

    return user
  }
}
