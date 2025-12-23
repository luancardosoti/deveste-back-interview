import { makeDeleteTaskUseCase } from "@/infra/factories/tasks/make-delete-task-use-case"
import { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"

export async function deleteTask(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.string(),
  })
  const { id } = paramsSchema.parse(request.params)
  const { sub } = request.user

  const useCase = makeDeleteTaskUseCase()

  await useCase.execute({
    ownerId: sub,
    id,
  })

  return reply.status(200).send()
}
