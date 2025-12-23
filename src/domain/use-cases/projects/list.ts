import { ProjectsRepository } from '@/domain/repositories/projects.repository'
import { IListManyRequest } from '@/domain/repositories/interfaces/list-many-interface'
import type { Project } from '../../../../generated/prisma/client'

interface ListProjectsUseCaseRequest extends IListManyRequest {
  ownerId: string
}

interface ListProjectsUseCaseResponse {
  projects: Project[]
  count: number
}

export class ListProjectsUseCase {
  constructor(private projectsRepository: ProjectsRepository) {}

  async execute({ ownerId, ...data }: ListProjectsUseCaseRequest): Promise<ListProjectsUseCaseResponse> {
    const { data: projects, count } = await this.projectsRepository.listMany(ownerId, data)

    return {
      projects,
      count
    }
  }
}
