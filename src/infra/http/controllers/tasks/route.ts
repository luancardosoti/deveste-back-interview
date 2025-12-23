import { FastifyInstance } from "fastify";
import { updateTask } from "./update";
import { jwtVerify } from "../../middlewares/verify-jwt";
import { deleteTask } from "./delete";

export async function taskRoutes(app: FastifyInstance) {
  app.put('/tasks/:id', { onRequest: [jwtVerify] }, updateTask)
  app.delete('/tasks/:id', { onRequest: [jwtVerify] }, deleteTask)
} 