import { PrismaClient, RoleName } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const users = [
    { name: 'Manager', email: 'manager@smart.com', pass: 'Manager123!', role: RoleName.MANAGER },
    { name: 'Waiter', email: 'waiter@smart.com', pass: 'Waiter123!', role: RoleName.WAITER },
    { name: 'Kitchen', email: 'kitchen@smart.com', pass: 'Kitchen123!', role: RoleName.KITCHEN },
  ];

  for (const u of users) {
    const role = await prisma.role.upsert({
      where: { name: u.role },
      update: {},
      create: { name: u.role },
    });

    const passwordHash = await bcrypt.hash(u.pass, 10);

    await prisma.user.upsert({
      where: { email: u.email },
      update: { passwordHash, roleId: role.id, isActive: true },
      create: {
        email: u.email,
        passwordHash,
        fullName: u.name,
        roleId: role.id,
        restaurantId: null,
        isActive: true,
      },
    });
    console.log(u.role + ' ban gaya: ' + u.email + ' / ' + u.pass);
  }
}

main().then(() => prisma.$disconnect());