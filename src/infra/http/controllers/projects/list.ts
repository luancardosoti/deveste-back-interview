import { makeListProjectsUseCase } from '@/infra/factories/projects/make-list-project-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

export async function listProjects(request: FastifyRequest, reply: FastifyReply) {
  const querySchema = z.object({
    pageIndex: z.coerce.number().int().min(0).default(0),
    pageSize: z.coerce.number().int().min(1).max(50).default(10),
    query: z.string().optional(),
  })

  const { pageIndex, pageSize, query } = querySchema.parse(request.query)
  const { sub } = request.user

  const useCase = makeListProjectsUseCase()

  const { projects, count } = await useCase.execute({
    ownerId: sub,
    pageIndex,
    pageSize,
    query,
  })

  return reply.status(200).send({
    projects,
    count,
  })
}

