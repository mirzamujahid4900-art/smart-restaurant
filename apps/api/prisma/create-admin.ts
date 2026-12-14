import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const role = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: { name: 'SUPER_ADMIN' },
  });

  const passwordHash = await bcrypt.hash('Admin123!', 10);

  const user = await prisma.user.upsert({
    where: { email: 'admin@smart.com' },
    update: { passwordHash, roleId: role.id, isActive: true },
    create: {
      email: 'admin@smart.com',
      passwordHash,
      fullName: 'Super Admin',
      roleId: role.id,
      restaurantId: null,
      isActive: true,
    },
  });
  console.log('Admin created:', user.email);
}
main().then(() => prisma.$disconnect());