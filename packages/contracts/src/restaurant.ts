import { z } from "zod";

const TIME_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/u;
const DOMAIN_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const PHONE_DIGIT_REGEX = /\d/gu;

export const reservedRestaurantDomainSchema = z.enum([
  "admin",
  "api",
  "app",
  "auth",
  "www",
]);

export const restaurantValidationSectionSchema = z.enum([
  "identity",
  "content",
  "operations",
]);

const optionalHttpUrlField = (label: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (z.url().safeParse(value).success &&
          (value.startsWith("http://") || value.startsWith("https://"))),
      `${label} має починатися з https:// або http://`
    )
    .optional();

export const restaurantDomainInputSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Субдомен має містити щонайменше 2 символи")
  .max(63, "Субдомен не може перевищувати 63 символи")
  .regex(
    DOMAIN_SLUG_REGEX,
    "Використовуйте лише малі латинські літери (a-z), цифри та дефіс"
  )
  .refine(
    (domain) => !reservedRestaurantDomainSchema.safeParse(domain).success,
    "Цей субдомен зарезервовано системою"
  );

export const restaurantSocialLinksSchema = z.object({
  facebook: optionalHttpUrlField("Посилання на Facebook"),
  instagram: optionalHttpUrlField("Посилання на Instagram"),
  telegram: optionalHttpUrlField("Посилання на Telegram"),
});

export const restaurantMenuDraftSchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Додайте короткий опис страви")
    .max(300, "Опис страви має бути до 300 символів"),
  name: z
    .string()
    .trim()
    .min(1, "Вкажіть назву страви")
    .max(120, "Назва страви має бути до 120 символів"),
  price: z
    .number()
    .int("Ціна має бути цілим числом")
    .min(0, "Ціна не може бути від'ємною")
    .max(100_000, "Ціна має бути від 0 до 100 000 ₴"),
});

export const restaurantReviewDraftSchema = z.object({
  author: z
    .string()
    .trim()
    .min(1, "Вкажіть ім'я автора відгуку")
    .max(120, "Ім'я автора має бути до 120 символів"),
  rating: z
    .number()
    .int("Оцінка має бути цілим числом")
    .min(1, "Оцінка має бути від 1 до 5")
    .max(5, "Оцінка має бути від 1 до 5"),
  text: z
    .string()
    .trim()
    .min(1, "Вкажіть текст відгуку")
    .max(600, "Текст відгуку має бути до 600 символів"),
});

export const restaurantTableSchema = z.object({
  id: z.string().trim().min(1).optional(),
  name: z
    .string()
    .trim()
    .min(1, "Вкажіть назву або номер столу")
    .max(64, "Назва столу має бути до 64 символів"),
  seats: z
    .number()
    .int("Кількість місць має бути цілим числом")
    .min(1, "Кількість місць має бути від 1 до 20")
    .max(20, "Кількість місць має бути від 1 до 20"),
});

export const menuItemSchema = restaurantMenuDraftSchema.extend({
  id: z.string().trim().min(1).optional(),
  image: z.string().min(1).optional(),
});

export const restaurantReviewSchema = restaurantReviewDraftSchema.extend({
  avatar: z.string().min(1).optional(),
  date: z.string().min(1).optional(),
  id: z.string().trim().min(1),
});

export const restaurantSchema = z.object({
  address: z.string().min(1),
  averageDuration: z.number().int().min(0),
  closingTime: z.string().min(1),
  createdAt: z.string().min(1).optional(),
  cuisine: z.string().min(1),
  description: z.string().min(1),
  domain: z.string().min(1),
  email: z.string().min(1).optional(),
  features: z.array(z.string().min(1)),
  gallery: z.array(z.string().min(1)),
  heroImage: z.string().min(1).optional(),
  id: z.string().trim().min(1),
  logo: z.string().min(1).optional(),
  menuHighlights: z.array(menuItemSchema),
  name: z.string().min(1),
  openingTime: z.string().min(1),
  phone: z.string().min(1),
  priceRange: z.string().min(1),
  rating: z.number().min(0),
  reviewCount: z.number().int().min(0),
  reviews: z.array(restaurantReviewSchema),
  shortDescription: z.string().min(1),
  showGallery: z.boolean(),
  showMenu: z.boolean(),
  showReviews: z.boolean(),
  socialLinks: restaurantSocialLinksSchema.optional(),
  tables: z.array(restaurantTableSchema),
  updatedAt: z.string().min(1).optional(),
  workHours: z.string().min(1),
});

export const restaurantIdentityInputSchema = z.object({
  address: z
    .string()
    .trim()
    .min(1, "Вкажіть адресу закладу")
    .max(160, "Адреса не може перевищувати 160 символів"),
  cuisine: z
    .string()
    .trim()
    .min(1, "Вкажіть тип кухні закладу")
    .max(80, "Тип кухні не може перевищувати 80 символів"),
  description: z
    .string()
    .trim()
    .min(1, "Заповніть повний опис закладу")
    .max(2000, "Повний опис не може перевищувати 2000 символів"),
  domain: restaurantDomainInputSchema,
  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Вкажіть коректну email-адресу (напр. hello@restaurant.ua)"
    )
    .optional(),
  features: z
    .array(
      z
        .string()
        .trim()
        .min(1, "Перевага не може бути порожньою")
        .max(64, "Кожна перевага має містити не більше ніж 64 символи")
    )
    .max(12, "Можна додати не більше ніж 12 переваг закладу"),
  heroImage: optionalHttpUrlField("Посилання на головне фото"),
  logo: optionalHttpUrlField("Посилання на логотип"),
  name: z
    .string()
    .trim()
    .min(1, "Вкажіть назву закладу")
    .max(120, "Назва закладу не може перевищувати 120 символів"),
  phone: z
    .string()
    .trim()
    .min(1, "Вкажіть контактний телефон закладу")
    .max(32, "Телефон не може перевищувати 32 символи")
    .refine(
      (value) => (value.match(PHONE_DIGIT_REGEX)?.length ?? 0) >= 7,
      "Вкажіть коректний номер телефону (щонайменше 7 цифр)"
    ),
  priceRange: z
    .string()
    .trim()
    .min(1, "Вкажіть цінову категорію (напр. ₴₴)")
    .max(16, "Цінова категорія не може перевищувати 16 символів"),
  shortDescription: z
    .string()
    .trim()
    .min(1, "Вкажіть короткий опис для головної секції")
    .max(180, "Короткий опис має бути до 180 символів"),
  socialLinks: restaurantSocialLinksSchema,
  workHours: z
    .string()
    .trim()
    .min(1, "Вкажіть текст графіка роботи")
    .max(120, "Текст графіка не може перевищувати 120 символів"),
});

const restaurantSiteContentBaseSchema = z.object({
  gallery: z
    .array(
      z
        .string()
        .trim()
        .refine(
          (value) =>
            z.url().safeParse(value).success &&
            (value.startsWith("http://") || value.startsWith("https://")),
          "Посилання в галереї має починатися з https:// або http://"
        )
    )
    .max(12, "Галерея може містити не більше ніж 12 зображень"),
  menuHighlights: z
    .array(restaurantMenuDraftSchema)
    .max(12, "Можна додати не більше ніж 12 хітів меню"),
  reviews: z
    .array(restaurantReviewDraftSchema)
    .max(12, "Можна додати не більше ніж 12 відгуків"),
  showGallery: z.boolean(),
  showMenu: z.boolean(),
  showReviews: z.boolean(),
});

type RestaurantSiteContentBase = z.infer<
  typeof restaurantSiteContentBaseSchema
>;

function refineSiteContent(
  data: RestaurantSiteContentBase,
  ctx: z.RefinementCtx
): void {
  if (data.showGallery && data.gallery.length === 0) {
    ctx.addIssue({
      code: "custom",
      message: "Додайте хоча б одне фото в галерею або вимкніть показ секції",
      path: ["gallery"],
    });
  }

  if (data.showMenu && data.menuHighlights.length === 0) {
    ctx.addIssue({
      code: "custom",
      message: "Додайте хоча б одну позицію меню або вимкніть показ секції",
      path: ["menuHighlights"],
    });
  }

  if (data.showReviews && data.reviews.length === 0) {
    ctx.addIssue({
      code: "custom",
      message: "Додайте хоча б один відгук або вимкніть показ секції",
      path: ["reviews"],
    });
  }
}

export const restaurantSiteContentInputSchema =
  restaurantSiteContentBaseSchema.superRefine(refineSiteContent);

const restaurantOperationsBaseSchema = z.object({
  averageDuration: z
    .number()
    .int("Тривалість візиту має бути цілим числом")
    .min(30, "Тривалість візиту має бути від 30 до 360 хв")
    .max(360, "Тривалість візиту має бути від 30 до 360 хв"),
  closingTime: z
    .string()
    .regex(TIME_REGEX, "Вкажіть час закриття у форматі ГГ:ХХ"),
  openingTime: z
    .string()
    .regex(TIME_REGEX, "Вкажіть час відкриття у форматі ГГ:ХХ"),
  tables: z
    .array(restaurantTableSchema)
    .min(1, "Додайте щонайменше один стіл для прийому бронювань")
    .max(64, "Можна додати не більше ніж 64 столи"),
});

type RestaurantOperationsBase = z.infer<typeof restaurantOperationsBaseSchema>;

function refineOperations(
  data: RestaurantOperationsBase,
  ctx: z.RefinementCtx
): void {
  if (
    TIME_REGEX.test(data.openingTime) &&
    TIME_REGEX.test(data.closingTime) &&
    data.openingTime === data.closingTime
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Час закриття має відрізнятися від часу відкриття",
      path: ["closingTime"],
    });
  }

  const seenNames = new Set<string>();

  for (const [index, table] of data.tables.entries()) {
    const trimmedName = table.name.trim();

    if (!trimmedName) {
      continue;
    }

    const normalizedName = trimmedName.toLowerCase();

    if (seenNames.has(normalizedName)) {
      ctx.addIssue({
        code: "custom",
        message: `Назва "${trimmedName}" вже використовується для іншого столу`,
        path: ["tables", index, "name"],
      });
    } else {
      seenNames.add(normalizedName);
    }
  }
}

export const restaurantOperationsInputSchema =
  restaurantOperationsBaseSchema.superRefine(refineOperations);

const restaurantUpsertBaseSchema = z.object({
  ...restaurantIdentityInputSchema.shape,
  ...restaurantSiteContentBaseSchema.shape,
  ...restaurantOperationsBaseSchema.shape,
});

type RestaurantUpsertBase = z.infer<typeof restaurantUpsertBaseSchema>;

export const restaurantUpsertInputSchema =
  restaurantUpsertBaseSchema.superRefine(
    (data: RestaurantUpsertBase, ctx: z.RefinementCtx) => {
      refineSiteContent(data, ctx);
      refineOperations(data, ctx);
    }
  );

export type ReservedRestaurantDomain = z.infer<
  typeof reservedRestaurantDomainSchema
>;
export type RestaurantValidationSection = z.infer<
  typeof restaurantValidationSectionSchema
>;
export type RestaurantSocialLinks = z.infer<typeof restaurantSocialLinksSchema>;
export type MenuItem = z.infer<typeof menuItemSchema>;
export type RestaurantReview = z.infer<typeof restaurantReviewSchema>;
export type RestaurantTable = z.infer<typeof restaurantTableSchema>;
export type Restaurant = z.infer<typeof restaurantSchema>;
export type RestaurantMenuDraft = z.infer<typeof restaurantMenuDraftSchema>;
export type RestaurantReviewDraft = z.infer<typeof restaurantReviewDraftSchema>;
export type RestaurantIdentityInput = z.infer<
  typeof restaurantIdentityInputSchema
>;
export type RestaurantSiteContentInput = z.infer<
  typeof restaurantSiteContentInputSchema
>;
export type RestaurantOperationsInput = z.infer<
  typeof restaurantOperationsInputSchema
>;
export type RestaurantUpsertInput = z.infer<typeof restaurantUpsertInputSchema>;
export type RestaurantUpsertPayload = RestaurantUpsertInput;
