import { Prisma, Project } from '../../../generated/prisma/client'
import { IListManyRequest, IListManyResponse } from './interfaces/list-many-interface';

export interface ProjectsRepository {
  create(data: Prisma.ProjectCreateInput): Promise<Project>
  listMany(ownerId: string, data?: IListManyRequest): Promise<IListManyResponse<Project[]>>
  findById(id: string): Promise<Project | null>
  update(id: string, data: Prisma.ProjectUpdateInput): Promise<Project>
  delete(id: string): Promise<void>
}
