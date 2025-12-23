import fastify from "fastify";
import fastifyCookie from "@fastify/cookie";
import fastifyJwt from "@fastify/jwt";
import fastifyCors from "@fastify/cors";
import { env } from "./env";
import { authRoutes } from "./http/controllers/auth/route";
import { projectRoutes } from "./http/controllers/projects/route";
import { AppError } from "@/core/errors/app-error";
import { ZodError } from "zod";
import { taskRoutes } from "./http/controllers/tasks/route";

export const app = fastify({
  logger: true,
})

app.register(fastifyCors, {
  origin: '*',
  credentials: true,
});

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
  cookie: {
    cookieName: "refreshToken",
    signed: false,
  },
  sign: {
    expiresIn: '7d',
  },
})

app.register(fastifyCookie)

// Routes
app.register(authRoutes)
app.register(projectRoutes)
app.register(taskRoutes)

app.get('/health', async () => {
  return { status: 'ok' }
})

app.setErrorHandler((error, request, reply) => {
  console.error(env.NODE_ENV, error);

  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
    // TODO: Here we should log to an external toll like Datadog/NewRelic/Sentry
  }

  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: "Validation error", issues: error.format() });
  }

  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ message: error.message });
  }

  return reply.status(500).send({ message: "Internal server error." });
});
