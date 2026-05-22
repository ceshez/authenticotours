import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, TourStatus } from "@prisma/client";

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

async function main() {
  await seedSiteSettings();
  await seedTours();
  await seedApprovedReviews();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
