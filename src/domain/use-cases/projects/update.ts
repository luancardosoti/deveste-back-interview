import { ProjectsRepository } from "@/domain/repositories/projects.repository"
import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { Project } from "generated/prisma/browser"
import { NotAllowedError } from "@/core/errors/not-allowed-error"

interface UpdateProjectUseCaseRequest {
  ownerId: string
  id: string
  name: string
  description: string
}

interface UpdateProjectUseCaseResponse {
  project: Project
}

export class UpdateProjectUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
  ) {}

  async execute({ ownerId, id, name, description }: UpdateProjectUseCaseRequest): Promise<UpdateProjectUseCaseResponse> {
    const project = await this.projectsRepository.findById(id)
    
    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    const updatedProject = await this.projectsRepository.update(id, { name, description })

    return {
      project: updatedProject,
    }
  }
}