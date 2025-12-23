import type { IServiceWebSocket } from "../infra/websocket/service-websocket";

declare module "fastify" {
  export interface FastifyInstance {
    serviceWebSocket: IServiceWebSocket;
  }
}
