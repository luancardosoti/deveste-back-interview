import { makeDetailsProjectUseCase } from '@/infra/factories/projects/make-details-project-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

export async function getProject(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.string(),
  })

  const { id } = paramsSchema.parse(request.params)
  const { sub } = request.user

  const useCase = makeDetailsProjectUseCase()

  const { project } = await useCase.execute({
    ownerId: sub,
    id,
  })

  return reply.status(200).send({ project })
}

