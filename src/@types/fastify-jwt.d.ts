import { ROLE } from '@/constants/role'
import '@fastify/jwt'

declare module '@fastify/jwt' {
  export interface FastifyJWT {
    user: {
      sub: string
      role: ROLE
    }
  }
}
