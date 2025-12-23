import { makeProfileUseCase } from '@/infra/factories/auth/make-profile-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function profile(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { sub } = request.user

  const profileUseCase = makeProfileUseCase()

  const { user } = await profileUseCase.execute({
    userId: sub
  })

  return reply.status(200).send({ user })
}
