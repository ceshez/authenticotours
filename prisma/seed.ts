import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient, Role, TourStatus } from "@prisma/client";

import { categories, tours, reviews } from "../lib/mock-data";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set for seeding.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function seedSiteSettings() {
  await prisma.siteSetting.upsert({
    where: { key: "site.name" },
    update: {},
    create: {
      key: "site.name",
      label: "Site name",
      value: "Authenticotours",
      description: "Public brand name used across the website.",
    },
  });
}

async function seedTours() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.id },
      update: {
        name: category.name,
        description: category.description,
      },
      create: {
        slug: category.id,
        name: category.name,
        description: category.description,
      },
    });
  }

  for (const tour of tours) {
    await prisma.tour.upsert({
      where: { slug: tour.slug },
      update: {
        title: tour.title,
        summary: tour.shortDescription,
        description: tour.shortDescription,
        status: TourStatus.PUBLISHED,
        duration: tour.duration,
        location: tour.location,
        priceCents: Math.round(tour.priceFrom * 100),
        category: {
          connect: { slug: categories.find((c) => c.name === tour.category)?.id ?? "rainforest" },
        },
      },
      create: {
        slug: tour.slug,
        title: tour.title,
        summary: tour.shortDescription,
        description: tour.shortDescription,
        status: TourStatus.PUBLISHED,
        duration: tour.duration,
        location: tour.location,
        priceCents: Math.round(tour.priceFrom * 100),
        category: {
          connect: { slug: categories.find((c) => c.name === tour.category)?.id ?? "rainforest" },
        },
      },
    });
  }
}

async function seedApprovedReviews() {
  for (const review of reviews) {
    const tour = await prisma.tour.findUnique({
      where: { slug: review.tourSlug },
      select: { id: true },
    });

    if (!tour) {
      continue;
    }

    const existing = await prisma.review.findFirst({
      where: {
        tourId: tour.id,
        comment: review.text,
      },
      select: { id: true },
    });

    if (existing) {
      continue;
    }

    await prisma.review.create({
      data: {
        tourId: tour.id,
        rating: review.rating,
        comment: review.text,
        status: "APPROVED",
      },
    });
  }
}

async function seedAccountFromEnv({
  email,
  password,
  role,
  firstName,
  lastName,
}: {
  email?: string;
  password?: string;
  role: Role;
  firstName: string;
  lastName: string;
}) {
  if (!email || !password) {
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email: normalizedEmail },
    update: {
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      role,
      passwordHash,
      emailVerified: new Date(),
      requiresEmailVerification: false,
    },
    create: {
      email: normalizedEmail,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      role,
      passwordHash,
      emailVerified: new Date(),
      requiresEmailVerification: false,
    },
  });
}

async function seedDevelopmentAccounts() {
  await seedAccountFromEnv({
    email: process.env.SEED_USER_EMAIL,
    password: process.env.SEED_USER_PASSWORD,
    role: Role.USER,
    firstName: "Demo",
    lastName: "User",
  });
  await seedAccountFromEnv({
    email: process.env.SEED_OWNER_EMAIL,
    password: process.env.SEED_OWNER_PASSWORD,
    role: Role.OWNER,
    firstName: "Demo",
    lastName: "Owner",
  });
  await seedAccountFromEnv({
    email: process.env.SEED_DEVELOPER_EMAIL,
    password: process.env.SEED_DEVELOPER_PASSWORD,
    role: Role.DEVELOPER,
    firstName: "Demo",
    lastName: "Developer",
  });
  await seedAccountFromEnv({
    email: process.env.SEED_ADMIN_EMAIL,
    password: process.env.SEED_ADMIN_PASSWORD,
    role: Role.ADMIN,
    firstName: "Demo",
    lastName: "Admin",
  });
}

async function main() {
  await seedSiteSettings();
  await seedTours();
  await seedApprovedReviews();
  await seedDevelopmentAccounts();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
