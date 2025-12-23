import { NotAllowedError } from "@/core/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { ProjectsRepository } from "@/domain/repositories/projects.repository"
import { Project } from "generated/prisma/client"

interface DetailsProjectUseCaseRequest {
  ownerId: string
  id: string
}

interface DetailsProjectUseCaseResponse {
  project: Project
}

export class DetailsProjectUseCase {
  constructor(private projectsRepository: ProjectsRepository) {}

  async execute({ ownerId, id }: DetailsProjectUseCaseRequest): Promise<DetailsProjectUseCaseResponse> {
    const project = await this.projectsRepository.findById(id)

    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    return {
      project,
    }
  }
}