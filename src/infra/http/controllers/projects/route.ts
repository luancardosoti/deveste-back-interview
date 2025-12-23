import { FastifyInstance } from 'fastify'
import { jwtVerify } from '../../middlewares/verify-jwt'
import { createProject } from './create'
import { listProjects } from './list'
import { getProject } from './details'
import { updateProject } from './update'
import { deleteProject } from './delete'
import { addTask } from './add-task'
import { listTasks } from './list-tasks'


export async function projectRoutes(app: FastifyInstance) {
  app.post('/projects', { onRequest: [jwtVerify] }, createProject)
  app.get('/projects', { onRequest: [jwtVerify] }, listProjects)
  app.get('/projects/:id', { onRequest: [jwtVerify] }, getProject)
  app.put('/projects/:id', { onRequest: [jwtVerify] }, updateProject)
  app.delete('/projects/:id', { onRequest: [jwtVerify] }, deleteProject)

  app.post('/projects/:id/tasks', { onRequest: [jwtVerify] }, addTask)
  app.get('/projects/:id/tasks', { onRequest: [jwtVerify] }, listTasks)
}

