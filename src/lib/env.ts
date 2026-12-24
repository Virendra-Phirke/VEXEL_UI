import "server-only";
import { serverEnvSchema, type ServerEnv } from "@/schemas/env";

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv;

  const parsed = serverEnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    DATABASE_URL: process.env.DATABASE_URL,
    OPENAUTH_ISSUER: process.env.OPENAUTH_ISSUER,
    OPENAUTH_CLIENT_ID: process.env.OPENAUTH_CLIENT_ID,
    OPENAUTH_CLIENT_SECRET: process.env.OPENAUTH_CLIENT_SECRET,
    OPENAUTH_REDIRECT_URI: process.env.OPENAUTH_REDIRECT_URI,
    APP_SESSION_SECRET: process.env.APP_SESSION_SECRET,
    APP_ENCRYPTION_KEY: process.env.APP_ENCRYPTION_KEY,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
  });

  if (!parsed.success) {
    const invalidKeys = parsed.error.issues.map((issue) => issue.path.join("."));
    throw new Error(
      `Invalid server environment configuration: ${invalidKeys.join(", ")}`,
    );
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

export function requireDatabaseUrl(): string {
  const { DATABASE_URL } = getServerEnv();
  if (!DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in .env.local using a Neon development branch.",
    );
  }
  return DATABASE_URL;
}
