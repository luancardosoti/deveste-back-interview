import { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"
import { makeAddTaskUseCase } from "@/infra/factories/projects/make-add-task-use-case"

export async function addTask(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.string(),
  })

  const bodySchema = z.object({
    title: z.string(),
    completed: z.boolean(),
  })

  const { id } = paramsSchema.parse(request.params)
  const { title, completed } = bodySchema.parse(request.body)
  const { sub } = request.user

  const useCase = makeAddTaskUseCase()

  const { task } = await useCase.execute({
    ownerId: sub,
    id,
    title,
    completed,
  })

  return reply.status(201).send({ task })
}