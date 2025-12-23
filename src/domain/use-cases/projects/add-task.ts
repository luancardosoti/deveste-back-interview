import { ResourceNotFoundError } from "@/core/errors/resource-not-found"
import { ProjectsRepository } from "@/domain/repositories/projects.repository"
import { TasksRepository } from "@/domain/repositories/task.repository"
import { NotAllowedError } from "@/core/errors/not-allowed-error"
import { Task } from "generated/prisma/client"

interface AddTaskUseCaseRequest {
  ownerId: string
  id: string
  title: string
  completed: boolean
}

interface AddTaskUseCaseResponse {
  task: Task
}

export class AddTaskUseCase {
  constructor(
    private projectsRepository: ProjectsRepository,
    private tasksRepository: TasksRepository
  ) {}

  async execute({ ownerId, id, title, completed }: AddTaskUseCaseRequest): Promise<AddTaskUseCaseResponse> {
    const project = await this.projectsRepository.findById(id)

    if (!project) {
      throw new ResourceNotFoundError('Projeto não encontrado.')
    }

    if (project.ownerId !== ownerId) {
      throw new NotAllowedError()
    }

    const task = await this.tasksRepository.addTask({
      title,
      completed,
      project: {
        connect: {
          id,
        },
      },
    })

    return { task }
  }
}