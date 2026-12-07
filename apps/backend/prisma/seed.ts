import { PrismaClient, Role } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const password = await argon2.hash('ChangeMe123!');

  await prisma.user.upsert({
    where: { email: 'admin@portfolio.local' },
    update: {},
    create: {
      email: 'admin@portfolio.local',
      password,
      role: Role.ADMIN,
    },
  });

  const skillsCount = await prisma.skill.count();
  if (skillsCount === 0) {
    await prisma.skill.createMany({
      data: [
        { name: 'TypeScript', category: 'Frontend', level: 92 },
        { name: 'Next.js', category: 'Frontend', level: 88 },
        { name: 'NestJS', category: 'Backend', level: 85 },
        { name: 'Prisma', category: 'Backend', level: 83 },
        { name: 'PostgreSQL', category: 'Database', level: 80 },
      ],
    });
  }

  const experiencesCount = await prisma.experience.count();
  if (experiencesCount === 0) {
    await prisma.experience.createMany({
      data: [
        {
          company: 'Pixel Forge Studio',
          role: 'Senior Full-Stack Engineer',
          description:
            'Led delivery of portfolio and commerce platforms with modern React/NestJS architecture.',
          startDate: new Date('2023-01-01'),
          endDate: null,
        },
        {
          company: 'Cloud Orbit Labs',
          role: 'Software Engineer',
          description:
            'Built API services and analytics dashboards, improving product performance and reliability.',
          startDate: new Date('2020-03-01'),
          endDate: new Date('2022-12-01'),
        },
      ],
    });
  }

  const projectsCount = await prisma.project.count();
  if (projectsCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: 'Realtime Team Dashboard',
          description: 'Live collaboration dashboard with metrics, chat, and role-based workflows.',
        },
        {
          title: 'Headless Commerce Frontend',
          description: 'High-performance storefront with seamless CMS integration and admin tooling.',
        },
        {
          title: 'Developer Portfolio Platform',
          description: 'Monorepo portfolio product with CMS, analytics-ready APIs, and modern UX.',
        },
      ],
    });
  }

  const blogCount = await prisma.blog.count();
  if (blogCount === 0) {
    await prisma.blog.createMany({
      data: [
        {
          title: 'Designing Scalable Frontend Architecture',
          content:
            'A practical guide to component systems, route-level performance, and data fetching strategy.',
        },
        {
          title: 'Building API-First Products with NestJS',
          content:
            'Patterns for clean controllers, service boundaries, and maintainable domain modules.',
        },
      ],
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
