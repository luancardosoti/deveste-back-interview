import { Prisma, User } from '../../../generated/prisma/client'

export interface UsersRepository {
  register(data: Prisma.UserCreateInput): Promise<User>
  findById(id: string): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
}
