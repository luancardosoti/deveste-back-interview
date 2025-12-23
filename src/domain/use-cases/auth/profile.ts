import { User } from '../../../../generated/prisma/client'
import { UsersRepository } from '@/domain/repositories/users.repository'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found'

interface ProfileUseCaseRequest {
  userId: string
}

interface ProfileUseCaseResponse {
  user: Omit<User, 'hashedPassword'>
}

export class ProfileUseCase {
  constructor(
    private usersRepository: UsersRepository,
  ) {}

  async execute({ userId }: ProfileUseCaseRequest): Promise<ProfileUseCaseResponse> {
    const user = await this.usersRepository.findById(userId)

    if (!user) {
      throw new ResourceNotFoundError()
    }

    const { hashedPassword, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
    }
  }
}
