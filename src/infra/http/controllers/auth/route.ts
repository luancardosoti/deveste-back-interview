import { FastifyInstance } from 'fastify'
import { authenticate } from './authenticate'
import { profile } from './profile'
import { jwtVerify } from '../../middlewares/verify-jwt'
import { register } from './register'

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/login', authenticate)
  app.post('/auth/register', register)
  
  app.get('/profile', { onRequest: [jwtVerify] }, profile)
}
