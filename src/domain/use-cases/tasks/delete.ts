import { TasksRepository } from "@/domain/repositories/task.repository"
import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { NotAllowedError } from "@/core/errors/not-allowed-error"
import { ProjectsRepository } from "@/domain/repositories/projects.repository"

interface DeleteTaskUseCaseRequest {
  ownerId: string
  id: string
}

export class DeleteTaskUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
    private tasksRepository: TasksRepository
  ) {}

  async execute({ ownerId, id }: DeleteTaskUseCaseRequest): Promise<void> {
    const task = await this.tasksRepository.findById(id)

    if (!task) {
      throw new ResourceNotFoundError('Tarefa não encontrada.')
    }

    const project = await this.projectsRepository.findById(task.projectId)

    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    await this.tasksRepository.delete(id)
  }
}