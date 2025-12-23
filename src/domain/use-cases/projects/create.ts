import { ProjectsRepository } from "@/domain/repositories/projects.repository";
import { UsersRepository } from "@/domain/repositories/users.repository";
import { ResourceNotFoundError } from "@/core/errors/resource-not-found";

interface CreateProjectUseCaseRequest {
  name: string
  description: string
  ownerId: string
}

export class CreateProjectUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
    private usersRepository: UsersRepository
  ) {}

  async execute({ name, description, ownerId }: CreateProjectUseCaseRequest): Promise<void> {
    const user = await this.usersRepository.findById(ownerId)

    if (!user) {
      throw new ResourceNotFoundError('Usuário não encontrado.')
    }

    await this.projectsRepository.create({
      name,
      description,
      owner: {
        connect: {
          id: ownerId,
        },
      },
    })
  }
}