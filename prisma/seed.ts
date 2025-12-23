import { BcryptHasher } from '@/infra/cryptography/bcrypt-hasher'
import { prisma } from '@/infra/database/prisma'

async function main() {
  await prisma.task.deleteMany()
  await prisma.project.deleteMany()
  await prisma.user.deleteMany()

  const bcryptHasher = new BcryptHasher()

  // Usuários
  await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@admin.com',
      hashedPassword: await bcryptHasher.hash('admin123'),
    },
  })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
