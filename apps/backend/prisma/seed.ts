import { hashPassword } from "../src/lib/auth/password";
import { createPrismaClient } from "../src/lib/prisma";

const seedOwnerEmail = "owner@booking.local";
const seedRestaurantDomain = "demo-restaurant";

const prisma = createPrismaClient();

const DEMO_TABLES = [
  { name: "Стіл №1 (Біля вікна)", position: 0, seats: 2 },
  { name: "Стіл №2 (Біля вікна)", position: 1, seats: 2 },
  { name: "Стіл №3 (Центральний зал)", position: 2, seats: 4 },
  { name: "Стіл №4 (Центральний зал)", position: 3, seats: 4 },
  { name: "Стіл №5 (Лаунж-зона)", position: 4, seats: 6 },
  { name: "Стіл №6 (Тераса VIP)", position: 5, seats: 8 },
] as const;

const DEMO_FEATURES = [
  "Авторська кухня",
  "Жива музика у п'ятницю",
  "Літня тераса",
  "Винна карта сомельє",
] as const;

const seed = async (): Promise<void> => {
  const passwordHash = await hashPassword("demo-password-123");

  const owner = await prisma.user.upsert({
    create: {
      email: seedOwnerEmail,
      firstName: "Олена",
      lastLoginAt: new Date(),
      lastName: "Коваленко",
      passwordHash,
      status: "ACTIVE",
    },
    update: {
      firstName: "Олена",
      lastName: "Коваленко",
      passwordHash,
      status: "ACTIVE",
    },
    where: {
      email: seedOwnerEmail,
    },
  });

  const restaurant = await prisma.restaurant.upsert({
    create: {
      address: "Київ, вул. Ярославів Вал, 18",
      averageDuration: 90,
      closingTime: "22:00",
      cuisine: "Сучасна українська та європейська",
      description:
        "Демонстраційний ресторан із локальними продуктами, камерною атмосферою та відкритою кухнею у центрі Києва.",
      domain: seedRestaurantDomain,
      email: "hello@demo-restaurant.local",
      facebook: "https://facebook.com/demo.restaurant",
      heroImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
      instagram: "https://instagram.com/demo.restaurant",
      logo: null,
      name: "Зерно & Вино",
      openingTime: "10:00",
      ownerId: owner.id,
      phone: "+380441234567",
      priceRange: "₴₴₴",
      shortDescription: "Камерний гастробар у серці Києва.",
      showGallery: true,
      showMenu: true,
      showReviews: true,
      telegram: "https://t.me/demo_restaurant",
      workHours: "Щодня 10:00–22:00",
    },
    update: {
      address: "Київ, вул. Ярославів Вал, 18",
      averageDuration: 90,
      closingTime: "22:00",
      cuisine: "Сучасна українська та європейська",
      description:
        "Демонстраційний ресторан із локальними продуктами, камерною атмосферою та відкритою кухнею у центрі Києва.",
      domain: seedRestaurantDomain,
      email: "hello@demo-restaurant.local",
      facebook: "https://facebook.com/demo.restaurant",
      heroImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
      instagram: "https://instagram.com/demo.restaurant",
      logo: null,
      name: "Зерно & Вино",
      openingTime: "10:00",
      phone: "+380441234567",
      priceRange: "₴₴₴",
      shortDescription: "Камерний гастробар у серці Києва.",
      showGallery: true,
      showMenu: true,
      showReviews: true,
      telegram: "https://t.me/demo_restaurant",
      workHours: "Щодня 10:00–22:00",
    },
    where: {
      ownerId: owner.id,
    },
  });

  await Promise.all(
    DEMO_TABLES.map((table) =>
      prisma.restaurantTable.upsert({
        create: {
          name: table.name,
          position: table.position,
          restaurantId: restaurant.id,
          seats: table.seats,
        },
        update: {
          name: table.name,
          seats: table.seats,
        },
        where: {
          restaurantId_position: {
            position: table.position,
            restaurantId: restaurant.id,
          },
        },
      })
    )
  );

  await Promise.all(
    DEMO_FEATURES.map((label, position) =>
      prisma.restaurantFeature.upsert({
        create: {
          label,
          position,
          restaurantId: restaurant.id,
        },
        update: {
          label,
        },
        where: {
          restaurantId_position: {
            position,
            restaurantId: restaurant.id,
          },
        },
      })
    )
  );
};

try {
  await seed();
} catch (error) {
  process.stderr.write(`${String(error)}\n`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
