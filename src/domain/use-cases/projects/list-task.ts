import { TasksRepository } from "@/domain/repositories/task.repository";
import { Task } from "generated/prisma/browser";
import { IListManyResponse } from "@/domain/repositories/interfaces/list-many-interface";
import { ResourceNotFoundError } from "@/core/errors/resource-not-found";
import { PrismaProjectsRepository } from "@/infra/database/prisma/repositories/prisma-project.repository";
import { NotAllowedError } from "@/core/errors/not-allowed-error";
import { ProjectsRepository } from "@/domain/repositories/projects.repository";

interface ListTasksUseCaseRequest {
  ownerId: string
  projectId: string
}

interface ListTasksUseCaseResponse {
  data: Task[]
  count: number
}

export class ListTasksUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
    private tasksRepository: TasksRepository
  ) {}

  async execute({ ownerId, projectId }: ListTasksUseCaseRequest): Promise<ListTasksUseCaseResponse> {
    const project = await this.projectsRepository.findById(projectId)

    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    const { data: tasks, count } = await this.tasksRepository.listManyByProjectId(projectId)

    return {
      data: tasks,
      count
    }
  }
}