import { app } from '@/infra/app'
import { env } from './env'

app.listen({ port: env.PORT, host: '0.0.0.0' })
  .then(() => {
    console.log(`🚀 Server running on port ${env.PORT}`)
  })
  .catch(err => {
    app.log.error(err)
    process.exit(1)
  })