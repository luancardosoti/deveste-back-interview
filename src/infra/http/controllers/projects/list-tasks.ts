import { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"
import { makeListTasksUseCase } from "@/infra/factories/projects/make-list-tasks-use-case"

export async function listTasks(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.string(),
  })
  const { id } = paramsSchema.parse(request.params)
  const { sub } = request.user
  
  const useCase = makeListTasksUseCase()

  const { data, count } = await useCase.execute({
    ownerId: sub,
    projectId: id,
  })

  return reply.status(200).send({
    data,
    count,
  })  
}