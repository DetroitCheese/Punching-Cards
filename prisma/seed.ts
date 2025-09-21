import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const demoPassword = 'PunchingCardsDemo1';
  const passwordHash = await bcrypt.hash(demoPassword, 12);

  await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: { passwordHash },
    create: { email: 'demo@example.com', passwordHash }
  });

  await prisma.subscriber.upsert({
    where: { email: 'preview@papyr.us' },
    update: {},
    create: { email: 'preview@papyr.us' }
  });

  console.log(`Demo user ready → demo@example.com / ${demoPassword}`);
  console.log('Seeded preview subscriber');
}

main()
  .catch((error) => {
    console.error('Failed to seed data', error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
