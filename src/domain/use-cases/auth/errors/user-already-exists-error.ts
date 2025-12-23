import { AppError } from '@/core/errors/app-error'

export class UserAlreadyExistsError extends AppError {
  constructor() {
    super('Usuário com esse email já existe.')
  }
}
