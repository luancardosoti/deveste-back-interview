import { makeUpdateProjectUseCase } from '@/infra/factories/projects/make-update-project-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

export async function updateProject(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.string(),
  })

  const bodySchema = z.object({
    name: z.string(),
    description: z.string(),
  })

  const { id } = paramsSchema.parse(request.params)
  const { name, description } = bodySchema.parse(request.body)
  const { sub } = request.user

  const useCase = makeUpdateProjectUseCase()

  const { project } = await useCase.execute({
    ownerId: sub,
    id,
    name,
    description,
  })

  return reply.status(200).send({ project })
}

