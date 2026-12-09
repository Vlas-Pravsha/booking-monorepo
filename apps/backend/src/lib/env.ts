import "dotenv/config";
import { z } from "zod";

const postgresUrlSchema = z
  .string()
  .min(1)
  .refine(
    (value) =>
      value.startsWith("postgresql://") || value.startsWith("postgres://"),
    "Must be a valid PostgreSQL connection URL (postgresql:// or postgres://)"
  );

export const environmentSchema = z.object({
  ACCESS_TOKEN_TTL_MINUTES: z.coerce.number().int().positive().default(15),
  APP_BASE_URL: z.url().default("http://localhost:3000"),
  DATABASE_URL: postgresUrlSchema,
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PASSWORD_RESET_TOKEN_TTL_MINUTES: z.coerce
    .number()
    .int()
    .positive()
    .default(60),
  PORT: z.coerce.number().int().positive().default(4000),
  REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().default(30),
});

export type AppEnvironment = z.infer<typeof environmentSchema>;

export const parseEnvironment = (
  rawEnv: Record<string, string | undefined>
): AppEnvironment => {
  const parsedEnvironment = environmentSchema.safeParse(rawEnv);

  if (!parsedEnvironment.success) {
    const formattedErrors = parsedEnvironment.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid environment variables: ${formattedErrors}`);
  }

  return parsedEnvironment.data;
};

export const env = parseEnvironment(process.env);
