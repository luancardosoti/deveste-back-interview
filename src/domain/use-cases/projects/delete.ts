import { ProjectsRepository } from "@/domain/repositories/projects.repository"
import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { NotAllowedError } from "@/core/errors/not-allowed-error"

interface DeleteProjectUseCaseRequest {
  ownerId: string
  id: string
}

export class DeleteProjectUseCase {
  constructor(private projectsRepository: ProjectsRepository,
  ) {}

  async execute({ ownerId, id }: DeleteProjectUseCaseRequest): Promise<void> {
    const project = await this.projectsRepository.findById(id)
    
    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    await this.projectsRepository.delete(id)
  }
}