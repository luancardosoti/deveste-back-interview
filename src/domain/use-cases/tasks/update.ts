import { NotAllowedError } from "@/core/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { ProjectsRepository } from "@/domain/repositories/projects.repository"
import { TasksRepository } from "@/domain/repositories/task.repository"
import { Task } from "generated/prisma/client"

interface UpdateTaskUseCaseRequest {
  ownerId: string
  id: string
  title: string
  completed: boolean
}

interface UpdateTaskUseCaseResponse {
  task: Task
}

export class UpdateTaskUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
    private tasksRepository: TasksRepository
  ) {}

  async execute({ ownerId, id, title, completed }: UpdateTaskUseCaseRequest): Promise<UpdateTaskUseCaseResponse> {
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

    const updatedTask = await this.tasksRepository.update(id, { title, completed })

    return {
      task: updatedTask,
    }
  }
}