import { AppError } from './app-error'

export class ResourceNotFoundError extends AppError {
  constructor(msg?: string) {
    super(msg ?? 'Resource not found', 404)
  }
}
