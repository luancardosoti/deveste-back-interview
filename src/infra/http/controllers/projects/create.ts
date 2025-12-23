import { makeCreateProjectUseCase } from '@/infra/factories/projects/make-create-project-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

export async function createProject(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    name: z.string(),
    description: z.string(),
  })

  const { name, description } = bodySchema.parse(request.body)
  const { sub } = request.user

  const useCase = makeCreateProjectUseCase()

  await useCase.execute({
    name,
    description,
    ownerId: sub,
  })

  return reply.status(201).send()
}

