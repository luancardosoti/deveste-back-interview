import { prisma } from '../../prisma'
import { Prisma, Project } from '../../../../../generated/prisma/client'
import { ProjectsRepository } from '@/domain/repositories/projects.repository'
import { IListManyRequest, IListManyResponse } from '@/domain/repositories/interfaces/list-many-interface'

export class PrismaProjectsRepository implements ProjectsRepository {
  async create(data: Prisma.ProjectCreateInput): Promise<Project> {
    const project = await prisma.project.create({
      data: {
        ...data,
      },
    })

    return project
  }

  async findById(id: string): Promise<Project | null> {
    const project = await prisma.project.findUnique({
      where: {
        id,
      },
    })

    return project
  }

  async listMany(ownerId: string, data?: IListManyRequest): Promise<IListManyResponse<Project[]>> {
    const pageSize = data?.pageSize || 10
    const pageIndex = data?.pageIndex || 0

    const where: Prisma.ProjectWhereInput = {
      ownerId,
      ...(data?.query
        ? {
            name: {
              contains: data.query,
            },
          }
        : {}),
    }

    const count = await prisma.project.count({
      where
    })

    const projects = await prisma.project.findMany({
      skip: pageSize * pageIndex,
      take: pageSize,
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    return {
      data: projects,
      count
    }
  }

  async update(id: string, data: Prisma.ProjectUpdateInput): Promise<Project> {
    const project = await prisma.project.update({
      where: {
        id,
      },
      data,
    })

    return project
  }

  async delete(id: string): Promise<void> {
    await prisma.project.delete({
      where: {
        id,
      },
    })
  }
}
