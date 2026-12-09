import { PrismaClient, RoleName } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  for (const name of Object.values(RoleName)) {
    await prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  }
  // Plans live in the database so Super Admin can edit prices later (never hardcoded in app code).
  const plans = [
    { code: 'STARTER', name: 'Starter', priceMonthly: 1499, priceAnnual: 1499 * 10, maxTables: 15, maxStaff: 5 },
    { code: 'PROFESSIONAL', name: 'Professional', priceMonthly: 2999, priceAnnual: 2999 * 10, maxTables: 50, maxStaff: 20 },
    { code: 'ENTERPRISE', name: 'Enterprise', priceMonthly: 5999, priceAnnual: 5999 * 10, maxTables: null, maxStaff: null },
  ];
  for (const p of plans) {
    await prisma.subscriptionPlan.upsert({ where: { code: p.code }, update: {}, create: p });
  }
  console.log('Seed complete: roles and subscription plans.');
}

main().finally(() => prisma.$disconnect());
