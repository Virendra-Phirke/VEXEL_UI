import { z } from "zod";

const optionalHttpUrl = z
  .string()
  .optional()
  .transform((value) => {
    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
  })
  .pipe(
    z
      .url()
      .refine(
        (value) => {
          try {
            const protocol = new URL(value).protocol;
            return protocol === "http:" || protocol === "https:";
          } catch {
            return false;
          }
        },
        { message: "URL must use http or https protocol" },
      )
      .optional(),
  );

const optionalNonEmpty = z
  .string()
  .optional()
  .transform((value) => {
    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
  })
  .pipe(z.string().min(1).optional());

export const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: optionalHttpUrl,
});

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: optionalHttpUrl,
  DATABASE_URL: optionalNonEmpty,
  OPENAUTH_ISSUER: optionalHttpUrl,
  OPENAUTH_CLIENT_ID: optionalNonEmpty,
  OPENAUTH_CLIENT_SECRET: optionalNonEmpty,
  OPENAUTH_REDIRECT_URI: optionalHttpUrl,
  APP_SESSION_SECRET: optionalNonEmpty,
  APP_ENCRYPTION_KEY: optionalNonEmpty,
  UPSTASH_REDIS_REST_URL: optionalHttpUrl,
  UPSTASH_REDIS_REST_TOKEN: optionalNonEmpty,
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;
